"use strict";
const fs = require("fs");
const path = require("path");
const Database = require("better-sqlite3");
const { CFG } = require("./sim");
const SK = require("./skills");

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users(
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT    NOT NULL,
  name_key   TEXT    NOT NULL UNIQUE,      -- 중복 검사용(대소문자 구분 없음)
  pass_hash  TEXT    NOT NULL,             -- scrypt 해시. 비밀번호 원문은 저장하지 않는다
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS fighters(       -- 기존 CFG.stats 와 같은 필드 이름
  user_id   INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  hp        INTEGER NOT NULL,
  toughness INTEGER NOT NULL,
  stamina   INTEGER NOT NULL,
  strength  INTEGER NOT NULL,
  speed     INTEGER NOT NULL,
  wins      INTEGER NOT NULL DEFAULT 0,
  losses    INTEGER NOT NULL DEFAULT 0,
  kos       INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS matches(
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  p1_id       INTEGER NOT NULL REFERENCES users(id),
  p2_id       INTEGER NOT NULL REFERENCES users(id),
  winner_id   INTEGER,                     -- NULL = 무승부
  reason      TEXT    NOT NULL,            -- KO / forfeit / disconnect
  duration_ms INTEGER NOT NULL,
  p1_hp       INTEGER NOT NULL,
  p2_hp       INTEGER NOT NULL,
  created_at  INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS enemy_clears(   -- 캠페인에서 처음 쓰러뜨린 적 (기존 테이블은 건드리지 않고 추가만 한다)
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  enemy_id   TEXT    NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY(user_id, enemy_id)
);
CREATE TABLE IF NOT EXISTS fighter_skills( -- 획득한 기술
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  skill_id    TEXT    NOT NULL,
  acquired_at INTEGER NOT NULL,
  PRIMARY KEY(user_id, skill_id)
);
CREATE TABLE IF NOT EXISTS fighter_loadout( -- 슬롯별 장착 기술 (슬롯 하나에 기술 하나)
  user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  slot     TEXT    NOT NULL,
  skill_id TEXT    NOT NULL,
  PRIMARY KEY(user_id, slot)
);
CREATE INDEX IF NOT EXISTS idx_matches_p1 ON matches(p1_id, id DESC);
CREATE INDEX IF NOT EXISTS idx_matches_p2 ON matches(p2_id, id DESC);
`;

function open(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const db = new Database(path.join(dir, "boxing.db"));
  db.pragma("journal_mode = WAL");            // 서버가 갑자기 꺼져도 데이터가 손상되지 않는다
  db.pragma("synchronous = NORMAL");
  db.pragma("foreign_keys = ON");
  db.exec(SCHEMA);

  const q = {
    userByKey: db.prepare("SELECT id, name, pass_hash FROM users WHERE name_key = ?"),
    insertUser: db.prepare("INSERT INTO users(name, name_key, pass_hash, created_at) VALUES (?,?,?,?)"),
    insertFighter: db.prepare("INSERT INTO fighters(user_id, hp, toughness, stamina, strength, speed) VALUES (?,?,?,?,?,?)"),
    fighter: db.prepare(`SELECT u.name, f.hp, f.toughness, f.stamina, f.strength, f.speed, f.wins, f.losses, f.kos
                         FROM fighters f JOIN users u ON u.id = f.user_id WHERE f.user_id = ?`),
    history: db.prepare(`SELECT m.winner_id, m.reason, m.created_at, m.p1_id,
                                CASE WHEN m.p1_id = @id THEN u2.name ELSE u1.name END AS opp
                         FROM matches m JOIN users u1 ON u1.id = m.p1_id JOIN users u2 ON u2.id = m.p2_id
                         WHERE m.p1_id = @id OR m.p2_id = @id ORDER BY m.id DESC LIMIT 5`),
    insertMatch: db.prepare(`INSERT INTO matches(p1_id, p2_id, winner_id, reason, duration_ms, p1_hp, p2_hp, created_at)
                             VALUES (@p1,@p2,@winner,@reason,@ms,@hp1,@hp2,@at)`),
    win: db.prepare("UPDATE fighters SET wins = wins + 1, kos = kos + @ko WHERE user_id = @id"),
    loss: db.prepare("UPDATE fighters SET losses = losses + 1 WHERE user_id = @id"),
    clears: db.prepare("SELECT enemy_id FROM enemy_clears WHERE user_id = ? ORDER BY created_at, rowid"),
    addClear: db.prepare("INSERT OR IGNORE INTO enemy_clears(user_id, enemy_id, created_at) VALUES (?,?,?)"),
    owned: db.prepare("SELECT skill_id FROM fighter_skills WHERE user_id = ? ORDER BY acquired_at, rowid"),
    addSkill: db.prepare("INSERT OR IGNORE INTO fighter_skills(user_id, skill_id, acquired_at) VALUES (?,?,?)"),
    loadout: db.prepare("SELECT slot, skill_id FROM fighter_loadout WHERE user_id = ?"),
    setSlot: db.prepare("INSERT OR REPLACE INTO fighter_loadout(user_id, slot, skill_id) VALUES (?,?,?)"),
    clearSlot: db.prepare("DELETE FROM fighter_loadout WHERE user_id = ? AND slot = ?")
  };

  const S = CFG.stats;
  const createTx = db.transaction((name, key, hash) => {
    const id = q.insertUser.run(name, key, hash, Date.now()).lastInsertRowid;
    q.insertFighter.run(id, S.hp, S.toughness, S.stamina, S.strength, S.speed);
    return Number(id);
  });
  const matchTx = db.transaction(m => {
    q.insertMatch.run({ p1: m.p1, p2: m.p2, winner: m.winner, reason: m.reason, ms: m.ms, hp1: m.hp[0], hp2: m.hp[1], at: Date.now() });
    if (m.winner != null) {
      q.win.run({ id: m.winner, ko: m.reason === "KO" ? 1 : 0 });
      q.loss.run({ id: m.winner === m.p1 ? m.p2 : m.p1 });
    }
  });

  // 기술 데이터: 정의에 없는 기술이나 가지고 있지 않은 기술은 장착 상태에서 걸러 낸다 (DB 값이 손상되어도 안전하게)
  function skillState(id) {
    const owned = q.owned.all(id).map(r => r.skill_id).filter(k => SK.SKILLS[k]);
    const equipped = {};
    for (const r of q.loadout.all(id)) if (SK.slotOf(r.skill_id) === r.slot && owned.includes(r.skill_id)) equipped[r.slot] = r.skill_id;
    return { owned, equipped, clears: q.clears.all(id).map(r => r.enemy_id) };
  }
  // 처음 쓰러뜨린 적 기록 + 보상 지급을 한 번에(트랜잭션). 이미 기록된 적이면 아무것도 바꾸지 않는다.
  const clearTx = db.transaction((id, enemyId, rewardId) => {
    const first = q.addClear.run(id, enemyId, Date.now()).changes === 1;
    let granted = null;
    if (first && rewardId && q.addSkill.run(id, rewardId, Date.now()).changes === 1) granted = rewardId;
    return { first, granted };
  });

  return {
    raw: db,
    getUserByKey: key => q.userByKey.get(key),
    /** 파이터 생성. 이름이 이미 있으면 null */
    createUser(name, key, hash) {
      try { return createTx(name, key, hash); }
      catch (e) { if (String(e.code).startsWith("SQLITE_CONSTRAINT")) return null; throw e; }
    },
    /** 싱글플레이 CFG.stats 와 같은 구조 + 전적 + 최근 경기 */
    getFighter(id) {
      const f = q.fighter.get(id);
      if (!f) return null;
      const history = q.history.all({ id }).map(h => ({
        opp: h.opp, at: h.created_at, reason: h.reason,
        res: h.winner_id == null ? "D" : h.winner_id === id ? "W" : "L"
      }));
      return { name: f.name, hp: f.hp, toughness: f.toughness, stamina: f.stamina, strength: f.strength, speed: f.speed,
               wins: f.wins, losses: f.losses, kos: f.kos, history, skills: skillState(id) };
    },
    getSkills: skillState,
    /** 슬롯 → 장착 기술 (시뮬레이션에 쓰는 검증된 값) */
    getLoadout(id) { return skillState(id).equipped; },
    /** 적 처치 기록. 반환: { first: 처음 처치인지, granted: 이번에 새로 얻은 기술 id 또는 null } */
    recordClear(id, enemyId, rewardId) { return clearTx(id, enemyId, rewardId); },
    /** 장착 (가지고 있는 기술만). 성공하면 true */
    equip(id, skillId) {
      const slot = SK.slotOf(skillId);
      if (!slot || !skillState(id).owned.includes(skillId)) return false;
      q.setSlot.run(id, slot, skillId); return true;
    },
    unequip(id, slot) { q.clearSlot.run(id, slot); },
    getRecord(id) { const f = q.fighter.get(id); return f ? { wins: f.wins, losses: f.losses } : { wins: 0, losses: 0 }; },
    /** 경기 결과 저장. winner 는 user id 또는 null(무승부) */
    recordMatch(m) { matchTx(m); },
    close() { db.close(); }
  };
}

module.exports = { open };

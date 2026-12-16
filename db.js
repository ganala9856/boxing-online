"use strict";
const fs = require("fs");
const path = require("path");
const Database = require("better-sqlite3");
const { CFG } = require("./sim");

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
    loss: db.prepare("UPDATE fighters SET losses = losses + 1 WHERE user_id = @id")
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
               wins: f.wins, losses: f.losses, kos: f.kos, history };
    },
    getRecord(id) { const f = q.fighter.get(id); return f ? { wins: f.wins, losses: f.losses } : { wins: 0, losses: 0 }; },
    /** 경기 결과 저장. winner 는 user id 또는 null(무승부) */
    recordMatch(m) { matchTx(m); },
    close() { db.close(); }
  };
}

module.exports = { open };

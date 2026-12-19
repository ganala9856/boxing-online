"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { WebSocketServer } = require("ws");
const dbm = require("./db");
const A = require("./auth");
const { Sim, CFG: SIMCFG, TYPES, sanitizeStats, encode } = require("./sim");
const C = require("./campaign");
// 클라이언트에 보내는 기술/적 정보. 전투 수치는 sim.js 의 값을 그대로 쓴다(두 곳에 따로 적지 않는다).
const CATALOG = {
  attacks: Object.fromEntries(Object.entries(SIMCFG.attacks).map(([k, a]) => [k, { name: a.name, time: a.time, hit: a.hit, anim: a.anim, fx: a.fx || null, range: a.range || SIMCFG.range }])),
  ty: TYPES, skills: C.SKILLS, enemies: C.ENEMIES.map(e => ({ id: e.id, name: e.name, title: e.title, desc: e.desc, tip: e.tip, skill: e.skill, stats: e.stats }))
};

/* ================= 설정 (환경 변수) ================= */
const PORT = +process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");
const TRUST_PROXY = process.env.TRUST_PROXY === "1";                 // nginx 등 뒤에서 실행할 때 1
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
const REGISTER_PER_HOUR = +process.env.REGISTER_PER_HOUR || 10;      // IP당 시간당 파이터 생성 수
const CFG = {
  DT: 1 / 60,                 // 서버 시뮬레이션 간격
  SNAP_EVERY: 2,              // 2틱마다 스냅샷 = 30Hz
  INTRO_SECONDS: 4.5,         // 원본 INTRO.seconds
  GRACE_MS: 15000,            // 경기 중 연결이 끊긴 플레이어를 기다리는 시간
  OFFLINE_KEEP_MS: 60000,     // 대기방/메뉴에서 연결이 끊긴 세션을 유지하는 시간
  AUTH_TIMEOUT_MS: 30000,     // 로그인 없이 연결만 유지할 수 있는 시간
  MAX_CONN_PER_IP: 8
};
const WINDOW = 10 * 60 * 1000;

const db = dbm.open(DATA_DIR);

/* ================= 상태 ================= */
const sessions = new Map();   // userId -> session
const tokens = new Map();     // token  -> session
const rooms = new Map();      // code   -> room
const ipConns = new Map();
const loginFails = new A.Limiter(WINDOW);
const registers = new A.Limiter(60 * 60 * 1000);
const joinFails = new A.Limiter(60 * 1000);

/* ================= 유틸 ================= */
const log = (...a) => console.log(new Date().toISOString(), ...a);
function send(ws, o) {
  if (!ws || ws.readyState !== 1) return;
  if (ws.bufferedAmount > (1 << 20)) { ws.terminate(); return; }      // 받지 못하는 클라이언트는 끊는다
  ws.send(typeof o === "string" ? o : JSON.stringify(o));
}
const sendS = (s, o) => send(s.ws, o);
const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";                       // 헷갈리는 0/O, 1/I 제외 (32^6 ≈ 10억 가지)
function newCode() {
  for (;;) {
    let c = ""; for (let i = 0; i < 6; i++) c += ALPHA[crypto.randomInt(ALPHA.length)];
    if (!rooms.has(c)) return c;
  }
}
function clientIp(req) {
  if (TRUST_PROXY) {
    const x = req.headers["x-forwarded-for"];
    if (x) return String(x).split(",")[0].trim();
  }
  return req.socket.remoteAddress || "?";
}

/* ================= HTTP (클라이언트 파일 제공) ================= */
const INDEX = path.join(__dirname, "public", "index.html");
const httpServer = http.createServer((req, res) => {
  const url = (req.url || "/").split("?")[0];
  const headers = {
    "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY", "Referrer-Policy": "no-referrer",
    "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; " +
      "img-src 'self' data:; connect-src 'self' ws: wss:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"
  };
  if (req.headers["x-forwarded-proto"] === "https") headers["Strict-Transport-Security"] = "max-age=31536000";
  if (url === "/healthz") { res.writeHead(200, { ...headers, "Content-Type": "text/plain" }); return res.end("ok"); }
  if (url === "/" || url === "/index.html") {
    fs.readFile(INDEX, (e, buf) => {
      if (e) { res.writeHead(500, headers); return res.end("index.html not found"); }
      res.writeHead(200, { ...headers, "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
      res.end(buf);
    });
    return;
  }
  res.writeHead(404, headers); res.end("not found");
});

/* ================= WebSocket ================= */
const wss = new WebSocketServer({
  server: httpServer, path: "/ws", maxPayload: 4096,
  verifyClient: ({ origin, req }) => {
    if ((ipConns.get(clientIp(req)) || 0) >= CFG.MAX_CONN_PER_IP) return false;
    if (!origin) return true;                                           // 브라우저가 아닌 클라이언트(테스트 봇 등)
    if (ALLOWED_ORIGINS.includes(origin)) return true;
    try { return new URL(origin).host === req.headers.host; } catch { return false; }
  }
});

wss.on("connection", (ws, req) => {
  ws.ip = clientIp(req); ws.sess = null; ws.busy = false; ws.alive = true;
  ws.bucket = { tokens: 120, at: Date.now(), strikes: 0 };
  ipConns.set(ws.ip, (ipConns.get(ws.ip) || 0) + 1);
  ws.authTimer = setTimeout(() => { if (!ws.sess) ws.close(4002, "auth timeout"); }, CFG.AUTH_TIMEOUT_MS);

  ws.on("pong", () => { ws.alive = true; });
  ws.on("message", data => onMessage(ws, data));
  ws.on("close", () => {
    clearTimeout(ws.authTimer);
    const n = (ipConns.get(ws.ip) || 1) - 1; n ? ipConns.set(ws.ip, n) : ipConns.delete(ws.ip);
    const s = ws.sess;
    if (s && s.ws === ws) goOffline(s);
  });
  ws.on("error", () => {});
});

// 메시지 수 제한(초당 80개, 버스트 120개). 계속 초과하면 연결을 끊는다.
function allow(ws) {
  const b = ws.bucket, now = Date.now();
  b.tokens = Math.min(120, b.tokens + (now - b.at) * 0.08); b.at = now;
  if (b.tokens < 1) { if (++b.strikes > 30) ws.close(4008, "rate limit"); return false; }
  b.tokens -= 1; return true;
}

function onMessage(ws, data) {
  if (!allow(ws)) return;
  let m;
  try { m = JSON.parse(data.toString()); } catch { return; }
  if (!m || typeof m !== "object" || typeof m.t !== "string") return;
  const s = ws.sess;
  if (!s) {                                                              // 인증 전에는 아래 세 가지와 ping 만 허용
    if (m.t === "ping") return send(ws, { t: "pong", c: Number(m.c) || 0 });
    if (m.t === "login" || m.t === "register" || m.t === "resume") return handleAuth(ws, m);
    return send(ws, { t: "auth_err", msg: "로그인이 필요합니다." });
  }
  const h = HANDLERS[m.t];
  if (h) h(s, m);
}

/* ================= 인증 ================= */
async function handleAuth(ws, m) {
  if (ws.busy) return;
  ws.busy = true;
  try {
    if (m.t === "resume") {
      const s = typeof m.token === "string" ? tokens.get(m.token) : null;
      if (!s) return send(ws, { t: "auth_err", msg: "세션이 만료되었습니다. 다시 로그인하세요.", expired: true });
      return attach(s, ws);
    }
    const bad = A.validName(m.name) || (m.t === "register" ? A.validPassword(m.password) : (typeof m.password === "string" && m.password.length <= 64 ? null : "비밀번호가 올바르지 않습니다."));
    if (bad) return send(ws, { t: "auth_err", msg: bad });
    const name = A.normName(m.name), key = A.nameKey(name), ip = ws.ip;

    if (m.t === "register") {
      if (registers.count(ip) >= REGISTER_PER_HOUR) return send(ws, { t: "auth_err", msg: "파이터 생성 요청이 너무 많습니다. 나중에 다시 시도하세요." });
      if (db.getUserByKey(key)) return send(ws, { t: "auth_err", msg: "이미 사용 중인 이름입니다." });
      registers.add(ip);
      const hash = await A.hashPassword(m.password);
      const id = db.createUser(name, key, hash);
      if (id == null) return send(ws, { t: "auth_err", msg: "이미 사용 중인 이름입니다." });
      log("register", name);
      return attach(newSession(id, name), ws);
    }

    // 로그인: 시도 횟수 제한 → 해시 비교
    const kPair = ip + "|" + key, kIp = "ip|" + ip, kName = "n|" + key;
    if (loginFails.count(kPair) >= 5 || loginFails.count(kIp) >= 20 || loginFails.count(kName) >= 30)
      return send(ws, { t: "auth_err", msg: "로그인 시도가 너무 많습니다. 잠시 후 다시 시도하세요." });
    const user = db.getUserByKey(key);
    const ok = await A.verifyPassword(m.password, user ? user.pass_hash : await A.dummyHash());
    if (!user || !ok) {
      loginFails.add(kPair); loginFails.add(kIp); loginFails.add(kName);
      return send(ws, { t: "auth_err", msg: "이름 또는 비밀번호가 올바르지 않습니다." });
    }
    loginFails.clear(kPair);
    attach(sessions.get(user.id) || newSession(user.id, user.name), ws);
  } catch (e) {
    log("auth error", e);
    send(ws, { t: "auth_err", msg: "서버 오류가 발생했습니다." });
  } finally { ws.busy = false; }
}

function newSession(id, name) {
  const s = { id, name, token: null, ws: null, room: null, offlineAt: null, notice: null };
  sessions.set(id, s);
  return s;
}

// 소켓을 세션에 연결(로그인/재접속). 같은 계정의 이전 연결은 끊는다.
function attach(s, ws) {
  if (s.ws && s.ws !== ws) { const old = s.ws; s.ws = null; send(old, { t: "kicked", msg: "다른 곳에서 로그인했습니다." }); old.sess = null; old.close(4001, "replaced"); }
  if (s.token) tokens.delete(s.token);
  s.token = crypto.randomBytes(32).toString("hex"); tokens.set(s.token, s);
  s.ws = ws; ws.sess = s; s.offlineAt = null; clearTimeout(ws.authTimer);
  sendS(s, { t: "auth_ok", token: s.token, fighter: db.getFighter(s.id), cat: CATALOG });
  if (s.notice) { sendS(s, { t: "notice", msg: s.notice }); s.notice = null; }
  const room = s.room && rooms.get(s.room);
  sendS(s, { t: "room", room: room && !room.solo ? roomDto(room) : null });
  if (room && room.match) {
    const m = room.match, i = m.slots.indexOf(s);
    if (i >= 0) {
      m.inputs[i] = { mx: 0, mz: 0, g: 0, acts: [] };
      sendS(s, matchStartMsg(m, i, room.solo));
      const other = m.slots[1 - i];
      if (other) sendS(other, { t: "opp", online: true });
    }
  }
  if (room && !room.solo) pushRoom(room);
}

function goOffline(s) {
  s.ws = null; s.offlineAt = Date.now();
  const room = s.room && rooms.get(s.room);
  if (!room) return;
  room.ready.delete(s);
  if (room.match) {
    const i = room.match.slots.indexOf(s);
    if (i >= 0) {
      room.match.inputs[i] = { mx: 0, mz: 0, g: 0, acts: [] };
      const other = room.match.slots[1 - i];
      if (other) sendS(other, { t: "opp", online: false, grace: CFG.GRACE_MS });
    }
  }
  pushRoom(room);
}

function destroySession(s) {
  leaveRoom(s);
  sessions.delete(s.id); if (s.token) tokens.delete(s.token);
  if (s.ws) { s.ws.sess = null; }
  s.ws = null;
}

/* ================= 방 ================= */
function roomDto(room) {
  return {
    code: room.code, inMatch: !!room.match,
    players: room.members.map(s => ({ name: s.name, host: s === room.host, ready: room.ready.has(s), online: !!s.ws, ...db.getRecord(s.id) }))
  };
}
function pushRoom(room) { const dto = roomDto(room); for (const s of room.members) sendS(s, { t: "room", room: dto }); }

function leaveRoom(s) {
  const room = s.room && rooms.get(s.room);
  s.room = null;
  if (!room) return;
  if (room.match) {
    const i = room.match.slots.indexOf(s);
    if (i >= 0) endMatch(room, { winner: 1 - i, reason: "forfeit" });   // 경기 중에 나가면 기권패
  }
  room.members = room.members.filter(x => x !== s); room.ready.delete(s);
  if (!room.members.length) { rooms.delete(room.code); return; }
  if (room.host === s) room.host = room.members[0];
  room.ready.clear();
  pushRoom(room);
}

/* ================= 메시지 핸들러 (로그인한 사용자) ================= */
const bool = v => v === true;
const HANDLERS = {
  ping(s, m) { sendS(s, { t: "pong", c: Number(m.c) || 0 }); },

  logout(s) { const ws = s.ws; destroySession(s); if (ws) send(ws, { t: "logged_out" }); },

  create_room(s) {
    if (s.room) return sendS(s, { t: "err", msg: "이미 방에 있습니다." });
    const room = { code: newCode(), members: [s], host: s, ready: new Set(), match: null };
    rooms.set(room.code, room); s.room = room.code;
    pushRoom(room);
  },

  join_room(s, m) {
    if (s.room) return sendS(s, { t: "err", msg: "이미 방에 있습니다." });
    if (joinFails.count(String(s.id)) >= 10) return sendS(s, { t: "err", msg: "방 코드를 너무 많이 틀렸습니다. 잠시 후 다시 시도하세요." });
    const code = String(m.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
    const room = rooms.get(code);
    if (!room) { joinFails.add(String(s.id)); return sendS(s, { t: "err", msg: "존재하지 않는 방 코드입니다." }); }
    if (room.members.length >= 2) return sendS(s, { t: "err", msg: "방이 가득 찼습니다." });
    room.members.push(s); s.room = code; room.ready.clear();
    pushRoom(room);
  },

  leave_room(s) {
    const had = !!s.room; leaveRoom(s);
    if (had) sendS(s, { t: "room", room: null });
  },

  ready(s, m) {
    const room = s.room && rooms.get(s.room);
    if (!room || room.match) return;
    if (bool(m.ready)) room.ready.add(s); else room.ready.delete(s);
    pushRoom(room);
  },

  start(s) {
    const room = s.room && rooms.get(s.room);
    if (!room || room.match) return;
    if (room.host !== s) return sendS(s, { t: "err", msg: "방장만 경기를 시작할 수 있습니다." });
    if (room.members.length < 2) return sendS(s, { t: "err", msg: "상대가 아직 입장하지 않았습니다." });
    if (!room.members.every(x => x.ws)) return sendS(s, { t: "err", msg: "상대의 연결이 끊겨 있습니다." });
    if (!room.members.every(x => room.ready.has(x))) return sendS(s, { t: "err", msg: "두 플레이어가 모두 준비해야 합니다." });
    startMatch(room);
  },

  // 기술 장착/해제: 보유 여부와 슬롯을 서버가 검증한다. 경기 중에는 바꿀 수 없다.
  equip(s, m) {
    if (matchOf(s)) return sendS(s, { t: "err", msg: "경기 중에는 장착을 바꿀 수 없습니다." });
    const err = db.setEquip(s.id, String(m.slot), m.skill == null ? null : String(m.skill));
    if (err) return sendS(s, { t: "err", msg: err });
    sendS(s, { t: "fighter", fighter: db.getFighter(s.id) });
  },
  // 캠페인: 이전 적을 모두 처치해야 다음 적에게 도전할 수 있다. 전투는 서버 Sim 에서 진행된다.
  campaign_start(s, m) {
    if (s.room) return sendS(s, { t: "err", msg: "이미 방에 있습니다." });
    const e = C.byId[String(m.enemy)]; if (!e) return sendS(s, { t: "err", msg: "알 수 없는 적입니다." });
    const done = db.getDefeated(s.id);
    if (C.ENEMIES.slice(0, e.order).some(x => !done[x.id])) return sendS(s, { t: "err", msg: "이전 적을 먼저 쓰러뜨려야 합니다." });
    const room = { code: "solo" + s.id, members: [s], host: s, ready: new Set(), match: null, solo: e.id };
    rooms.set(room.code, room); s.room = room.code;
    startMatch(room);
  },

  in(s, m) {
    const mt = matchOf(s); if (!mt) return;
    const sign = v => (v > 0 ? 1 : v < 0 ? -1 : 0);
    const inp = mt.match.inputs[mt.slot];
    inp.mx = sign(+m.mx || 0); inp.mz = sign(+m.mz || 0); inp.g = m.g ? 1 : 0;
  },

  act(s, m) {
    const mt = matchOf(s); if (!mt) return;
    if (!["jab", "straight", "hook", "jump"].includes(m.a)) return;
    const q = mt.match.inputs[mt.slot].acts;
    if (q.length < 6) q.push(m.a);
  }
};
function matchOf(s) {
  const room = s.room && rooms.get(s.room);
  if (!room || !room.match) return null;
  const slot = room.match.slots.indexOf(s);
  return slot < 0 ? null : { match: room.match, slot };
}

/* ================= 경기 ================= */
const STAT_KEYS = ["hp", "toughness", "stamina", "strength", "speed"];
const pickStats = f => Object.fromEntries(STAT_KEYS.map(k => [k, f[k]]));

function startMatch(room) {
  const slots = [...room.members];
  // 스탯은 항상 DB에서 읽는다. 클라이언트가 보낸 값은 쓰지 않는다.
  const solo = room.solo && C.byId[room.solo];
  if (solo) slots.push({ bot: true, name: solo.name, id: null, ws: null });
  const stats = slots.map(s => s.bot ? { ...solo.stats } : sanitizeStats(db.getFighter(s.id)));
  const eq = slots.map(s => s.bot ? solo.equip : db.getEquip(s.id));             // 장착 기술도 항상 DB 에서 읽는다
  room.match = {
    slots, stats, eq, sim: new Sim(stats[0], stats[1], eq[0], eq[1]), brain: solo && C.newBrain(solo.id), phase: "intro", pt: 0, tick: 0, fightMs: 0, ended: false,
    inputs: [{ mx: 0, mz: 0, g: 0, acts: [] }, { mx: 0, mz: 0, g: 0, acts: [] }]
  };
  room.ready.clear();
  slots.forEach((s, i) => { if (!s.bot) sendS(s, matchStartMsg(room.match, i, room.solo)); });
  if (!room.solo) pushRoom(room);
  log("match start", slots.map(s => s.name).join(" vs "), room.code);
}
const matchStartMsg = (m, you, camp) => ({ t: "match_start", you, camp: camp || null, eq: m.eq, names: m.slots.map(s => s.name), stats: m.stats, ph: m.phase, pt: m.pt });

function stepMatch(room) {
  const m = room.match;
  if (!m || m.ended) return;
  if (m.slots.some(s => !s.bot && !s.ws)) return;                                  // 한쪽이 끊겨 있으면 시간을 멈추고 기다린다
  if (m.phase === "intro") {
    m.pt += CFG.DT;
    if (m.pt >= CFG.INTRO_SECONDS) { m.phase = "fight"; m.pt = 0; }
    for (const inp of m.inputs) inp.acts.length = 0;                     // 시작 전 입력은 버린다
  } else if (m.phase === "fight") {
    if (m.brain) m.inputs[1] = C.think(m.sim, 1, m.brain, CFG.DT);
    m.sim.step(CFG.DT, m.inputs); m.fightMs += CFG.DT * 1000;
    if (m.sim.over) m.phase = "ko";
  }
  m.tick++;
  if (m.phase === "ko" || m.tick % CFG.SNAP_EVERY === 0) {
    const str = JSON.stringify({ t: "snap", ph: m.phase, f: m.sim.f.map(encode), ev: m.sim.takeEvents() });
    for (const s of m.slots) if (!s.bot) send(s.ws, str);
  }
  if (m.phase === "ko") endMatch(room, { winner: m.sim.winner, reason: "KO" });
}

// 경기 종료: 결과를 DB에 저장하고 양쪽에 알린다. noRecord 이면 저장하지 않는다(무효 경기).
function endMatch(room, { winner, reason, noRecord }) {
  const m = room.match;
  if (!m || m.ended) return;
  m.ended = true; room.match = null;
  const [a, b] = m.slots, hp = m.sim.f.map(f => Math.max(0, Math.round(f.hp)));
  let camp = null;
  if (room.solo) {                                   // 캠페인 결과: 전적(PvP)에는 반영하지 않고 진행/기술만 저장
    const e = C.byId[room.solo];
    try { camp = { enemy: e.id, won: winner === 0, reward: winner === 0 ? db.campaignWin(a.id, e.id, e.skill) : null }; } catch (x) { log("campaign save failed", x); }
  } else if (!noRecord) {
    try {
      db.recordMatch({ p1: a.id, p2: b.id, winner: winner >= 0 ? m.slots[winner].id : null, reason, ms: Math.round(m.fightMs), hp });
    } catch (e) { log("recordMatch failed", e); }
  }
  const names = m.slots.map(s => s.name);
  m.slots.forEach((s, i) => !s.bot && sendS(s, {
    camp,
    t: "match_end", you: i, names, hp, reason, ms: Math.round(m.fightMs), noRecord: !!noRecord,
    winner: winner >= 0 ? names[winner] : null, loser: winner >= 0 ? names[1 - winner] : null,
    fighter: db.getFighter(s.id)
  }));
  room.ready.clear();
  if (room.solo) { rooms.delete(room.code); a.room = null; } else pushRoom(room);
  log("match end", names.join(" vs "), reason, winner >= 0 ? names[winner] : "draw");
}

/* ================= 주기 작업 ================= */
let last = process.hrtime.bigint(), acc = 0;
setInterval(() => {
  const now = process.hrtime.bigint();
  acc += Math.min(Number(now - last) / 1e9, 0.25); last = now;
  for (let n = 0; acc >= CFG.DT && n < 10; n++, acc -= CFG.DT)
    for (const room of rooms.values()) if (room.match) stepMatch(room);
}, 8);

setInterval(() => {                                                      // 1초마다: 끊긴 연결 정리
  const now = Date.now();
  for (const s of [...sessions.values()]) {
    if (s.ws || !s.offlineAt) continue;
    const room = s.room && rooms.get(s.room);
    if (room && room.match && now - s.offlineAt > CFG.GRACE_MS) {
      const i = room.match.slots.indexOf(s), other = room.match.slots[1 - i];
      if (other && other.ws) { s.notice = "연결이 끊겨 경기에서 패배 처리되었습니다."; endMatch(room, { winner: 1 - i, reason: "disconnect" }); }
      else endMatch(room, { winner: -1, reason: "disconnect", noRecord: true });   // 둘 다 끊김: 기록하지 않음
    }
    if (now - s.offlineAt > CFG.OFFLINE_KEEP_MS) destroySession(s);
  }
}, 1000);

setInterval(() => {                                                      // 30초마다: 죽은 연결 감지, 제한 기록 정리
  for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); }
  loginFails.sweep(); registers.sweep(); joinFails.sweep();
}, 30000);

/* ================= 시작 / 종료 ================= */
if (require.main === module) {
  httpServer.listen(PORT, () => log(`boxing-online listening on :${PORT} (data: ${DATA_DIR})`));
  const stop = () => { log("shutting down"); wss.close(); httpServer.close(); try { db.close(); } catch {} process.exit(0); };
  process.on("SIGINT", stop); process.on("SIGTERM", stop);
}
module.exports = { httpServer };

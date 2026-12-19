"use strict";
// 서버 통합 테스트: 실제 서버 프로세스를 띄우고 WebSocket 봇으로 전체 흐름을 검증한다.
//   npm test
const { spawn } = require("child_process");
const path = require("path");
const os = require("os");
const fs = require("fs");
const WebSocket = require("ws");
const Database = require("better-sqlite3");
const { Sim, CFG } = require("../server/sim");

const PORT = 3900 + Math.floor(Math.random() * 90);
const DATA = fs.mkdtempSync(path.join(os.tmpdir(), "boxing-test-"));
let server, pass = 0, fail = 0;

const sleep = ms => new Promise(r => setTimeout(r, ms));
function ok(cond, name, extra) {
  if (cond) { pass++; console.log("  ✓", name); } else { fail++; console.log("  ✗", name, extra !== undefined ? JSON.stringify(extra) : ""); }
}
function startServer() {
  server = spawn("node", [path.join(__dirname, "..", "server", "index.js")], { env: { ...process.env, PORT, DATA_DIR: DATA }, stdio: ["ignore", "pipe", "inherit"] });
  return new Promise(res => server.stdout.on("data", d => { if (String(d).includes("listening")) res(); }));
}
const stopServer = () => new Promise(res => { server.on("exit", res); server.kill("SIGTERM"); });

class Bot {
  constructor() { this.log = []; this.waiters = []; this.closed = false; }
  async connect() {
    this.ws = new WebSocket(`ws://127.0.0.1:${PORT}/ws`);
    this.ws.on("message", d => { const m = JSON.parse(d); this.log.push(m); this.waiters = this.waiters.filter(w => !w(m)); });
    this.ws.on("close", () => { this.closed = true; });
    await new Promise((r, j) => { this.ws.on("open", r); this.ws.on("error", j); });
    return this;
  }
  tx(o) { this.ws.send(JSON.stringify(o)); }
  wait(pred, ms = 5000) {
    const hit = this.log.find(pred); if (hit) return Promise.resolve(hit);
    return new Promise((res, rej) => {
      const t = setTimeout(() => rej(new Error("timeout waiting message")), ms);
      this.waiters.push(m => { if (pred(m)) { clearTimeout(t); res(m); return true; } return false; });
    });
  }
  async req(o, pred, ms) { const from = this.log.length; this.tx(o); const w = await this.waitAfter(from, pred, ms); return w; }
  waitAfter(from, pred, ms = 5000) {
    const hit = this.log.slice(from).find(pred); if (hit) return Promise.resolve(hit);
    return new Promise((res, rej) => {
      const t = setTimeout(() => rej(new Error("timeout")), ms);
      this.waiters.push(m => { if (pred(m)) { clearTimeout(t); res(m); return true; } return false; });
    });
  }
  mark() { return this.log.length; }
  close() { this.ws.close(); }
}
const isT = t => m => m.t === t;
async function login(name, pw) { const b = await new Bot().connect(); const r = await b.req({ t: "login", name, password: pw }, m => m.t === "auth_ok" || m.t === "auth_err"); return { b, r }; }

async function main() {
  console.log("전투 로직 단위 검증 (원본 수식)");
  {
    const sim = new Sim({ ...CFG.stats }, { ...CFG.stats });
    sim.f[0].x = 0; sim.f[0].z = 0.5; sim.f[1].x = 0; sim.f[1].z = -0.5;     // 사정거리 안
    const inp = [{ mx: 0, mz: 0, g: 0, acts: ["straight"] }, { mx: 0, mz: 0, g: 0, acts: [] }];
    for (let i = 0; i < 40; i++) sim.step(1 / 60, inp);
    ok(sim.f[1].hp === 90 && sim.f[0].stamina < 100, "스트레이트 피해 10 (힘10×1.0), 스태미나 20 소모", [sim.f[1].hp, sim.f[0].stamina]);
    const g = new Sim({ ...CFG.stats }, { ...CFG.stats }); g.f[0].z = 0.5; g.f[1].z = -0.5;
    const gi = [{ mx: 0, mz: 0, g: 0, acts: ["hook"] }, { mx: 0, mz: 0, g: 1, acts: [] }];
    for (let i = 0; i < 70; i++) g.step(1 / 60, gi);
    ok(g.f[1].hp === 100 - 4, "가드: 훅 피해 18 x (힘-맷집)/힘 = 4 (공격 피해에 비례)", g.f[1].hp);
    const gj = new Sim({ ...CFG.stats }, { ...CFG.stats }); gj.f[0].z = 0.5; gj.f[1].z = -0.5;
    const gji = [{ mx: 0, mz: 0, g: 0, acts: ["jab"] }, { mx: 0, mz: 0, g: 1, acts: [] }];
    for (let i = 0; i < 40; i++) gj.step(1 / 60, gji);
    ok(gj.f[1].hp === 100, "가드: 잽은 가드 피해 없음", gj.f[1].hp);
    const h = new Sim({ ...CFG.stats }, { ...CFG.stats }); h.f[0].z = 0.5; h.f[1].z = -0.5;
    const hi = [{ mx: 0, mz: 0, g: 0, acts: ["hook"] }, { mx: 0, mz: 0, g: 0, acts: [] }];
    for (let i = 0; i < 70; i++) h.step(1 / 60, hi);
    ok(h.f[1].hp === 82 && h.f[1].groggy === 0, "훅 피해 18 (힘10×1.8)", h.f[1].hp);
  }

  await startServer();
  console.log("\n인증 / 계정");
  const a0 = await new Bot().connect();
  const pre = await a0.req({ t: "create_room" }, m => m.t === "auth_err");
  ok(/로그인/.test(pre.msg), "로그인 전에는 게임 명령이 거부된다");
  for (const [n, p, why] of [["a", "password123", "너무 짧은 이름"], ["bad name!", "password123", "허용되지 않는 문자"], ["Alice", "short", "짧은 비밀번호"]]) {
    const r = await a0.req({ t: "register", name: n, password: p }, isT("auth_err"));
    ok(!!r.msg, "검증 실패: " + why);
  }
  const reg = await a0.req({ t: "register", name: "Alice", password: "password123" }, m => m.t === "auth_ok" || m.t === "auth_err");
  ok(reg.t === "auth_ok" && reg.fighter.hp === 100 && reg.fighter.toughness === 8 && reg.fighter.strength === 10, "파이터 생성, 기본 스탯 = 기존 CFG.stats", reg);
  const a1 = await new Bot().connect();
  const dup = await a1.req({ t: "register", name: "ALICE", password: "password123" }, isT("auth_err"));
  ok(/이미 사용/.test(dup.msg), "이름 중복 불가(대소문자 구분 없음)");
  a1.close();

  const raw = new Database(path.join(DATA, "boxing.db"), { readonly: true });
  const row = raw.prepare("SELECT pass_hash FROM users WHERE name='Alice'").get();
  ok(row.pass_hash.startsWith("scrypt$") && !row.pass_hash.includes("password123"), "DB에는 scrypt 해시만 저장(원문 없음)");
  raw.close();

  console.log("\n로그인 / 시도 제한");
  const lb = await new Bot().connect();
  let last;
  for (let i = 0; i < 5; i++) last = await lb.req({ t: "login", name: "Alice", password: "wrongpass" + i }, isT("auth_err"));
  ok(/올바르지 않/.test(last.msg), "비밀번호 오류 메시지");
  const locked = await lb.req({ t: "login", name: "Alice", password: "password123" }, isT("auth_err"));
  ok(/너무 많/.test(locked.msg), "5회 실패 후에는 올바른 비밀번호도 잠시 차단");
  lb.close();

  console.log("\n방 / 로비");
  // 로그인 제한 때문에 Alice 는 이미 로그인된 a0 를 사용
  const rcreate = await a0.req({ t: "create_room" }, isT("room"));
  const code = rcreate.room.code;
  ok(/^[A-Z2-9]{6}$/.test(code) && rcreate.room.players.length === 1 && rcreate.room.players[0].host, "방 생성: 6자리 코드, 방장");
  const bReg = await new Bot().connect();
  await bReg.req({ t: "register", name: "밥복서", password: "password456" }, isT("auth_ok"));
  const bad = await bReg.req({ t: "join_room", code: "ZZZZZZ" }, isT("err"));
  ok(/존재하지 않/.test(bad.msg), "없는 방 코드 거부");
  const join = await bReg.req({ t: "join_room", code: code.toLowerCase() }, m => m.t === "room" && m.room && m.room.players.length === 2);
  ok(join.room.players.length === 2, "코드로 참가(소문자 입력 허용)");
  const cBot = await new Bot().connect();
  await cBot.req({ t: "register", name: "Carol", password: "password789" }, isT("auth_ok"));
  const full = await cBot.req({ t: "join_room", code }, isT("err"));
  ok(/가득/.test(full.msg), "3번째 입장 거부(최대 2명)");
  const nostart = await a0.req({ t: "start" }, isT("err"));
  ok(/준비/.test(nostart.msg), "준비 전에는 시작 불가");
  const gstart = await bReg.req({ t: "start" }, isT("err"));
  ok(/방장/.test(gstart.msg), "방장이 아니면 시작 불가");

  // 한 방에서 한 번에 KO 되도록 Alice 의 힘을 DB 에서 직접 올린다(서버가 DB 스탯을 쓰는지도 함께 검증)
  const w = new Database(path.join(DATA, "boxing.db")); w.prepare("UPDATE fighters SET strength=200 WHERE user_id=(SELECT id FROM users WHERE name='Alice')").run(); w.close();

  a0.tx({ t: "ready", ready: true }); bReg.tx({ t: "ready", ready: true });
  await a0.wait(m => m.t === "room" && m.room && m.room.players.every(p => p.ready));
  console.log("\n실시간 경기");
  const ms0 = a0.mark(), ms1 = bReg.mark();
  a0.tx({ t: "start" });
  const st0 = await a0.waitAfter(ms0, isT("match_start")), st1 = await bReg.waitAfter(ms1, isT("match_start"));
  ok(st0.you === 0 && st1.you === 1 && st0.stats[0].strength === 200 && st0.stats[1].strength === 10, "match_start: DB 스탯 반영", [st0.you, st0.stats]);
  const s1 = await a0.waitAfter(ms0, isT("snap"));
  ok(s1.f.length === 2 && s1.f[0].length === 17, "스냅샷 수신");
  // 클라이언트가 조작한 스탯/피해량 필드는 무시된다
  a0.tx({ t: "act", a: "jab", dmg: 9999, stats: { strength: 9999 } });
  await sleep(200);
  ok(!a0.log.some(m => m.t === "snap" && m.ph === "fight" && m.f[1][4] < 100), "경기 시작 전 입력/위조 필드 무시");
  await a0.wait(m => m.t === "snap" && m.ph === "fight", 8000);
  ok(true, "인트로 4.5초 후 전투 시작");
  // 전진 → 사정거리 진입
  const posOf = (bot, idx) => { const s = [...bot.log].reverse().find(m => m.t === "snap"); return s.f[idx]; };
  const z0 = posOf(a0, 0)[1];
  a0.tx({ t: "in", mx: 0, mz: 1, g: 0 });
  await sleep(900);
  const z1 = posOf(a0, 0)[1];
  ok(z1 < z0 - 1.0, "이동이 양쪽 스냅샷에 반영", [z0, z1]);
  a0.tx({ t: "in", mx: 0, mz: 0, g: 0 });
  const dist = () => Math.hypot(posOf(a0, 0)[0] - posOf(a0, 1)[0], posOf(a0, 0)[1] - posOf(a0, 1)[1]);
  ok(dist() < 1.8 && dist() >= 0.9 - 0.01, "상대와 최소 거리 유지, 사정거리 내", dist());
  const em = a0.mark(), em2 = bReg.mark();
  a0.tx({ t: "act", a: "jab" });
  const hit = await bReg.waitAfter(em2, m => m.t === "snap" && m.ev.some(e => e.k === "hit"));
  ok(hit.ev.some(e => e.k === "hit" && e.d === 1 && e.dm === 120), "서버가 피해량 계산 (힘200×0.6=120)", hit.ev);
  const koSnap = await bReg.waitAfter(em2, m => m.t === "snap" && m.ph === "ko");
  ok(koSnap.f[1][4] === 0, "HP 0 → KO 스냅샷");
  const end0 = await a0.wait(isT("match_end")), end1 = await bReg.wait(isT("match_end"));
  ok(end0.winner === "Alice" && end0.loser === "밥복서" && end0.reason === "KO", "경기 종료: 승자/패자/결과", end0);
  ok(end0.fighter.wins === 1 && end1.fighter.losses === 1 && end0.fighter.kos === 1, "전적 저장 (승1/KO1, 패1)", [end0.fighter, end1.fighter]);

  console.log("\n끊김 / 재접속 / 영구 저장");
  const room2 = await a0.waitAfter(ms0, m => m.t === "room" && m.room && !m.room.inMatch && m.room.players.length === 2 && m.room.players.every(p => !p.ready) && a0.log.indexOf(m) > a0.log.findIndex(x => x.t === "match_end"));
  ok(room2.room.players.length === 2, "경기 후 방으로 복귀, 준비 상태 초기화");
  bReg.tx({ t: "ready", ready: true }); a0.tx({ t: "ready", ready: true });
  await a0.waitAfter(a0.mark() - 1, m => m.t === "room" && m.room && m.room.players.length === 2 && m.room.players.every(p => p.ready));
  const mk = a0.mark(), mk2 = bReg.mark();
  a0.tx({ t: "start" });
  await bReg.waitAfter(mk2, isT("match_start"));
  const token = [...bReg.log].reverse().find(m => m.t === "auth_ok").token;
  bReg.ws.terminate();                                                 // 갑작스러운 끊김
  const opp = await a0.waitAfter(mk, m => m.t === "opp" && m.online === false);
  ok(opp.grace > 0, "상대 연결 끊김 알림");
  const b2 = await new Bot().connect();
  const rs = await b2.req({ t: "resume", token }, m => m.t === "auth_ok" || m.t === "auth_err");
  ok(rs.t === "auth_ok", "토큰으로 재접속");
  const back = await b2.wait(isT("match_start"));
  ok(back.you === 1, "재접속 시 진행 중인 경기로 복귀");
  await a0.waitAfter(mk, m => m.t === "opp" && m.online === true);
  ok(true, "상대에게 재접속 알림");
  const mk3 = a0.mark();
  b2.tx({ t: "leave_room" });
  const ff = await a0.waitAfter(mk3, isT("match_end"));
  ok(ff.winner === "Alice" && ff.reason === "forfeit", "경기 중 나가기 = 기권패");
  const tok2 = await new Bot().connect();
  const bad2 = await tok2.req({ t: "resume", token: "0".repeat(64) }, isT("auth_err"));
  ok(bad2.expired, "잘못된 토큰 거부");

  const kickBot = await new Bot().connect();
  const kicked = a0.wait(isT("kicked"));
  // Alice 는 로그인 제한에 걸려 있으므로 다른 계정으로 세션 교체 검증
  const c2 = await new Bot().connect();
  const k1 = await c2.req({ t: "login", name: "Carol", password: "password789" }, isT("auth_ok"));
  const kick = cBot.wait(isT("kicked"));
  ok(k1.fighter.name === "Carol", "다른 컴퓨터에서 같은 계정 로그인 → 기존 파이터 데이터 로드");
  await kick; ok(true, "같은 계정의 기존 연결은 종료");
  kicked.catch(() => {});

  console.log("\n서버 재시작 후 데이터 보존");
  for (const b of [a0, b2, c2, kickBot, tok2, bReg, cBot]) try { b.ws.terminate(); } catch {}
  await stopServer(); await startServer();
  const re = await login("밥복서", "password456");
  ok(re.r.t === "auth_ok" && re.r.fighter.losses === 2 && re.r.fighter.history[0].reason === "forfeit" && re.r.fighter.history[1].reason === "KO", "재시작 후 로그인, 전적·최근 경기 유지", re.r.fighter);
  re.b.close();
  await stopServer();
  console.log(`\n결과: ${pass} 통과, ${fail} 실패`);
  fs.rmSync(DATA, { recursive: true, force: true });
  process.exit(fail ? 1 : 0);
}
main().catch(e => { console.error(e); try { server.kill(); } catch {} process.exit(1); });

"use strict";
// 서버 통합 테스트: 실제 서버 프로세스를 띄우고 WebSocket 봇으로 전체 흐름을 검증한다.
//   npm test
const { spawn } = require("child_process");
const path = require("path");
const os = require("os");
const fs = require("fs");
const WebSocket = require("ws");
const Database = require("better-sqlite3");
const { Sim, CFG } = require("./sim");

const PORT = 3900 + Math.floor(Math.random() * 90);
const DATA = fs.mkdtempSync(path.join(os.tmpdir(), "boxing-test-"));
let server, pass = 0, fail = 0;

const sleep = ms => new Promise(r => setTimeout(r, ms));
function ok(cond, name, extra) {
  if (cond) { pass++; console.log("  ✓", name); } else { fail++; console.log("  ✗", name, extra !== undefined ? JSON.stringify(extra) : ""); }
}
function startServer() {
  server = spawn("node", [path.join(__dirname, "index.js")], { env: { ...process.env, PORT, DATA_DIR: DATA, SINGLE_MIN_MS: "300" }, stdio: ["ignore", "pipe", "inherit"] });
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

  console.log("\n기술 단위 검증 (슬롯 대체, 스태미나, 준비 모션 슈퍼아머)");
  {
    const sim = new Sim({ ...CFG.stats }, { ...CFG.stats }, { hook: "nuke" }, {});
    ok(sim.f[0].attackFor("hook") === "nuke" && sim.f[0].attackFor("jab") === "jab" && sim.f[1].attackFor("hook") === "hook", "장착한 슬롯만 기술로 대체된다 (잽/스트레이트는 그대로)");
    ok(sim.f[0].costOf("nuke") === sim.f[0].costOf("hook") && sim.f[0].damageOf("nuke") === 30, "핵주먹: 스태미나 소모 = 훅, 피해 = 힘 x3.0", [sim.f[0].costOf("nuke"), sim.f[0].damageOf("nuke")]);
    const mk = () => { const g = new Sim({ ...CFG.stats }, { ...CFG.stats }, { hook: "nuke" }, {}); g.f[0].z = 0.5; g.f[1].z = -0.5; return g; };
    const idle = { mx: 0, mz: 0, g: 0, acts: [] };
    // 준비 모션 중(0.45초 이전) 피격: 공격이 유지되어 그대로 들어간다
    let g = mk(); g.step(1 / 60, [{ ...idle, acts: ["hook"] }, { ...idle }]);
    for (let i = 0; i < 6; i++) g.step(1 / 60, [{ ...idle }, { ...idle }]);
    g.f[1].startAttack("jab");                                  // 0.1초 시점에 상대가 잽
    for (let i = 0; i < 70; i++) g.step(1 / 60, [{ ...idle }, { ...idle }]);
    ok(g.f[0].hp === 94 && g.f[1].hp === 70, "준비 모션 중 잽에 맞아도 핵주먹이 이어져 적중 (잽 6 / 핵주먹 30)", [g.f[0].hp, g.f[1].hp]);
    // 준비가 끝난 뒤(0.45~0.60초) 피격: 평소처럼 취소
    g = mk(); g.step(1 / 60, [{ ...idle, acts: ["hook"] }, { ...idle }]);
    for (let i = 0; i < 21; i++) g.step(1 / 60, [{ ...idle }, { ...idle }]);
    g.f[1].startAttack("jab");
    for (let i = 0; i < 70; i++) g.step(1 / 60, [{ ...idle }, { ...idle }]);
    ok(g.f[1].hp === 100 && g.f[0].hp === 94, "준비가 끝난 뒤 맞으면 공격이 취소된다", [g.f[0].hp, g.f[1].hp]);
  }


  console.log("\n드리블(호난도): 돌진 + 연속 펀치 단위 검증");
  {
    const idle = { mx: 0, mz: 0, g: 0, acts: [] };
    const mk = () => new Sim({ ...CFG.stats }, { ...CFG.stats }, { straight: "dribble" }, {});    // 거리 2.6 에서 시작 (돌진 거리)
    const run = (g, steps, i0 = () => idle, i1 = () => idle, each) => {
      for (let i = 0; i < steps; i++) { g.step(1 / 60, [i0(i), i1(i)]); if (each) each(g, i); }
    };
    const A = CFG.attacks.dribble;
    ok(A && A.rush && A.punches.n === 4 && mk().f[0].attackFor("straight") === "dribble" && mk().f[0].attackFor("jab") === "jab", "드리블은 스트레이트 슬롯에만 장착된다 (잽/훅은 그대로)");
    ok(mk().f[0].costOf("dribble") === mk().f[0].costOf("straight"), "스태미나 소모 = 스트레이트와 같다", mk().f[0].costOf("dribble"));

    // ① 상대가 계속 가드해도: 돌진 충돌은 가드를 무시, 연속 펀치는 가드 가능
    let g = mk(), ev = [];
    run(g, 260, i => (i === 0 ? { ...idle, acts: ["straight"] } : idle), () => ({ ...idle, g: 1 }), g2 => ev.push(...g2.takeEvents()));
    const hits = ev.filter(e => e.k === "hit");
    const rush = hits.filter(e => e.sb === 1), pun = hits.filter(e => e.sb === 2);
    ok(rush.length === 1 && rush[0].g === 0 && rush[0].dm === 7, "돌진 충돌: 가드 중인 상대에게도 그대로 들어간다 (가드 무시, 피해 7)", rush);
    ok(pun.length === 4 && pun.every(e => e.g === 1 && e.dm === 1), "연속 펀치 4회: 각각 따로 판정되고 가드로 막힌다 (가드 피해 1)", pun);
    ok(g.f[1].hp === 100 - 7 - 4, "가드한 상대의 체력 = 100 - 충돌 7 - 가드 펀치 4", g.f[1].hp);
    ok(ev.findIndex(e => e.sb === 1) < ev.findIndex(e => e.sb === 2), "충돌 판정이 먼저, 이어서 펀치 판정 (판정이 분리되어 있다)");

    // ② 가드하지 않으면 전부 들어간다 (충돌 7 + 펀치 5 x 4)
    g = mk(); ev = [];
    run(g, 260, i => (i === 0 ? { ...idle, acts: ["straight"] } : idle), () => idle, g2 => ev.push(...g2.takeEvents()));
    ok(g.f[1].hp === 100 - 7 - 20 && ev.filter(e => e.k === "hit" && e.sb === 2 && e.g === 0).length === 4, "가드하지 않으면 충돌 7 + 펀치 5x4 = 27", g.f[1].hp);

    // ③ 돌진: 직선 이동, 방향 고정, 붙으면 거리 stop 근처에서 멈춘다
    g = mk(); const z0 = g.f[0].z; let dir0 = null;
    run(g, 45, i => (i === 0 ? { ...idle, acts: ["straight"] } : { ...idle, mx: 1, mz: 1 }), () => idle, g2 => { if (g2.f[0].attack && g2.f[0].attack.dir && !dir0) dir0 = [...g2.f[0].attack.dir]; });
    ok(dir0 && Math.abs(dir0[1] + 1) < 1e-6 && Math.abs(g.f[0].x) < 1e-6, "돌진 방향은 시작할 때 고정되고, 도중의 이동 입력은 무시된다", [dir0, g.f[0].x]);
    ok(g.f[0].z < z0 - 1 && Math.hypot(g.f[0].x - g.f[1].x, g.f[0].z - g.f[1].z) < 1.2, "돌진으로 상대 앞까지 붙는다", [z0, g.f[0].z]);
    ok(g.f[0].z > g.f[1].z + CFG.minDistance - 1e-6, "상대를 통과하지 않는다 (최소 거리 유지)");

    // ③-2 끌고 가기: 돌진 충돌 뒤 상대를 붙잡아 링 끝까지 끌고 간다 (충돌 판정은 1회, 끌려가는 동안은 움직일 수 없다)
    g = mk(); ev = []; let draggedStun = 0;
    run(g, 60, i => (i === 0 ? { ...idle, acts: ["straight"] } : idle), () => (g.f[0].attack && g.f[0].attack.grab && !g.f[0].attack.rushDone ? { ...idle, mx: -1, mz: -1 } : idle), (g2, i) => { ev.push(...g2.takeEvents()); if (g2.f[0].attack && g2.f[0].attack.grab && g2.f[1].stun > 0) draggedStun++; });
    ok(g.f[1].z < -3.1 && g.f[1].z >= -CFG.ring - 1e-9 && Math.abs(g.f[1].x) < 1e-6, "충돌한 상대를 돌진 방향으로 링 끝까지 끌고 간다", [g.f[1].x, g.f[1].z]);
    ok((gap => gap >= CFG.minDistance - 1e-6 && gap <= 1.06)(Math.hypot(g.f[0].x - g.f[1].x, g.f[0].z - g.f[1].z)) && ev.filter(e => e.sb === 1).length === 1, "끌고 가는 동안 간격이 유지되고 돌진 충돌 판정은 1회뿐", [ev.filter(e => e.sb === 1).length]);
    ok(draggedStun > 5, "끌려가는 동안 상대는 자기 이동 입력으로 빠져나올 수 없다", draggedStun);
    g = mk(); g.f[1].z = -2.0; g.f[0].z = 0; run(g, 40, i => (i === 0 ? { ...idle, acts: ["straight"] } : idle), () => idle);
    ok(g.f[1].z >= -CFG.ring - 1e-9 && g.f[0].z > g.f[1].z, "링 밖으로 끌고 나가지 않는다");

    // ④ 돌진이 빗나가면 (상대가 멀리 있음) 펀치는 사거리 밖이라 허공을 친다
    g = mk(); g.f[0].z = 3.1; g.f[1].z = -3.1; ev = [];
    run(g, 200, i => (i === 0 ? { ...idle, acts: ["straight"] } : idle), () => idle, g2 => ev.push(...g2.takeEvents()));
    ok(g.f[1].hp === 100 && g.f[0].z > g.f[1].z + 1.8, "멀리 떨어져 있으면 돌진도 펀치도 닿지 않는다", [g.f[1].hp, g.f[0].z, g.f[1].z]);

    // ⑤ 후딜레이: 연타가 끝난 뒤에도 공격 상태가 유지되어 아무것도 못 한다 → 그 사이 반격이 들어간다
    g = mk(); let tEnd = -1, noActAt = null;
    run(g, 200, i => (i === 0 ? { ...idle, acts: ["straight"] } : (i === 100 ? { ...idle, acts: ["jab", "guard"] } : { ...idle, g: i > 90 ? 1 : 0 })), () => idle, (g2, i) => {
      const a = g2.f[0].attack;
      if (a && a.pn === 4 && tEnd < 0) tEnd = a.t;
      if (i === 100) noActAt = { atk: !!g2.f[0].attack, guard: g2.f[0].guard, t: g2.f[0].attack && g2.f[0].attack.t };
    });
    const P = A.punches;
    ok(tEnd >= P.at + 3 * P.gap && tEnd < P.at + 4 * P.gap + 0.05 && noActAt.atk && noActAt.guard === false, "연타가 끝난 뒤에도 공격 상태가 유지되고 가드할 수 없다 (후딜레이)", { tEnd, noActAt });
    // 후딜레이 동안 아무 입력도 안 먹는다 + 정확한 길이
    g = mk(); let ended = -1, endedT = 0; const times = [];
    run(g, 400, i => (i === 0 ? { ...idle, acts: ["straight"] } : { ...idle, acts: i % 7 === 0 ? ["jab", "hook", "straight"] : [] }), () => idle, (g2, i) => {
      if (!g2.f[0].attack && ended < 0 && i > 5) { ended = i; endedT = g2.clock; }
    });
    ok(ended > 0 && endedT >= 2.05 && endedT <= 2.3, "후딜레이 동안의 다른 입력은 무시되고, 전체 길이 약 2초 뒤 끝난다", { ended, endedT });
    // 반격: 후딜레이 중 맞으면 정상적으로 맞는다
    g = mk(); ev = [];
    run(g, 260, i => (i === 0 ? { ...idle, acts: ["straight"] } : idle), (i => i === 125 ? { ...idle, acts: ["jab"] } : idle), g2 => ev.push(...g2.takeEvents()));
    ok(ev.some(e => e.k === "hit" && e.ty === 1 && e.d === 0 && e.g === 0), "후딜레이 중에는 상대의 반격이 들어간다", ev.filter(e => e.ty === 1));

    // ⑥ 준비 동작(0.3초)은 슈퍼아머: 맞아도 돌진이 이어진다. 돌진이 시작된 뒤에 맞으면 취소된다
    const jabHit = (g, t) => { g.f[0].attack = { type: "dribble", t, done: false, chain: false }; g.f[1].z = -0.5; g.f[0].z = 0.5; g.resolveHit(g.f[1], g.f[0], { type: "jab", t: 0.14, chain: false }); };
    g = mk(); jabHit(g, 0.1);
    ok(g.f[0].hp === 94 && !!g.f[0].attack && g.f[0].attack.type === "dribble", "준비 동작 중에는 맞아도 취소되지 않는다 (슈퍼아머)", [g.f[0].hp, g.f[0].attack]);
    g = mk(); jabHit(g, 0.4);
    ok(g.f[0].hp === 94 && !g.f[0].attack, "돌진이 시작된 뒤 맞으면 공격이 취소된다", [g.f[0].hp, g.f[0].attack]);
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

  console.log("\n기술 시스템: 적 처치 보상 / 장착");
  {
  const dora = await new Bot().connect(), evan = await new Bot().connect();
  const dReg = await dora.req({ t: "register", name: "Dora", password: "password111" }, isT("auth_ok"));
  await evan.req({ t: "register", name: "Evan", password: "password222" }, isT("auth_ok"));
  ok(dReg.catalog && dReg.catalog.skills.nuke && dReg.catalog.types.join() === ",jab,straight,hook,nuke,lightening,dribble", "로그인 시 기술 데이터(catalog) 수신", dReg.catalog && dReg.catalog.types);
  ok(dReg.fighter.skills && dReg.fighter.skills.owned.length === 0 && Object.keys(dReg.fighter.skills.equipped).length === 0, "처음에는 획득 기술도 장착도 없음", dReg.fighter.skills);
  const isClear = m => m.t === "clear_ok" || m.t === "err";
  const clearOf = async (bot, enemy, wait = 450) => { bot.tx({ t: "single_start", enemy }); await sleep(wait); return bot.req({ t: "clear", enemy }, isClear); };
  const noTicket = await dora.req({ t: "clear", enemy: "chulsu" }, isClear);
  ok(noTicket.t === "err", "경기 시작 기록 없이 처치를 알리면 거부", noTicket);
  dora.tx({ t: "single_start", enemy: "chulsu" });
  const tooSoon = await dora.req({ t: "clear", enemy: "chulsu" }, isClear);
  ok(tooSoon.t === "err", "경기 시작 직후(최소 경기 시간 전)의 처치 기록은 거부", tooSoon);
  const skip = await clearOf(dora, "matason");
  ok(skip.t === "err" && /이전 상대/.test(skip.msg), "앞 상대(김철수)를 쓰러뜨리기 전에는 마태손 처치를 인정하지 않음", skip);
  const c1 = await clearOf(dora, "chulsu");
  ok(c1.t === "clear_ok" && c1.first && c1.reward === null && c1.fighter.skills.owned.length === 0, "① 김철수 처치: 고유 기술 없음, 처치 기록만 저장", c1);
  const c2 = await clearOf(dora, "matason");
  ok(c2.t === "clear_ok" && c2.first && c2.reward === "nuke" && c2.fighter.skills.owned.join() === "nuke", "① 마태손을 처음 처치하면 핵주먹 지급", c2);
  const c3 = await clearOf(dora, "matason");
  ok(c3.t === "clear_ok" && !c3.first && c3.reward === null && c3.fighter.skills.owned.length === 1, "② 다시 처치해도 중복 지급되지 않음", c3);
  const bogus = await evan.req({ t: "equip", skill: "nuke" }, m => m.t === "fighter" || m.t === "err");
  ok(bogus.t === "err" && /획득하지 않은/.test(bogus.msg), "③ 획득하지 않은 기술은 장착할 수 없다", bogus);
  const fake = await evan.req({ t: "equip", skill: "no_such_skill" }, m => m.t === "fighter" || m.t === "err");
  ok(fake.t === "err", "존재하지 않는 기술 장착 거부", fake);
  const eq = await dora.req({ t: "equip", skill: "nuke" }, isT("fighter"));
  ok(eq.fighter.skills.equipped.hook === "nuke", "③ 획득한 기술 장착 → 훅 슬롯", eq.fighter.skills);
  const un = await dora.req({ t: "unequip", slot: "hook" }, isT("fighter"));
  ok(Object.keys(un.fighter.skills.equipped).length === 0 && un.fighter.skills.owned.length === 1, "③ 해제해도 기술은 보유", un.fighter.skills);
  await dora.req({ t: "equip", skill: "nuke" }, isT("fighter"));

  console.log("\n기술 시스템: 멀티플레이에서 사용");
  const rc = await dora.req({ t: "create_room" }, isT("room"));
  await evan.req({ t: "join_room", code: rc.room.code }, m => m.t === "room" && m.room && m.room.players.length === 2);
  dora.tx({ t: "ready", ready: true }); evan.tx({ t: "ready", ready: true });
  await dora.wait(m => m.t === "room" && m.room && m.room.players.length === 2 && m.room.players.every(p => p.ready));
  const d0 = dora.mark(), e0 = evan.mark();
  dora.tx({ t: "start" });
  const sd = await dora.waitAfter(d0, isT("match_start")), se = await evan.waitAfter(e0, isT("match_start"));
  ok(sd.loadouts[0].hook === "nuke" && Object.keys(sd.loadouts[1]).length === 0 && se.loadouts[0].hook === "nuke", "⑤ 서버가 검증한 장착 기술이 양쪽에 전달 (싱글에서 얻은 핵주먹)", sd.loadouts);
  const eqIn = await dora.req({ t: "equip", skill: "nuke" }, m => m.t === "fighter" || m.t === "err");
  ok(eqIn.t === "err" && /경기 중/.test(eqIn.msg), "경기 중에는 장착을 바꿀 수 없다");
  await dora.wait(m => m.t === "snap" && m.ph === "fight", 9000);
  dora.tx({ t: "in", mx: 0, mz: 1, g: 0 }); await sleep(1000); dora.tx({ t: "in", mx: 0, mz: 0, g: 0 }); await sleep(100);
  const lastSnap = bot => [...bot.log].reverse().find(m => m.t === "snap");
  evan.tx({ t: "act", a: "nuke" });                                  // 획득하지 않은 기술을 클라이언트가 직접 요청
  await sleep(250);
  ok(lastSnap(evan).f[1][6] === 0 && lastSnap(evan).f[0][4] === 100, "⑤ 클라이언트가 기술 id 를 직접 보내도 무시된다 (슬롯 이름만 인정)");
  const em0 = evan.mark(), dm0 = dora.mark();
  dora.tx({ t: "act", a: "hook" });                                  // 슬롯(L=훅)만 보낸다 → 서버가 장착 기술(핵주먹)로 판정
  const seen = await evan.waitAfter(em0, m => m.t === "snap" && m.f[0][6] === 4);
  ok(seen.f[0][6] === 4 && seen.f[0][5] >= 62 && seen.f[0][5] <= 65, "⑥ 상대 화면 스냅샷에 핵주먹(공격 번호 4)이 실려 오고, 스태미나 소모는 훅과 같다(36)", [seen.f[0][6], seen.f[0][5]]);
  await sleep(150); evan.tx({ t: "act", a: "jab" });                  // 준비 모션 중에 상대가 잽으로 때린다
  const hit = await evan.waitAfter(em0, m => m.t === "snap" && m.ev.some(e => e.k === "hit" && e.ty === 4), 4000);
  const jabHit = dora.log.slice(dm0).find(m => m.t === "snap" && m.ev.some(e => e.k === "hit" && e.ty === 1 && e.d === 0));
  const nukeEv = hit.ev.find(e => e.k === "hit" && e.ty === 4);
  ok(!!jabHit && nukeEv.d === 1 && nukeEv.dm === 30 && nukeEv.g === 0, "⑤⑥ 준비 모션 중 맞아도 유지되어 핵주먹 적중 (피해 30, 공격 번호 4)", nukeEv);
  await sleep(2500);
  evan.tx({ t: "in", mx: 0, mz: 1, g: 0 }); await sleep(700); evan.tx({ t: "in", mx: 0, mz: 0, g: 0 }); await sleep(100);
  const hm0 = dora.mark(); evan.tx({ t: "act", a: "hook" });
  const hk = await dora.waitAfter(hm0, m => m.t === "snap" && m.ev.some(e => e.k === "hit" && e.ty === 3), 4000);
  ok(hk.ev.some(e => e.k === "hit" && e.ty === 3 && e.dm === 18 && e.d === 0), "⑦ 기술이 없는 상대의 훅은 기존 그대로 (피해 18)");
  evan.tx({ t: "leave_room" });
  await dora.wait(isT("match_end"));
  for (const b of [dora, evan]) b.ws.terminate();

  console.log("\n드리블(호난도): 보상 획득과 멀티플레이");
  {
    const fio = await new Bot().connect(), gus = await new Bot().connect();
    await fio.req({ t: "register", name: "Fio", password: "password333" }, isT("auth_ok"));
    await gus.req({ t: "register", name: "Gus", password: "password444" }, isT("auth_ok"));
    const isClear2 = m => m.t === "clear_ok" || m.t === "err";
    const clr = async (bot, enemy) => { bot.tx({ t: "single_start", enemy }); await sleep(450); return bot.req({ t: "clear", enemy }, isClear2); };
    const early = await clr(fio, "hoandou");
    ok(early.t === "err", "앞 상대(마태손·우산봉)를 이기기 전에는 호난도 처치를 인정하지 않는다", early);
    for (const id of ["chulsu", "matason", "usanbong"]) await clr(fio, id);
    const h1 = await clr(fio, "hoandou");
    ok(h1.t === "clear_ok" && h1.first && h1.reward === "dribble" && h1.fighter.skills.owned.includes("dribble"), "호난도를 처음 처치하면 드리블 지급", h1);
    const h2 = await clr(fio, "hoandou");
    ok(h2.t === "clear_ok" && !h2.first && h2.reward === null && h2.fighter.skills.owned.filter(x => x === "dribble").length === 1, "다시 처치해도 중복 지급 없음", h2);
    const eqd = await fio.req({ t: "equip", skill: "dribble" }, isT("fighter"));
    ok(eqd.fighter.skills.equipped.straight === "dribble" && !eqd.fighter.skills.equipped.hook, "드리블은 스트레이트 슬롯에 장착된다", eqd.fighter.skills);

    const rc2 = await fio.req({ t: "create_room" }, isT("room"));
    await gus.req({ t: "join_room", code: rc2.room.code }, m => m.t === "room" && m.room && m.room.players.length === 2);
    fio.tx({ t: "ready", ready: true }); gus.tx({ t: "ready", ready: true });
    await fio.wait(m => m.t === "room" && m.room && m.room.players.length === 2 && m.room.players.every(p => p.ready));
    const f0 = fio.mark(), g0 = gus.mark();
    fio.tx({ t: "start" });
    const sf = await fio.waitAfter(f0, isT("match_start")); await gus.waitAfter(g0, isT("match_start"));
    ok(sf.loadouts[0].straight === "dribble", "멀티플레이: 서버가 검증한 장착 기술(드리블)이 경기에 전달된다", sf.loadouts);
    await fio.wait(m => m.t === "snap" && m.ph === "fight", 9000);
    gus.tx({ t: "in", mx: 0, mz: 0, g: 1 });                           // 상대는 계속 가드
    gus.tx({ t: "act", a: "dribble" });                                // 클라이언트가 기술 id 를 직접 보내도 무시
    await sleep(300);
    const sn = [...gus.log].reverse().find(m => m.t === "snap");
    ok(sn.f[1][6] === 0, "기술 id 를 직접 보내는 요청은 무시된다");
    const gm0 = gus.mark();
    fio.tx({ t: "act", a: "straight" });                               // 슬롯(K)만 보낸다 → 서버가 드리블로 판정
    const seen2 = await gus.waitAfter(gm0, m => m.t === "snap" && m.f[0][6] === 6, 3000);
    ok(seen2.f[0][6] === 6, "상대(Gus)의 화면 스냅샷에 드리블(공격 번호 6)과 진행 시간이 실려 온다", seen2.f[0].slice(6, 8));
    await sleep(2600);
    const evs = gus.log.slice(gm0).filter(m => m.t === "snap").flatMap(m => m.ev).filter(e => e.k === "hit");
    const r1 = evs.filter(e => e.sb === 1), p2 = evs.filter(e => e.sb === 2);
    ok(r1.length === 1 && r1[0].g === 0 && r1[0].dm === 7, "멀티: 돌진은 가드 중인 상대에게도 들어간다", r1);
    ok(p2.length === 4 && p2.every(e => e.g === 1 && e.dm === 1), "멀티: 연속 펀치 4회는 가드로 막힌다", p2);
    const last = [...gus.log].reverse().find(m => m.t === "snap");
    ok(last.f[0][6] === 0 && last.f[1][4] === 89, "후딜레이가 끝나면 원래 상태로 돌아온다 (Gus 체력 89 = 100 - 충돌 7 - 가드 펀치 4)", [last.f[0][6], last.f[1][4]]);
    fio.tx({ t: "leave_room" }); await gus.wait(isT("match_end"));
    for (const b of [fio, gus]) b.ws.terminate();
  }

  }

  console.log("\n서버 재시작 후 데이터 보존");
  for (const b of [a0, b2, c2, kickBot, tok2, bReg, cBot]) try { b.ws.terminate(); } catch {}
  await stopServer(); await startServer();
  const re = await login("밥복서", "password456");
  ok(re.r.t === "auth_ok" && re.r.fighter.losses === 2 && re.r.fighter.history[0].reason === "forfeit" && re.r.fighter.history[1].reason === "KO", "재시작 후 로그인, 전적·최근 경기 유지", re.r.fighter);
  re.b.close();
  const dRe = await login("Dora", "password111");
  const ds = dRe.r.fighter.skills;
  ok(dRe.r.t === "auth_ok" && ds.owned.join() === "nuke" && ds.equipped.hook === "nuke" && ds.clears.join() === "chulsu,matason", "④ 재시작 후 재접속해도 획득한 기술·장착 상태·처치 기록 유지", ds);
  ok(dRe.r.fighter.wins === 1 && dRe.r.fighter.losses === 0 && dRe.r.fighter.history[0].reason === "forfeit", "⑦ 기존 전적/스탯은 그대로 (기권승 기록 포함)", dRe.r.fighter);
  dRe.b.close();
  await stopServer();
  console.log(`\n결과: ${pass} 통과, ${fail} 실패`);
  fs.rmSync(DATA, { recursive: true, force: true });
  process.exit(fail ? 1 : 0);
}
main().catch(e => { console.error(e); try { server.kill(); } catch {} process.exit(1); })

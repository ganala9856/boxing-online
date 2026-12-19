"use strict";
// 캠페인 / 기술 / 장착 / 멀티플레이 기술 공유 검증 (실제 서버 + WebSocket 봇)
const { spawn } = require("child_process"), path = require("path"), os = require("os"), fs = require("fs");
const WebSocket = require("ws"), Database = require("better-sqlite3");
const PORT = 3700 + Math.floor(Math.random() * 90), DATA = fs.mkdtempSync(path.join(os.tmpdir(), "boxing-camp-"));
let server, pass = 0, fail = 0;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const ok = (c, n, x) => { c ? pass++ : fail++; console.log(c ? "  ✓" : "  ✗", n, c ? "" : JSON.stringify(x)); };
const startServer = () => { server = spawn("node", [path.join(__dirname, "..", "server", "index.js")], { env: { ...process.env, PORT, DATA_DIR: DATA }, stdio: ["ignore", "pipe", "inherit"] }); return new Promise(r => server.stdout.on("data", d => String(d).includes("listening") && r())); };
class Bot {
  constructor() { this.log = []; }
  async connect() { this.ws = new WebSocket(`ws://127.0.0.1:${PORT}/ws`); this.ws.on("message", d => this.log.push(JSON.parse(d))); await new Promise(r => this.ws.on("open", r)); return this; }
  tx(o) { this.ws.send(JSON.stringify(o)); }
  async wait(pred, ms = 15000, from = 0) { const t = Date.now(); while (Date.now() - t < ms) { const m = this.log.slice(from).find(pred); if (m) return m; await sleep(30); } throw new Error("timeout"); }
  async req(o, pred, ms) { const f = this.log.length; this.tx(o); return this.wait(pred, ms, f); }
  last(t) { return [...this.log].reverse().find(m => m.t === t); }
}
const isT = t => m => m.t === t;
const db = f => { const d = new Database(path.join(DATA, "boxing.db")); try { return f(d); } finally { d.close(); } };
async function main() {
  await startServer();
  const A = await new Bot().connect();
  const reg = await A.req({ t: "register", name: "캠페인A", password: "password123" }, isT("auth_ok"));
  ok(reg.fighter.skills.length === 0 && Object.keys(reg.fighter.equip).length === 0 && Object.keys(reg.fighter.defeated).length === 0, "신규 계정: 기술/장착/진행 없음(하위 호환 필드)");
  ok(reg.cat.enemies.length === 4 && reg.cat.attacks.rush.anim === "straight" && reg.cat.ty[4] === "rush", "서버가 적/기술 카탈로그를 전달");
  console.log("\n캠페인");
  ok(/먼저/.test((await A.req({ t: "campaign_start", enemy: "swallow" }, isT("err"))).msg), "이전 적을 처치하기 전에는 다음 적 도전 불가");
  ok(/알 수 없는/.test((await A.req({ t: "campaign_start", enemy: "nope" }, isT("err"))).msg), "없는 적 거부");
  ok(/획득하지 않은/.test((await A.req({ t: "equip", slot: "jab", skill: "rush" }, isT("err"))).msg), "미획득 기술 장착 거부");
  db(d => d.prepare("UPDATE fighters SET strength=300, hp=1000 WHERE user_id=1").run());      // 한 방에 쓰러뜨리도록
  async function fightBull() {
    const f = A.log.length; A.tx({ t: "campaign_start", enemy: "bull" });
    const st = await A.wait(isT("match_start"), 5000, f);
    await A.wait(m => m.t === "snap" && m.ph === "fight", 9000, f);
    A.tx({ t: "in", mx: 0, mz: 1, g: 0 });
    for (let i = 0; i < 150 && !A.log.slice(f).some(isT("match_end")); i++) { A.tx({ t: "act", a: "jab" }); await sleep(120); }
    return { st, end: await A.wait(isT("match_end"), 8000, f) };
  }
  const r1 = await fightBull();
  ok(r1.st.camp === "bull" && r1.st.names[1] === "황소 불독" && r1.st.eq[1].straight === "rush", "캠페인 경기 시작: 적 정보/적 기술 장착", r1.st);
  ok(r1.end.camp.won && r1.end.camp.reward.skill === "rush" && !r1.end.camp.reward.dup, "적 처치 → 고유 기술 획득");
  ok(r1.end.fighter.wins === 0 && r1.end.fighter.defeated.bull === 1 && r1.end.fighter.skills[0].skill === "rush", "PvP 전적은 그대로, 캠페인 진행·기술만 저장", r1.end.fighter);
  const r2 = await fightBull();
  ok(r2.end.camp.reward.dup && r2.end.camp.reward.count === 2, "이미 가진 기술을 다시 획득: 중복 처리(숙련 +1)", r2.end.camp);
  const sw = A.log.length; A.tx({ t: "campaign_start", enemy: "swallow" });
  ok((await A.wait(isT("match_start"), 5000, sw)).camp === "swallow", "처치 후 다음 적 해금");
  A.tx({ t: "leave_room" }); await A.wait(isT("match_end"), 5000, sw);
  ok(A.last("match_end").camp.won === false, "경기 중 나가면 패배(보상 없음)");
  console.log("\n장착 / 저장");
  ok((await A.req({ t: "equip", slot: "hook", skill: "rush" }, isT("fighter"))).fighter.equip.hook === "rush", "훅 슬롯에 장착");
  ok((await A.req({ t: "equip", slot: "straight", skill: "rush" }, isT("fighter"))).fighter.equip.straight === "rush" && !A.last("fighter").fighter.equip.hook, "한 기술은 한 슬롯에만(이동)");
  ok(/잘못된 슬롯/.test((await A.req({ t: "equip", slot: "kick", skill: "rush" }, isT("err"))).msg), "잘못된 슬롯 거부");
  ok(/알 수 없는/.test((await A.req({ t: "equip", slot: "jab", skill: "xx" }, isT("err"))).msg), "존재하지 않는 기술 거부");
  A.ws.terminate(); await sleep(200);
  const A2 = await new Bot().connect();                                                    // 다른 기기에서 로그인
  const li = await A2.req({ t: "login", name: "캠페인A", password: "password123" }, isT("auth_ok"));
  ok(li.fighter.equip.straight === "rush" && li.fighter.defeated.bull === 2 && li.fighter.skills.length === 1, "재로그인/다른 기기: 기술·장착·진행 유지");
  db(d => d.prepare("UPDATE fighters SET strength=10, hp=100 WHERE user_id=1").run());
  console.log("\n멀티플레이 기술 공유");
  const B = await new Bot().connect();
  await B.req({ t: "register", name: "상대B", password: "password456" }, isT("auth_ok"));
  const code = (await A2.req({ t: "create_room" }, isT("room"))).room.code;
  await B.req({ t: "join_room", code }, m => m.t === "room" && m.room && m.room.players.length === 2);
  A2.tx({ t: "ready", ready: true }); B.tx({ t: "ready", ready: true }); await sleep(200);
  const f0 = A2.log.length; A2.tx({ t: "start" });
  const ms = await B.wait(isT("match_start")); await A2.wait(isT("match_start"), 5000, f0);
  ok(ms.eq[0].straight === "rush" && !ms.eq[1].straight, "서버가 DB 기준 장착 기술을 양쪽에 전달");
  await B.wait(m => m.t === "snap" && m.ph === "fight", 9000);
  B.tx({ t: "act", a: "rush" }); B.tx({ t: "act", a: "straight" }); await sleep(100);                  // B 는 기술이 없다: 위조 시도
  const bt = B.log.filter(m => m.t === "snap").map(m => m.f[1][6]);
  ok(!bt.includes(4) && bt.includes(2), "미보유자의 기술 사용 차단(rush 요청 무시, 슬롯은 기본 스트레이트)", [...new Set(bt)]);
  await sleep(700);
  A2.tx({ t: "in", mx: 0, mz: 1, g: 0 }); await sleep(500); A2.tx({ t: "in", mx: 0, mz: 0, g: 0 });
  const fx = B.log.length; A2.tx({ t: "act", a: "straight" });
  const hit = await B.wait(m => m.t === "snap" && m.ev.some(e => e.k === "hit" && e.d === 1), 4000, fx);
  const seen = B.log.slice(fx).filter(m => m.t === "snap").map(m => m.f[0][6]);
  ok(seen.includes(4), "상대 화면에서도 A 의 공격 종류가 러시(4)로 전달");
  const ev = hit.ev.find(e => e.k === "hit" && e.d === 1);
  ok(ev.ty === 4 && ev.dm === 13, "서버가 피해량 계산(힘10×1.3=13), 이벤트에 기술 종류 포함", ev);
  A2.ws.terminate(); B.ws.terminate();
  server.kill("SIGTERM"); await sleep(200);
  console.log(`\n결과: ${pass} 통과, ${fail} 실패`);
  fs.rmSync(DATA, { recursive: true, force: true }); process.exit(fail ? 1 : 0);
}
main().catch(e => { console.error(e); try { server.kill(); } catch {} process.exit(1); });

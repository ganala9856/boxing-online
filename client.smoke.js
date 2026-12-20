"use strict";
// 클라이언트 스모크 테스트: 서버를 띄우고 jsdom 에서 index.html 을 실행해 화면 흐름을 검증한다.
// (WebGL/오디오는 가짜 객체로 대체. 그래픽 자체는 검증하지 않는다.)
//   node test/client.smoke.js
const { spawn } = require("child_process");
const path = require("path"), os = require("os"), fs = require("fs");
const { JSDOM } = require("jsdom");

const PORT = 3800 + Math.floor(Math.random() * 90);
const DATA = fs.mkdtempSync(path.join(os.tmpdir(), "boxing-smoke-"));
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0;
const ok = (c, n, x) => { c ? pass++ : fail++; console.log(c ? "  ✓" : "  ✗", n, c ? "" : JSON.stringify(x)); };

function fakeGL() { return new Proxy({}, { get: (t, p) => (p in t ? t[p] : () => ({})), set: (t, p, v) => { t[p] = v; return true; } }); }
const fakeAudio = () => new Proxy(function () {}, { get: (t, p) => (p === "sampleRate" ? 44100 : p === "currentTime" ? 0 : p === "getChannelData" ? () => new Float32Array(400000) : p === "then" || typeof p === "symbol" ? undefined : fakeAudio()), apply: () => fakeAudio(), construct: () => fakeAudio() });

async function openClient() {
  const dom = await JSDOM.fromURL(`http://127.0.0.1:${PORT}/`, {
    runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
    beforeParse(w) {
      w.HTMLCanvasElement.prototype.getContext = () => fakeGL();
      w.AudioContext = function () { return fakeAudio(); };
      w.alert = () => {}; w.confirm = () => true;
    }
  });
  const w = dom.window, d = w.document;
  const api = {
    w, d,
    vis: id => d.getElementById(id).style.display !== "none",
    text: id => d.getElementById(id).textContent,
    click: id => d.getElementById(id).click(),
    type: (id, v) => { d.getElementById(id).value = v; },
    submit: () => d.getElementById("authForm").dispatchEvent(new w.Event("submit", { cancelable: true, bubbles: true })),
    key(code, down = true) { w.dispatchEvent(new w.KeyboardEvent(down ? "keydown" : "keyup", { code, bubbles: true, cancelable: true })); },
    async until(fn, ms = 6000) { const t = Date.now(); while (Date.now() - t < ms) { try { if (fn()) return true; } catch {} await sleep(50); } return false; },
    get state() { return w.eval("state"); }, get appMode() { return w.eval("appMode"); },
    ev: s => w.eval(s)
  };
  await api.until(() => w.eval("NET.ws && NET.ws.readyState===1"));
  return api;
}

(async () => {
  const server = spawn("node", [path.join(__dirname, "index.js")], { env: { ...process.env, PORT, DATA_DIR: DATA, SINGLE_MIN_MS: "200" }, stdio: ["ignore", "pipe", "inherit"] });
  await new Promise(r => server.stdout.on("data", d => { if (String(d).includes("listening")) r(); }));
  try {
    const A = await openClient(), B = await openClient();
    console.log("화면 흐름");
    ok(A.vis("sLogin") && A.appMode === "login", "실행하면 로그인 화면");
    A.click("tabReg"); A.type("inName", "스모크A"); A.type("inPw", "password123"); A.type("inPw2", "password999"); A.submit();
    ok(A.text("authErr").includes("일치"), "비밀번호 확인 불일치 오류");
    A.type("inPw", "password123"); A.type("inPw2", "password123"); A.submit();
    ok(await A.until(() => A.vis("sMenu")), "파이터 생성 → 메인 메뉴");
    ok(A.text("inPw") === "" && !JSON.stringify(A.ev("NET")).includes("password123"), "비밀번호는 입력 후 지워지고 클라이언트 상태에 남지 않음");
    ok(A.ev("typeof localStorage.getItem('x')")==="object" && A.w.localStorage.length === 0 && A.w.sessionStorage.length === 0, "브라우저 저장소에 아무것도 저장하지 않음");
    B.click("tabReg"); B.type("inName", "스모크B"); B.type("inPw", "password123"); B.type("inPw2", "password123"); B.submit();
    await B.until(() => B.vis("sMenu"));

    A.click("mSingle");
    ok(A.appMode === "single" && A.vis("msg"), "싱글플레이 진입(원래 시작 화면)");
    A.key("Enter"); ok(await A.until(() => A.state === "intro"), "싱글플레이 시작 → 소개 화면");
    ok(A.text("words0").includes("스모크A"), "싱글플레이 소개 화면에 내 닉네임 표시");
    ok(A.text("words1").includes("김철수") && !A.d.getElementById("sSkill"), "원래 싱글플레이 상대(캠페인 적/기술 화면 없음)");
    ok(await A.until(() => A.state === "fight", 7000), "소개 후 전투 시작(원본 AI 동작)");
    A.key("Escape"); ok(A.vis("sMenu") && A.appMode === "menu", "Esc로 메인 메뉴 복귀");

    A.click("mMulti"); ok(A.vis("sLobby"), "멀티플레이 로비");
    A.click("lCreate"); ok(await A.until(() => A.vis("sRoom")), "방 생성 → 방 화면");
    const code = A.text("rCode"); ok(/^[A-Z2-9]{6}$/.test(code), "방 코드 표시", code);
    B.click("mMulti"); B.type("lCode", code); B.click("lJoin");
    ok(await B.until(() => B.vis("sRoom")), "코드로 참가");
    ok(await A.until(() => A.text("rPlayers").includes("스모크B")), "방장이 상대 접속을 확인");
    ok(A.d.getElementById("rStart").disabled, "준비 전에는 시작 버튼 비활성");
    A.click("rReady"); B.click("rReady");
    ok(await A.until(() => !A.d.getElementById("rStart").disabled), "둘 다 준비하면 시작 버튼 활성");
    A.click("rStart");
    ok(await A.until(() => A.state === "intro" && B.state === "intro"), "양쪽 소개 화면");
    ok(A.text("words0").includes("스모크A") && A.text("words1").includes("스모크B") && B.text("words0").includes("스모크B"), "소개 화면에 서로의 이름 표시");
    ok(await A.until(() => A.state === "fight" && B.state === "fight", 8000), "서버 신호로 동시에 전투 시작");

    console.log("\n실시간 전투");
    const zA0 = A.ev("player.z"), zB0 = B.ev("player.z");
    A.key("KeyW"); await sleep(900); A.key("KeyW", false);
    ok(A.ev("player.z") < zA0 - 0.8, "내 이동 즉시 반영(예측)", [zA0, A.ev("player.z")]);
    await sleep(500);
    const aSeenByB = B.ev("enemy.z"), aOwn = A.ev("player.z");
    ok(Math.abs(aSeenByB - aOwn) < 0.35, "상대 화면의 내 위치와 일치", [aSeenByB, aOwn]);
    A.key("KeyJ"); await sleep(120);
    ok(A.ev("!!player.attack"), "공격 모션 즉시 재생");
    ok(await A.until(() => A.ev("player.stamina") < 100, 800), "스태미나 소모 동기화");
    ok(await B.until(() => B.ev("enemy.attack!==null||enemy.hp<100||player.hp<100"), 1500), "상대 화면에도 반영");
    A.key("KeyJ", false);
    await sleep(900);
    ok(B.ev("player.hp") < 100 && A.ev("enemy.hp") === B.ev("player.hp"), "피격 HP가 서버값으로 동기화", [B.ev("player.hp"), A.ev("enemy.hp")]);

    console.log("\n끊김 / 종료");
    A.w.eval("NET.ws.close()");                                          // A 의 연결을 끊는다
    ok(await B.until(() => B.text("net").includes("연결이 끊겼습니다"), 3000), "상대에게 연결 끊김 알림 표시");
    ok(await A.until(() => A.text("net").includes("재접속"), 3000), "끊긴 쪽은 재접속 안내");
    ok(await B.until(() => B.text("net").includes("다시 접속"), 6000) && A.state === "fight", "자동 재접속 후 경기 복귀");
    B.w.eval("tx({t:'leave_room'})");
    ok(await A.until(() => A.vis("sEnd"), 4000), "상대가 나가면 결과 화면");
    ok(A.text("eTitle").includes("승리") && A.text("eBody").includes("스모크A") && A.text("eBody").includes("기권"), "결과 화면: 승자/패자/결과", A.text("eBody"));
    A.click("eBack"); ok(A.vis("sRoom"), "경기 후 로비(방)로 복귀");

    console.log("\nKO 경기 (A의 힘을 DB에서 올려 한 방에 KO)");
    const Database = require("better-sqlite3"), dbw = new Database(path.join(DATA, "boxing.db"));
    dbw.prepare("UPDATE fighters SET strength=200 WHERE user_id=(SELECT id FROM users WHERE name='스모크A')").run(); dbw.close();
    B.click("eBack"); B.type("lCode", code); B.click("lJoin");
    ok(await B.until(() => B.vis("sRoom") && B.text("rPlayers").includes("스모크A")), "상대가 같은 방에 다시 참가");
    A.click("rReady"); B.click("rReady");
    await A.until(() => !A.d.getElementById("rStart").disabled); A.click("rStart");
    ok(await A.until(() => A.state === "fight" && B.state === "fight", 9000), "두 번째 경기 시작");
    ok(A.ev("player.strength") === 200 && B.ev("enemy.strength") === 200 && B.ev("player.strength") === 10, "서버가 알려준 DB 스탯이 양쪽 파이터에 반영");
    A.key("KeyW"); await sleep(900); A.key("KeyW", false);
    A.key("KeyJ"); A.key("KeyJ", false);
    ok(await B.until(() => B.state === "ko" && A.state === "ko", 3000), "HP 0 → 양쪽에서 KO 연출 시작");
    ok(await A.until(() => A.vis("sEnd") && B.vis("sEnd"), 6000), "KO 연출 후 결과 화면");
    ok(A.text("eTitle").includes("승리") && B.text("eTitle").includes("패배") && B.text("eBody").includes("KO"), "승자/패자 화면", B.text("eBody"));
    A.click("eBack"); B.click("eBack");
    ok(A.vis("sRoom") && B.vis("sRoom"), "결과 화면에서 로비(방)로 돌아가기");
    A.w.eval("tx({t:'leave_room'})");
    A.click("mMulti");
    A.click("lBack"); A.click("mOut");
    ok(await A.until(() => A.vis("sLogin")), "로그아웃 → 로그인 화면");
    A.type("inName", "스모크A"); A.type("inPw", "wrongwrong"); A.submit();
    ok(await A.until(() => A.text("authErr").includes("올바르지")), "로그인 실패 오류 메시지");
    A.type("inPw", "password123"); A.submit();
    ok(await A.until(() => A.vis("sMenu")) && A.text("mInfo").includes("2승"), "재로그인 시 저장된 파이터 데이터(전적) 로드");

    console.log("기술 관리 / 보상");
    ok(A.ev("NET.catalog && NET.catalog.skills.nuke && TY.length") === 7, "로그인 시 기술 데이터 수신, 공격 종류 목록에 핵주먹 포함");
    A.click("mSkills");
    ok(A.vis("sSkills") && A.text("kList").includes("???") && !A.text("kList").includes("핵주먹"), "기술 관리: 미획득 기술은 ??? 로 표시");
    ok(A.d.querySelector("#kList button").disabled, "미획득 기술은 장착 버튼 비활성");
    A.click("kBack");
    A.ev("appMode='single'");
    A.w.eval("tx({t:'single_start',enemy:'chulsu'})"); await sleep(400); A.w.eval("tx({t:'clear',enemy:'chulsu'})");
    await sleep(300);
    ok(!A.vis("sReward"), "김철수 처치: 보상 화면 없음");
    A.w.eval("tx({t:'single_start',enemy:'matason'})"); await sleep(400); A.w.eval("tx({t:'clear',enemy:'matason'})");
    ok(await A.until(() => A.vis("sReward")) && A.text("rwName") === "핵주먹" && A.text("rwNote").includes("마태손"), "① 마태손 처음 처치 → 핵주먹 획득 연출/메시지");
    A.click("rwEquip");
    ok(await A.until(() => A.ev("player.attackFor('hook')") === "nuke" || (A.ev("NET.fighter.skills.equipped.hook") === "nuke")), "획득 화면에서 바로 장착 → 훅 슬롯");
    A.click("rwOk"); A.ev("appMode='menu'");
    A.w.eval("applyAccountStats && applyAccountStats()");
    ok(A.ev("player.attackFor('hook')") === "nuke" && A.ev("player.attackFor('jab')") === "jab", "플레이어 파이터 훅 슬롯만 핵주먹으로 대체 (J/K 그대로)");
    A.w.eval("toSkills()");
    ok(A.text("kList").includes("핵주먹") && A.text("kList").includes("해제") && A.text("kSlots").includes("핵주먹"), "기술 관리: 보유/장착 중 표시");
    A.d.querySelector("#kList button").click();
    ok(await A.until(() => A.ev("NET.fighter.skills.equipped.hook") === undefined) && A.text("kList").includes("장착"), "③ UI에서 해제 가능");
    A.d.querySelector("#kList button").click();
    ok(await A.until(() => A.ev("NET.fighter.skills.equipped.hook") === "nuke"), "③ UI에서 다시 장착 가능");

    console.log("호난도 (캠페인 4번째 적) / 드리블 — 싱글플레이 전투 코드");
    ok(A.ev("ENEMIES.length") === 4 && A.ev("ENEMIES[3].id") === "hoandou" && A.ev("ENEMIES[3].slots.straight") === "dribble", "캠페인 적 목록에 호난도, 드리블은 스트레이트 슬롯");
    ok(A.ev("Object.keys(BUILDS).join()").includes("hoandou") && A.ev("BUILDS.hoandou.h") > A.ev("BUILDS.matason.h") && A.ev("BUILDS.hoandou.topC.join()") !== A.ev("BUILDS.usanbong.topC.join()"), "호난도는 독립된 체형/복장 설정을 가진다 (다른 적과 다른 값)");
    ok(A.ev("[0,1,2].every(i=>!BUILDS[ENEMIES[i].id]||true) && !('press' in ENEMIES[0]) && !('press' in ENEMIES[1]) && !('press' in ENEMIES[2])"), "기존 적(김철수·마태손·우산봉)의 데이터에는 압박형 AI 설정이 없다");
    const sim = side => A.ev(`(function(){ reset(); player.hp=enemy.hp=100; enemy.loadout={straight:"dribble"};
      player.attackFor; enemy.startAttack("dribble"); const log=[];
      const hit=resolveHit; for(let i=0;i<${side.steps};i++){ player.guard=${side.guard}&&player.canAct&&!player.attack; enemy.update(1/60,player); player.update(1/60,enemy); }
      return JSON.stringify({hp:player.hp,atk:!!enemy.attack,dz:Math.hypot(enemy.x-player.x,enemy.z-player.z)}); })()`);
    let r1 = JSON.parse(sim({ steps: 260, guard: true }));
    ok(r1.hp === 89 && !r1.atk, "싱글: 가드해도 돌진 충돌은 들어오고(7) 연속 펀치 4회는 가드로 막힌다(1x4) → 체력 89", r1);
    r1 = JSON.parse(sim({ steps: 260, guard: false }));
    ok(r1.hp === 73, "싱글: 가드하지 않으면 충돌 7 + 펀치 5x4 = 27", r1);
    ok(A.ev(`(function(){ reset(); enemy.loadout={straight:"dribble"}; enemy.startAttack("dribble"); const x0=enemy.x,z0=enemy.z; for(let i=0;i<15;i++){ enemy.move(1,1,player,1/60); enemy.update(1/60,player); } return enemy.x===x0 && enemy.attack && enemy.attack.type==="dribble"; })()`), "싱글: 준비·돌진 중에는 걸어서 방향을 바꿀 수 없다");
    ok(A.ev(`(function(){ reset(); player.hp=100; enemy.loadout={straight:"dribble"}; enemy.startAttack("dribble"); let end=-1; for(let i=0;i<400;i++){ player.guard=false; enemy.update(1/60,player); player.update(1/60,enemy); if(!enemy.attack&&end<0) end=i/60; if(end<0&&i>110&&enemy.attack&&enemy.attack.rushDone&&enemy.attack.pn===4){ const g=enemy.guard; enemy.startAttack("jab"); if(!enemy.attack||enemy.attack.type!=="dribble") return false; } } return end>2.05&&end<2.3; })()`), "싱글: 연타가 끝난 뒤에도 후딜레이 동안은 다른 공격을 못 하고, 약 2초 뒤 끝난다");
    ok(A.ev(`(function(){ reset(); enemy.loadout={straight:"dribble"}; enemy.startAttack("dribble"); for(let i=0;i<40;i++){ enemy.update(1/60,player); player.update(1/60,enemy); } return player.z<-0.9||player.z>=3.1||Math.abs(player.z-1.3)>1.5; })()`), "싱글: 돌진에 맞은 상대는 끌려간다 (위치가 크게 이동)");
    // AI: 멀면 돌진, 가까우면 잽/훅, 재사용 대기시간 중에는 돌진하지 않는다
    ok(A.ev(`(function(){ setEnemy(3); reset(); enemy.loadout={...enemyDef.slots}; enemy.x=0; enemy.z=-3.4; player.x=0; player.z=0.4; ai.dashAt=0; ai.think=0; let used=false; for(let i=0;i<30&&!used;i++){ updateAI(1/60); enemy.update(1/60,player); if(enemy.attack&&enemy.attack.type==="dribble") used=true; } return used; })()`), "AI: 멀리 떨어져 있으면 드리블(돌진)을 쓴다");
    ok(A.ev(`(function(){ setEnemy(3); reset(); enemy.loadout={...enemyDef.slots}; enemy.x=0; enemy.z=-3.4; player.x=0; player.z=0.4; ai.dashAt=clock+99; ai.think=0; let used=false; for(let i=0;i<120;i++){ player.x=0; player.z=0.4; enemy.x=0; enemy.z=-3.4; ai.think=0; updateAI(1/60); if(enemy.attack&&enemy.attack.type==="dribble") used=true; enemy.attack=null; } return used; })()`) === false, "AI: 재사용 대기시간 중에는 돌진하지 않는다");
    ok(A.ev(`(function(){ setEnemy(3); reset(); enemy.loadout={...enemyDef.slots}; enemy.x=0; enemy.z=-0.5; player.x=0; player.z=0.5; ai.dashAt=0; const t={}; for(let i=0;i<300;i++){ enemy.attack=null; enemy.stamina=100; enemy.stun=0; ai.think=0; updateAI(1/60); if(enemy.attack) t[enemy.attack.type]=(t[enemy.attack.type]||0)+1; } return JSON.stringify(t); })()`) .match(/dribble|straight/) === null, "AI: 가까운 거리에서는 잽과 훅만 쓴다 (돌진·스트레이트 없음)");
    A.ev("setEnemy(0); nextPick=0; 1");
    A.w.eval("tx({t:'single_start',enemy:'matason'})"); await sleep(400); A.w.eval("tx({t:'clear',enemy:'matason'})"); await sleep(300);
    ok(A.ev("NET.fighter.skills.owned.length") === 1 && !A.vis("sReward"), "② 다시 처치해도 중복 획득/보상 화면 없음");
  } catch (e) { fail++; console.error(e); }
  console.log(`\n결과: ${pass} 통과, ${fail} 실패`);
  server.kill(); fs.rmSync(DATA, { recursive: true, force: true });
  process.exit(fail ? 1 : 0);
})();

<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no,viewport-fit=cover">
<title>1인칭 복싱 온라인</title>
<style>
html,body{margin:0;height:100%;overflow:hidden;background:#141b2d;color:#fff;font:14px system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}
canvas,#fx,#msg,#rotate{position:fixed;inset:0;width:100%;height:100%}
#fx,#hud{pointer-events:none}
#fx.groggy{background:radial-gradient(transparent 35%,#d0101099);box-shadow:inset 0 0 60px
 25px #f00;animation:shake .12s infinite}
#fx.hurt{background:#f002}
@keyframes shake{50%{transform:translate(9px,-6px) scale(1.04)}}
.tired canvas{filter:grayscale(.85) brightness(.75);transition:filter .2s}
#tired{display:none;position:fixed;inset:0;pointer-events:none;box-shadow:inset 0 0 110px 45px #02050c;animation:breath 1.1s ease-in-out infinite}
@keyframes breath{50%{box-shadow:inset 0 0 170px 85px #02050c}}
.tired #tired{display:block}
#hud{position:fixed;top:8px;left:12px;right:12px;display:flex;justify-content:space-between;gap:16px}
.panel{width:34%;max-width:260px;font-size:12px;text-shadow:0 1px 2px #000}
.bar{height:8px;background:#0008;margin:3px 0;border-radius:4px;overflow:hidden}
.bar i{display:block;height:100%;background:#e5484d}
.bar.st{height:4px}
.bar.st i{background:#f5c542}
.bar.st.ex i{background:#f00}
#p1{text-align:right}
#p1 .bar i{margin-left:auto}
.dim{opacity:.6;font-size:11px}
#msg{display:flex;flex-direction:column;align-items:center;justify-content:center;background:#000a;text-align:center}
#msg button{font-size:18px;padding:10px 28px}

#touch{display:none}
.pad{position:fixed;bottom:12px;display:grid;grid-template-columns:repeat(3,56px);gap:6px;opacity:.6}
.pad button{height:48px;border:1px solid #fff8;border-radius:12px;background:#0007;color:#fff;font-size:14px;touch-action:none}
#introBg,#introText{display:none;position:fixed;inset:0;overflow:hidden}
#introBg{z-index:5;background:#0b1020}
#introText{z-index:7;pointer-events:none}
.intro #introBg,.intro #introText{display:block}
.intro #cv{z-index:6}
.band{position:absolute;width:94%;height:46%;animation:fromLeft .5s ease-out both}
.band.a{left:0;top:3%;background:linear-gradient(0deg,#2659d9 6px,#000 6px);clip-path:polygon(0 0,100% 0,86% 100%,0 100%)}
.band.b{right:0;bottom:3%;background:linear-gradient(180deg,#d91a1f 6px,#000 6px);clip-path:polygon(14% 0,100% 0,100% 100%,0 100%);animation-name:fromRight;animation-delay:1.3s}
.words{position:absolute;width:42%;height:46%;display:flex;flex-direction:column;justify-content:center;animation:fromLeft .5s .6s ease-out both}
.words.a{left:42%;top:3%}
.words.b{right:42%;bottom:3%;text-align:right;animation-name:fromRight;animation-delay:1.9s}
.words h2{margin:0 0 6px;font-size:7vh}
.words p{margin:2px 0;font-size:4vh;opacity:.8}
#introVs{position:absolute;top:50%;left:50%;translate:-50% -50%;font-size:11vh;font-weight:900;text-shadow:0 3px 8px #000;animation:versus .4s 2.5s ease-out both}
@keyframes fromLeft{from{transform:translateX(-110vw)}}
@keyframes fromRight{from{transform:translateX(110vw)}}
@keyframes versus{from{transform:scale(4);opacity:0}}
/* 기술 관리 / 기술 획득 */
.sk{display:flex;flex-direction:column;gap:4px;padding:10px 12px;background:#0007;border-radius:10px;border:2px solid #7f9cff88}
.sk.lock{opacity:.55;border-style:dashed;border-color:#fff4}
.sk.on{border-color:#6fdc8c}
.sk .hd{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:16px}
.sk ul{margin:2px 0 4px;padding-left:18px;font-size:12px;opacity:.85}
.sk .tag{font-size:12px;color:#9fb4ff}
.reward{position:relative;overflow:hidden;animation:pop .55s cubic-bezier(.2,1.6,.4,1) both}
.reward::before{content:"";position:absolute;inset:-70%;background:repeating-conic-gradient(#ffd23f40 0 9deg,#0000 9deg 18deg);animation:spin 9s linear infinite,rayfade 1.4s ease-out forwards;z-index:-1}
.reward>*{position:relative}
.reward h1{color:#ffd23f}
.reward ul{margin:0;padding-left:18px;font-size:13px;text-align:left}
@keyframes pop{from{transform:scale(.3) rotate(-8deg);opacity:0}}
@keyframes rayfade{0%{opacity:1}40%{opacity:1}to{opacity:0}}
@keyframes spin{to{transform:rotate(360deg)}}
#rotate{display:none;background:#141b2d;align-items:center;justify-content:center;z-index:9}
.mobile #touch{display:block}
.mobile.kbd #touch{display:none}
@media(orientation:portrait){.mobile #rotate{display:flex}}
/* ===== 계정 / 멀티플레이 화면 (추가) ===== */
input{user-select:text;-webkit-user-select:text}
.screen{display:none;position:fixed;inset:0;z-index:20;align-items:center;justify-content:center;background:#05080fd9;overflow:auto}
.card{width:min(92vw,380px);background:#141b2df2;border:1px solid #fff3;border-radius:16px;padding:22px;display:flex;flex-direction:column;gap:10px;margin:auto;max-height:96vh;overflow:auto;box-sizing:border-box}
.card h1,.card h2{margin:0 0 4px;text-align:center}
.card input{font:16px system-ui,sans-serif;padding:10px 12px;border-radius:10px;border:1px solid #fff4;background:#0b1020;color:#fff;width:100%;box-sizing:border-box}
.card button{font-size:16px;padding:10px 14px;border-radius:10px;border:1px solid #fff4;background:#2659d9;color:#fff;cursor:pointer}
.card button.sub{background:#0000}
.card button.mini{font-size:12px;padding:3px 8px;margin-left:6px}
.card button:disabled{opacity:.4;cursor:default}
.tabs{display:flex;gap:6px}.tabs button{flex:1;background:#0000}.tabs button.on{background:#2659d9}
.err{color:#ff7b7b;min-height:1.2em;margin:0;font-size:13px;text-align:center}
.row{display:flex;gap:8px}.row>*{flex:1}
.pl{display:flex;justify-content:space-between;gap:8px;padding:8px 10px;background:#0007;border-radius:8px}
.kv{display:flex;justify-content:space-between;padding:3px 0;border-bottom:1px solid #fff1}
#lCode{text-align:center;letter-spacing:.25em;text-transform:uppercase}
#rCode{letter-spacing:.2em;color:#f5c542}
.win{color:#6fdc8c}.lose{color:#ff7b7b}
body.ui #hud,body.ui #touch{display:none}
#net{display:none;position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:30;background:#000d;border:1px solid #fff4;padding:6px 14px;border-radius:8px;text-align:center;max-width:90vw}
#ping{display:none;position:fixed;bottom:4px;left:50%;transform:translateX(-50%);z-index:15;font-size:11px;opacity:.5;pointer-events:none}
#menuBtn{display:none;position:fixed;top:44px;left:50%;transform:translateX(-50%);z-index:15;font-size:12px;padding:3px 10px;border-radius:8px;border:1px solid #fff4;background:#0006;color:#fff;opacity:.7}
/* ===== 카툰 스타일 ===== */
#fx2{pointer-events:none}
.bar{height:10px;border:2px solid #05060a;box-shadow:0 2px 0 #000a;transform:skewX(-18deg);background:#232a44}
.bar i{background:linear-gradient(#ff8a7a 45%,#e32636 45%)}
.bar.st{height:6px}.bar.st i{background:linear-gradient(#ffe98a 45%,#f5a623 45%)}
.bar.st.ex i{background:#ff1f1f}
#p1 .bar{transform:skewX(18deg)}
#hud b{font-size:15px;font-style:italic;font-weight:900;text-shadow:2px 2px 0 #000}
.card,.screen .pl{border:3px solid #05060a;box-shadow:0 0 0 2px #7f9cff,0 7px 0 2px #000a}
.card button,#msg button,#menuBtn,.pad button{border:3px solid #05060a;box-shadow:0 4px 0 #000,inset 0 2px 0 #fff5;font-weight:800}
.card button:active,#msg button:active,.pad button:active{translate:0 3px;box-shadow:0 1px 0 #000}
#msg h1,.card h1,.card h2,.words h2{font-style:italic;font-weight:900;text-shadow:3px 3px 0 #000}
</style>
</head>
<body>
<canvas id="cv"></canvas><div id="fx"></div><canvas id="fx2"></canvas>
<div id="tired"></div>
<div id="hud">
 <div class="panel" id="p0"></div>
 <div class="panel" id="p1"></div>
</div>

<div id="touch">
 <div class="pad" style="left:12px">
  <span></span><button data-k="KeyW">전진</button><span></span>
  <button data-k="KeyA">좌</button><button data-k="KeyS">후진</button><button data-k="KeyD">우</button>
 </div>
 <div class="pad" style="right:12px">
  <button data-k="KeyJ">잽</button><button data-k="KeyK">직선</button><button data-k="KeyL">훅</button>
  <button data-k="ShiftLeft">가드</button><span></span><button data-k="Space">점프</button>
 </div>
</div>
<div id="msg" style="display:none"><h1 id="title">1인칭 복싱</h1>
 <p>WASD 이동 · Space 점프 · J 잽 · K 스트레이트 · L 훅 · Shift 가드 · R 재시작</p>
 <button id="start">경기 시작 (Enter)</button>
 <button id="toMenu" class="sub" style="margin-top:8px;background:none;color:#fff;border:1px solid #fff6;border-radius:6px">메인 메뉴 (Esc)</button></div>
<div id="introBg"><div class="band a"></div><div class="band b"></div></div>
<div id="introText">
 <div class="words a" id="words0"></div>
 <div class="words b" id="words1"></div>
 <b id="introVs"></b>
</div>
<div id="rotate">기기를 가로로 돌려주세요</div>
<button id="menuBtn">메뉴 (Esc)</button>
<div id="net"></div><div id="ping"></div>

<div class="screen" id="sLogin"><div class="card">
 <h1>1인칭 복싱</h1>
 <div class="tabs"><button type="button" id="tabLogin" class="on">로그인</button><button type="button" id="tabReg">파이터 생성</button></div>
 <form id="authForm" style="display:flex;flex-direction:column;gap:10px">
  <input id="inName" maxlength="12" placeholder="캐릭터 이름 (2~12자)" autocomplete="username" spellcheck="false">
  <input id="inPw" type="password" maxlength="64" placeholder="비밀번호 (8자 이상)" autocomplete="current-password">
  <input id="inPw2" type="password" maxlength="64" placeholder="비밀번호 확인" autocomplete="new-password" style="display:none">
  <p class="err" id="authErr"></p>
  <button id="authGo">로그인</button>
 </form>
</div></div>

<div class="screen" id="sMenu"><div class="card">
 <h2 id="mName"></h2>
 <div id="mInfo"></div>
 <button id="mSingle">싱글플레이</button>
 <button id="mMulti">멀티플레이</button>
 <button id="mSkills">기술 관리</button>
 <button id="mOut" class="sub">로그아웃</button>
</div></div>

<div class="screen" id="sSkills"><div class="card">
 <h2>기술 관리</h2>
 <div id="kSlots"></div>
 <div class="dim">기술은 캠페인에서 적을 처음 쓰러뜨리면 얻습니다. 장착하면 해당 슬롯의 기본 공격을 대신합니다.</div>
 <div id="kList" style="display:flex;flex-direction:column;gap:8px"></div>
 <button id="kBack" class="sub">메인 메뉴</button>
</div></div>

<div class="screen" id="sReward"><div class="card reward">
 <h1>기술 획득!</h1>
 <h2 id="rwName"></h2>
 <div id="rwDesc"></div>
 <ul id="rwTraits"></ul>
 <p class="err" id="rwNote" style="color:#9fb4ff"></p>
 <div class="row"><button id="rwEquip">바로 장착</button><button id="rwOk" class="sub">확인</button></div>
</div></div>

<div class="screen" id="sLobby"><div class="card">
 <h2>멀티플레이 로비</h2>
 <button id="lCreate">방 만들기</button>
 <div class="row"><input id="lCode" maxlength="6" placeholder="방 코드" autocomplete="off" spellcheck="false"><button id="lJoin">참가</button></div>
 <p class="err" id="lErr"></p>
 <button id="lBack" class="sub">메인 메뉴</button>
</div></div>

<div class="screen" id="sRoom"><div class="card">
 <h2>방 코드 <b id="rCode"></b><button class="mini" id="rCopy">복사</button></h2>
 <div id="rPlayers"></div>
 <p class="err" id="rMsg"></p>
 <div class="row"><button id="rReady">준비</button><button id="rStart">경기 시작</button></div>
 <button id="rLeave" class="sub">방 나가기</button>
</div></div>

<div class="screen" id="sEnd"><div class="card">
 <h1 id="eTitle"></h1>
 <div id="eBody"></div>
 <button id="eBack">로비로 돌아가기</button>
</div></div>

<script>
"use strict";
/* ========== 1. 설정값 (밸런스는 여기서 수정) ========== */
const CFG = {
  stats: { hp:100, toughness:8, stamina:100, strength:10, speed:10 },
  attacks: {            // mult: 힘 배수, time: 동작 시간, hit: 타격 시점(초)
    jab:      { name:"잽",        mult:0.6, time:0.32, hit:0.14, guardMult:0 },   // guardMult: 가드 피해 배수 (0 = 가드하면 피해 없음)
    straight: { name:"스트레이트", mult:1.0, time:0.50, hit:0.23 },
    hook:     { name:"훅",        mult:1.8, time:0.80, hit:0.45 },
    // 기술(핵주먹 등)은 서버 skills.js 의 catalog 에서 로그인할 때 이 표에 합쳐진다 (싱글/멀티가 같은 수치를 쓴다)
  },
  staminaCostScale:2,   // 스태미나 소모 = 피해량 x 이 값
  regen:12, stunPerDamage:0.03, groggyTime:2.5,
  comboGap:0.5, groggyDivisor:3,
  range:1.8, minDistance:0.9, ring:3.2,
  ai: {                 // 난이도 (확률 0~1)
    guard:0.62, dodge:0.18,   // 내 공격에 가드 / 회피
    recover:0.85,             // 경직이 풀리면 바로 가드
    counter:0.6, combo:0.7,   // 반격 / 연속 공격
    attack:0.75, think:[0.15,0.3]
  },
  moveSpeed:2.2, slowFactor:0.5, jumpPower:3.6, gravity:11
};

/* ========== 소개 화면 (문구와 캐릭터 모습은 여기서 수정) ========== */
// gear: 글러브·트렁크, skin: 피부, hair: 머리 색 [빨강, 초록, 파랑] 0~1. 경기 중 모습에도 적용
const INTRO = {
  seconds: 4.5,
  versus: "VS",
  fighters: [
    { name:"나",   lines:["청 코너"], gear:[0.15,0.35,0.85], skin:[0.85,0.6,0.45], hair:[0.12,0.1,0.1] },
    { name:"김철수", lines:["홍 코너"], gear:[0.85,0.1,0.12],  skin:[0.85,0.6,0.45], hair:[0.12,0.1,0.1] }
  ]
};

/* ========== 적 목록 (싱글플레이) ==========
   slots: 기본 기술(jab/straight/hook)을 이 적 전용 기술로 바꾸는 자리. 예) hook:"nuke" → 훅 대신 핵주먹 */
const ENEMIES=[
  {
    id:"chulsu",
    name:"김철수",
    lines:["홍 코너","일반인"],
    gear:[0.85,0.1,0.12],
    skin:[0.85,0.6,0.45],
    hair:[0.12,0.1,0.1],
    slots:{}
  },
  {
    id:"matason",
    name:"마태손",
    lines:["홍 코너","핵주먹"],
    gear:[0.85,0.1,0.12],
    skin:[0.36,0.22,0.15],
    hair:[0.12,0.1,0.1],
    slots:{ hook:"nuke" }
  },
  {
    id:"usanbong",
    name:"우산봉",
    lines:["홍 코너","번개"],
    gear:[0.85,0.1,0.12],
    skin:[0.36,0.22,0.15],
    hair:[0.12,0.1,0.1],
    slots:{ jab:"lightening" }
  },
  {
    id:"hoandou",
    name:"호난도",
    lines:["홍 코너","드리블"],
    gear:[0.05,0.5,0.25],
    skin:[0.78,0.54,0.4],
    hair:[0.1,0.07,0.06],
    slots:{ straight:"dribble" },
    // 압박형 AI: 거리가 dashMin~dashMax 이면 확률 dashChance 로 돌진(드리블), 쓴 뒤 cd[0]~cd[1]초 동안은 일반 공격만. 근접에서는 더 자주 공격한다
    press:{ dashMin:2.2, dashMax:4.4, dashChance:0.85, cd:[4.5,7], attack:0.9, think:[0.1,0.22] }
  }
];
let enemyPick=0, nextPick=0, enemyDef=ENEMIES[0];   // nextPick: 다음 경기 상대 (이기면 다음 적)
function setEnemy(i){
  enemyPick=i; enemyDef=ENEMIES[i];
  const { slots, ...look }=enemyDef; Object.assign(INTRO.fighters[1],look); INTRO.fighters[1].build=BUILDS[enemyDef.id]||null;
}

/* ========== 2. 3D 렌더러 (WebGL 직접 구현) ========== */
const cv = document.getElementById("cv");
const gl = cv.getContext("webgl");
if (!gl) document.getElementById("title").textContent = "이 브라우저는 WebGL을 지원하지 않습니다";
function shader(type, src){
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);

  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    document.body.innerHTML =
      "<pre>SHADER ERROR:\n" +
      gl.getShaderInfoLog(s) +
      "</pre>";
    throw new Error("Shader compilation failed");
  }

  return s;
}
const prog = gl.createProgram();
gl.attachShader(prog, shader(gl.VERTEX_SHADER, `
attribute vec3 p,n; uniform mat4 vp; uniform mat3 rot; uniform vec3 at,size; uniform float grow,flex; uniform vec3 cam; varying vec3 vn,vw;
void main(){ vn=rot*normalize(n/size); vw=flex>0.5?p+n*grow:rot*(p*(size+grow))+at; if(grow>0.0) vw+=normalize(vw-cam)*0.08; gl_Position=vp*vec4(vw,1.0); }`));
gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, `
precision mediump float; uniform vec3 color,eye; uniform float ink,gloss; varying vec3 vn,vw;
void main(){
  if(ink>0.5){ gl_FragColor=vec4(0.04,0.03,0.08,1.0); return; }
  if(gloss<0.0){ gl_FragColor=vec4(color,1.0); return; }
  vec3 n=normalize(vn), L=normalize(vec3(0.45,0.8,0.45)), V=normalize(eye-vw);
  float d=dot(n,L);
  vec3 c=color*(d>0.5?vec3(1.12,1.08,1.02):d>0.0?vec3(0.86,0.83,0.85):vec3(0.52,0.47,0.68));
  if(1.0-dot(n,V)>0.68 && d<0.4) c+=vec3(0.08,0.2,0.42);
  if(gloss>0.0 && dot(n,normalize(L+V))>0.93) c+=vec3(gloss);
  gl_FragColor=vec4(c,1.0);
}`));
gl.linkProgram(prog);

if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
  document.body.innerHTML =
    "<pre>PROGRAM ERROR:\n" +
    gl.getProgramInfoLog(prog) +
    "</pre>";
  throw new Error("Program linking failed");
}

gl.useProgram(prog);
const loc = { p:gl.getAttribLocation(prog,"p"), n:gl.getAttribLocation(prog,"n") };
for (const u of ["vp","at","size","color","grow","ink","gloss","eye","cam","flex","rot"]) loc[u]=gl.getUniformLocation(prog,u);

function mesh(data){               // data: [x,y,z,nx,ny,nz, ...]
  const b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
  return { b, count:data.length/6 };
}
function sphereData(N){
  const out=[];
  const pt=(i,j)=>{ const a=Math.PI*i/N, c=Math.PI*2*j/N;
    const v=[Math.sin(a)*Math.cos(c), Math.cos(a), Math.sin(a)*Math.sin(c)]; out.push(...v,...v); };
  for(let i=0;i<N;i++) for(let j=0;j<N;j++){ pt(i,j);pt(i+1,j);pt(i+1,j+1); pt(i,j);pt(i+1,j+1);pt(i,j+1); }
  return out;
}
function boxData(){
  const out=[];
  for(let axis=0;axis<3;axis++) for(const s of [-1,1])
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
      const p=[0,0,0], n=[0,0,0]; p[axis]=s; p[(axis+1)%3]=a; p[(axis+2)%3]=b; n[axis]=s; out.push(...p,...n);
    }
  return out;
}
const LOW=mesh(sphereData(7)), SPHERE=mesh(sphereData(14)), BOX=mesh(boxData());
let bound=null, lastVP=null;
// line: 외곽선 두께(구 전용), gloss: 광택(음수면 명암 없는 단색)
const NOROT=[1,0,0, 0,1,0, 0,0,1];
function draw(m, at, size, color, line=0, gloss=0, rot=NOROT){
  gl.uniformMatrix3fv(loc.rot,false,rot);
  if(bound!==m){
    bound=m; gl.bindBuffer(gl.ARRAY_BUFFER,m.b);
    gl.vertexAttribPointer(loc.p,3,gl.FLOAT,false,24,0);
    gl.vertexAttribPointer(loc.n,3,gl.FLOAT,false,24,12);
    gl.enableVertexAttribArray(loc.p); gl.enableVertexAttribArray(loc.n);
  }
  gl.uniform3fv(loc.at,at); gl.uniform3fv(loc.size,typeof size==="number"?[size,size,size]:size);
  gl.uniform3fv(loc.color,color); gl.uniform1f(loc.gloss,gloss);
  if(line){
    gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.uniform1f(loc.grow,line); gl.uniform1f(loc.ink,1);
    gl.drawArrays(gl.TRIANGLES,0,m.count); gl.disable(gl.CULL_FACE);
  }
  gl.uniform1f(loc.grow,0); gl.uniform1f(loc.ink,0); gl.drawArrays(gl.TRIANGLES,0,m.count);
}
// 매 프레임 모양이 바뀌는 메시 (팔다리, 얼굴). 정점은 월드 좌표
const DYN={ b:gl.createBuffer(), count:0 };
function drawDyn(data, color, line=0, gloss=0){
  gl.bindBuffer(gl.ARRAY_BUFFER,DYN.b);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW);
  DYN.count=data.length/6; bound=null;
  gl.uniform1f(loc.flex,1); draw(DYN,[0,0,0],1,color,line,gloss); gl.uniform1f(loc.flex,0);
}
// eye에서 수평 방향 f를 바라보는 카메라 (원근 투영 x 뷰 행렬)
function setCamera(eye, f, pitch, roll, aspect=cv.height/cv.width){
  let r=[-f[1],0,f[0]]; const fw=[f[0]*Math.cos(pitch), Math.sin(pitch), f[1]*Math.cos(pitch)];
  const len=Math.hypot(...fw); fw.forEach((v,i)=>fw[i]=v/len);
  let up=[r[1]*fw[2]-r[2]*fw[1], r[2]*fw[0]-r[0]*fw[2], r[0]*fw[1]-r[1]*fw[0]];
  const c=Math.cos(roll), n=Math.sin(roll), r0=r, u0=up;
  r=r0.map((v,i)=>v*c-u0[i]*n); up=u0.map((v,i)=>v*c+r0[i]*n);
  const dot=a=>a[0]*eye[0]+a[1]*eye[1]+a[2]*eye[2];
  const ty=1/Math.tan(32*Math.PI/180), tx=ty*aspect, near=0.05, far=50;
  const za=(far+near)/(far-near), zb=-2*far*near/(far-near);
  const m=[];
  for(let i=0;i<3;i++) m.push(r[i]*tx, up[i]*ty, fw[i]*za, fw[i]);
  m.push(-dot(r)*tx, -dot(up)*ty, -dot(fw)*za+zb, -dot(fw));
  gl.uniformMatrix4fv(loc.vp,false,m); gl.uniform3fv(loc.eye,eye); gl.uniform3fv(loc.cam,eye); lastVP=m;
}

/* ========== 3. 캐릭터와 전투 ========== */
class Fighter {
  constructor(z){
    Object.assign(this, CFG.stats);
    Object.assign(this, { maxHp:this.hp, maxStamina:this.stamina, x:0, z, y:0, vy:0,
      attack:null, guard:false, exhausted:false, stun:0, groggy:0, flash:0,
      combo:0, lastHitAt:-9, stagger:0, staggerMax:1, power:0, side:0,
      loadout:{} });                       // 슬롯(jab/straight/hook) → 장착한 기술. 비어 있으면 기본 공격
  }
  get slowed(){ return this.exhausted || this.groggy>0; }
  get canAct(){ return this.stun<=0; }
  // sub: 돌진 기술(드리블)의 세부 판정 — "rush"(돌진 충돌) / "punch"(연속 펀치 1회). 없으면 기술 전체 수치
  damageOf(type,sub){ const d=CFG.attacks[type], m=sub==="rush"?d.rush.mult:sub==="punch"?d.punches.mult:d.mult; return Math.round(this.strength*m); }
  // 가드 피해 = 공격 피해 x (힘-맷집)/힘 x guardMult. 맞는 공격이 셀수록 가드해도 더 들어간다
  guardDamageOf(type, def, sub){
    const m=CFG.attacks[type].guardMult; return Math.round(this.damageOf(type,sub)*Math.max(0,this.strength-def.toughness)/this.strength*(m===undefined?1:m));
  }
  attackFor(slot){ return this.loadout[slot]||slot; }   // 슬롯에 기술이 장착되어 있으면 그 기술로 대체
  costOf(type){ const d=CFG.attacks[type]; return d.costAs ? this.costOf(d.costAs) : this.damageOf(type)*CFG.staminaCostScale*(d.staminaMult||1); }
  startAttack(type){
    if(!this.canAct || this.slowed || this.attack || this.guard || this.y>0) return;
    noise(0.12, this===player?900:600, 0.12);   // 휘두르는 소리
    if(CFG.attacks[type].fx==="nuke"){ sound(620,0.3); noise(0.35,2500,0.3); }   // 핵주먹: 기 모으는 소리
    if(CFG.attacks[type].rush){ sound(300,0.18); noise(0.18,900,0.25); }          // 드리블: 자세를 낮추는 소리
    this.attack={ type, t:0, done:false, chain: clock-this.lastHitAt<=CFG.comboGap };
    this.stamina=Math.max(0,this.stamina-this.costOf(type));
    if(this.stamina===0) this.exhausted=true;
  }
  jump(){ if(this.canAct && this.y===0 && !this.attack) this.vy=CFG.jumpPower; }
  // mx: 오른쪽(+), mz: 상대 쪽(+)
  move(mx, mz, foe, dt){
    if(!this.canAct || (!mx && !mz)) return;
    if(this.attack && CFG.attacks[this.attack.type].rush) return;   // 돌진 기술은 시작부터 후딜레이까지 걸어서 움직일 수 없다
    const d=Math.hypot(foe.x-this.x,foe.z-this.z), fx=(foe.x-this.x)/d, fz=(foe.z-this.z)/d;
    const s=CFG.moveSpeed*this.speed/10*(this.slowed?CFG.slowFactor:1)*dt/Math.hypot(mx,mz);
    this.x+=(fx*mz-fz*mx)*s; this.z+=(fz*mz+fx*mx)*s;
    const nd=Math.hypot(foe.x-this.x,foe.z-this.z);
    if(nd<CFG.minDistance){ this.x=foe.x-(foe.x-this.x)/nd*CFG.minDistance; this.z=foe.z-(foe.z-this.z)/nd*CFG.minDistance; }
    this.x=Math.max(-CFG.ring,Math.min(CFG.ring,this.x)); this.z=Math.max(-CFG.ring,Math.min(CFG.ring,this.z));
  }
  update(dt, foe){
    this.stun=Math.max(0,this.stun-dt); this.groggy=Math.max(0,this.groggy-dt); this.flash=Math.max(0,this.flash-dt);
    this.stagger=Math.max(0,this.stagger-dt);
    this.stamina=Math.min(this.maxStamina,this.stamina+CFG.regen*dt);
    if(this.stamina===this.maxStamina) this.exhausted=false;
    this.vy-=CFG.gravity*dt; this.y=Math.max(0,this.y+this.vy*dt); if(this.y===0) this.vy=0;
    const a=this.attack;
    if(!a) return;
    a.t+=dt*this.speed/10;
    const def=CFG.attacks[a.type];
    if(def.rush) return this.updateRush(a,def,dt,foe);
    if(!a.done && a.t>=def.hit){ a.done=true; resolveHit(this,foe,a); }
    if(a.t>=def.time) this.attack=null;
  }
}
// 돌진 기술(드리블) 진행: 준비 → 돌진 → 연속 펀치 → 후딜레이. server/sim.js 의 Fighter.updateRush 와 같아야 한다.
Fighter.prototype.updateRush=function(a,def,dt,foe){
  const R=def.rush, P=def.punches;
  if(a.t>=R.at && !a.rushDone){
    if(!a.dir){ const d=Math.hypot(foe.x-this.x,foe.z-this.z)||1; a.dir=[(foe.x-this.x)/d,(foe.z-this.z)/d]; sound(160,0.3); noise(0.3,1500,0.4); }   // 돌진 방향은 이때 고정
    const end=R.at+R.dur;
    if(a.t<end){
      const s=R.speed*dt*this.speed/10;                      // a.t 가 흐르는 속도와 같은 비율
      const ring=v=>Math.max(-CFG.ring,Math.min(CFG.ring,v));
      if(a.grab){                                            // 붙잡은 상대를 끌고 간다: 상대가 움직인 만큼 나도 같이 움직여 간격을 유지 (링 끝에서 멈춤)
        const fx=ring(foe.x+a.dir[0]*s), fz=ring(foe.z+a.dir[1]*s), dx=fx-foe.x, dz=fz-foe.z;
        foe.x=fx; foe.z=fz; this.x=ring(this.x+dx); this.z=ring(this.z+dz);
      } else {
        this.x=ring(this.x+a.dir[0]*s); this.z=ring(this.z+a.dir[1]*s);
        const nd=Math.hypot(foe.x-this.x,foe.z-this.z);
        if(nd<CFG.minDistance){ this.x=foe.x-(foe.x-this.x)/nd*CFG.minDistance; this.z=foe.z-(foe.z-this.z)/nd*CFG.minDistance; }
        if(Math.hypot(foe.x-this.x,foe.z-this.z)<=R.stop){   // 붙었다 → 돌진 충돌(가드 무시, 1회) 후 끌고 가기 시작
          a.grab=true; resolveHit(this,foe,a,"rush"); a.rushHit=true;
          foe.stun=Math.max(foe.stun,end-a.t);               // 끌려가는 동안은 움직일 수 없다 (끝나는 순간 풀려서 연속 펀치를 가드할 수 있다)
        }
      }
    }
    if(a.t>=end){ a.rushDone=true; if(!a.rushHit) resolveHit(this,foe,a,"rush"); }   // 끝까지 붙지 못했으면 여기서 충돌 판정
  }
  a.pn=a.pn||0;
  while(this.attack===a && a.rushDone && a.pn<P.n && a.t>=P.at+a.pn*P.gap){ a.pn++; noise(0.08,1400,0.25); resolveHit(this,foe,a,"punch"); }   // 펀치마다 따로 판정 (가드 가능)
  if(this.attack===a && a.t>=def.time) this.attack=null;
};
function resolveHit(att, def, a, sub){
  const cd=CFG.attacks[a.type];
  if(Math.hypot(att.x-def.x, att.z-def.z)>(sub==="rush"?cd.rush.contact:(cd.range||CFG.range))){ return; }
  att.lastHitAt=clock;
  if(def.guard && sub!=="rush"){                  // 돌진 충돌은 가드를 무시한다
    const dmg=att.guardDamageOf(a.type,def,sub);
    def.hp=Math.max(0,def.hp-dmg); sound(180,0.08); noise(0.06,3500,0.5); shake=0.04;
    if(CFG.attacks[a.type].fx==="nuke"){ shake=0.14; sound(60,0.4); noise(0.3,1200,0.8); }
    impact(def===player,true,dmg,a.type);
    if(def===enemy) burst(5);
    return;
  }
  const dmg=att.damageOf(a.type,sub);
  def.hp=Math.max(0,def.hp-dmg);
  const da=def.attack, armor=da && da.t<(CFG.attacks[da.type].prep||0);   // 준비 모션 중이면 유지
  def.stun=sub==="rush"?0:dmg*CFG.stunPerDamage;      // 돌진 충돌은 경직을 주지 않는다 → 이어지는 연속 펀치를 가드할 기회가 남는다
  if(!armor) def.attack=null; def.guard=false; def.flash=0.18;
  def.stagger=def.staggerMax=0.3+dmg*0.025; def.power=Math.min(1,dmg/18);
  def.side=CFG.attacks[a.type].side!==undefined?CFG.attacks[a.type].side:{ jab:-0.35, straight:0.35, hook:1 }[animOf(a.type)];
  noise(0.08+dmg*0.006, 1800, 0.9);
  impact(def===player,false,dmg,a.type);
  if(def===enemy) burst(6+dmg);
  def.combo=(a.chain?def.combo:0)+dmg;
  sound(a.type==="hook"?70:110, 0.18);
  shake=dmg*(def===player?0.012:0.006); hitStop=0.04+dmg*0.003;
  if(CFG.attacks[a.type].fx==="nuke"){            // 핵주먹: 폭발음, 더 큰 흔들림과 멈춤
    sound(38,0.7); sound(160,0.35); noise(0.5,700,1); noise(0.25,6000,0.8);
    shake*=1.7; hitStop+=0.1; def.flash=0.45; excite(1);
  }
  if(sub==="rush"){ sound(48,0.5); noise(0.3,900,0.9); shake*=1.8; hitStop+=0.06; }     // 드리블 돌진 충돌: 묵직한 충격
 
  if(def.hp>0 && def.combo>=def.hp/CFG.groggyDivisor){ def.groggy=CFG.groggyTime; def.combo=0; }
}

// 타격 파편: 상대 얼굴 앞에서 튀어나감
let sparks=[];
function burst(n){
  const d=Math.hypot(player.x-enemy.x,player.z-enemy.z);
  const at=[enemy.x+(player.x-enemy.x)/d*0.3, 1.52, enemy.z+(player.z-enemy.z)/d*0.3];
  const r=()=>Math.random()-0.5;
  for(let i=0;i<n;i++) sparks.push({ p:[...at], v:[r()*3+-hitDir*2.2*(player.z-enemy.z)/d,r()*3+0.8,r()*3+hitDir*2.2*(player.x-enemy.x)/d], life:0.2+Math.random()*0.2 });
}
function updateSparks(dt){
  for(const q of sparks){ q.life-=dt; q.v[1]-=7*dt; q.p=q.p.map((v,i)=>v+q.v[i]*dt); }
  sparks=sparks.filter(q=>q.life>0);
}

/* ========== 4. 상대 AI ========== */
const ai={ dashAt:0, think:0, mx:0, mz:0, guardTime:0, seen:null, answered:null, chained:0, wasStunned:false };
function aiStrike(){
  ai.guardTime=0; enemy.guard=false;
  const k=Math.random(), base=enemyDef.press?(k<0.55?"jab":"hook"):k<0.4?"jab":k<0.75?"straight":"hook", sp=enemy.loadout[base];   // 압박형: 근접에서는 잽과 훅만
  enemy.startAttack(sp && enemy.stamina>=enemy.costOf(sp) ? sp : base);   // 전용 기술은 스태미나가 충분할 때만
}
function updateAI(dt){
  const P=enemyDef.press, me=enemy, A=P?{...CFG.ai,attack:P.attack,think:P.think}:CFG.ai, d=Math.hypot(me.x-player.x,me.z-player.z), tired=me.exhausted||me.stamina<30;
  if(player.attack && player.attack!==ai.seen){        // 새 공격에 한 번 반응
    ai.seen=player.attack; const r=Math.random();
    if(d<CFG.range+0.2){
      if(r<A.guard) ai.guardTime=0.45;
      else if(r<A.guard+A.dodge){ ai.mz=-1; ai.mx=Math.random()<0.5?-1:1; ai.think=0.3; }
    }
  }
  if(me.stun>0) ai.wasStunned=true;                    // 연타에서 빠져나오기
  else if(ai.wasStunned){ ai.wasStunned=false; if(Math.random()<A.recover) ai.guardTime=0.45; }
  if(!tired && d<CFG.range){
    const a=player.attack;
    if(a && a.done && ai.answered!==a && me.canAct){    // 빈틈 반격
      ai.answered=a; if(Math.random()<A.counter) aiStrike();
    }
    if(!me.attack && me.canAct && clock-me.lastHitAt<=CFG.comboGap && ai.chained!==me.lastHitAt){
      ai.chained=me.lastHitAt; if(Math.random()<A.combo) aiStrike();
    }
  }
  ai.guardTime-=dt; ai.think-=dt;
  me.guard=ai.guardTime>0 && me.canAct && !me.attack && me.y===0;
  if(ai.think<=0){
    ai.think=A.think[0]+Math.random()*(A.think[1]-A.think[0]); ai.mx=0; ai.mz=0;
    const r=Math.random();
    // 압박형(호난도): 멀면 돌진 기술을 적극적으로 쓰고, 쓰고 나면 재사용 대기시간(cd)이 지날 때까지 일반 공격으로 싸운다
    const dr=P&&me.loadout.straight;
    if(dr && !me.attack && me.canAct && !tired && d>=P.dashMin && d<=P.dashMax && clock>=ai.dashAt && me.stamina>=me.costOf(dr) && Math.random()<P.dashChance){
      ai.dashAt=clock+P.cd[0]+Math.random()*(P.cd[1]-P.cd[0]); ai.guardTime=0; me.guard=false; me.startAttack(dr); return;
    }
    if(tired){ ai.mz=d<2.3?-1:0; if(r<0.4) ai.guardTime=0.6; }
    else if(d>CFG.range-0.15) ai.mz=1;
    else if(r<0.2) ai.mx=Math.random()<0.5?-1:1;
    else if(r<0.28 && !P) ai.mz=-1;            // 압박형은 물러서지 않는다
    if(d<CFG.range && !me.guard && Math.random()<(tired?0.15:A.attack)) aiStrike();
  }
  me.move(ai.mx, ai.mz, player, dt);
}

/* ========== 5. 입력 (키보드 + 터치) ========== */
const keys=new Set();
const ACTIONS={ KeyJ:()=>player.startAttack(player.attackFor("jab")), KeyK:()=>player.startAttack(player.attackFor("straight")),
  KeyL:()=>player.startAttack(player.attackFor("hook")), Space:()=>player.jump() };
function press(code){
  if(appMode==="mp") return mpPress(code);            // 멀티플레이: 입력을 서버로 전송
  if(appMode!=="single" || rewardOpen) return;
  if(code==="Escape") return backToMenu();
  if(state==="intro" && code==="Enter") return beginFight();
  if(code==="KeyR" || (code==="Enter" && state!=="fight")) return start();
  keys.add(code);
  if(state==="fight" && ACTIONS[code]) ACTIONS[code]();
}
addEventListener("keydown",e=>{ if(appMode!=="single" && appMode!=="mp") return; e.preventDefault(); if(!e.repeat) press(e.code); });
addEventListener("keyup",e=>keys.delete(e.code));
addEventListener("blur",()=>keys.clear());
for(const b of document.querySelectorAll("[data-k]")){
  b.onpointerdown=e=>{ e.preventDefault(); b.setPointerCapture(e.pointerId); press(b.dataset.k); };
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(b.dataset.k);
}
// 모바일 기기에서만 버튼 표시. 키보드를 쓰면 숨기고, 화면을 터치하면 다시 표시
const isMobile=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
  (navigator.maxTouchPoints>1 && /Macintosh/.test(navigator.userAgent));   // iPadOS
if(isMobile){
  document.body.classList.add("mobile");
  addEventListener("keydown",()=>document.body.classList.add("kbd"));
  addEventListener("pointerdown",e=>{ if(e.pointerType==="touch") document.body.classList.remove("kbd"); });
}
const $=id=>document.getElementById(id);
$("start").onclick=()=>start();
INTRO.fighters.forEach((f,i)=>{
  for(const [tag,text] of [["h2",f.name],...f.lines.map(l=>["p",l])]){
    const el=document.createElement(tag); el.textContent=text; $("words"+i).appendChild(el);
  }
});
$("introVs").textContent=INTRO.versus;
$("introBg").onclick=cv.onclick=()=>beginFight();

/* ========== 6. 모델링과 장면 ========== */
const SKIN=[0.85,0.6,0.45], BLUE=[0.15,0.35,0.85], RED=[0.85,0.1,0.12], DARK=[0.12,0.1,0.1], WHITE=[0.95,0.95,0.95];
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
// 팔다리: 점들(어깨-팔꿈치-손 등)을 잇는 하나의 튜브. 관절은 곡선으로 꺾이고 양 끝은 둥글게 닫힘
// segs: 구간별 [시작 굵기, 끝 굵기, 가운데 불룩한 정도]
function limb(pts, segs, color, line=0.014){
  const sub3=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const unit=a=>{ const l=Math.hypot(...a)||1; return [a[0]/l,a[1]/l,a[2]/l]; };
  const rad=(i,t)=>{ const [a,b,c=0]=segs[i]; return a+(b-a)*t+c*Math.sin(Math.PI*t); };
  const path=[], N=10, F=0.28, last=segs.length-1;     // F: 관절을 둥글리는 구간 비율
  for(let i=0;i<=last;i++){
    const t0=i?F:0, t1=i<last?1-F:1;
    for(let k=0;k<=N;k++){ const t=t0+(t1-t0)*k/N; path.push({ p:mix(pts[i],pts[i+1],t), r:rad(i,t) }); }
    if(i<last){
      const A=mix(pts[i],pts[i+1],1-F), B=pts[i+1], C=mix(pts[i+1],pts[i+2],F), ra=rad(i,1-F), rb=rad(i+1,F);
      for(let k=1;k<N;k++){ const u=k/N; path.push({ p:mix(mix(A,B,u),mix(B,C,u),u), r:ra+(rb-ra)*u }); }
    }
  }
  const rings=[], n=path.length;
  let U=null, first=null, T=null;
  for(let i=0;i<n;i++){
    T=unit(sub3(path[Math.min(n-1,i+1)].p, path[Math.max(0,i-1)].p));
    if(!U) U=cross(T, Math.abs(T[1])<0.9?[0,1,0]:[1,0,0]);
    const k=U[0]*T[0]+U[1]*T[1]+U[2]*T[2]; U=unit(U.map((v,j)=>v-T[j]*k));
    const f={ ...path[i], T, U, V:cross(T,U), a:0 };
    if(!first) first=f;
    rings.push(f);
  }
  const end=rings[n-1], head=[], tail=[];
  for(let k=1;k<=5;k++){ const a=Math.PI/2*k/5; head.unshift({ ...first, a:-a }); tail.push({ ...end, a }); }
  const all=[...head,...rings,...tail], M=16, out=[];
  const vert=(g,j)=>{
    const q=Math.PI*2*j/M, c=Math.cos(g.a), s=Math.sin(g.a);
    const d=[0,1,2].map(x=>(g.U[x]*Math.cos(q)+g.V[x]*Math.sin(q))*c+g.T[x]*s);
    out.push(g.p[0]+d[0]*g.r, g.p[1]+d[1]*g.r, g.p[2]+d[2]*g.r, ...d);
  };
  for(let i=0;i+1<all.length;i++) for(let j=0;j<M;j++){
    const A=all[i], B=all[i+1];
    vert(A,j);vert(B,j+1);vert(B,j); vert(A,j);vert(A,j+1);vert(B,j+1);
  }
  drawDyn(out,color,line);
}
const INK=[0.06,0.04,0.08];
function drawGlove(at,from,color,r,line,cuff=1){      // cuff: 흰 띠 둘레 배율 (굵은 팔에 맞춤)
  const dx=from[0]-at[0], dy=from[1]-at[1], dz=from[2]-at[2], l=Math.hypot(dx,dy,dz)||1;
  const back=k=>[at[0]+dx/l*k, at[1]+dy/l*k, at[2]+dz/l*k];
  draw(SPHERE,back(r*1.15),r*0.6*cuff,[0.95,0.95,0.98],line);
  draw(SPHERE,at,[r,r*0.93,r],color,line,0.4);
  const th=back(r*0.5); th[1]+=r*0.55; draw(SPHERE,th,r*0.48,color,line,0.3);
}
/* ===== 번개(우산봉) 이펙트 =====
   외곽선 없는 단색(gloss -1) 구체를 길게 늘여 번개 선분을 만든다. 푸른 광채(굵게)와 흰 중심선(가늘게)을 겹쳐 그리고,
   가닥·입자 수를 제한해 모바일에서도 가볍다. 번개 공격에서만 호출되며 다른 이펙트(핵주먹 등)와 코드가 섞이지 않는다. */
const LG_CORE=[1,1,1], LG_SKY=[0.66,0.93,1], LG_BLUE=[0.5,0.85,1], LG_DEEP=[0.55,0.88,1];   // 하늘색과 흰색만 사용 (이름은 광채/잔상 층 구분용)
const lgR=n=>{ const x=Math.sin(n*127.1+311.7)*43758.5453; return x-Math.floor(x); };      // 결정적 난수 (0~1)
function lgView(){ const d=Math.hypot(enemy.x-player.x,enemy.z-player.z)||1; return [(enemy.x-player.x)/d,0,(enemy.z-player.z)/d]; }
// A→B 선분: 구를 두 점 방향으로 늘여서 그린다. sh: 위치를 살짝 옮겨 광채가 중심선 뒤로 가게 함
function lgSeg(A,B,th,col,sh){
  let dx=B[0]-A[0], dy=B[1]-A[1], dz=B[2]-A[2]; const L=Math.hypot(dx,dy,dz); if(L<1e-4) return;
  dx/=L; dy/=L; dz/=L;
  const h=Math.abs(dy)>0.9?[1,0,0]:[0,1,0];
  let xx=h[1]*dz-h[2]*dy, xy=h[2]*dx-h[0]*dz, xz=h[0]*dy-h[1]*dx; const xl=Math.hypot(xx,xy,xz)||1; xx/=xl; xy/=xl; xz/=xl;
  const yx=dy*xz-dz*xy, yy=dz*xx-dx*xz, yz=dx*xy-dy*xx;
  draw(LOW,[(A[0]+B[0])/2+sh[0],(A[1]+B[1])/2+sh[1],(A[2]+B[2])/2+sh[2]],[th,th,L/2+th*0.6],col,0,-1,[xx,xy,xz,yx,yy,yz,dx,dy,dz]);
}
// A→B 를 n 마디로 나눠 지그재그로 잇는 번개 한 줄기 (jit: 꺾임 크기). 지나간 점들을 돌려준다
function lgBolt(A,B,n,jit,th,seed,glow,core,sh){
  const pts=[A]; let prev=A;
  for(let k=1;k<=n;k++){
    const u=k/n, p=k===n?B:[A[0]+(B[0]-A[0])*u+(lgR(seed+k*3.1)-0.5)*2*jit, A[1]+(B[1]-A[1])*u+(lgR(seed+k*5.7)-0.5)*2*jit, A[2]+(B[2]-A[2])*u+(lgR(seed+k*7.3)-0.5)*2*jit];
    lgSeg(prev,p,th*2.3,glow,sh);       // 푸른 광채
    lgSeg(prev,p,th,core,[0,0,0]);      // 흰 중심선
    pts.push(p); prev=p;
  }
  return pts;
}
// 주먹 주변 전류: 여러 방향으로 튀는 불규칙한 가닥 + 불똥 + 이동 경로를 따라 남는 짧은 전기 잔상
function lightningFistFx(f,side,at,r,t,active,list){
  const now=performance.now(), a=f.attack;
  if(active){ t.lg=t.lg||{}; t.lg[side]={ until:now+170, I:1 }; }          // 공격이 끝난 직후에도 잠깐 남는 여운
  const st=t.lg&&t.lg[side]; if(!st) return;
  let I;
  if(active){ const d=CFG.attacks[a.type]; I=a.t<d.hit?0.55+0.45*(a.t/d.hit):Math.max(0.35,1-(a.t-d.hit)/(d.time-d.hit)*0.65); st.I=I; }
  else { const left=(st.until-now)/170; if(left<=0){ t.lg[side]=null; return; } I=st.I*left*0.7; }
  const tick=now/45|0, sh=lgView().map(v=>v*0.018), base=tick*17+(side>0?100:0)+(f===player?0:500), th=r*0.1*(0.6+0.6*I);
  const n=Math.max(2,Math.round(2+2*I));
  for(let i=0;i<n;i++){                                                  // 45ms마다 방향이 바뀌며 사방으로 튄다
    const s=base+i*13.37, ang=lgR(s)*6.283, ph=(lgR(s+1)-0.5)*3.1, len=r*(1.6+2.6*lgR(s+2))*(0.55+0.7*I), c=Math.cos(ph);
    const dir=[Math.cos(ang)*c,Math.sin(ph),Math.sin(ang)*c];
    lgBolt([at[0]+dir[0]*r*0.8,at[1]+dir[1]*r*0.8,at[2]+dir[2]*r*0.8],[at[0]+dir[0]*len,at[1]+dir[1]*len,at[2]+dir[2]*len],3,len*0.22,th,s,LG_BLUE,LG_CORE,sh);
  }
  for(let i=0;i<5;i++){                                                  // 주먹에서 튀는 불똥 (크기가 제각각)
    const s=base+50+i*7.1, ang=lgR(s)*6.283, ph=(lgR(s+1)-0.5)*3.1, rr=r*(1.2+1.8*lgR(s+2)), c=Math.cos(ph);
    draw(LOW,[at[0]+Math.cos(ang)*c*rr,at[1]+Math.sin(ph)*rr,at[2]+Math.sin(ang)*c*rr],r*(0.06+0.09*lgR(s+3))*(0.5+I),i%2?LG_SKY:LG_CORE,0,-1);
  }
  if(active) for(let i=Math.max(1,list.length-6);i<list.length;i++){      // 주먹이 지나간 자리: 짧고 불규칙한 전기 잔상
    const k=i/list.length, A=list[i-1], B=list[i], s=base+200+i*9.3;
    lgBolt(A,B,2,r*0.5,th*(0.35+0.65*k),s,LG_DEEP,LG_SKY,sh);
    if(i%3===0){
      const bl=r*(1.8+2*lgR(s+3))*k, d=[lgR(s)-0.5,lgR(s+1)-0.5,lgR(s+2)-0.5];
      lgBolt(B,[B[0]+d[0]*bl,B[1]+d[1]*bl,B[2]+d[2]*bl],2,bl*0.3,th*0.5,s+5,LG_BLUE,LG_SKY,sh);
    }
  }
}
// 적중 순간의 3D 전기 폭발. age: 경과 시간(초), at(a,b,d): 충격 지점 기준 좌표(a 오른쪽, b 위, d 앞), sc: 크기 배율
function drawLightningFx3(age,at,rt,up,fw,sc,seed=0){
  const D=0.6; if(age>=D) return;
  const tick=age*1000/40|0, sh=[fw[0]*0.02,0,fw[2]*0.02], cam=[...rt,...up,...fw], ease=1-(1-Math.min(1,age/0.16))**3;
  const fl=Math.max(0,1-age/0.14);
  if(fl>0){                                                              // 거의 흰색의 청백색 섬광 (0.14초에 급격히 줄어든다)
    const R=(0.2+0.55*fl)*sc;
    draw(SPHERE,at(0,0,0.12),[R,R,0.012],[0.78,0.94,1],0,-1,cam);
    draw(SPHERE,at(0,0,0.10),[R*0.55,R*0.55,0.012],[1,1,1],0,-1,cam);
  }
  // 타격 순간 전류: 맞을 때마다 방향·길이·꺾임이 무작위로 정해지고, 어느 가닥은 카메라 쪽/안쪽(깊이)으로도 튄다. 끝으로 갈수록 가늘어지며 깜빡이고, 가지가 갈라진다
  const NB=11;
  for(let i=0;i<NB;i++){
    const s0=seed*13.7+i*31.7+3, life=0.16+0.34*lgR(s0+9);
    if(age>life || (age>0.1 && lgR(s0+tick*1.9)<0.32)) continue;                // 깜빡임
    const ang=lgR(s0)*6.283+age*(lgR(s0+4)-0.5)*3, elev=(lgR(s0+5)-0.5)*1.6;   // 임의의 방향 (평면 + 깊이)
    const len=(0.45+0.8*lgR(s0+1))*ease*sc, fade=1-age/life, th=0.017*sc*(0.45+0.55*fade);
    const dir=[Math.cos(ang)*Math.cos(elev*0.5),Math.sin(ang)*Math.cos(elev*0.5),Math.sin(elev)*0.8];
    const tip=[dir[0]*len,dir[1]*len,dir[2]*len*0.6];
    const pts=lgBolt(at(dir[0]*0.06*sc,dir[1]*0.06*sc,0),at(tip[0],tip[1],tip[2]),6,len*0.17,th,s0+tick*11,LG_BLUE,LG_CORE,sh);
    for(let k=2;k<pts.length-1;k++){                                           // 꺾이는 지점에서 갈라지는 가지
      if(lgR(s0+k*2.3+tick*0.5)<0.55) continue;
      const fa=ang+(lgR(s0+k)<0.5?-1:1)*(0.5+lgR(s0+k*1.3)*0.9), fl=len*(0.18+0.22*lgR(s0+k*2.1))*(1-k/pts.length*0.5);
      const P=pts[k];
      lgBolt(P,[P[0]+rt[0]*Math.cos(fa)*fl+up[0]*Math.sin(fa)*fl, P[1]+rt[1]*Math.cos(fa)*fl+up[1]*Math.sin(fa)*fl+0, P[2]+rt[2]*Math.cos(fa)*fl+fw[2]*(lgR(s0+k*3.3)-0.5)*fl],3,fl*0.3,th*0.6,s0+tick*7+k,LG_BLUE,LG_SKY,sh);
    }
  }
  for(let ring=0;ring<2;ring++){                                         // 전기 충격파: 지직거리며 퍼지는 고리
    const v=(age-ring*0.05)/0.38; if(v<=0||v>=1) continue;
    const rr=(0.15+v)*sc*(ring?0.8:1), sz=0.026*sc*(1-v)**0.8*(ring?0.7:1), N=ring?18:24;
    for(let i=0;i<N;i++){
      const a=i/N*6.283+ring*0.2, w=1+(lgR(i*3+tick*2+ring*50)-0.5)*0.22;
      draw(LOW,at(Math.cos(a)*rr*w,Math.sin(a)*rr*w,0.04),sz,LG_CORE,0,-1);      // 충격파 고리는 두 겹 모두 흰색
    }
  }
  for(let i=0;i<16;i++){                                                 // 전기 입자: 크기·방향·수명이 제각각, 서서히 작아지며 사라진다
    const s=i*17.3+77, life=0.25+0.35*lgR(s); if(age>=life) continue;
    const sp=(0.9+1.8*lgR(s+1))*sc, ang=lgR(s+2)*6.283, ox=Math.cos(ang)*sp, oy=Math.sin(ang)*sp, oz=(lgR(s+3)-0.5)*sp*0.8;
    const p=at(ox*age,oy*age-0.8*age*age,oz*age), size=(0.012+0.02*lgR(s+4))*sc*(0.4+0.6*(1-age/life));
    if(i%2){ const g=Math.max(0,age-0.03); lgSeg(at(ox*g,oy*g-0.8*g*g,oz*g),p,size*0.6,LG_CORE,[0,0,0]); }     // 꼬리 달린 불똥
    else draw(LOW,p,size,i%4===0?LG_CORE:LG_SKY,0,-1);
  }
  if(age<0.3) draw(LOW,at(0,0,0.06),0.07*sc*(1-age/0.3),LG_CORE,0,-1);   // 충격 지점의 잔광
}
const trails=new WeakMap();                     // 주먹 잔상
function trail(f,side,at,r){
  let t=trails.get(f);
  if(!t) trails.set(f,t={});

  const a=f.attack;
  const big=a&&CFG.attacks[a.type].fx==="nuke";
  const lightning=a&&CFG.attacks[a.type].fx==="lightning";

  const on=a && !a.echo &&
    handActive(a,side) &&
    (animOf(a.type)==="dribble" || a.t<CFG.attacks[a.type].hit+(big?0.22:lightning?0.16:0.08));

  const list=on?(t[side]||[]):[];
  lightningFistFx(f,side,at,r,t,!!(on&&lightning),list);     // 번개: 주먹 전류 + 경로 잔상 (그 외 공격에서는 바로 반환)

  for(let i=1;i<list.length;i++){
    for(const u of [0,0.5]){
      const k=(i+u)/(list.length+2);
      const pos=mix(list[i-1],list[i],u);

      if(big){
        draw(LOW,pos,r*(0.5+1.5*k),
          mix([1,0.2,0.05],[1,0.95,0.55],k),0,-1);
      }
      else if(lightning){ /* 번개의 잔상은 lightningFistFx 에서 그린다 */ }
      else{
        draw(LOW,pos,r*k,[1,1,1],0,-1);        // 기본 공격 잔상: 흰색
      }
    }
  }

  if(on){
    list.push(at);
    if(list.length>(big?11:lightning?10:5)) list.shift();
  }

  t[side]=list;
}
// 주먹이 뻗는 정도 (0~1)
function reach(f){
  const a=f.attack; if(!a||a.echo) return 0;
  const d=CFG.attacks[a.type];
  return a.t<d.hit ? (a.t/d.hit)**2 : Math.max(0,1-(a.t-d.hit)/(d.time-d.hit));
}
// 핵주먹 진행도: -1(주먹을 끝까지 뒤로 뺌) → 1(내리꽂는 순간) → 0(회수)
function nukeP(f){
  const a=f.attack, d=CFG.attacks[a.type]; if(a.echo) return 0;
  if(a.t<d.hit){ const pr=d.prep/d.hit, u=a.t/d.hit; return u<pr ? -(1-(1-u/pr)**2) : -1+2*((u-pr)/(1-pr))**0.6; }
  return Math.max(0,1-(a.t-d.hit)/(d.time-d.hit));
}
// 드리블(돌진 + 연속 펀치) 진행 단계: prep 준비 → rush 돌진 → punch 연속 펀치 → rest 후딜레이. lean = 몸을 앞으로 숙이는 정도(0~1)
function dribPhase(f){
  const a=f.attack, d=a&&CFG.attacks[a.type]; if(!d||!d.rush) return null;
  const R=d.rush, P=d.punches, t=a.t, pe=P.at+P.n*P.gap;
  if(t<R.at) return { ph:"prep", u:t/R.at, lean:t/R.at };
  if(t<P.at) return { ph:"rush", u:(t-R.at)/(P.at-R.at), lean:1 };
  if(t<pe)   return { ph:"punch", u:(t-P.at)/(pe-P.at), lean:0.6 };
  return { ph:"rest", u:(t-pe)/(d.time-pe), lean:0.5 };
}
// 연속 펀치에서 side 쪽 주먹이 뻗은 정도 (0~1). 펀치는 왼손부터 번갈아 나간다
function dribEnv(f,side){
  const a=f.attack, d=a&&CFG.attacks[a.type]; if(!d||!d.rush) return 0;
  const P=d.punches; let m=0;
  for(let i=0;i<P.n;i++){ if((i%2===0?-1:1)!==side) continue; const w=(a.t-(P.at+i*P.gap))/(P.gap*1.5); if(w>0&&w<1) m=Math.max(m,Math.sin(w*Math.PI)); }
  return m;
}
// 지금 이 쪽 주먹이 공격 중인가 (잔상/이펙트용)
const handActive=(a,side)=>animOf(a.type)==="dribble" ? dribEnv({attack:a},side)>0.05 : animOf(a.type)==="jab"?side<0:side>0;
// side: -1 왼손, 1 오른손. 반환값: [좌우, 높이, 앞] 위치
function glovePos(f, side, base, far, fp){
  const type=f.attack&&animOf(f.attack.type), active=type && (type==="jab"?side<0:side>0);
  if(f.guard) return [side*0.12, base[1]+0.14, base[2]-0.05];
  const p=[side*base[0], base[1]-(f.groggy>0||f.exhausted?0.18:0), base[2]];
  if(type==="dribble"){                                // 호난도 드리블: 두 손을 모두 쓴다
    const dp=dribPhase(f), q=fp?0.45:1, now=performance.now()/1000, o=[...p];
    if(dp.ph==="prep"){ o[0]-=side*0.07*q*dp.u; o[1]-=0.14*q*dp.u; o[2]-=0.14*dp.u; return o; }                        // 주먹을 몸 쪽으로 당겨 웅크림
    if(dp.ph==="rush"){ o[0]-=side*0.09*q; o[1]-=0.22*q; o[2]+=Math.sin(now*34+side*1.6)*0.1*q-0.06; return o; }       // 달리는 팔 흔들기
    if(dp.ph==="rest"){ o[0]+=side*0.03*q; o[1]-=0.5*q*Math.min(1,dp.u*5+0.3)*(1-Math.max(0,dp.u-0.8)*4); o[2]-=0.14; return o; }   // 팔이 축 늘어진 무방비 상태
    return mix(o,[side*0.04,far[1],far[2]],dribEnv(f,side));                                                          // 연속 펀치: 번갈아 뻗는다
  }
  if(!active) return p;
  if(type==="nuke"){                                   // 크게 뒤로 빼서 모았다가 내리꽂는다
    const a=f.attack, d=CFG.attacks[a.type]; if(a.echo) return p;
    // fp(1인칭): 주먹이 화면 오른쪽 아래 구석으로 빠졌다가(몸 쪽으로 당김) 위에서 아래로 포물선을 그리며 한가운데로 꽂힌다
    const wind=fp?[0.44,-0.28,0.38]:[side*0.55, base[1]+0.16, base[2]-0.6], tgt=fp?[0.02,-0.1,1.22]:[0,far[1],far[2]+0.05], arc=fp?0.2:0;
    const slam=k=>{ const o=mix(wind,tgt,k); o[1]+=Math.sin(k*Math.PI)*arc; return o; };
    if(a.t<d.hit){
      const pr=d.prep/d.hit, u=a.t/d.hit;
      if(u<pr){ const o=mix(p,wind,1-(1-u/pr)**2); if(fp) o[0]+=Math.sin(a.t*95)*0.014*(u/pr); return o; }   // 모으는 동안 주먹이 떨린다
      return slam(((u-pr)/(1-pr))**0.6);
    }
    return mix(p,tgt,Math.max(0,1-(a.t-d.hit)/(d.time-d.hit)));
  }
  const t=reach(f), out=mix(p,[0,far[1],far[2]],t);
  if(type==="hook") out[0]+=side*Math.sin(t*Math.PI)*far[0];
  if(type==="upper"){ out[1]-=Math.sin(t*Math.PI)*0.45; out[0]+=side*Math.sin(t*Math.PI)*0.1; }   // 아래로 내렸다가 올려친다
  return out;
}
const fallAmount=()=>Math.min(1,koTime/0.9)**2;
function drawEnemy(){
  const e=enemy, d=Math.hypot(player.x-e.x,player.z-e.z);
  const fx=(player.x-e.x)/d, fz=(player.z-e.z)/d;
  const k=e.stagger/e.staggerMax;
  const dz=dribPhase(e), dl=dz?dz.lean:0, crouch=1-0.1*dl;       // 드리블: 몸을 낮추고 앞으로 기울인다
  const lean=k*e.power*0.4-dl*0.5, tilt=e.side*k*0.5;
  const fall=e.hp<=0?fallAmount()*1.5:0;             // KO: 뒤로 넘어지는 각도
  const sway=e.groggy>0?Math.sin(clock*7)*0.12:0, back=e.flash*1.2;
  const W=([x,y,z])=>{
    y*=crouch;
    const up=Math.max(0,y-0.7);                          // 상체일수록 크게 흔들림
    x+=up*tilt; z-=up*lean+k*e.power*0.18;
    const yy=Math.max(0.07,y*Math.cos(fall)+z*Math.sin(fall)*0.3);
    z=z*Math.cos(fall)-y*Math.sin(fall);
    return [e.x-fz*x+fx*z, yy+e.y, e.z+fx*x+fz*z];
  };
  drawFighter(e,W,INTRO.fighters[1],sway,back);
}
const animOf=t=>{ const d=CFG.attacks[t]; return (d&&d.anim)||(d&&d.fx==="lightning"?"jab":t); };   // 번개는 기본 잽처럼 왼손으로 (모션·상체 회전·타격 방향 모두 잽과 같다)
// 적 고유 외형(체형 w,h,lean,bulk / 글러브 크기 / 장신구 acc)을 정의하는 자리. 새 적을 추가할 때 사용한다.
const LOOKS={};
// 체형(build): 몸만 바꾼다 (얼굴·능력치·판정·애니메이션 타이밍은 그대로). 값이 없으면 기존 모델 값을 쓴다 → 나/김철수는 변화 없음.
const DEF_BUILD={
  w:1, h:1, lean:0,
  headY:1.545, headZ:0.05, bounce:0,          // 머리 높이/앞뒤, 가벼운 발놀림 정도
  chest:[0.21,0.18,0.14], chestY:1.22,        // 가슴·승모
  trapX:0.1, trap:[0.11,0.065,0.09],          // 어깨 위 둥근 근육
  sx:0.25,                                    // 어깨 관절 좌우 간격
  abs:[0.15,0.19,0.115], belt:[0.17,0.055,0.135], trunks:[0.19,0.145,0.155],
  armK:1, armSq:0.16,                         // 팔 굵기 배율, 팔 길이²(팔꿈치 계산용)
  gBase:[0.2,1.38,0.32],                      // 가드 자세에서 주먹 위치 (좌우, 높이, 앞)
  hipX:0.095, hipY:0.72, footX:0.23, stride:0.1, legK:1, thigh:0.102,  // 다리: 간격, 보폭, 굵기
  topC:null, shortsC:null,                     // 나시티 색 / 반바지 색 (null = 기존: 맨몸 / 팀 색 트렁크)
  hairC:null, jaw:false, brow:false,           // 머리카락 색 / 각진 턱 / 짙은 눈썹·코 (호난도: 뚜렷한 얼굴 윤곽)
  sleeve:false, numC:null, sockC:null, shoeC:null   // 반팔 소매 / 가슴 번호 색 / 양말 색[바탕,띠] / 신발 색
};
const BUILDS={
  // 우산봉: 우사인 볼트 패러디 — 키 크고 날렵한 육상선수. 좁은 어깨, 가는 허리, 길고 탄탄한 팔다리, 넓은 보폭으로 통통 튀는 자세
  usanbong:{ w:0.9, h:1.1, lean:0.16, headY:1.5, headZ:0.1, bounce:0.03,
    chest:[0.175,0.17,0.12], chestY:1.2, trapX:0.085, trap:[0.085,0.055,0.075], sx:0.215,
    abs:[0.115,0.2,0.09], belt:[0.13,0.045,0.105], trunks:[0.15,0.125,0.125],
    armK:0.82, armSq:0.215, gBase:[0.22,1.43,0.45],
    hipX:0.085, hipY:0.74, footX:0.2, stride:0.25, legK:0.82, thigh:0.085,
    topC:[1,0.88,0.02], shortsC:[0.07,0.07,0.09] },   // 샛노란 나시티 + 검은 반바지
  // 마태손: 묵직한 헤비급 — 낮고 넓은 어깨/가슴, 굵은 팔다리, 웅크린 채 턱 앞에 주먹을 붙인 가드
  matason:{ w:1.22, h:1, lean:-0.05, headY:1.545, headZ:0.14, bounce:0,   // 키는 김철수와 같다
    chest:[0.29,0.21,0.18], chestY:1.2, trapX:0.15, trap:[0.15,0.095,0.12], sx:0.33,
    abs:[0.215,0.2,0.16], belt:[0.22,0.06,0.17], trunks:[0.25,0.15,0.19],
    armK:1.38, armSq:0.12, gBase:[0.17,1.36,0.3],
    hipX:0.115, hipY:0.7, footX:0.3, stride:0.04, legK:1.35, thigh:0.15 },
  // 호난도: 크리스티아누 호날두 패러디 — 큰 키에 V자 근육질(넓은 어깨·가슴, 잘록한 허리), 단단한 허벅지. 포르투갈 대표팀을 닮은 빨간 유니폼 + 초록 반바지 + 무릎 양말, 가슴에 7번,
  // 뒤로 넘긴 짙은 머리와 각진 턱·짙은 눈썹. 자세: 가슴을 편 채 어깨를 세우고 주먹을 높이 든 압박형 가드
  hoandou:{ w:1.08, h:1.07, lean:0.08, headY:1.52, headZ:0.08, bounce:0.025,
    chest:[0.27,0.2,0.165], chestY:1.2, trapX:0.12, trap:[0.12,0.075,0.1], sx:0.3,
    abs:[0.15,0.2,0.115], belt:[0.15,0.05,0.12], trunks:[0.2,0.14,0.16],
    armK:1.12, armSq:0.18, gBase:[0.21,1.42,0.38],
    hipX:0.1, hipY:0.73, footX:0.24, stride:0.16, legK:1.12, thigh:0.115,
    topC:[0.8,0.07,0.1], shortsC:[0.02,0.42,0.2], hairC:[0.1,0.07,0.06], jaw:true, brow:true,
    sleeve:true, numC:[1,0.85,0.2], sockC:[[0.8,0.07,0.1],[0.02,0.42,0.2]], shoeC:[0.1,0.1,0.12] }
};
const BASE_LOOK={ w:1, h:1, lean:0, bulk:1, glove:0, acc:[] };
function drawExtras(e,W,look,sway,back){ /* 적 전용 장신구(look.acc)를 그리는 자리. 현재 등록된 장신구 없음 */ }
function drawFighter(e,W,look,sway,back){        // 모델 + 체형 + 장신구
  const B=look.build||{}, w=B.w||look.w||1, h=B.h||look.h||1, ln=B.lean||look.lean||0;
  const W2=([x,y,z])=>W([x*w,y*h,z+Math.max(0,y-0.7)*ln]);
  drawModel(e,W2,look,sway,back); drawExtras(e,W2,look,sway,back);
}
// 핵주먹 주먹의 불꽃 광채와 불씨. sign: 1 = 바깥에서 본 모습(광채는 팔꿈치 쪽), -1 = 1인칭(광채는 주먹 앞쪽)
function nukeGlow(glove,elbow,gr,heat,now,sign){
  const dir=[elbow[0]-glove[0],elbow[1]-glove[1],elbow[2]-glove[2]], dl=Math.hypot(...dir)||1, bk=sign*gr*0.5/dl;
  draw(SPHERE,[glove[0]+dir[0]*bk,glove[1]+dir[1]*bk,glove[2]+dir[2]*bk],gr*(1.3+0.1*Math.sin(now*40)),mix([1,0.3,0.05],[1,0.85,0.2],heat),0,-1);   // 뒤에서 비치는 불꽃 광채
  for(let i=0;i<8;i++){                                                       // 주먹 둘레를 도는 불씨
    const q=now*13+i*0.785, rr=gr*(1.5+0.5*Math.sin(now*9+i*1.7));
    draw(LOW,[glove[0]+Math.cos(q)*rr,glove[1]+Math.sin(q*1.3)*rr,glove[2]+Math.sin(q)*rr],gr*(0.12+0.1*Math.abs(Math.sin(now*17+i))),i%2?[1,0.85,0.25]:[1,0.3,0.08],0,-1);
  }
}
const gait=new WeakMap();
function drawModel(e,W,look,sway,back){
  const skin=e.flash>0?mix(look.skin,WHITE,0.7):look.skin, O=0.014;
  const B={...DEF_BUILD,...(look.build||{})}, sc=(a,k)=>a.map(v=>v*k);
  const now=performance.now()/1000;
  let g=gait.get(e); if(!g) gait.set(e,g={x:e.x,z:e.z,w:0});
  const moved=Math.hypot(e.x-g.x,e.z-g.z)||0; g.x=e.x; g.z=e.z; g.w+=((moved>0.004?1:0)-g.w)*0.2;
  const a=e.attack, isNuke=!!a&&animOf(a.type)==="nuke", np=isNuke?nukeP(e):0;
  const dpz=dribPhase(e), isDrib=!!dpz;
  const tw=isDrib?(dribEnv(e,1)*0.45-dribEnv(e,-1)*0.3):isNuke?(np<0?np*0.7:np*1.1):a?reach(e)*({jab:-0.3,hook:0.65,upper:0.35}[animOf(a.type)]||0.45):0;   // 상체 회전
  const T=([x,y,z])=>W([x*Math.cos(tw), y, z+x*Math.sin(tw)]);
  // 좌표 변환 F가 p 위치에서 돌아간 만큼 구(타원체)도 함께 회전
  const R=(F,p)=>{
    const o=F(p), d=i=>F(p.map((v,j)=>j===i?v+0.01:v)).map((v,k)=>v-o[k]);
    const unit=a=>{ const l=Math.hypot(...a)||1; return a.map(v=>v/l); };
    const y=unit(d(1)); let x=d(0); const k=x[0]*y[0]+x[1]*y[1]+x[2]*y[2]; x=unit(x.map((v,i)=>v-y[i]*k));
    return [...x, ...y, x[1]*y[2]-x[2]*y[1], x[2]*y[0]-x[0]*y[2], x[0]*y[1]-x[1]*y[0]];
  };
  const bk=look.bulk||1, S=(p,r,c,line=O,gl_=0)=>draw(SPHERE,T(p),typeof r==="number"?r*bk:r.map(v=>v*bk),c,line,gl_,R(T,p));
  const bnc=B.bounce&&!e.guard&&!e.attack&&!(e.y>0)?Math.abs(Math.sin(now*9))*B.bounce:0;
  const h=[sway, B.headY+Math.sin(now*4)*0.015+bnc, B.headZ-back], H=(x,y,z)=>[h[0]+x,h[1]+y,h[2]+z];
  const HR=0.178;                                                      // 머리: 구 하나
  S(h,HR,skin);
  if(B.jaw) S(H(0,-0.085,0.03),[0.128,0.1,0.125],skin);                     // 각진 턱
  if(B.hairC){ S(H(0,0.075,-0.05),[0.19,0.14,0.17],B.hairC,O,0.1); S(H(0,0.15,0.045),[0.1,0.05,0.1],B.hairC,O,0.1); }   // 뒤로 넘긴 머리 + 앞머리 볼륨
  // 얼굴: 머리 표면에 붙는 단순한 그림 (점 눈 + 선 입)
  const face=[];
  // 얼굴은 머리 구와 똑같은 중심·회전을 사용해야 움직여도 파묻히지 않음
  const o=T(h), M=R(T,h), front=T(H(0,0,0.01)).map((v,i)=>v-o[i]);
  const zs=Math.sign(M[6]*front[0]+M[7]*front[1]+M[8]*front[2])||1;
  const vtx=([x,y])=>{
    const r=HR+0.004, z=Math.sqrt(Math.max(0,r*r-x*x-y*y))*zs;
    const d=[0,1,2].map(i=>M[i]*x+M[3+i]*y+M[6+i]*z);
    face.push(o[0]+d[0],o[1]+d[1],o[2]+d[2],...d);
  };
  const oval=(cx,cy,rx,ry)=>{
    const P=(k,i)=>[cx+Math.cos(i*Math.PI/10)*rx*k/3, cy+Math.sin(i*Math.PI/10)*ry*k/3];
    for(let k=0;k<3;k++) for(let i=0;i<20;i++) for(const v of [P(k,i),P(k+1,i),P(k+1,i+1),P(k,i),P(k+1,i+1),P(k,i+1)]) vtx(v);
  };
  const stroke=(pts,w)=>{
    for(let i=0;i+1<pts.length;i++){
      const [a,b]=[pts[i],pts[i+1]], l=Math.hypot(b[0]-a[0],b[1]-a[1]), nx=-(b[1]-a[1])/l*w, ny=(b[0]-a[0])/l*w;
      for(const v of [[a[0]+nx,a[1]+ny],[a[0]-nx,a[1]-ny],[b[0]-nx,b[1]-ny],[a[0]+nx,a[1]+ny],[b[0]-nx,b[1]-ny],[b[0]+nx,b[1]+ny]]) vtx(v);
    }
    for(const [x,y] of pts) oval(x,y,w,w);
  };
  const hurt=e.stagger>0||e.flash>0||e.hp<=0;
  for(const s of [-1,1]){
    if(hurt) stroke([[s*0.058,0.062],[s*0.022,0.04],[s*0.058,0.018]],0.007);   // > <
    else oval(s*0.036,0.04,0.018,0.018);
  }
  if(B.brow){                                          // 짙은 눈썹 + 콧대: 얼굴 윤곽을 또렷하게
    for(const s of [-1,1]) stroke([[s*0.078,hurt?0.1:0.088],[s*0.022,hurt?0.088:0.074]],0.0075);
    stroke([[0.004,0.022],[0.012,-0.012],[0,-0.02]],0.0045);
  }
  if(hurt||e.stamina<30) oval(0,-0.048,0.055,0.036);
  else stroke([-3,-2,-1,0,1,2,3].map(i=>[i*0.029,-0.064+i*i*0.0046]),0.009);
  drawDyn(face,INK,0,-1);
  // 몸통: 승모근, 벨트, 트렁크
  const topC=B.topC?(e.flash>0?mix(B.topC,WHITE,0.7):B.topC):skin, shC=B.shortsC||look.gear;
  S([sway/2,B.chestY,-back/2-0.02],B.chest,topC);
  for(const s of [-1,1]){
    S([s*B.trapX+sway/2,B.chestY+0.12,-back/2],B.trap,skin);
  }
  S([0,0.99,0],B.abs,topC);
  S([0,0.87,0],B.belt,WHITE);
  S([0,0.77,0],B.trunks,shC,O,0.15);
  if(B.numC){                                          // 유니폼 가슴의 "7" (둥근 점들로 그린 장식. 가슴 곡면에 붙인다)
    const ch=B.chest, zf=y=>ch[2]*Math.sqrt(Math.max(0.05,1-((y-B.chestY)/ch[1])**2))-0.02-back/2;
    const nc=e.flash>0?mix(B.numC,WHITE,0.7):B.numC;
    for(const [x,y] of [[-0.055,1.29],[-0.027,1.29],[0,1.29],[0.027,1.29],[0.055,1.29],[0.04,1.245],[0.024,1.2],[0.008,1.155],[-0.008,1.11]])
      S([x+sway/2,y,zf(y)+0.004],[0.017,0.017,0.01],nc,0,-1);
  }
  for(const s of [-1,1]){
    const sh=T([s*B.sx+sway/2,1.33,-back/2]), glove=W(glovePos(e,s,B.gBase,[0.3,1.52,0.95]));
    // 팔꿈치: 팔 길이를 일정하게 유지
    const mid=mix(sh,glove,0.5), d=Math.hypot(glove[0]-sh[0],glove[1]-sh[1],glove[2]-sh[2]), k=Math.sqrt(Math.max(0,B.armSq-d*d/4));
    const out=W([s,1.33,0]), c=W([0,1.33,0]);
    const elbow=[mid[0]+(out[0]-c[0])*k*0.5, mid[1]-k*0.85, mid[2]+(out[2]-c[2])*k*0.5];
    limb([sh,elbow,glove],[sc([0.082,0.058,0.014],B.armK),sc([0.058,0.047,0.013],B.armK)],skin);
    if(B.sleeve) limb([sh,mix(sh,elbow,0.42)],[sc([0.094,0.086,0.016],B.armK)],topC);        // 반팔 소매
    let gc=look.gear, gr=look.glove||0.135;
    if(isNuke && s>0){
      const heat=Math.abs(np);
      gc=mix(look.gear, np>0?[1,0.92,0.55]:[1,0.45,0.08], heat*0.9); gr*=1+0.45*heat;
      nukeGlow(glove,elbow,gr,heat,now,1);
    }
    drawGlove(glove,elbow,gc,gr,O,Math.max(1,B.armK)); trail(e,s,glove,(look.glove||0.135)*0.82);
    // 다리: 이동하면 발을 번갈아 딛고, 점프하면 무릎을 접음
    const step=Math.sin(now*11+(s>0?Math.PI:0))*g.w, tuck=e.y>0?0.2:0;
    const hip=[s*B.hipX,B.hipY,0], foot=[s*B.footX,0.09+tuck+Math.max(0,step)*0.09,-s*B.stride+step*0.14-tuck*0.5];
    const knee=mix(hip,foot,0.5); knee[2]+=0.07+tuck*0.6;
    limb([W(hip),W(knee),W(foot)],[sc([0.09,0.064,0.012],B.legK),sc([0.064,0.047,0.018],B.legK)],skin);
    limb([W(hip),W(mix(hip,knee,0.45))],[[B.thigh,B.thigh*0.9]],shC);
    if(B.sockC){                                         // 무릎 양말: 바탕색 + 윗부분 띠
      const sk=e.flash>0?mix(B.sockC[0],WHITE,0.7):B.sockC[0];
      limb([W(mix(knee,foot,0.12)),W(foot)],[sc([0.07,0.054,0.016],B.legK)],sk);
      limb([W(mix(knee,foot,0.1)),W(mix(knee,foot,0.3))],[sc([0.071,0.068,0.016],B.legK)],B.sockC[1]);
    }
    draw(SPHERE,W([foot[0],foot[1]+0.07,foot[2]]),0.075,WHITE,O);
    const shoe=[foot[0],foot[1],foot[2]+0.05];
    draw(SPHERE,W(shoe),[0.09,0.075,0.13],B.shoeC||look.gear,O,0.2,R(W,shoe));
  }
  if(isDrib && dpz.ph==="rush"){                        // 돌진: 몸 뒤로 길게 끌리는 속도선 + 발밑 먼지
    for(const [x,y,l] of [[-0.5,0.5,0.9],[0.5,0.7,0.7],[-0.42,1.05,1],[0.45,1.3,0.8],[-0.55,1.5,0.6],[0.58,0.3,0.7]]){
      const p0=[x,y,-0.25-l*0.5]; draw(SPHERE,W(p0),[0.014,0.014,l*0.5],[0.9,0.97,1],0,-1,R(W,p0));
    }
  }
  if(isNuke){                                          // 발밑에 퍼지는 충격파
    const heat=Math.abs(np), r=0.45+heat*0.55+0.05*Math.sin(now*25);
    draw(SPHERE,[e.x,0.012,e.z],[r,0.003,r],[1,0.4,0.05],0,-1);
    draw(SPHERE,[e.x,0.016,e.z],[r*0.76,0.003,r*0.76],[1,0.9,0.4],0,-1);
  }
  if(e.groggy>0) for(let i=0;i<3;i++){ const q=now*5+i*2.1; draw(LOW,W(H(Math.cos(q)*0.25,0.25,Math.sin(q)*0.25)),0.035,[1,0.9,0.2],0.01,-1); }
  if(e.exhausted) for(const s of [-1,1]){ const q=(now*1.4+(s>0?0.5:0))%1; draw(LOW,W(H(s*(0.18+q*0.1),0.08-q*0.25,0.08)),[0.018,0.028,0.018],[0.55,0.85,1],0.006,-1); }
}
// ---------- 관중 ----------
let cheer=0, lastRoar=0, gfxPrev={}, hits=[], hitDir=0;
// 관중 함성: 제각각의 목소리 + 휘파람을 경기장 울림에 통과
const CROWD={ voices:30, echo:0.55 };
let hall=null;
function hallInput(){                       // 넓은 실내의 잔향
  if(hall) return hall;
  hall=audio.createGain(); const comp=audio.createDynamicsCompressor(); comp.connect(audio.destination); hall.connect(comp);   // 소리 깨짐 방지
  const sr=audio.sampleRate, ir=audio.createBuffer(2,sr*1.5|0,sr), conv=audio.createConvolver(), wet=audio.createGain();
  for(let c=0;c<2;c++){ const d=ir.getChannelData(c); for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*(1-i/d.length)**3; }
  conv.buffer=ir; wet.gain.value=CROWD.echo; hall.connect(conv); conv.connect(wet); wet.connect(comp);
  return hall;
}
function filter(type,freq,q,to){ const f=audio.createBiquadFilter(); f.type=type; f.frequency.value=freq; f.Q.value=q; f.connect(to); return f; }
function swell(at,peak,rise,end,to){        // 커졌다가 사라지는 음량
  const g=audio.createGain(); g.gain.setValueAtTime(0.001,at);
  g.gain.exponentialRampToValueAtTime(peak,at+rise); g.gain.exponentialRampToValueAtTime(0.001,end); g.connect(to); return g;
}
function voice(at,end,f,peak,to,wave="sawtooth"){
  const o=audio.createOscillator(), lfo=audio.createOscillator(), depth=audio.createGain();
  o.type=wave; o.frequency.setValueAtTime(f*0.8,at);
  o.frequency.linearRampToValueAtTime(f*(1.1+Math.random()*0.25),at+(end-at)*0.3);
  o.frequency.linearRampToValueAtTime(f*0.75,end);
  lfo.frequency.value=4+Math.random()*4; depth.gain.value=f*0.04; lfo.connect(depth); depth.connect(o.frequency);   // 목소리 떨림
  o.connect(swell(at,peak,0.08+Math.random()*0.25,end,to)); o.start(at); lfo.start(at); o.stop(end); lfo.stop(end);
}
function roar(vol,len){
  const now=performance.now()/1000; if(!audio||now-lastRoar<0.35) return; lastRoar=now;
  const t=audio.currentTime, end=t+len+0.5, out=hallInput();
  const vowels=[[750,1150],[550,900],[650,1700]].map(fs=>{           // 아 · 오 · 에
    const bus=audio.createGain(); fs.forEach(f=>bus.connect(filter("bandpass",f,5,out))); return bus;
  });
  for(let i=0;i<CROWD.voices;i++){
    const at=t+Math.random()*0.3;
    voice(at, at+len*(0.6+Math.random()*0.6), Math.random()<0.6?120+Math.random()*130:260+Math.random()*260, vol*0.2, vowels[i%3]);
  }
  if(vol>0.45) for(let i=0;i<2;i++){ const at=t+0.2+Math.random()*0.5; voice(at,at+0.7,1900+Math.random()*700,vol*0.05,out,"sine"); }  // 휘파람
}
function excite(v){ cheer=Math.max(cheer,v); roar(0.15+v*0.45,0.5+v*1.3); }
function drawCrowd(){
  const now=performance.now()/1000, rows=isMobile?2:3, R=CFG.ring+1.5;
  draw(BOX,[0,-0.95,0],[11,0.1,11],[0.07,0.08,0.15]);
  for(let row=0;row<rows;row++) for(let side=0;side<4;side++) for(let i=-6;i<=6;i++){
    const seed=i*7.3+row*13.1+side*29.7, u=i*0.68+row*0.3, v=R+row*0.85;
    const x=side<2?u:(side===2?v:-v), z=side<2?(side?v:-v):u;
    const y=-0.55+row*0.42+(cheer>0.02?Math.abs(Math.sin(now*9+seed))*0.22*cheer:Math.sin(now*1.7+seed)*0.015);
    const c=[0.25+0.2*Math.abs(Math.sin(seed)),0.2+0.15*Math.abs(Math.sin(seed*2)),0.35+0.25*Math.abs(Math.cos(seed))];
    draw(LOW,[x,y+0.55,z],[0.25,0.34,0.25],c,row?0:0.02);
    draw(LOW,[x,y+1,z],0.15,[0.55,0.4,0.36],row?0:0.02);
    if(cheer>0.3) for(const s of [-0.25,0.25]) draw(LOW,side<2?[x+s,y+1.15,z]:[x,y+1.15,z+s],[0.07,0.17,0.07],c);
  }
}
// ---------- 타격 이펙트 (실제 타격 때만 호출) ----------
function impact(mine,guard,dmg,type){
  hitDir={ jab:-0.35, straight:0.35, hook:1, upper:0.2, nuke:0.6 }[animOf(type)]||0;

  const fx=(CFG.attacks[type]||{}).fx;
  const now=performance.now();

  if(!guard && fx==="nuke"){
    // 기존 핵주먹 이펙트 유지
    fx3.push({t:now,mine});
  }
  else if(!guard && fx==="lightning"){
    // 번개: 3D 충격파 + 2D 화면 효과
    const seed=Math.random()*1000;
    fx3.push({t:now,mine,fx:"lightning",seed});
    hits.push({
      t:now,
      mine,
      guard,
      pow:Math.min(1,dmg/18),
      fx,
      seed
    });
  }
  else{
    hits.push({
      t:now,
      mine,
      guard,
      pow:Math.min(1,dmg/18),
      fx
    });
  }

  excite(guard?0.15:0.3+Math.min(1,dmg/18)*0.5);
}
// ---------- 3D 이펙트: 캐릭터와 같은 검은 외곽선 + 단색 셀 스타일. 글자는 쓰지 않는다 ----------
let fx3=[];
const FX_COL=[[0.85,0.1,0.12],[1,0.55,0.1],[1,0.88,0.3],[1,0.98,0.85]];     // 빨강 → 주황 → 노랑 → 백색
function drawFx3(eye,f){
  const now=performance.now(), DUR=900; fx3=fx3.filter(q=>now-q.t<DUR);
  const rt=[-f[1],0,f[0]], up=[0,1,0], fw=[f[0],0,f[1]], L=0;
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  for(const q of fx3){
    const age=(now-q.t)/1000, u=age*1000/DUR, e=1-(1-Math.min(1,u*2.4))**3, shrink=1-Math.max(0,(u-0.45)/0.55)**1.6;
    const SHIFT=-0.34;                                  // 화면 왼쪽(-)으로 치우침
    const c=q.mine?[eye[0]+f[0]*1.0+rt[0]*SHIFT,eye[1]-0.02,eye[2]+f[1]*1.0+rt[2]*SHIFT]:[enemy.x,1.52,enemy.z];
    const at=(a,b,d=0)=>[c[0]+rt[0]*a+up[0]*b+fw[0]*d, c[1]+rt[1]*a+up[1]*b+fw[1]*d, c[2]+rt[2]*a+up[2]*b+fw[2]*d];
    if(q.fx==="lightning"){ drawLightningFx3(age,at,rt,up,fw,q.mine?1:1.3,q.seed||0); continue; }      // 번개 전용 3D 전기 폭발
   const wob=1+0.06*Math.sin(now*0.05);
    const cam=[...rt,...up,...fw];
    for(let i=0;i<10;i++){                                                         // 뒤쪽의 굵은 별 모양 가시 (빨강/주황)
      const a=i*Math.PI/5+0.3, d=[rt[0]*Math.cos(a)+up[0]*Math.sin(a),Math.sin(a),rt[2]*Math.cos(a)], len=(0.26+(i%2)*0.1)*e, y=cross(d,fw);
      draw(SPHERE,at(Math.cos(a)*(0.15+len),Math.sin(a)*(0.15+len),0.05),[0.075*shrink,0.075*shrink,Math.max(0.001,len)*shrink],FX_COL[i%2],L,-1,[...fw,...y,...d]);
    }
    [[0.30,0,0],[0.22,-0.03,1],[0.14,-0.06,2],[0.07,-0.09,3]].forEach(([r,d,i])=>   // 카메라를 마주보는 겹원판 (셀 스타일)
      draw(SPHERE,at(0,0,d),[r*(0.3+e*0.9)*shrink*wob,r*(0.3+e*0.9)*shrink*wob,0.01],FX_COL[i],L,-1,cam));
    for(let i=0;i<12;i++){                                                         // 사방으로 뻗는 가는 선
      const a=i*Math.PI/6+0.2, d=[rt[0]*Math.cos(a)+up[0]*Math.sin(a),Math.sin(a),rt[2]*Math.cos(a)], len=(0.14+(i%3)*0.07)*e, r0=0.42+0.35*e;
      const y=cross(d,fw), mid=at(Math.cos(a)*(r0+len),Math.sin(a)*(r0+len),0);
      draw(SPHERE,mid,[0.022*shrink,0.022*shrink,Math.max(0.001,len)*shrink],FX_COL[i%2?2:3],0,-1,[...fw,...y,...d]);
    }
    for(const [d0,col] of [[0,3],[0.12,2]]){                                       // 구슬을 이어 만든 충격파 고리
      const v=Math.max(0,(u-d0)/(1-d0)); if(!v) continue; const rr=0.2+v*1.1, sz=0.04*(1-v)**0.7;  /* 충격파 고리: 완전한 흰색(무조명) */
      for(let i=0;i<20;i++){ const a=i*Math.PI/10; draw(SPHERE,at(Math.cos(a)*rr,Math.sin(a)*rr,0.06),sz,[1,1,1],0,-1); }
    }
    for(let i=0;i<16;i++){                                                         // 튀는 파편 (중력)
      const a=i*2.399+1, sp=0.45+((i*37)%10)/11, tt=Math.min(age,0.8);
      draw(LOW,at(Math.cos(a)*sp*tt*1.4,Math.sin(a)*sp*tt*1.4-2.6*tt*tt,((i%4)-1.5)*0.12*tt),(0.025+0.012*(i%3))*shrink,FX_COL[(i%3)+1],0,-1);
    }
  }
}
const fx2=document.getElementById("fx2");
function drawImpacts(){
  const c=fx2.getContext("2d"), W_=innerWidth, H_=innerHeight, now=performance.now();
  if(fx2.width!==W_||fx2.height!==H_){ fx2.width=W_; fx2.height=H_; }
  c.clearRect(0,0,W_,H_);
  hits=hits.filter(q=>now-q.t<240);
  if(state==="intro") return;
  for(const q of hits){
    const u=(now-q.t)/240, heavy=!q.guard&&(q.pow>0.8||q.fx==="heavy");
    let x=W_*(0.5-hitDir*0.22), y=H_*0.62;
    if(!q.mine && lastVP){
      const m=lastVP, p=[enemy.x,1.55,enemy.z], at=i=>m[i]*p[0]+m[i+4]*p[1]+m[i+8]*p[2]+m[i+12], w=at(3);
      if(w>0){ x=(at(0)/w+1)/2*W_+hitDir*H_*0.06; y=(1-at(1)/w)/2*H_; }
    }
    const R=H_*(q.guard?0.05:0.07+q.pow*0.09)*(0.6+u*0.7);
       if(q.fx==="lightning"){
      // 짧고 강렬한 청백색 화면 섬광
      const flash=Math.max(0,1-u*5);

      c.globalAlpha=flash*0.28;
      c.fillStyle="#b9efff";
      c.fillRect(0,0,W_,H_);

      // 타격 지점에서 무작위로 튀어나가는 지그재그 전류 (가닥마다 방향·길이가 다르고 프레임마다 흔들린다. 갈라지는 가지 포함)
      const tick=(now/45)|0, rnd=n=>{ const v=Math.sin((q.seed||0)*91.3+n*127.1+tick*(n%3?0.7:0.2)*17.3)*43758.5453; return v-Math.floor(v); };
      const bolt=(x0,y0,ang,len,n,wid,sd,depth)=>{
        const pts=[[x0,y0]]; let cx=x0,cy=y0;
        for(let k=1;k<=n;k++){
          const a2=ang+(rnd(sd+k*3.1)-0.5)*1.5, st=len/n*(0.6+rnd(sd+k*5.7)*0.8);
          cx+=Math.cos(a2)*st; cy+=Math.sin(a2)*st; pts.push([cx,cy]);
        }
        for(const [col,wd,al] of [["#75dfff",wid*2.6,0.55],["#ffffff",wid,1]]){
          c.globalAlpha=(1-u)*al; c.strokeStyle=col; c.lineWidth=wd; c.lineJoin="round"; c.lineCap="round";
          c.beginPath(); pts.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py)); c.stroke();
        }
        if(depth<1) for(let k=2;k<pts.length-1;k++) if(rnd(sd+k*2.3)>0.55)
          bolt(pts[k][0],pts[k][1],ang+(rnd(sd+k)<0.5?-1:1)*(0.6+rnd(sd+k*1.7)), len*(0.25+rnd(sd+k*2.9)*0.25), 3, wid*0.6, sd+k*10, depth+1);
      };
      for(let i=0;i<9;i++){
        if(u>0.35 && rnd(i*9.7)<0.3) continue;                                   // 일부 가닥은 먼저 꺼진다 (깜빡임)
        const ang=rnd(i*3.3)*Math.PI*2, len=R*(1.8+rnd(i*5.1)*2.6)*(0.6+Math.min(1,u*4)*0.4);
        bolt(x+Math.cos(ang)*R*0.2,y+Math.sin(ang)*R*0.2,ang,len,6,3.2*(1-u*0.5),i*17+1,0);
      }

      // 하얀색 중심 섬광
      c.globalAlpha=(1-u)*0.7;
      c.fillStyle="#ffffff";
      c.beginPath();
      c.arc(x,y,R*0.3,0,Math.PI*2);
      c.fill();

      continue;
    }
    c.globalAlpha=1-u*u; c.lineJoin="round"; c.lineWidth=2.5; c.strokeStyle="#0a0814";
    if(q.guard){ c.strokeStyle="#ffffff"; c.lineWidth=7; c.beginPath(); c.arc(x,y,R*1.3,0,7); c.stroke(); continue; }
    for(const [k,col] of [[1,"#fff"],[0.55,"#ffe14a"]]){
      c.beginPath();
      for(let i=0;i<22;i++){ const a=i/22*Math.PI*2, r=R*k*(i%2?0.45:1); c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r); }
      c.closePath(); c.fillStyle=col; c.globalAlpha=(1-u)*0.85; c.fill(); c.stroke();
    }
    c.globalAlpha=1-u; c.strokeStyle="#fff"; c.lineWidth=3; c.beginPath(); c.arc(x,y,R*(1.2+u),0,7); c.stroke();
    if(heavy||q.mine){
      c.strokeStyle=q.mine?"#ff5a5f":"#fff"; const far=Math.hypot(W_,H_)/2;
      c.beginPath();
      for(let i=0;i<28;i++){ const a=i*2.4, r=far*(0.68+(i%4)*0.06); c.moveTo(W_/2+Math.cos(a)*r,H_/2+Math.sin(a)*r); c.lineTo(W_/2+Math.cos(a)*far,H_/2+Math.sin(a)*far); }
      c.stroke();
    }
  }
  c.globalAlpha=1;
}
function watchCrowd(){          // 그로기·탈진·KO 진입 순간에 관중 반응
  const cur={ pg:player.groggy>0, eg:enemy.groggy>0, pe:player.exhausted, ee:enemy.exhausted, ko:state==="ko" };
  for(const k in cur) if(cur[k]&&!gfxPrev[k]) excite(k==="ko"?1:0.7);
  gfxPrev=cur; cheer=Math.max(0,cheer-(state==="ko"?0.003:0.012));
}
// 소개 화면: 나는 왼쪽 위, 상대는 오른쪽 아래에서 차례로 등장
function renderIntro(w,h){
  gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const vw=w*0.4|0, vh=h*0.46|0, pose={ guard:false, attack:null, groggy:0, exhausted:false, flash:0, y:0 };
  INTRO.fighters.forEach((look,i)=>{
    const t=Math.max(0,Math.min(1,(introTime-0.25-i*1.3)/0.5)), slide=(1-t)**3*w;
    if(!t) return;
    const x=i ? w-vw+slide : -slide, yaw=i?-0.4:0.4, c=Math.cos(yaw), n=Math.sin(yaw);
    gl.viewport(x|0, i?h*0.03|0:h*0.51|0, vw, vh);
    setCamera([0,1.22,1.55],[0,-1],0,0,vh/vw);
    drawFighter(pose, ([a,b,d])=>[a*c+d*n, b, d*c-a*n], look, 0, 0);
  });
}
function drawRing(){
  const R=CFG.ring+0.3;
  drawCrowd();
  [[1.5,[0.16,0.25,0.6]],[1.3,[0.93,0.94,0.98]],[0.75,[0.85,0.16,0.2]],[0.62,[0.93,0.94,0.98]]].forEach(([r,c],i)=>draw(SPHERE,[0,0.001*i,0],[r,0.001,r],c,0,-1));
  for(const f of [player,enemy]) draw(SPHERE,[f.x,0.008,f.z],[0.42-f.y*0.15,0.002,0.42-f.y*0.15],[0.36,0.38,0.55],0,-1);
  for(const x of [-R,R]) for(const z of [-R,R]) draw(SPHERE,[x,1.55,z],0.14,x*z>0?RED:BLUE,0.02,0.4);
  draw(BOX,[0,-0.1,0],[R,0.1,R],[0.76,0.78,0.86]);
  draw(BOX,[0,-0.5,0],[R+0.2,0.3,R+0.2],[0.12,0.2,0.45]);
  for(const x of [-R,R]) for(const z of [-R,R]) draw(BOX,[x,0.75,z],[0.09,0.75,0.09],x*z>0?RED:BLUE);
  [[0.55,RED],[0.95,WHITE],[1.35,BLUE]].forEach(([h,c])=>{
    for(const s of [-R,R]){ draw(BOX,[0,h,s],[R,0.025,0.025],c); draw(BOX,[s,h,0],[0.025,0.025,R],c); }
  });
}
function drawCeiling(){        // 쓰러졌을 때 보이는 천장과 조명
  draw(BOX,[0,5,0],[9,0.1,9],[0.22,0.24,0.3]);
  for(const x of [-2.4,0,2.4]) for(const z of [-2.4,0,2.4]){
    draw(BOX,[x,4.85,z],[0.55,0.04,0.55],[0.05,0.05,0.07]);
    draw(BOX,[x,4.8,z],[0.4,0.02,0.4],[2.2,2.1,1.8]);
  }
}
function render(){
  const dpr=Math.min(devicePixelRatio||1,2), w=innerWidth*dpr|0, h=innerHeight*dpr|0;
  if(cv.width!==w||cv.height!==h){ cv.width=w; cv.height=h; }
  gl.enable(gl.DEPTH_TEST);
  if(state==="intro") return renderIntro(w,h);
  gl.viewport(0,0,w,h); gl.clearColor(0.08,0.11,0.18,1);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const p=player, d=Math.hypot(enemy.x-p.x,enemy.z-p.z), f=[(enemy.x-p.x)/d,(enemy.z-p.z)/d];
  const pa=p.attack, pn=pa&&!pa.echo&&animOf(pa.type)==="nuke"?nukeP(p):0;      // 핵주먹 진행도 (-1 모으기 … 1 내리꽂기)
  const dz=dribPhase(p), dl=dz?dz.lean:0;                                      // 드리블: 시점이 낮아지고 아래로 숙인다
  const j=()=>(Math.random()-0.5)*(shake+(pn<0?-pn*0.012:0)+(p.groggy>0?0.04:0)+(dz&&dz.ph==="rush"?0.025:0));
  const k=p.stagger/p.staggerMax, push=p.side*k*p.power;   // 맞은 방향으로 밀림
  const down=p.hp<=0?fallAmount():0, back=k*p.power*0.15+down*0.5;
  const eye=[p.x-f[1]*push*0.25-f[0]*back+j(), 1.6+p.y*(1-down)-down*1.35-(pn<0?-pn*0.05:0)-dl*0.16+j(), p.z+f[0]*push*0.25-f[1]*back+j()];
  setCamera(eye,f, -0.08+k*p.power*0.12+down*1.55-(pn>0?pn*0.05:0)-dl*0.07, push*0.3+down*0.2+(pn<0?pn*0.04:-pn*0.05)); drawRing();
  if(p.hp<=0) drawCeiling(); drawEnemy();
  for(const q of sparks) draw(LOW,q.p,0.012+q.life*0.07,WHITE,0.008,-1);
  if(fx3.length) gl.clear(gl.DEPTH_BUFFER_BIT);     // 내 얼굴에 터지는 이펙트는 상대 몸에 가려지지 않게
  drawFx3(eye,f);
  // 1인칭 팔과 글러브: 카메라 기준 좌표
  const C=([x,y,z])=>[eye[0]-f[1]*x+f[0]*z, eye[1]+y, eye[2]+f[0]*x+f[1]*z];
  gl.clear(gl.DEPTH_BUFFER_BIT);
  for(const s of p.hp<=0?[]:[-1,1]){
    const g=C(glovePos(p,s,[0.27,-0.3,0.58],[0.4,-0.13,1.15],true));
    const nk=pn!==0&&s>0&&!!pa&&!pa.echo&&animOf(pa.type)==="nuke";
    const act=nk?(pn<0?pn*0.6:pn):dz?dribEnv(p,s):p.attack&&(animOf(p.attack.type)==="jab"?s<0:s>0)?reach(p):0;       // 어깨가 함께 전진 (핵주먹은 모을 때 뒤로 당겼다가 전진)
    const sh=C([s*(0.42-act*0.1),-0.65,0.2+act*0.35]), el=mix(sh,g,0.5); el[1]-=0.08*(1-act);
    const skin=INTRO.fighters[0].skin;
    limb([sh,el,g],[[0.085,0.062,0.022],[0.062,0.045,0.012]],skin,0.006);
    let gc=INTRO.fighters[0].gear, gr=0.095;
    if(nk){ const heat=Math.abs(pn); gc=mix(gc,pn>0?[1,0.92,0.55]:[1,0.45,0.08],heat*0.9); gr*=1+0.4*heat; nukeGlow(g,el,gr,heat,performance.now()/1000,-1); }
    drawGlove(g,el,gc,gr,0.006);
    { // 1인칭에서는 팔이 카메라 쪽으로 뻗어 기본 흰 띠가 글러브에 가려지므로, 손목 쪽에 눈에 보이는 흰 띠를 하나 더 그린다 (다른 캐릭터와 동일한 색)
      const dx=el[0]-g[0], dy=el[1]-g[1], dz=el[2]-g[2], l=Math.hypot(dx,dy,dz)||1, k=gr*1.15;
      const yv=[dx/l,dy/l,dz/l]; let xv=[1,0,0]; const dd=xv[0]*yv[0]+xv[1]*yv[1]+xv[2]*yv[2]; xv=xv.map((v,i)=>v-yv[i]*dd); const xl=Math.hypot(...xv)||1; xv=xv.map(v=>v/xl);
      const zv=[xv[1]*yv[2]-xv[2]*yv[1], xv[2]*yv[0]-xv[0]*yv[2], xv[0]*yv[1]-xv[1]*yv[0]];       // 팔 방향이 띠의 얇은 축 → 손목 둘레에 수직
      draw(SPHERE,[g[0]+yv[0]*k,g[1]+yv[1]*k,g[2]+yv[2]*k],[gr*0.85,gr*0.6,gr*0.85],[0.95,0.95,0.98],0.006,0,[...xv,...yv,...zv]);
    }
    trail(p,s,g,nk?0.08:0.06);
  }
}

/* ========== 7. UI, 효과, 게임 루프 ========== */
let player, enemy, state="ready", clock=0, last=0, shake=0, hitStop=0, audio;
let koTime=0, introTime=0;
let appMode="login";      // login | menu | lobby | room | single | mp | end  (계정/멀티플레이 레이어에서 사용)
function reset(){ koTime=0; sparks=[]; fx3=[]; player=new Fighter(1.3); enemy=new Fighter(-1.3); keys.clear(); shake=hitStop=0; ai.think=0.8; ai.guardTime=ai.mx=ai.mz=0; ai.dashAt=clock+1.2; }
function start(){
  audio=audio||new (window.AudioContext||window.webkitAudioContext)(); audio.resume();
  if(appMode==="single" && nextPick!==enemyPick){ setEnemy(nextPick); rebuildIntro(); }
  reset(); applyAccountStats(); enemy.loadout={ ...enemyDef.slots }; state="intro"; introTime=0; $("msg").style.display="none";
  document.body.classList.remove("intro"); void $("introBg").offsetWidth;   // 애니메이션 다시 재생
  document.body.classList.add("intro"); noise(0.4,700,0.6);
}
function beginFight(){
  if(state!=="intro" || appMode==="mp") return;   // 멀티플레이는 서버가 시작 시점을 정한다
  state="fight"; document.body.classList.remove("intro"); sound(880,0.6);
  if(appMode==="single") tx({ t:"single_start", enemy:enemyDef.id });   // 처치 기록의 최소 경기 시간 측정용
}
function sound(freq, len){
  if(!audio) return;
  const o=audio.createOscillator(), g=audio.createGain(), t=audio.currentTime;
  o.type="triangle"; o.frequency.setValueAtTime(freq,t); o.frequency.exponentialRampToValueAtTime(30,t+len);
  g.gain.setValueAtTime(0.6,t); g.gain.exponentialRampToValueAtTime(0.001,t+len);
  o.connect(g).connect(audio.destination); o.start(); o.stop(t+len);
}
function noise(len, cutoff, vol){            // 타격의 "퍽" 소리
  if(!audio) return;
  const n=audio.sampleRate*len|0, buf=audio.createBuffer(1,n,audio.sampleRate), data=buf.getChannelData(0);
  for(let i=0;i<n;i++) data[i]=(Math.random()*2-1)*(1-i/n)**2;
  const src=audio.createBufferSource(), lp=audio.createBiquadFilter(), g=audio.createGain();
  src.buffer=buf; lp.frequency.value=cutoff; g.gain.value=vol;
  src.connect(lp); lp.connect(g); g.connect(audio.destination); src.start();
}
function bell(){ for(const t of [0,250,500]) setTimeout(()=>{ sound(880,0.6); sound(1320,0.5); },t); }
function panel(f, name){
  const bar=(cls,v,max)=>`<div class="bar ${cls}"><i style="width:${v/max*100}%"></i></div>`;
  return `<b>${name}</b> <span class="dim">HP ${Math.ceil(f.hp)} · ST ${Math.floor(f.stamina)}</span>${bar("",f.hp,f.maxHp)}${bar("st"+(f.exhausted?" ex":""),f.stamina,f.maxStamina)}`;
}
function updateUI(){
  $("p0").innerHTML=panel(player,INTRO.fighters[0].name);
  $("p1").innerHTML=panel(enemy,INTRO.fighters[1].name);
  document.body.classList.toggle("tired", state==="fight" && player.exhausted);
  $("fx").className=player.groggy>0?"groggy":player.flash>0?"hurt":"";
}
function finish(){          // KO: 쓰러지는 장면을 보여준 뒤 결과 표시
  state="ko"; keys.clear();
  for(const f of [player,enemy]){ f.attack=null; f.guard=false; f.flash=f.groggy=f.stagger=0; }
  sound(60,0.5); noise(0.3,1200,1);
}
function showResult(){
  state="over"; if(appMode==="mp") return mpShowResult();
  const won=enemy.hp<=0, last=enemyPick>=ENEMIES.length-1;
  $("title").textContent=won?"KO 승리!":"KO 패배";
  if(won) nextPick=last?0:enemyPick+1;                       // 이기면 다음 상대, 마지막 상대를 이기면 처음부터
  $("start").textContent=!won?"다시 하기 (R)":last?"처음부터 (R)":"다음 경기 (R)";
  if(won) tx({ t:"clear", enemy:enemyDef.id });                 // 서버가 최초 처치 여부를 판단해 기술을 지급한다
  $("msg").style.display="flex";
}
function loop(now){
  const dt=Math.min((now-last)/1000,0.05); last=now;
  const portrait=document.body.classList.contains("mobile") && innerHeight>innerWidth;
  shake*=Math.pow(0.002,dt);
  if(hitStop>0) hitStop-=dt;
  else if(state==="intro"){
    if(!portrait && (introTime+=dt)>=INTRO.seconds) beginFight();
  }
  else if(state==="ko"){
    const before=koTime; koTime+=dt*(koTime<0.7?0.6:1); updateSparks(dt);
    if(before<0.9 && koTime>=0.9){ sound(50,0.45); noise(0.35,500,1); shake=0.12; }   // 바닥에 쿵
    if(koTime>2.6){ bell(); showResult(); }
  }
  else if(state==="fight" && appMode==="mp"){ mpFrame(dt); }   // 멀티플레이: 서버 상태를 받아 그린다
  else if(state==="fight" && !portrait){
    clock+=dt;
    player.guard=(keys.has("ShiftLeft")||keys.has("ShiftRight")) && player.canAct && !player.attack && player.y===0;
    const axis=(a,b)=>(keys.has(a)?1:0)-(keys.has(b)?1:0);
    player.move(axis("KeyD","KeyA"), axis("KeyW","KeyS"), enemy, dt);
    updateAI(dt);
    player.update(dt,enemy);
    enemy.update(dt,player);
    updateSparks(dt);
    if(player.hp<=0||enemy.hp<=0) finish();
  }
  watchCrowd(); render(); drawImpacts(); updateUI();
  requestAnimationFrame(loop);
}
reset();
if(gl) requestAnimationFrame(loop);
</script>
<script>
"use strict";
/* ========== 8. 계정 · 온라인 멀티플레이 ==========
   위의 싱글플레이 코드(전투/AI/렌더링)는 그대로 두고, 이 블록이 서버와 통신한다.
   멀티플레이에서는 판정(피해·스태미나·경직·그로기)을 전부 서버가 계산하고,
   이 클라이언트는 입력을 보내고 서버가 보낸 상태를 기존 렌더러로 그린다. */
const NET = { ws: null, token: null, fighter: null, room: null, tries: 0 };   // token 은 메모리에만 보관(저장하지 않음)
const mp = { you: 0, snaps: [], last: null, pending: null, waiting: false, sent: { mx: 9, mz: 9, g: 9 }, rtt: 0 };
const TY = ["", "jab", "straight", "hook"];
const SCREENS = ["sLogin", "sMenu", "sSkills", "sReward", "sLobby", "sRoom", "sEnd"];
const STAT_KEYS = ["hp", "toughness", "stamina", "strength", "speed"];
const INTERP_MS = 100;                                    // 상대 캐릭터는 100ms 늦게 보여주며 스냅샷 사이를 부드럽게 보간

// 서버가 내려 준 기술 데이터를 전투 수치표(CFG.attacks)와 공격 번호표(TY)에 합친다. 싱글/멀티가 같은 데이터를 쓴다.
function applyCatalog(cat) {
  if (!cat) return;
  NET.catalog = cat; TY.length = 0; TY.push(...cat.types);
  for (const k of Object.values(cat.skills)) CFG.attacks[k.id] = { ...k.attack };
}
let rewardOpen = false;                                   // 기술 획득 연출이 떠 있는 동안 싱글플레이 키 입력을 막는다
function show(id) {
  for (const s of SCREENS) $(s).style.display = s === id ? "flex" : "none";
  document.body.classList.toggle("ui", !!id);
}
const setErr = (id, t) => { $(id).textContent = t || ""; };
let netTimer = 0;
function setNet(text, ms) {
  clearTimeout(netTimer); const el = $("net");
  el.style.display = text ? "block" : "none"; el.textContent = text || "";
  if (text && ms) netTimer = setTimeout(() => setNet(""), ms);
}
function resetScene() {                                   // 경기 장면을 초기 상태로
  state = "ready"; reset(); mp.snaps = []; mp.last = null; mp.pending = null; mp.waiting = false;
  document.body.classList.remove("intro", "tired"); $("fx").className = "";
  $("msg").style.display = "none"; $("menuBtn").style.display = "none"; $("ping").style.display = "none";
}

/* ----- 화면 전환 ----- */
function toLogin(msg) {
  resetScene(); appMode = "login"; NET.token = null; NET.fighter = null; NET.room = null;
  for (const id of ["inPw", "inPw2"]) $(id).value = "";
  show("sLogin"); setTab(false); setErr("authErr", msg); setNet("");
}
function toMenu() { resetScene(); appMode = "menu"; show("sMenu"); renderMenu(); }
function toLobby() { resetScene(); appMode = "lobby"; show("sLobby"); setErr("lErr", ""); $("lCode").value = ""; }
function toRoom() { resetScene(); appMode = "room"; show("sRoom"); renderRoom(); }

function renderMenu() {
  const f = NET.fighter; if (!f) return;
  $("mName").textContent = f.name;
  const box = $("mInfo"); box.textContent = "";
  const row = (k, v) => { const d = document.createElement("div"); d.className = "kv"; const a = document.createElement("span"), b = document.createElement("b"); a.textContent = k; b.textContent = v; d.append(a, b); box.appendChild(d); };
  row("전적", `${f.wins}승 ${f.losses}패 (KO승 ${f.kos})`);
  row("HP / 맷집", `${f.hp} / ${f.toughness}`);
  row("스태미나", f.stamina); row("힘 / 속도", `${f.strength} / ${f.speed}`);
  row("획득 기술", `${(f.skills ? f.skills.owned.length : 0)} / ${NET.catalog ? Object.keys(NET.catalog.skills).length : "-"}`);
  if (f.history.length) {
    const h = document.createElement("div"); h.className = "dim"; h.style.marginTop = "8px"; h.textContent = "최근 경기"; box.appendChild(h);
    for (const m of f.history) row("vs " + m.opp, ({ W: "승", L: "패", D: "무" })[m.res] + " (" + reasonText(m.reason) + ")");
  }
}
const reasonText = r => ({ KO: "KO", forfeit: "기권", disconnect: "연결 끊김" })[r] || r;

function renderRoom() {
  const room = NET.room; if (!room) return;
  $("rCode").textContent = room.code;
  const box = $("rPlayers"); box.textContent = "";
  const me = room.players.find(p => p.name === NET.fighter.name);
  for (let i = 0; i < 2; i++) {
    const p = room.players[i], d = document.createElement("div"); d.className = "pl";
    const a = document.createElement("span"), b = document.createElement("span");
    if (p) {
      a.textContent = p.name + (p.host ? " 👑" : "") + `  (${p.wins}승 ${p.losses}패)`;
      b.textContent = !p.online ? "연결 끊김" : p.ready ? "준비 완료" : "대기 중";
      b.className = !p.online ? "lose" : p.ready ? "win" : "dim";
    } else { a.textContent = "상대를 기다리는 중…"; a.className = "dim"; }
    d.append(a, b); box.appendChild(d);
  }
  const both = room.players.length === 2, allReady = both && room.players.every(p => p.ready), allOn = both && room.players.every(p => p.online);
  $("rReady").textContent = me && me.ready ? "준비 취소" : "준비";
  $("rStart").style.display = me && me.host ? "" : "none";
  $("rStart").disabled = !(allReady && allOn);
  setErr("rMsg", !both ? "친구에게 방 코드를 알려주세요." : !allOn ? "상대의 연결이 끊겨 있습니다." : !allReady ? "두 플레이어가 모두 준비해야 시작할 수 있습니다." : me && me.host ? "경기를 시작할 수 있습니다." : "방장이 시작하길 기다리는 중…");
  $("rMsg").style.color = "#9fb4ff";
}

/* ----- 서버 연결 ----- */
const wsUrl = () => (location.protocol === "https:" ? "wss://" : "ws://") + location.host + "/ws";
const tx = o => { if (NET.ws && NET.ws.readyState === 1) NET.ws.send(JSON.stringify(o)); };
function connect() {
  if (NET.ws && NET.ws.readyState <= 1) return;
  if (location.protocol === "file:") { setErr("authErr", "서버 주소(예: http://localhost:3000)로 접속해 주세요."); return; }
  const ws = new WebSocket(wsUrl()); NET.ws = ws;
  ws.onopen = () => { NET.tries = 0; setNet(""); setErr("authErr", ""); if (NET.token) tx({ t: "resume", token: NET.token }); };
  ws.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch { return; } const h = H[m.t]; if (h) h(m); };
  ws.onclose = () => {
    if (NET.ws !== ws) return; NET.ws = null;
    if (NET.token) {                                       // 로그인 상태에서 끊김 → 자동 재접속 시도
      setNet("연결이 끊겼습니다. 재접속 중…");
      if (++NET.tries <= 12) setTimeout(connect, 1500); else toLogin("서버와 연결이 끊어졌습니다. 다시 로그인하세요.");
    } else { setErr("authErr", "서버에 연결 중…"); setTimeout(connect, 2000); }
  };
  ws.onerror = () => {};
}

const H = {
  auth_ok(m) {
    NET.token = m.token; NET.fighter = m.fighter; applyCatalog(m.catalog); setNet("");
    if (appMode === "login") toMenu();
  },
  fighter(m) { NET.fighter = m.fighter; if (appMode === "skills") renderSkills(); },   // 장착/해제 결과
  clear_ok(m) { NET.fighter = m.fighter; if (m.reward) showReward(m.reward); },       // 싱글플레이 처치 기록 결과 (처음 처치면 기술 획득)
  auth_err(m) {
    if (m.expired || NET.token) toLogin(m.msg); else { setErr("authErr", m.msg); $("authGo").disabled = false; }
  },
  kicked(m) { NET.token = null; toLogin(m.msg); },
  logged_out() { toLogin(""); },
  notice(m) { setNet(m.msg, 6000); },
  err(m) {
    if (appMode === "lobby") setErr("lErr", m.msg);
    else if (appMode === "room") { setErr("rMsg", m.msg); $("rMsg").style.color = ""; }
    else setNet(m.msg, 4000);
  },
  pong(m) { mp.rtt = performance.now() - m.c; if (appMode === "mp") $("ping").textContent = "PING " + Math.round(mp.rtt) + "ms"; },
  room(m) {
    NET.room = m.room;
    if (appMode === "room") { if (m.room) renderRoom(); else toLobby(); }
    else if (appMode === "lobby" && m.room) toRoom();
  },
  match_start: m => mpStart(m),
  snap: m => onSnap(m),
  match_end: m => onEnd(m),
  opp(m) {
    if (appMode !== "mp") return;
    if (m.online) { setNet("상대가 다시 접속했습니다.", 2500); return; }
    const until = Date.now() + m.grace;
    const tick = () => {
      if (appMode !== "mp" || state === "over") return setNet("");
      const left = Math.ceil((until - Date.now()) / 1000);
      if (left <= 0) return;
      setNet(`상대의 연결이 끊겼습니다. ${left}초 안에 돌아오지 않으면 승리합니다.`); netTimer = setTimeout(tick, 500);
    };
    tick();
  }
};

/* ----- 로그인 / 파이터 생성 화면 ----- */
let regMode = false;
function setTab(reg) {
  regMode = reg; $("tabLogin").classList.toggle("on", !reg); $("tabReg").classList.toggle("on", reg);
  $("inPw2").style.display = reg ? "" : "none"; $("authGo").textContent = reg ? "파이터 생성" : "로그인";
  $("inPw").autocomplete = reg ? "new-password" : "current-password"; setErr("authErr", "");
}
$("tabLogin").onclick = () => setTab(false); $("tabReg").onclick = () => setTab(true);
$("authForm").onsubmit = e => {
  e.preventDefault();
  const name = $("inName").value.trim(), pw = $("inPw").value;
  if (!/^[가-힣A-Za-z0-9_]{2,12}$/.test(name)) return setErr("authErr", "이름은 2~12자의 한글, 영문, 숫자, _ 만 쓸 수 있습니다.");
  if (regMode) {
    if (pw.length < 8 || pw.length > 64) return setErr("authErr", "비밀번호는 8~64자여야 합니다.");
    if (pw !== $("inPw2").value) return setErr("authErr", "비밀번호 확인이 일치하지 않습니다.");
  }
  if (!NET.ws || NET.ws.readyState !== 1) return setErr("authErr", "서버에 연결 중입니다. 잠시 후 다시 시도하세요.");
  setErr("authErr", ""); $("authGo").disabled = true;
  tx({ t: regMode ? "register" : "login", name, password: pw });
  $("inPw").value = ""; $("inPw2").value = "";             // 비밀번호는 보낸 즉시 지운다
  setTimeout(() => { $("authGo").disabled = false; }, 800);
};

/* ----- 메뉴 / 로비 / 방 버튼 ----- */
// 싱글플레이: 원래 방식(브라우저 안에서 동작하는 기존 AI 상대). 계정 스탯만 적용된다.
const startSingle = () => {
  resetScene(); appMode = "single"; show(null);
  INTRO.fighters[0].name = NET.fighter.name; nextPick=0; setEnemy(0); rebuildIntro();   // 싱글플레이는 첫 상대(김철수)부터. 소개 화면과 HUD에 내 닉네임 표시
  $("title").textContent = "1인칭 복싱"; $("start").textContent = "경기 시작 (Enter)";
  $("msg").style.display = "flex"; $("menuBtn").style.display = "block";
};
$("mSingle").onclick = startSingle;
$("mMulti").onclick = () => { NET.room ? toRoom() : toLobby(); };
$("mSkills").onclick = () => toSkills();
$("kBack").onclick = () => toMenu();
$("mOut").onclick = () => tx({ t: "logout" });
$("toMenu").onclick = $("lBack").onclick = () => { toMenu(); };
$("lCreate").onclick = () => tx({ t: "create_room" });
$("lJoin").onclick = () => { const c = $("lCode").value.trim(); if (c.length < 6) return setErr("lErr", "방 코드 6자리를 입력하세요."); tx({ t: "join_room", code: c }); };
$("lCode").onkeydown = e => { if (e.key === "Enter") $("lJoin").click(); };
$("rReady").onclick = () => { const me = NET.room && NET.room.players.find(p => p.name === NET.fighter.name); tx({ t: "ready", ready: !(me && me.ready) }); };
$("rStart").onclick = () => tx({ t: "start" });
$("rLeave").onclick = () => { tx({ t: "leave_room" }); toLobby(); NET.room = null; };
$("rCopy").onclick = () => { try { navigator.clipboard.writeText($("rCode").textContent); setNet("방 코드를 복사했습니다.", 1500); } catch {} };
$("eBack").onclick = () => { NET.room ? toRoom() : toLobby(); };          // 경기 후 로비(방)로 복귀
$("menuBtn").onclick = () => { appMode === "mp" ? mpPress("Escape") : backToMenu(); };
function backToMenu() { toMenu(); }                       // 싱글플레이 중 Esc / 메뉴 버튼

// 싱글플레이: 계정에 저장된 스탯을 내 파이터에 적용 (기본값은 원본 CFG.stats 와 같다)
function applyAccountStats() {
  const f = NET.fighter; if (!f || !player) return;
  for (const k of STAT_KEYS) player[k] = f[k];
  player.maxHp = f.hp; player.maxStamina = f.stamina;
  player.loadout = { ...((f.skills && f.skills.equipped) || {}) };     // 장착한 기술 (서버가 검증해서 보낸 값)
}

/* ----- 기술 관리 ----- */
const skState = () => (NET.fighter && NET.fighter.skills) || { owned: [], equipped: {}, clears: [] };
function toSkills() { resetScene(); appMode = "skills"; show("sSkills"); renderSkills(); }
function renderSkills() {
  const cat = NET.catalog, st = skState(); if (!cat) return;
  const slots = $("kSlots"); slots.textContent = "";
  for (const sl of cat.slots) {                           // 슬롯별 현재 장착 상태
    const d = document.createElement("div"); d.className = "kv";
    const a = document.createElement("span"), b = document.createElement("b"), id = st.equipped[sl.id];
    a.textContent = `${sl.key} · ${sl.name}`; b.textContent = id ? cat.skills[id].name : "기본 공격"; if (id) b.className = "win";
    d.append(a, b); slots.appendChild(d);
  }
  const list = $("kList"); list.textContent = "";
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; };
  for (const k of Object.values(cat.skills)) {
    const own = st.owned.includes(k.id), on = st.equipped[k.slot] === k.id, sl = cat.slots.find(x => x.id === k.slot);
    const box = el("div", undefined, "sk" + (own ? "" : " lock") + (on ? " on" : ""));
    const hd = el("div", undefined, "hd"); hd.append(el("b", own ? k.name : "???"), el("span", own ? (on ? "장착 중" : "보유") : "미획득", own ? "tag" : "dim"));
    box.appendChild(hd);
    box.appendChild(el("div", own ? `${k.from.name} 처치 보상 · ${sl.key} 슬롯(${sl.name})을 대체` : "획득 조건: ???", "tag"));
    box.appendChild(el("div", own ? k.desc : "???", "dim"));
    if (own) { const ul = el("ul"); for (const t of k.traits) ul.appendChild(el("li", t)); box.appendChild(ul); }
    const btn = el("button", own ? (on ? "해제" : "장착") : "???"); btn.disabled = !own;
    if (own) btn.onclick = () => (on ? tx({ t: "unequip", slot: k.slot }) : tx({ t: "equip", skill: k.id }));
    box.appendChild(btn); list.appendChild(box);
  }
}
/* ----- 기술 획득 연출 ----- */
function showReward(id) {
  const k = NET.catalog && NET.catalog.skills[id]; if (!k || appMode !== "single") return;
  const sl = NET.catalog.slots.find(x => x.id === k.slot);
  $("rwName").textContent = k.name; $("rwDesc").textContent = k.desc;
  const ul = $("rwTraits"); ul.textContent = ""; for (const t of k.traits) { const li = document.createElement("li"); li.textContent = t; ul.appendChild(li); }
  $("rwNote").textContent = `${k.from.name}을(를) 처음 쓰러뜨려 획득했습니다. 장착하면 ${sl.key} 키(${sl.name} 슬롯)로 사용합니다. 기술 관리에서 바꿀 수 있습니다.`;
  $("rwEquip").disabled = false; $("rwEquip").textContent = "바로 장착";
  $("rwEquip").onclick = () => { tx({ t: "equip", skill: id }); $("rwEquip").disabled = true; $("rwEquip").textContent = "장착됨"; };
  $("rwOk").onclick = () => { rewardOpen = false; show(null); };
  rewardOpen = true; show("sReward"); bell(); excite(0.8);
}

/* ----- 경기 시작 / 상태 수신 ----- */
function rebuildIntro() {
  for (let i = 0; i < 2; i++) {
    const w = $("words" + i); w.textContent = "";
    const f = INTRO.fighters[i];
    for (const [tag, text] of [["h2", f.name], ...f.lines.map(l => ["p", l])]) { const el = document.createElement(tag); el.textContent = text; w.appendChild(el); }
  }
}
function mpStart(m) {
  resetScene(); appMode = "mp"; show(null); setNet("");
  $("menuBtn").style.display = "block"; $("ping").style.display = "block";
  audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
  const me = m.you, op = 1 - me; mp.you = me;
  for (const [f, i] of [[player, me], [enemy, op]]) {
    Object.assign(f, m.stats[i]); f.maxHp = m.stats[i].hp; f.maxStamina = m.stats[i].stamina;
    f.loadout = { ...((m.loadouts && m.loadouts[i]) || {}) };                 // 서버가 DB 에서 검증한 장착 기술
  }
  setEnemy(0); INTRO.fighters[0].name = m.names[me]; INTRO.fighters[1].name = m.names[op]; rebuildIntro();   // 멀티: 상대 외형은 기본
  mp.sent = { mx: 9, mz: 9, g: 9 };
  if (m.ph === "intro") {
    state = "intro"; introTime = m.pt || 0;
    document.body.classList.remove("intro"); void $("introBg").offsetWidth; document.body.classList.add("intro"); noise(0.4, 700, 0.6);
  } else state = "fight";
}
function decode(a) {
  return { x: a[0], z: a[1], y: a[2], vy: a[3], hp: a[4], st: a[5], at: a[6], atT: a[7], gd: a[8], ex: a[9], stun: a[10], gr: a[11], fl: a[12], sg: a[13], sm: a[14], pw: a[15], sd: a[16] };
}
function onSnap(m) {
  if (appMode !== "mp" || state === "over" || state === "ko") return;
  const me = decode(m.f[mp.you]), op = decode(m.f[1 - mp.you]), first = !mp.last;
  mp.snaps.push({ t: performance.now(), op }); if (mp.snaps.length > 12) mp.snaps.shift();
  mp.last = { me, op };
  mpApplyMe(me);
  if (first) { player.x = me.x; player.z = me.z; enemy.x = op.x; enemy.z = op.z; }
  for (const e of m.ev) mpEvent(e);
  if (m.ph === "fight" && state === "intro") { state = "fight"; document.body.classList.remove("intro"); sound(880, 0.6); }
  if (m.ph === "ko") {                                    // 원본 finish(): 쓰러지는 장면 후 결과
    player.hp = me.hp; enemy.hp = op.hp; enemy.x = op.x; enemy.z = op.z; player.x = me.x; player.z = me.z;
    finish();
  }
}
function mpApplyMe(S) {                                   // 서버가 계산한 내 상태(위치와 공격 모션은 예측값 유지)
  const p = player;
  p.hp = S.hp; p.stamina = S.st; p.exhausted = !!S.ex; p.stun = S.stun; p.groggy = S.gr; p.flash = S.fl;
  p.stagger = S.sg; p.staggerMax = S.sm || 1; p.power = S.pw; p.side = S.sd; p.y = S.y; p.vy = S.vy;
  if (S.stun > 0 && !S.at) p.attack = null;              // 맞으면 공격 중단 (서버가 공격을 유지하면 — 핵주먹 준비 모션 — 그대로 둔다)
  if (S.at && (!p.attack || p.attack.type !== TY[S.at])) p.attack = { type: TY[S.at], t: S.atT, done: true, chain: false, echo: true };
}
function mpEvent(e) {                                     // 서버 이벤트 → 기존 효과음/파편/화면 흔들림
  if (e.k === "sw") { if (e.i !== mp.you) noise(0.12, 600, 0.12); return; }
  const mine = e.d === mp.you;
  const big = (CFG.attacks[TY[e.ty]] || {}).fx === "nuke";
  if (e.g) { sound(180, 0.08); noise(0.06, 3500, 0.5); shake = 0.04; if (big) { shake = 0.14; sound(60, 0.4); noise(0.3, 1200, 0.8); } impact(mine, true, 4, TY[e.ty]); if (!mine) burst(5); return; }
  noise(0.08 + e.dm * 0.006, 1800, 0.9); impact(mine, false, e.dm, TY[e.ty]); if (!mine) burst(6 + e.dm);
  sound(e.ty === 3 ? 70 : 110, 0.18); shake = e.dm * (mine ? 0.012 : 0.006);
  if (e.sb === 1) { sound(48, 0.5); noise(0.3, 900, 0.9); shake *= 1.8; }   // 드리블 돌진 충돌: 싱글플레이와 같은 연출
  if (big) { sound(38, 0.7); sound(160, 0.35); noise(0.5, 700, 1); noise(0.25, 6000, 0.8); shake *= 1.7; excite(1); }   // 핵주먹: 싱글플레이와 같은 연출
}

/* ----- 경기 중 매 프레임 ----- */
function mpFrame(dt) {
  clock += dt;
  const L = mp.last; if (!L) return;
  const axis = (a, b) => (keys.has(a) ? 1 : 0) - (keys.has(b) ? 1 : 0);
  const mx = axis("KeyD", "KeyA"), mz = axis("KeyW", "KeyS"), g = keys.has("ShiftLeft") || keys.has("ShiftRight") ? 1 : 0;
  if (mx !== mp.sent.mx || mz !== mp.sent.mz || g !== mp.sent.g) { mp.sent = { mx, mz, g }; tx({ t: "in", mx, mz, g }); }
  const p = player;
  p.flash = Math.max(0, p.flash - dt); p.stagger = Math.max(0, p.stagger - dt); p.stun = Math.max(0, p.stun - dt); p.groggy = Math.max(0, p.groggy - dt);
  p.stamina = Math.min(p.maxStamina, p.stamina + CFG.regen * dt);
  p.guard = !!g && p.canAct && !p.attack && p.y === 0;
  p.move(mx, mz, enemy, dt);                              // 내 이동은 즉시 반응(예측)하고
  const ex = L.me.x - p.x, ez = L.me.z - p.z, err = Math.hypot(ex, ez);
  if (err > 1) { p.x = L.me.x; p.z = L.me.z; }            // 서버 위치로 부드럽게 보정, 크게 어긋나면 즉시 맞춘다
  else { const k = Math.min(1, dt * (mx || mz ? 2.5 : 8)); p.x += ex * k; p.z += ez * k; }
  p.vy -= CFG.gravity * dt; p.y = Math.max(0, p.y + p.vy * dt); if (p.y === 0) p.vy = 0;
  if (p.attack) { p.attack.t += dt * p.speed / 10; if (p.attack.t >= CFG.attacks[p.attack.type].time) p.attack = null; }
  mpEnemy(performance.now() - INTERP_MS);
  updateSparks(dt);
}
function mpEnemy(rt) {                                    // 상대: 스냅샷 사이 보간
  const S = mp.snaps; if (!S.length) return;
  let a = S[0], b = S[0];
  for (let i = S.length - 1; i >= 0; i--) if (S[i].t <= rt) { a = S[i]; b = S[i + 1] || S[i]; break; }
  const u = a === b ? 0 : Math.max(0, Math.min(1, (rt - a.t) / (b.t - a.t)));
  const A = a.op, B = b.op, c = u < 0.5 ? A : B, e = enemy, lerp = k => A[k] + (B[k] - A[k]) * u;
  e.x = lerp("x"); e.z = lerp("z"); e.y = lerp("y"); e.stagger = lerp("sg"); e.flash = lerp("fl"); e.groggy = lerp("gr");
  e.staggerMax = c.sm || 1; e.power = c.pw; e.side = c.sd; e.guard = !!c.gd; e.exhausted = !!c.ex; e.stun = c.stun;
  if (A.at && B.at && A.at === B.at && B.atT >= A.atT) e.attack = { type: TY[A.at], t: A.atT + (B.atT - A.atT) * u, done: true, chain: false };
  else e.attack = c.at ? { type: TY[c.at], t: c.atT, done: true, chain: false } : null;
  e.hp = mp.last.op.hp; e.stamina = mp.last.op.st;       // 체력/스태미나 표시는 최신값
}

/* ----- 입력 (멀티플레이) ----- */
function mpPress(code) {
  if (code === "Escape") {
    if (state === "over" || state === "ko") return;
    if (confirm("경기를 포기하고 나가면 패배로 기록됩니다. 나갈까요?")) tx({ t: "leave_room" });
    return;
  }
  if (code === "KeyR" || code === "Enter") return;
  keys.add(code);
  if (state !== "fight") return;
  const t = { KeyJ: "jab", KeyK: "straight", KeyL: "hook" }[code];
  const p = player;
  if (t) {                                                // 공격 모션은 바로 보여주고, 판정은 서버가 한다
    if (p.stun > 0 || p.exhausted || p.groggy > 0 || p.attack || p.guard || p.y > 0) return;
    const at = p.attackFor(t);                            // 내 장착 기술로 나가는 모션 (서버도 DB 의 장착 상태로 같은 기술을 쓴다)
    p.attack = { type: at, t: 0, done: true, chain: false }; noise(0.12, 900, 0.12); tx({ t: "act", a: t });   // 서버에는 슬롯만 보낸다
    if (CFG.attacks[at].fx === "nuke") { sound(620, 0.3); noise(0.35, 2500, 0.3); }
  } else if (code === "Space") tx({ t: "act", a: "jump" });
}
document.addEventListener("visibilitychange", () => {     // 창이 가려지면 눌려 있던 키를 놓은 것으로 처리
  if (document.hidden && appMode === "mp") { keys.clear(); mp.sent = { mx: 0, mz: 0, g: 0 }; tx({ t: "in", mx: 0, mz: 0, g: 0 }); }
});

/* ----- 경기 종료 ----- */
function onEnd(m) {
  if (appMode !== "mp") return;
  mp.pending = m; NET.fighter = m.fighter; setNet("");
  if (state === "ko") return;                             // 쓰러지는 장면이 끝나면 showResult → mpShowResult
  keys.clear(); if (state !== "over") { state = "over"; bell(); }
  mpShowResult();
}
function mpShowResult() {
  const m = mp.pending; if (!m) { mp.waiting = true; return; }
  const me = NET.fighter.name, won = m.winner === me;
  $("eTitle").textContent = m.winner == null ? "무승부" : won ? "승리!" : "패배"; $("eTitle").className = m.winner == null ? "" : won ? "win" : "lose";
  const box = $("eBody"); box.textContent = "";
  const row = (k, v) => { const d = document.createElement("div"); d.className = "kv"; const a = document.createElement("span"), b = document.createElement("b"); a.textContent = k; b.textContent = v; d.append(a, b); box.appendChild(d); };
  const sec = Math.round(m.ms / 1000);
  row("승자", m.winner || "-"); row("패자", m.loser || "-");
  row("경기 결과", (m.reason === "KO" ? "KO" : m.reason === "forfeit" ? "기권승" : "상대 연결 끊김") + ` · ${Math.floor(sec / 60)}분 ${sec % 60}초`);
  row("남은 HP", `${m.names[0]} ${m.hp[0]} / ${m.names[1]} ${m.hp[1]}`);
  if (!m.noRecord) row("내 전적", `${m.fighter.wins}승 ${m.fighter.losses}패 (KO승 ${m.fighter.kos})`);
  $("menuBtn").style.display = "none"; $("ping").style.display = "none";
  appMode = "end"; show("sEnd");
}

/* ----- 시작 ----- */
setInterval(() => tx({ t: "ping", c: performance.now() }), 2000);
toLogin(""); connect();
</script>
</body>
</html>

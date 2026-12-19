"use strict";
/* 캠페인: 적 4명(고유 전투 방식 + 고유 기술)과 서버 측 적 AI.
 * 적은 서버의 Sim 에서 플레이어와 똑같은 규칙으로 싸우며, AI 는 입력만 만든다. */
const { CFG } = require("./sim");

const SKILLS = {
  rush:    { name: "불도저 러시", icon: "🐂", enemy: "bull",    desc: "돌진하며 크게 내지른다. 사거리 2.2m, 휘두르는 동안 맞아도 밀리거나 경직되지 않는다(피해는 받음). 느리고 스태미나 소모가 크다." },
  poke:    { name: "장거리 찌르기", icon: "🪶", enemy: "swallow", desc: "사거리 2.4m의 빠른 찌르기. 적중하면 상대를 0.7m 밀어낸다. 피해는 약하다." },
  counter: { name: "받아치기", icon: "🦊", enemy: "shade",   desc: "상대가 공격 동작을 끝내기 전에 맞히면 피해가 2.6배. 평소엔 약하고 사거리가 짧다(1.5m)." },
  breaker: { name: "가드 브레이커", icon: "🔨", enemy: "wall",    desc: "아래에서 올려치는 일격. 가드한 상대의 가드를 깨고 0.5초 경직시킨다(가드 피해 = 피해량의 절반). 가드가 없으면 평범한 공격." }
};
const ENEMIES = [
  { id: "bull", name: "황소 불독", title: "압박형", skill: "rush", stats: { hp: 130, toughness: 6, stamina: 80, strength: 11, speed: 9 }, equip: { straight: "rush" },
    desc: "작고 단단한 체형으로 끊임없이 밀고 들어온다. 돌진 중에는 맞아도 멈추지 않는다.",
    tip: "스태미나가 적다. 돌진을 옆으로(A/D) 피한 뒤 반격하고, 탈진시켜라." },
  { id: "swallow", name: "제비 민", title: "아웃복싱형", skill: "poke", stats: { hp: 95, toughness: 5, stamina: 110, strength: 8, speed: 12 }, equip: { jab: "poke" },
    desc: "긴 팔로 사정거리 끝에서 찌르고 빠진다. 가까이 가면 물러나며 원을 그린다.",
    tip: "링 구석으로 몰아라. 물러날 곳이 없으면 가드가 무너진다." },
  { id: "shade", name: "그림자", title: "카운터형", skill: "counter", stats: { hp: 105, toughness: 8, stamina: 100, strength: 10, speed: 11 }, equip: { straight: "counter" },
    desc: "가드를 올리고 기다리다가 큰 공격의 시작을 보고 받아친다. 먼저 덤비지 않는다.",
    tip: "반응이 느리다. 빠른 잽으로 파고들고, 큰 공격은 거리 밖에서 헛치지 마라." },
  { id: "wall", name: "철벽 곰", title: "방어형", skill: "breaker", stats: { hp: 150, toughness: 15, stamina: 100, strength: 9, speed: 8 }, equip: { hook: "breaker" },
    desc: "맷집이 높아 가드로 모든 피해를 막는다. 가드를 깨는 일격을 가졌다.",
    tip: "가드를 올린 채 4번 연속 막으면 가드가 풀린다. 잽을 계속 던져라." }
];
const byId = Object.fromEntries(ENEMIES.map((e, i) => [e.id, { ...e, order: i }]));

const rnd = (a, b) => a + Math.random() * (b - a);
const wallNear = f => Math.max(Math.abs(f.x), Math.abs(f.z)) > CFG.ring - 0.45;

// 적 AI: 매 틱 입력({mx,mz,g,acts})을 만든다. 공통 도우미 + 적마다 다른 판단.
const BRAIN = {
  bull(c) {                                              // 압박: 항상 전진, 돌진 기술, 수비는 거의 안 함
    c.mz = c.d > 1.35 ? 1 : 0;
    if (c.foe.attack && !c.foe.attack.done && Math.random() < 0.02) c.g = 1;
    if (c.ready && c.d < 2.1) {
      const r = Math.random();
      c.act(c.me.stamina > 45 && c.d > 1.3 && r < 0.3 ? "straight" : r < 0.65 ? "jab" : "hook", rnd(0.35, 0.8));
    }
  },
  swallow(c) {                                           // 아웃복싱: 사정거리 끝 유지, 찌르고 빠짐
    const s = c.st; if (c.t > s.flip) { s.dir = -s.dir; s.flip = c.t + rnd(0.8, 1.6); }
    if (c.d < 1.7) { c.mz = -1; c.mx = s.dir; if (wallNear(c.me)) { c.mz = 0; c.mx = c.me.x * s.dir > 0 ? -s.dir : s.dir; } }
    else if (c.d > 2.4) c.mz = 1; else c.mx = s.dir;
    if (c.foe.attack && c.d < 1.9 && Math.random() < 0.015) c.g = 1;
    if (c.ready && c.d < 2.35) c.act(c.d < 1.4 && Math.random() < 0.35 ? "hook" : "jab", rnd(0.28, 0.6));
  },
  shade(c) {                                             // 카운터: 가드로 대기, 큰 공격의 시작에 받아침, 헛친 뒤 응징
    const s = c.st, fa = c.foe.attack;
    c.g = 1; c.mz = c.d > 2.0 ? 1 : c.d < 1.6 ? -1 : 0;
    if (fa && fa !== s.seen && c.d < 2.0) { s.seen = fa; s.rt = rnd(0.16, 0.26); s.kind = fa.done ? 0 : CFG.attacks[fa.type].hit >= 0.2 ? 1 : -1; }
    if (s.rt > 0 && (s.rt -= c.dt) <= 0 && s.kind !== -1) {      // 잽처럼 빠른 공격은 반응하지 못한다
      c.g = 0; c.act(s.kind === 1 ? "straight" : Math.random() < 0.5 ? "hook" : "jab", 0.5);
    } else if (fa && fa.done && c.d < 2.1 && c.ready && fa !== s.punished) { s.punished = fa; c.g = 0; c.act("hook", 0.6); }
    else if (c.ready && c.d < 1.7 && !fa && Math.random() < 0.004) c.act("jab", 1);
  },
  wall(c) {                                              // 방어: 가드를 유지하다 막은 횟수가 쌓이면 가드가 풀림
    const s = c.st, fa = c.foe.attack;
    if (fa && fa.done && fa !== s.seen && c.d <= CFG.range + 0.3) { s.seen = fa; if (c.me.guard) { s.blocked = (c.t - s.last > 3 ? 0 : s.blocked) + 1; s.last = c.t; if (s.blocked >= 4) { s.crush = c.t + 1.3; s.blocked = 0; } } }
    c.g = c.t > s.crush ? 1 : 0;
    c.mz = c.d > 1.7 ? 1 : 0;
    if (c.ready && c.d < 1.8) {
      if (c.foe.guard && Math.random() < 0.03) c.act("hook", rnd(0.8, 1.4));
      else if (fa && fa.done && Math.random() < 0.3) c.act(Math.random() < 0.7 ? "straight" : "hook", rnd(0.5, 0.9));
      else if (!fa && Math.random() < 0.006) c.act("jab", 1);
    }
    if (c.acts.length) c.g = 0;
  }
};

function newBrain(id) { return { id, t: 0, cd: 1.0, dir: 1, flip: 0, seen: null, punished: null, rt: 0, kind: 0, blocked: 0, last: -9, crush: 0 }; }
function think(sim, i, st, dt) {
  const me = sim.f[i], foe = sim.f[1 - i], inp = { mx: 0, mz: 0, g: 0, acts: [] };
  if (sim.over) return inp;
  st.t += dt; st.cd -= dt;
  const c = { me, foe, st, dt, t: st.t, d: Math.hypot(me.x - foe.x, me.z - foe.z), mx: 0, mz: 0, g: 0, acts: inp.acts,
    ready: st.cd <= 0 && !me.attack && !me.exhausted && me.stamina > 25 && me.stun <= 0 && me.groggy <= 0,
    act(a, cooldown) { if (inp.acts.length) return; inp.acts.push(a); st.cd = cooldown; } };
  BRAIN[st.id](c);
  inp.mx = c.mx; inp.mz = c.mz; inp.g = c.g;
  return inp;
}
module.exports = { SKILLS, ENEMIES, byId, newBrain, think };

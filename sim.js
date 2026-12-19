"use strict";
/*
 * 서버 전투 시뮬레이션.
 * public/index.html(기존 boxing.html)의 CFG / Fighter / resolveHit 로직을 그대로 옮긴 것이다.
 * 소리·화면 흔들림·파편 같은 연출 코드만 빼고, 판정 수식과 숫자는 원본과 동일하다.
 * 밸런스를 바꾸려면 원본 CFG와 이 파일의 CFG를 같이 수정해야 한다.
 */

const CFG = {
  stats: { hp: 100, toughness: 8, stamina: 100, strength: 10, speed: 10 },
  attacks: {
    jab:      { name: "잽",        mult: 0.6, time: 0.32, hit: 0.14, anim: "jab" },
    straight: { name: "스트레이트", mult: 1.0, time: 0.50, hit: 0.23, anim: "straight" },
    hook:     { name: "훅",        mult: 1.8, time: 0.80, hit: 0.45, anim: "hook" },
    // ---- 캠페인 고유 기술 (이름·설명은 campaign.js). range/cost 는 기본값(1.8 / staminaCostScale)을 덮어쓴다 ----
    rush:    { name: "불도저 러시",   mult: 1.3,  time: 0.95, hit: 0.55, range: 2.2, cost: 2.6, lunge: 0.7, armor: true, anim: "straight", fx: "heavy" },
    poke:    { name: "장거리 찌르기", mult: 0.45, time: 0.34, hit: 0.16, range: 2.4, cost: 1.8, knock: 0.7, anim: "jab", fx: "thin" },
    counter: { name: "받아치기",     mult: 0.7,  time: 0.38, hit: 0.17, range: 1.5, cost: 1.6, counter: 2.6, anim: "straight", fx: "ring" },
    breaker: { name: "가드 브레이커", mult: 0.9,  time: 0.70, hit: 0.40, range: 1.7, cost: 2.3, breaker: true, anim: "upper", fx: "crack" }
  },
  staminaCostScale: 2,
  regen: 12, stunPerDamage: 0.03, groggyTime: 2.5,
  comboGap: 0.5, groggyDivisor: 3,
  range: 1.8, minDistance: 0.9, ring: 3.2,
  moveSpeed: 2.2, slowFactor: 0.5, jumpPower: 3.6, gravity: 11
};
const TYPES = ["", "jab", "straight", "hook", "rush", "poke", "counter", "breaker"];           // 네트워크에서 쓰는 공격 번호
const TYPE_ID = Object.fromEntries(TYPES.map((t, i) => [t, i]));
const SKILL_IDS = TYPES.slice(4), SLOTS = ["jab", "straight", "hook"];

// DB 값이 손상되었더라도 시뮬레이션이 깨지지 않게 범위를 제한한다.
function sanitizeStats(s) {
  const out = {};
  for (const k of Object.keys(CFG.stats)) {
    const v = Number(s && s[k]);
    out[k] = Number.isFinite(v) && v >= 1 && v <= 1000 ? Math.round(v) : CFG.stats[k];
  }
  return out;
}

class Fighter {
  constructor(idx, z, stats, sim, equip) {
    Object.assign(this, stats);
    Object.assign(this, {
      idx, sim, equip: { jab: "jab", straight: "straight", hook: "hook", ...equip }, maxHp: stats.hp, maxStamina: stats.stamina, x: 0, z, y: 0, vy: 0,
      attack: null, guard: false, exhausted: false, stun: 0, groggy: 0, flash: 0,
      combo: 0, lastHitAt: -9, stagger: 0, staggerMax: 1, power: 0, side: 0
    });
  }
  get slowed() { return this.exhausted || this.groggy > 0; }
  get canAct() { return this.stun <= 0; }
  damageOf(type) { return Math.round(this.strength * CFG.attacks[type].mult); }
  startAttack(type) {
    if (!this.canAct || this.slowed || this.attack || this.guard || this.y > 0) return false;
    this.attack = { type, t: 0, done: false, chain: this.sim.clock - this.lastHitAt <= CFG.comboGap };
    this.stamina = Math.max(0, this.stamina - this.damageOf(type) * (CFG.attacks[type].cost || CFG.staminaCostScale));
    if (this.stamina === 0) this.exhausted = true;
    return true;
  }
  jump() { if (this.canAct && this.y === 0 && !this.attack) this.vy = CFG.jumpPower; }
  move(mx, mz, foe, dt) {
    if (!this.canAct || (!mx && !mz)) return;
    const d = Math.hypot(foe.x - this.x, foe.z - this.z), fx = (foe.x - this.x) / d, fz = (foe.z - this.z) / d;
    const s = CFG.moveSpeed * this.speed / 10 * (this.slowed ? CFG.slowFactor : 1) * dt / Math.hypot(mx, mz);
    this.x += (fx * mz - fz * mx) * s; this.z += (fz * mz + fx * mx) * s;
    const nd = Math.hypot(foe.x - this.x, foe.z - this.z);
    if (nd < CFG.minDistance) { this.x = foe.x - (foe.x - this.x) / nd * CFG.minDistance; this.z = foe.z - (foe.z - this.z) / nd * CFG.minDistance; }
    this.x = Math.max(-CFG.ring, Math.min(CFG.ring, this.x)); this.z = Math.max(-CFG.ring, Math.min(CFG.ring, this.z));
  }
  update(dt, foe) {
    this.stun = Math.max(0, this.stun - dt); this.groggy = Math.max(0, this.groggy - dt); this.flash = Math.max(0, this.flash - dt);
    this.stagger = Math.max(0, this.stagger - dt);
    this.stamina = Math.min(this.maxStamina, this.stamina + CFG.regen * dt);
    if (this.stamina === this.maxStamina) this.exhausted = false;
    this.vy -= CFG.gravity * dt; this.y = Math.max(0, this.y + this.vy * dt); if (this.y === 0) this.vy = 0;
    const a = this.attack;
    if (!a) return;
    a.t += dt * this.speed / 10;
    const def = CFG.attacks[a.type];
    if (!a.done && a.t >= def.hit) { a.done = true; this.sim.resolveHit(this, foe, a); }
    if (a.t >= def.time) this.attack = null;
  }
}

class Sim {
  constructor(statsA, statsB, equipA, equipB) {
    this.clock = 0; this.hitStop = 0; this.tick = 0;
    this.events = [];
    this.over = false; this.winner = -1;
    this.f = [new Fighter(0, 1.3, statsA, this, equipA), new Fighter(1, -1.3, statsB, this, equipB)];
  }
  // f 를 from 에서 멀어지는 방향으로 d 만큼 이동(음수면 가까워짐). 링 밖·최소 거리는 지킨다.
  shove(f, from, d) {
    const dist = Math.hypot(f.x - from.x, f.z - from.z) || 1, nd = Math.max(CFG.minDistance, dist + d);
    f.x = from.x + (f.x - from.x) / dist * nd; f.z = from.z + (f.z - from.z) / dist * nd;
    f.x = Math.max(-CFG.ring, Math.min(CFG.ring, f.x)); f.z = Math.max(-CFG.ring, Math.min(CFG.ring, f.z));
  }
  resolveHit(att, def, a) {
    const A = CFG.attacks[a.type], dist = Math.hypot(att.x - def.x, att.z - def.z);
    if (dist > (A.range || CFG.range)) return;
    att.lastHitAt = this.clock;
    const ty = TYPE_ID[a.type];
    if (A.lunge) this.shove(att, def, -Math.min(A.lunge, dist - CFG.minDistance));       // 러시: 맞히는 순간 파고든다
    if (def.guard) {
      let dmg = Math.max(0, att.strength - def.toughness), g = 1;
      if (A.breaker) { dmg = Math.max(dmg, Math.round(att.damageOf(a.type) * 0.5)); def.guard = false; def.stun = 0.5; g = 2; }
      def.hp = Math.max(0, def.hp - dmg);
      if (A.knock) this.shove(def, att, A.knock);
      this.events.push({ k: "hit", d: def.idx, a: att.idx, ty, dm: dmg, g });
      return;
    }
    let dmg = att.damageOf(a.type), c = 0;
    if (A.counter && def.attack && !def.attack.done) { dmg = Math.round(dmg * A.counter); c = 1; }   // 받아치기: 상대 공격 중이면 크게
    const armored = def.attack && !def.attack.done && CFG.attacks[def.attack.type].armor;        // 러시 중에는 경직·취소 없음
    def.hp = Math.max(0, def.hp - dmg);
    if (armored) def.flash = 0.18;
    else {
      def.stun = dmg * CFG.stunPerDamage; def.attack = null; def.guard = false; def.flash = 0.18;
      def.stagger = def.staggerMax = 0.3 + dmg * 0.025; def.power = Math.min(1, dmg / 18);
      def.side = { jab: -0.35, straight: 0.35, hook: 1, upper: 0.2 }[A.anim];
    }
    if (A.knock) this.shove(def, att, A.knock);
    def.combo = (a.chain ? def.combo : 0) + dmg;
    this.hitStop = 0.04 + dmg * 0.003;
    this.events.push({ k: "hit", d: def.idx, a: att.idx, ty, dm: dmg, g: 0, c });
    if (def.hp > 0 && def.combo >= def.hp / CFG.groggyDivisor) { def.groggy = CFG.groggyTime; def.combo = 0; }
  }
  // inputs[i] = { mx, mz, g, acts: [] }  (acts: "jab" | "straight" | "hook" | "jump")
  step(dt, inputs) {
    if (this.over) return;
    this.tick++;
    if (this.hitStop > 0) { this.hitStop -= dt; return; }          // 원본의 히트 스톱과 동일
    this.clock += dt;
    const order = this.tick % 2 ? [0, 1] : [1, 0];                  // 동시 판정에서 한쪽이 항상 유리하지 않도록 번갈아 처리
    for (const i of order) {
      const f = this.f[i], foe = this.f[1 - i], inp = inputs[i];
      for (const act of inp.acts.splice(0)) {
        if (act === "jump") f.jump();
        else if (f.startAttack(f.equip[act] || act)) this.events.push({ k: "sw", i });
      }
      f.guard = !!inp.g && f.canAct && !f.attack && f.y === 0;
      f.move(inp.mx, inp.mz, foe, dt);
    }
    for (const i of order) this.f[i].update(dt, this.f[1 - i]);
    const [a, b] = this.f;
    if (a.hp <= 0 || b.hp <= 0) {                                    // 원본 finish()
      this.over = true;
      this.winner = a.hp > 0 ? 0 : b.hp > 0 ? 1 : -1;
      for (const f of this.f) { f.attack = null; f.guard = false; f.flash = f.groggy = f.stagger = 0; }
    }
  }
  takeEvents() { const e = this.events; this.events = []; return e; }
}

// 네트워크 전송용 배열. 순서는 public/index.html의 decode()와 반드시 일치해야 한다.
const r = (v, p) => Math.round(v * p) / p;
function encode(f) {
  const a = f.attack;
  return [
    r(f.x, 1000), r(f.z, 1000), r(f.y, 1000), r(f.vy, 100), Math.max(0, Math.round(f.hp)), r(f.stamina, 10),
    a ? TYPE_ID[a.type] : 0, a ? r(a.t, 1000) : 0, f.guard ? 1 : 0, f.exhausted ? 1 : 0,
    r(f.stun, 100), r(f.groggy, 100), r(f.flash, 100), r(f.stagger, 100), r(f.staggerMax, 100), r(f.power, 100), f.side
  ];
}

module.exports = { CFG, TYPES, TYPE_ID, SKILL_IDS, SLOTS, Sim, sanitizeStats, encode };

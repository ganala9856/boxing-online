"use strict";
/*
 * 서버 전투 시뮬레이션.
 * public/index.html(기존 boxing.html)의 CFG / Fighter / resolveHit 로직을 그대로 옮긴 것이다.
 * 소리·화면 흔들림·파편 같은 연출 코드만 빼고, 판정 수식과 숫자는 원본과 동일하다.
 * 밸런스를 바꾸려면 원본 CFG와 이 파일의 CFG를 같이 수정해야 한다.
 */

const SK = require("./skills");

const CFG = {
  stats: { hp: 100, toughness: 8, stamina: 100, strength: 10, speed: 10 },
  attacks: {
    jab:      { name: "잽",        mult: 0.6, time: 0.32, hit: 0.14, guardMult: 0 },   // guardMult: 가드 피해 배수 (0 = 가드하면 피해 없음)
    straight: { name: "스트레이트", mult: 1.0, time: 0.50, hit: 0.23 },
    hook:     { name: "훅",        mult: 1.8, time: 0.80, hit: 0.45 }
  },
  staminaCostScale: 2,
  regen: 12, stunPerDamage: 0.03, groggyTime: 2.5,
  comboGap: 0.5, groggyDivisor: 3,
  range: 1.8, minDistance: 0.9, ring: 3.2,
  moveSpeed: 2.2, slowFactor: 0.5, jumpPower: 3.6, gravity: 11
};
for (const k of Object.keys(SK.SKILLS)) CFG.attacks[k] = { ...SK.SKILLS[k].attack };   // 기술 수치는 skills.js 에서 가져온다
const TYPES = SK.TYPES;                                    // 네트워크에서 쓰는 공격 번호 (기본 공격 3개 + 기술)
const TYPE_ID = Object.fromEntries(TYPES.map((t, i) => [t, i]));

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
  constructor(idx, z, stats, sim, loadout) {
    Object.assign(this, stats);
    Object.assign(this, {
      idx, sim, maxHp: stats.hp, maxStamina: stats.stamina, x: 0, z, y: 0, vy: 0,
      attack: null, guard: false, exhausted: false, stun: 0, groggy: 0, flash: 0,
      combo: 0, lastHitAt: -9, stagger: 0, staggerMax: 1, power: 0, side: 0,
      loadout: { ...(loadout || {}) }                      // 슬롯(jab/straight/hook) → 장착 기술. 서버가 DB에서 검증한 값만 들어온다
    });
  }
  attackFor(slot) { return this.loadout[slot] || slot; }  // 슬롯에 기술이 장착되어 있으면 그 기술로 대체
  get slowed() { return this.exhausted || this.groggy > 0; }
  get canAct() { return this.stun <= 0; }
  // sub: 돌진 기술의 세부 판정 — "rush"(돌진 충돌) / "punch"(연속 펀치 1회). 없으면 기술 전체 수치를 쓴다
  damageOf(type, sub) {
    const d = CFG.attacks[type], m = sub === "rush" ? d.rush.mult : sub === "punch" ? d.punches.mult : d.mult;
    return Math.round(this.strength * m);
  }
  // 가드 피해 = 공격 피해 x (힘-맷집)/힘 x guardMult  (public/index.html 의 guardDamageOf 와 같아야 한다)
  guardDamageOf(type, def, sub) {
    const m = CFG.attacks[type].guardMult;
    return Math.round(this.damageOf(type, sub) * Math.max(0, this.strength - def.toughness) / this.strength * (m === undefined ? 1 : m));
  }
  costOf(type) { const d = CFG.attacks[type]; return d.costAs ? this.costOf(d.costAs) : this.damageOf(type) * CFG.staminaCostScale * (d.staminaMult || 1); }
  startAttack(type) {
    if (!this.canAct || this.slowed || this.attack || this.guard || this.y > 0) return false;
    this.attack = { type, t: 0, done: false, chain: this.sim.clock - this.lastHitAt <= CFG.comboGap };
    this.stamina = Math.max(0, this.stamina - this.costOf(type));
    if (this.stamina === 0) this.exhausted = true;
    return true;
  }
  jump() { if (this.canAct && this.y === 0 && !this.attack) this.vy = CFG.jumpPower; }
  move(mx, mz, foe, dt) {
    if (!this.canAct || (!mx && !mz)) return;
    if (this.attack && CFG.attacks[this.attack.type].rush) return;   // 돌진 기술은 시작부터 후딜레이까지 걸어서 움직일 수 없다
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
    if (def.rush) { this.updateRush(a, def, dt, foe); return; }
    if (!a.done && a.t >= def.hit) { a.done = true; this.sim.resolveHit(this, foe, a); }
    if (a.t >= def.time) this.attack = null;
  }
}

// 돌진 기술(드리블) 진행. public/index.html 의 Fighter.updateRush 와 같아야 한다.
Fighter.prototype.updateRush = function (a, def, dt, foe) {
  const R = def.rush, P = def.punches;
  if (a.t >= R.at && !a.rushDone) {
    if (!a.dir) { const d = Math.hypot(foe.x - this.x, foe.z - this.z) || 1; a.dir = [(foe.x - this.x) / d, (foe.z - this.z) / d]; }   // 돌진 방향은 이때 고정
    const end = R.at + R.dur;
    if (a.t < end) {
      const s = R.speed * dt * this.speed / 10;                // a.t 가 흐르는 속도와 같은 비율
      const clampRing = v => Math.max(-CFG.ring, Math.min(CFG.ring, v));
      if (a.grab) {                                            // 붙잡은 상대를 끌고 간다: 상대가 움직인 만큼 나도 같이 움직여 간격을 유지 (링 끝에서 멈춤)
        const fx = clampRing(foe.x + a.dir[0] * s), fz = clampRing(foe.z + a.dir[1] * s), dx = fx - foe.x, dz = fz - foe.z;
        foe.x = fx; foe.z = fz; this.x = clampRing(this.x + dx); this.z = clampRing(this.z + dz);
      } else {
        this.x = clampRing(this.x + a.dir[0] * s); this.z = clampRing(this.z + a.dir[1] * s);
        const nd = Math.hypot(foe.x - this.x, foe.z - this.z);
        if (nd < CFG.minDistance) { this.x = foe.x - (foe.x - this.x) / nd * CFG.minDistance; this.z = foe.z - (foe.z - this.z) / nd * CFG.minDistance; }
        if (Math.hypot(foe.x - this.x, foe.z - this.z) <= R.stop) {   // 붙었다 → 돌진 충돌(가드 무시, 1회) 후 끌고 가기 시작
          a.grab = true; this.sim.resolveHit(this, foe, a, "rush"); a.rushHit = true;
          foe.stun = Math.max(foe.stun, end - a.t);            // 끌려가는 동안은 움직일 수 없다 (끝나는 순간 풀려서 연속 펀치를 가드할 수 있다)
        }
      }
    }
    if (a.t >= end) { a.rushDone = true; if (!a.rushHit) this.sim.resolveHit(this, foe, a, "rush"); }   // 끝까지 붙지 못했으면 여기서 충돌 판정
  }
  a.pn = a.pn || 0;
  while (this.attack === a && a.rushDone && a.pn < P.n && a.t >= P.at + a.pn * P.gap) { a.pn++; this.sim.resolveHit(this, foe, a, "punch"); }   // 펀치마다 따로 판정 (가드 가능)
  if (this.attack === a && a.t >= def.time) this.attack = null;
};

class Sim {
  constructor(statsA, statsB, loadA, loadB) {
    this.clock = 0; this.hitStop = 0; this.tick = 0;
    this.events = [];
    this.over = false; this.winner = -1;
    this.f = [new Fighter(0, 1.3, statsA, this, loadA), new Fighter(1, -1.3, statsB, this, loadB)];
  }
  resolveHit(att, def, a, sub) {
    const cd = CFG.attacks[a.type];
    if (Math.hypot(att.x - def.x, att.z - def.z) > (sub === "rush" ? cd.rush.contact : (cd.range || CFG.range))) return;
    att.lastHitAt = this.clock;
    const ty = TYPE_ID[a.type], sb = sub === "rush" ? 1 : sub === "punch" ? 2 : 0;
    if (def.guard && sub !== "rush") {                                   // 돌진 충돌은 가드를 무시한다
      const dmg = att.guardDamageOf(a.type, def, sub);
      def.hp = Math.max(0, def.hp - dmg);
      this.events.push({ k: "hit", d: def.idx, a: att.idx, ty, dm: dmg, g: 1, sb });
      return;
    }
    const dmg = att.damageOf(a.type, sub);
    def.hp = Math.max(0, def.hp - dmg);
    const da = def.attack, armor = da && da.t < (CFG.attacks[da.type].prep || 0);   // 준비 모션 중이면 공격이 취소되지 않는다
    def.stun = sub === "rush" ? 0 : dmg * CFG.stunPerDamage;       // 돌진 충돌은 경직을 주지 않는다 → 이어지는 연속 펀치를 가드할 기회가 남는다
    if (!armor) def.attack = null; def.guard = false; def.flash = 0.18;
    def.stagger = def.staggerMax = 0.3 + dmg * 0.025; def.power = Math.min(1, dmg / 18);
    def.side = CFG.attacks[a.type].side !== undefined ? CFG.attacks[a.type].side : { jab: -0.35, straight: 0.35, hook: 1 }[a.type];
    def.combo = (a.chain ? def.combo : 0) + dmg;
    this.hitStop = 0.04 + dmg * 0.003;
    this.events.push({ k: "hit", d: def.idx, a: att.idx, ty, dm: dmg, g: 0, sb });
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
        else if (f.startAttack(f.attackFor(act))) this.events.push({ k: "sw", i });   // act 는 슬롯 이름. 어떤 기술로 나갈지는 서버가 정한다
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

module.exports = { CFG, TYPES, TYPE_ID, Sim, sanitizeStats, encode };

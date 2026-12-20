"use strict";
/*
 * 기술(적 처치 보상) 데이터. 서버 시뮬레이션(sim.js)과 클라이언트(싱글/멀티)가 같은 데이터를 쓴다.
 * 클라이언트에는 로그인 시 auth_ok 의 catalog 로 내려보내므로, 기술의 수치는 이 파일 한 곳에서만 고친다.
 *
 * 기술 하나 = 기존 공격 슬롯(J 잽 / K 스트레이트 / L 훅) 중 하나를 대체하는 공격.
 *   slot   : 장착되는 슬롯. 한 슬롯에는 기술 하나만 장착된다.
 *   attack : CFG.attacks 에 합쳐지는 수치.
 *     mult / time / hit   : 기본 공격과 같은 의미 (힘 배수, 동작 시간, 타격 시점)
 *     prep                : 준비 모션 시간. 이 동안은 맞아도 공격이 취소되지 않는다 (슈퍼아머)
 *     costAs              : 스태미나 소모량을 다른 공격과 같게 한다
 *     guardMult           : 가드 피해 배수 (기본 1)
 *     range               : 사거리 (기본 CFG.range)
 *     side                : 맞은 쪽이 밀려나는 방향·세기
 *     fx                  : 클라이언트 타격 이펙트 종류
 *     rush / punches      : 돌진 + 연속 펀치 기술(드리블)의 단계 설정. 아래 드리블의 주석 참고
 */
const SLOTS = [
  { id: "jab",      key: "J", name: "잽" },
  { id: "straight", key: "K", name: "스트레이트" },
  { id: "hook",     key: "L", name: "훅" }
];
const BASE_TYPES = ["jab", "straight", "hook"];

const SKILLS = {
  nuke: {
    id: "nuke",
    name: "핵주먹",
    slot: "hook",
    from: { id: "matason", name: "마태손" },
    desc: "주먹을 뒤로 크게 빼 힘을 모았다가 휘두르는 마태손의 일격. 태양과도 같은 빛을 뿜어낸다.",
    traits: [
      "누구나 다 그럴싸한 계획을 가지고 있다. 쳐맞기 전까진"
    ],
    attack: {
      name: "핵주먹",
      mult: 3.0,
      time: 0.88,
      hit: 0.60,
      prep: 0.45,
      costAs: "hook",
      side: 1.4,
      fx: "nuke"
    }
  },

  lightening: {
    id: "lightening",
    name: "번개",
    slot: "jab",
    from: { id: "usanbong", name: "우산봉" },
    desc: "주먹을 빠르게 휘두르는 우산봉의 잽. 타격 순간의 속도는 빛에 근접한다.",
    traits: [
      "몸이 준비되면 질 일이 없다"
    ],
    attack: {
      name: "번개",
      mult: 0.7,
      time: 0.2,
      hit: 0.1,
      prep: 0.1,
      costAs: "jab",
      side: 1.0,
      fx: "lightning"
    }
  }
};

// 드리블 (호난도): 준비 → 돌진 → 연속 펀치 → 후딜레이. 모든 시점은 공격 시작 후 경과 시간(a.t)으로 정해져서, 서버가 보내는 a.t 만으로 상대 화면의 모션도 같은 단계로 그려진다.
//   0 ~ rush.at                  준비 동작 (몸을 낮추고 앞으로 기울임. 슈퍼아머: 맞아도 취소되지 않는다)
//   rush.at ~ rush.at+rush.dur   돌진 (시작할 때 정한 방향으로 직선 이동 = 방향 전환 불가)
//                                상대에게 stop 거리까지 붙으면 충돌(1회 판정, 가드 무시) 후 상대를 붙잡고 돌진이 끝날 때까지 그대로 끌고 간다 (링 끝에서 멈춤).
//                                끝까지 붙지 못했으면 끝나는 순간 contact 거리 안일 때만 충돌 판정.
//   punches.at ~                 연속 펀치 n회, gap 간격. 펀치마다 따로 판정하고 일반 공격처럼 가드할 수 있다 (사거리 = CFG.range)
//   마지막 펀치 이후 ~ time      후딜레이: 움직이지도 가드하지도 못한다 (플레이어의 반격 기회)
// 피해: 충돌 = 힘 x rush.mult, 펀치 1회 = 힘 x punches.mult.  mult(= 스태미나 소모 계산용)는 costAs 로 스트레이트와 같게 맞춘다.
SKILLS.dribble = {
  id: "dribble",
  name: "드리블",
  slot: "straight",
  from: { id: "hoandou", name: "호난도" },
  desc: "몸을 낮추고 수비를 가르며 파고드는 호난도의 돌진. 붙잡은 상대를 그대로 끌고 가며 연달아 주먹을 꽂는다.",
  traits: [
    "돌진은 가드로 막을 수 없다. 연속 펀치는 막을 수 있다"
  ],
  attack: {
    name: "드리블",
    mult: 0.5,                 // 펀치 1회 피해 = 힘 x 0.5 (스태미나 소모는 costAs 로 계산)
    time: 2.15,                // 전체 길이 (후딜레이 포함)
    hit: 0.30,                 // 돌진 시작 시점 (기존 공격의 '타격 시점' 자리를 돌진 시작으로 쓴다)
    prep: 0.30,                // 준비 동작 = 슈퍼아머 구간
    costAs: "straight",
    guardMult: 1,
    side: 0.2,
    fx: "dribble",
    anim: "dribble",
    rush: { at: 0.30, dur: 0.40, speed: 10, stop: 1.05, contact: 1.4, mult: 0.7 },
    punches: { n: 4, at: 0.76, gap: 0.12, mult: 0.5 }
  }
};

// 캠페인 적
const ENEMIES = [
  { id: "chulsu", name: "김철수", reward: null },
  { id: "matason", name: "마태손", reward: "nuke" },
  { id: "usanbong", name: "우산봉", reward: "lightening" },
  { id: "hoandou", name: "호난도", reward: "dribble" }
];
// 네트워크에서 쓰는 공격 번호 (순서가 바뀌면 안 된다: 기본 공격 3개 + 기술 추가 순서)
const TYPES = ["", ...BASE_TYPES, ...Object.keys(SKILLS)];

const slotOf = id => (SKILLS[id] ? SKILLS[id].slot : null);
const enemyIndex = id => ENEMIES.findIndex(e => e.id === id);

// 클라이언트로 보내는 데이터
function publicCatalog() {
  return { slots: SLOTS, skills: SKILLS, enemies: ENEMIES, types: TYPES };
}

module.exports = { SLOTS, BASE_TYPES, SKILLS, ENEMIES, TYPES, slotOf, enemyIndex, publicCatalog };

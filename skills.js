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

// 캠페인 적
const ENEMIES = [
  { id: "chulsu", name: "김철수", reward: null },
  { id: "matason", name: "마태손", reward: "nuke" },
  { id: "usanbong", name: "우산봉", reward: "lightening" }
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

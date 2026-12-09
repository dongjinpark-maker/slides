'use strict';
/* ============ COPPER MOON 2 · core.js — 상수, 유틸, 데이터 정의 ============ */

const TILE = 32, MAP_W = 96, MAP_H = 96, NCELL = MAP_W * MAP_H;
const WORLD_W = MAP_W * TILE, WORLD_H = MAP_H * TILE;
const T_GROUND = 0, T_CLIFF = 1, T_LAKE = 2;
const P = 0, E = 1;                       // P = 플레이어(코발트), E = 적(버밀리온)
const MAX_SUPPLY = 100, QUEUE_MAX = 5;
const CARRY = 8, MINE_TIME = 2.4;
const ENERGY_PERIOD = 1.2, ENERGY_AMOUNT = 2;
const AIR_H = 64;                         // 공중 유닛의 비행 고도 (월드 단위, 절벽 높이 46보다 높다)
const TAU = Math.PI * 2;

const TEAMS = [
  { name: '코발트 연합', color: '#3fa9ff', light: '#c4e6ff', dark: '#14518f' },
  { name: '버밀리온 군단', color: '#ff5b3c', light: '#ffd3c2', dark: '#8f2410' },
];

/* ---------- 유닛 ---------- */
const UNITS = {
  worker: {
    name: '작업봇', desc: '광석을 캐고 건물을 짓고 수리합니다.',
    ore: 50, en: 0, supply: 1, time: 12, hp: 50, armor: 0, speed: 82, r: 11, h: 16, mh: 8, sight: 7, worker: true,
    atk: { dmg: 5, cd: 1.2, range: 6, ground: true, air: false, kind: 'melee' },
  },
  stinger: {
    name: '스팅어', desc: '값싼 경량 사격 기체. 지상과 공중을 모두 공격합니다.',
    ore: 60, en: 0, supply: 1, time: 14, hp: 55, armor: 0, speed: 86, r: 11, h: 24, mh: 16, sight: 8,
    atk: { dmg: 7, cd: 0.75, range: 140, ground: true, air: true, kind: 'bullet' },
  },
  brawler: {
    name: '브롤러', desc: '두꺼운 장갑의 근접 돌격 기체. 공중은 공격할 수 없습니다.',
    ore: 90, en: 20, supply: 2, time: 18, hp: 170, armor: 1, speed: 78, r: 14, h: 24, mh: 14, sight: 7,
    atk: { dmg: 16, cd: 1.0, range: 10, ground: true, air: false, kind: 'melee' },
  },
  javelin: {
    name: '재블린', desc: '유도 미사일 차량. 공중 유닛에게 2배 피해를 줍니다.',
    ore: 110, en: 50, supply: 2, time: 22, hp: 110, armor: 1, speed: 72, r: 14, h: 22, mh: 17, sight: 9, turret: true,
    atk: { dmg: 14, airMult: 2, cd: 1.5, range: 190, ground: true, air: true, kind: 'missile' },
  },
  thunder: {
    name: '썬더', desc: '초장거리 곡사포. 범위 피해를 주고 건물에 강합니다. 공중은 공격할 수 없습니다.',
    ore: 150, en: 100, supply: 3, time: 28, hp: 130, armor: 1, speed: 56, r: 15, h: 22, mh: 19, sight: 10, turret: true,
    atk: { dmg: 34, bldMult: 1.6, splash: 46, cd: 3.0, range: 300, ground: true, air: false, kind: 'shell' },
  },
  wasp: {
    name: '와스프', desc: '빠른 공중 타격기. 지형을 무시하고 날아갑니다.',
    ore: 100, en: 70, supply: 2, time: 22, hp: 95, armor: 0, speed: 150, r: 13, h: 12, mh: 4, sight: 9, air: true,
    atk: { dmg: 9, cd: 0.6, range: 120, ground: true, air: true, kind: 'bullet' },
  },
  titan: {
    name: '타이탄', desc: '대형 보행 전차. 지상과 공중을 모두 포격합니다. 연구소가 있어야 생산됩니다.',
    ore: 280, en: 200, supply: 5, time: 42, hp: 600, armor: 3, speed: 54, r: 21, h: 46, mh: 30, sight: 9, req: 'lab',
    atk: { dmg: 38, cd: 1.6, range: 170, ground: true, air: true, kind: 'cannon' },
  },
};

/* ---------- 건물 ---------- */
const BUILDINGS = {
  core: {
    name: '코어', desc: '기지의 중심. 작업봇을 생산하고 광석을 받습니다. 인구 +12',
    h: 70, mh: 0, size: 4, hp: 1600, armor: 1, ore: 400, en: 0, time: 70, supply: 12, sight: 11, trains: ['worker'], dropoff: true,
  },
  habitat: {
    name: '거주 모듈', desc: '인구 한도를 8 늘립니다.',
    h: 26, mh: 0, size: 2, hp: 420, armor: 0, ore: 100, en: 0, time: 20, supply: 8, sight: 6,
  },
  reactor: {
    name: '반응로', desc: '지열 분출구 위에만 지을 수 있습니다. 에너지를 꾸준히 생산합니다.',
    h: 48, mh: 0, size: 2, hp: 520, armor: 1, ore: 80, en: 0, time: 22, sight: 6, onVent: true,
  },
  assembly: {
    name: '조립소', desc: '스팅어와 브롤러를 생산합니다.',
    h: 52, mh: 0, size: 3, hp: 950, armor: 1, ore: 150, en: 0, time: 36, sight: 7, trains: ['stinger', 'brawler'], req: 'core',
  },
  foundry: {
    name: '기갑 공장', desc: '재블린, 썬더, 타이탄을 생산합니다.',
    h: 84, mh: 0, size: 3, hp: 1100, armor: 1, ore: 200, en: 100, time: 44, sight: 7, trains: ['javelin', 'thunder', 'titan'], req: 'assembly',
  },
  skydock: {
    name: '비행 독', desc: '와스프를 생산합니다.',
    h: 52, mh: 0, size: 3, hp: 850, armor: 1, ore: 160, en: 120, time: 40, sight: 8, trains: ['wasp'], req: 'foundry',
  },
  lab: {
    name: '연구소', desc: '공격력, 방어력 등을 연구합니다. 타이탄 생산을 엽니다.',
    h: 58, mh: 0, size: 3, hp: 750, armor: 1, ore: 150, en: 100, time: 40, sight: 7, research: ['weapons', 'armor', 'servo', 'optics'], req: 'assembly',
  },
  turret: {
    name: '감시 포탑', desc: '지상과 공중의 적을 자동으로 공격하는 방어 시설입니다.',
    h: 32, mh: 24, size: 2, hp: 380, armor: 1, ore: 110, en: 0, time: 24, sight: 9, req: 'assembly',
    atk: { dmg: 12, cd: 0.7, range: 210, ground: true, air: true, kind: 'bullet' },
  },
};
const BUILD_MENU = ['core', 'habitat', 'reactor', 'assembly', 'foundry', 'skydock', 'lab', 'turret'];

/* ---------- 연구 ---------- */
const TECHS = {
  weapons: { name: '무기 강화', max: 3, cost: [[100, 100], [175, 175], [250, 250]], time: [60, 80, 100], desc: '모든 유닛과 포탑의 공격력이 단계마다 12% 오릅니다.' },
  armor: { name: '장갑 강화', max: 3, cost: [[100, 100], [175, 175], [250, 250]], time: [60, 80, 100], desc: '모든 유닛의 방어력이 단계마다 1 오릅니다.' },
  servo: { name: '서보 구동계', max: 1, cost: [[100, 100]], time: [55], desc: '지상 유닛의 이동 속도가 15% 빨라집니다.' },
  optics: { name: '정밀 조준기', max: 1, cost: [[100, 75]], time: [55], desc: '스팅어와 감시 포탑의 사거리가 1칸 늘어납니다.' },
};

/* ---------- 유틸 ---------- */
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const hyp = Math.hypot;

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// 좌표 기반 결정적 해시 → [0,1)
function hash2(x, y, k) {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(k | 0, 1274126177)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function angDiff(a, b) {
  let d = (b - a) % TAU;
  if (d > Math.PI) d -= TAU; else if (d < -Math.PI) d += TAU;
  return d;
}
function turnToward(a, b, step) {
  const d = angDiff(a, b);
  return Math.abs(d) <= step ? b : a + Math.sign(d) * step;
}
function rectDist(px, py, x0, y0, x1, y1) {
  const dx = px < x0 ? x0 - px : px > x1 ? px - x1 : 0;
  const dy = py < y0 ? y0 - py : py > y1 ? py - y1 : 0;
  return Math.sqrt(dx * dx + dy * dy);
}
// 점 (px,py) 와 선분 (ax,ay)-(bx,by) 사이 거리
function segDist(px, py, ax, ay, bx, by) {
  const vx = bx - ax, vy = by - ay, l2 = vx * vx + vy * vy;
  let t = l2 > 0 ? ((px - ax) * vx + (py - ay) * vy) / l2 : 0;
  t = clamp(t, 0, 1);
  return hyp(px - (ax + vx * t), py - (ay + vy * t));
}
const cellIdx = (x, y) => ((y / TILE) | 0) * MAP_W + ((x / TILE) | 0);
const inMap = (cx, cy) => cx >= 0 && cy >= 0 && cx < MAP_W && cy < MAP_H;
const cellCX = (i) => (i % MAP_W) * TILE + TILE / 2;
const cellCY = (i) => ((i / MAP_W) | 0) * TILE + TILE / 2;
// 받침 유무에 맞는 주격 조사를 붙인다: 코어가, 거주 모듈이
function iga(w) {
  const c = w.charCodeAt(w.length - 1);
  return w + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? '이' : '가');
}
const fmtTime = (s) => {
  s = Math.max(0, s | 0);
  return String((s / 60) | 0).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
};

'use strict';
/* ============ render.js — 화면 그리기 ============ */

const cv = document.getElementById('view');
const ctx = cv.getContext('2d');
let VW = 1, VH = 1, DPR = 1;
const cam = { x: 0, y: 0, z: 1 };

function resizeView() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  VW = window.innerWidth; VH = window.innerHeight;
  cv.width = Math.round(VW * DPR); cv.height = Math.round(VH * DPR);
  cam.z = clamp(cam.z, minZoom(), MAX_ZOOM);
}
function minZoom() { return Math.max(0.55, VW / WORLD_W, VH / WORLD_H); }
const MAX_ZOOM = 2;
function defaultZoom() { return clamp(VW / 1380, Math.max(1, minZoom()), 1.4); }
// HUD에 가려지지 않는 영역의 가운데에 맞춘다
function focusOn(x, y) { centerOn(x, y + 66 / cam.z); }
function clampCam() {
  const vw = VW / cam.z, vh = VH / cam.z, game = UI.screen === 'game';
  const padT = (game ? 44 : 0) / cam.z, padB = (game ? 170 : 0) / cam.z;
  cam.x = clamp(cam.x, 0, Math.max(0, WORLD_W - vw));
  cam.y = clamp(cam.y, -padT, Math.max(-padT, WORLD_H - vh + padB));
}
function centerOn(x, y) { cam.x = x - VW / cam.z / 2; cam.y = y - VH / cam.z / 2; clampCam(); }
const toWorldX = (sx) => cam.x + sx / cam.z;
const toWorldY = (sy) => cam.y + sy / cam.z;

/* ---------- 그리기 도우미 ---------- */
const OUT = '#12161b';
function mk(w, h) { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; }
function rrect(g, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + r, y);
  g.lineTo(x + w - r, y); g.arcTo(x + w, y, x + w, y + r, r);
  g.lineTo(x + w, y + h - r); g.arcTo(x + w, y + h, x + w - r, y + h, r);
  g.lineTo(x + r, y + h); g.arcTo(x, y + h, x, y + h - r, r);
  g.lineTo(x, y + r); g.arcTo(x, y, x + r, y, r);
  g.closePath();
}
function poly(g, p) { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); }
function ngon(g, cx, cy, r, n, rot) { const p = []; for (let i = 0; i < n; i++) { const a = rot + (i * TAU) / n; p.push(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } poly(g, p); }
function circ(g, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, TAU); }
function ell(g, x, y, rx, ry) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); }
function fs(g, fill, stroke, lw) {
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1.2; g.stroke(); }
}
function lin(g, x0, y0, x1, y1, c0, c1) { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, c0); gr.addColorStop(1, c1); return gr; }
function rad(g, x0, y0, r0, x1, y1, r1, c0, c1) { const gr = g.createRadialGradient(x0, y0, r0, x1, y1, r1); gr.addColorStop(0, c0); gr.addColorStop(1, c1); return gr; }
function hazard(g, x, y, w, h) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = '#f2c230'; g.fillRect(x, y, w, h);
  g.fillStyle = '#1a1c20';
  for (let k = -h; k < w + h; k += 8) { g.beginPath(); g.moveTo(x + k, y + h); g.lineTo(x + k + h, y); g.lineTo(x + k + h + 4, y); g.lineTo(x + k + 4, y + h); g.closePath(); g.fill(); }
  g.restore();
}
function gear(g, cx, cy, r, teeth) {
  g.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a0 = (i * TAU) / (teeth * 2), a1 = ((i + 1) * TAU) / (teeth * 2), rr = i % 2 ? r : r * 0.76;
    g.lineTo(cx + Math.cos(a0) * rr, cy + Math.sin(a0) * rr); g.lineTo(cx + Math.cos(a1) * rr, cy + Math.sin(a1) * rr);
  }
  g.closePath();
}

/* ---------- 유닛 그림 (로컬 좌표, +x 방향이 정면) ---------- */
const DRAW_U = {
  worker(g, t) {
    rrect(g, -9, -9.5, 17, 5, 2); fs(g, '#2a2f37', OUT);
    rrect(g, -9, 4.5, 17, 5, 2); fs(g, '#2a2f37', OUT);
    rrect(g, -7.5, -6.5, 13.5, 13, 3); fs(g, '#e2b84a', OUT, 1.3);
    rrect(g, -5.5, -4, 6.5, 8, 2); fs(g, t.color, OUT, 0.8);
    rrect(g, 1.8, -3.2, 2.6, 6.4, 1); fs(g, '#14202c');
    poly(g, [5.5, -5.4, 11.5, -3.8, 11.5, -1.7, 6, -2]); fs(g, '#9aa3ae', OUT, 1);
    poly(g, [5.5, 5.4, 11.5, 3.8, 11.5, 1.7, 6, 2]); fs(g, '#9aa3ae', OUT, 1);
    circ(g, -3.8, 0, 1.4); fs(g, t.light);
  },
  stinger(g, t) {
    ell(g, -1, -6.2, 4.6, 2.7); fs(g, '#343b45', OUT);
    ell(g, -1, 6.2, 4.6, 2.7); fs(g, '#343b45', OUT);
    rrect(g, 2, 3.6, 11.5, 2.8, 1.2); fs(g, '#3a414b', OUT, 1);
    ell(g, 0, 0, 5.6, 7); fs(g, '#d3dae2', OUT, 1.3);
    poly(g, [-3.2, -4.6, 3, -3.2, 3, 3.2, -3.2, 4.6]); fs(g, t.color, OUT, 0.7);
    circ(g, 0.2, -6, 2.5); fs(g, t.dark, OUT, 0.9);
    circ(g, 2, 0, 2.5); fs(g, '#1a2029', OUT, 0.8);
    g.fillStyle = t.light; g.fillRect(3, -1.3, 1.5, 2.6);
  },
  brawler(g, t) {
    g.fillStyle = '#23272e'; g.fillRect(-13, -3.5, 4, 7);
    poly(g, [10, 0, 5.5, -9.5, -6, -9.5, -11, 0, -6, 9.5, 5.5, 9.5]); fs(g, '#5b6470', OUT, 1.5);
    poly(g, [6.5, 0, 3.5, -6, -4, -6, -7.5, 0, -4, 6, 3.5, 6]); fs(g, '#808a97', OUT, 0.8);
    rrect(g, 3, -13.5, 11, 8, 3); fs(g, t.color, OUT, 1.4);
    rrect(g, 3, 5.5, 11, 8, 3); fs(g, t.color, OUT, 1.4);
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(10.5, -12, 1.6, 5); g.fillRect(10.5, 7, 1.6, 5);
    circ(g, -1, 0, 3.6); fs(g, t.light, OUT, 1);
  },
  javelin(g, t, top) {
    if (!top) {
      for (const x of [-8, 0, 8]) for (const y of [-8.6, 8.6]) { circ(g, x, y, 3.1); fs(g, '#20242a', OUT, 1); }
      rrect(g, -12.5, -7.2, 25, 14.4, 3); fs(g, '#aab4c0', OUT, 1.4);
      g.fillStyle = t.color; g.fillRect(-11.6, -6.4, 3.4, 12.8);
      rrect(g, 5.5, -5.2, 6, 10.4, 2); fs(g, t.dark, OUT, 0.9);
      rrect(g, 8, -4, 2.6, 8, 1); fs(g, '#a9e4ff');
    } else {
      rrect(g, -7.5, -6.5, 13.5, 13, 2.5); fs(g, '#69727e', OUT, 1.3);
      g.fillStyle = t.color; g.fillRect(-7, -1.2, 10, 2.4);
      for (const y of [-3.6, 3.6]) { circ(g, 4.6, y, 2.2); fs(g, '#15181d', OUT, 0.8); circ(g, -1.2, y, 1.7); fs(g, '#3a414b'); }
    }
  },
  thunder(g, t, top) {
    if (!top) {
      for (const y of [-11.5, 5.5]) {
        rrect(g, -13.5, y, 27, 6, 2); fs(g, '#262a31', OUT, 1.1);
        g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 1;
        for (let x = -11; x < 13; x += 3.5) { g.beginPath(); g.moveTo(x, y + 1); g.lineTo(x, y + 5); g.stroke(); }
      }
      rrect(g, -11.5, -7.5, 23, 15, 2.5); fs(g, '#97a1ad', OUT, 1.4);
      g.fillStyle = t.color; g.fillRect(-10.6, -6.6, 5, 13.2);
      g.fillStyle = 'rgba(18,22,27,0.35)'; g.fillRect(6, -6, 3.5, 12);
    } else {
      rrect(g, 3, -1.9, 18, 3.8, 1); fs(g, '#4a525d', OUT, 1.1);
      rrect(g, 19, -3, 3.4, 6, 1); fs(g, '#2a2f37', OUT, 1);
      circ(g, -1, 0, 6.6); fs(g, '#79838f', OUT, 1.4);
      circ(g, -1, 0, 2.7); fs(g, t.light, OUT, 0.8);
    }
  },
  wasp(g, t) {
    poly(g, [3, -2.5, -6, -12.5, -10.5, -12.5, -5.5, -2.5]); fs(g, t.color, OUT, 1.2);
    poly(g, [3, 2.5, -6, 12.5, -10.5, 12.5, -5.5, 2.5]); fs(g, t.color, OUT, 1.2);
    g.fillStyle = '#20242a'; g.fillRect(-12.5, -4.6, 4.5, 3.2); g.fillRect(-12.5, 1.4, 4.5, 3.2);
    poly(g, [13.5, 0, 4, -3.7, -9, -3.2, -11, 0, -9, 3.2, 4, 3.7]); fs(g, '#d7dde5', OUT, 1.3);
    ell(g, 5.2, 0, 3.6, 1.9); fs(g, '#16324a', OUT, 0.7);
    g.fillStyle = t.dark; g.fillRect(-8, -0.8, 7, 1.6);
  },
  titan(g, t) {
    rrect(g, -10, -19, 15, 8.5, 3); fs(g, '#3a414b', OUT, 1.4);
    rrect(g, -10, 10.5, 15, 8.5, 3); fs(g, '#3a414b', OUT, 1.4);
    rrect(g, 3, -15.4, 18, 4.8, 1.5); fs(g, '#434a55', OUT, 1.2);
    rrect(g, 3, 10.6, 18, 4.8, 1.5); fs(g, '#434a55', OUT, 1.2);
    g.fillStyle = '#1a1d22'; g.fillRect(19.5, -15.4, 2.4, 4.8); g.fillRect(19.5, 10.6, 2.4, 4.8);
    rrect(g, -11.5, -11.5, 22, 23, 5.5); fs(g, '#8d98a5', OUT, 1.6);
    rrect(g, -7.5, -15.5, 13, 7, 2); fs(g, t.color, OUT, 1.3);
    rrect(g, -7.5, 8.5, 13, 7, 2); fs(g, t.color, OUT, 1.3);
    g.strokeStyle = 'rgba(18,22,27,0.4)'; g.lineWidth = 1;
    for (const y of [-5, 0, 5]) { g.beginPath(); g.moveTo(-10.5, y); g.lineTo(-3.5, y); g.stroke(); }
    rrect(g, 0.5, -4.8, 9, 9.6, 3); fs(g, '#272d35', OUT, 1.2);
    g.fillStyle = t.light; g.fillRect(6.6, -3.2, 2, 6.4);
  },
};

/* ---------- 건물 그림 (좌상단 원점, S = 한 변 픽셀) ---------- */
function bBase(g, S) {
  rrect(g, 3, 3, S - 6, S - 6, 9); fs(g, '#353b44', OUT, 2);
  rrect(g, 6.5, 6.5, S - 13, S - 13, 6); g.strokeStyle = 'rgba(255,255,255,0.07)'; g.lineWidth = 1.5; g.stroke();
}
const DRAW_B = {
  core(g, t, S) {
    bBase(g, S);
    for (const [x, y] of [[23, 23], [105, 23], [23, 105], [105, 105]]) {
      circ(g, x, y, 13); fs(g, '#4b535e', OUT, 1.5); circ(g, x, y, 8); fs(g, '#2b3139'); circ(g, x, y, 3); fs(g, t.light);
    }
    ngon(g, 64, 64, 49, 8, TAU / 16); fs(g, rad(g, 52, 50, 6, 64, 64, 54, '#c8d0d9', '#6c7682'), OUT, 2);
    g.strokeStyle = 'rgba(18,22,27,0.5)'; g.lineWidth = 1.5;
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8 + TAU / 16;
      g.beginPath(); g.moveTo(64 + Math.cos(a) * 37, 64 + Math.sin(a) * 37); g.lineTo(64 + Math.cos(a) * 49, 64 + Math.sin(a) * 49); g.stroke();
    }
    circ(g, 64, 64, 32); g.strokeStyle = t.color; g.lineWidth = 7; g.stroke();
    g.strokeStyle = OUT; g.lineWidth = 1.2; circ(g, 64, 64, 35.6); g.stroke(); circ(g, 64, 64, 28.4); g.stroke();
    circ(g, 64, 64, 22); fs(g, rad(g, 56, 55, 2, 64, 64, 24, '#f4f7fa', '#8591a0'), OUT, 1.5);
    rrect(g, 50, 107, 28, 14, 3); fs(g, '#20242a', OUT, 1.5); hazard(g, 52.5, 109, 23, 4);
  },
  habitat(g, t, S) {
    bBase(g, S);
    for (const y of [9, 35]) {
      rrect(g, 8, y, 48, 20, 10); fs(g, lin(g, 0, y, 0, y + 20, '#e6ebf0', '#97a2ae'), OUT, 1.5);
      g.save(); rrect(g, 8, y, 48, 20, 10); g.clip(); g.fillStyle = t.color; g.fillRect(15, y, 7.5, 20); g.restore();
      for (const x of [28, 36.5, 45]) { rrect(g, x, y + 7, 5, 6, 1.5); fs(g, '#ffe6a0', 'rgba(18,22,27,0.6)', 0.8); }
    }
  },
  reactor(g, t, S) {
    bBase(g, S);
    for (let i = 0; i < 6; i++) {
      g.save(); g.translate(32, 32); g.rotate((i * TAU) / 6 + 0.26);
      rrect(g, 17, -4.5, 11, 9, 2); fs(g, '#7a8490', OUT, 1.2); g.restore();
    }
    circ(g, 32, 32, 21.5); fs(g, rad(g, 27, 26, 3, 32, 32, 23, '#6b7480', '#3d444e'), OUT, 2);
    circ(g, 32, 32, 15.5); g.strokeStyle = t.color; g.lineWidth = 4; g.stroke();
    circ(g, 32, 32, 10.5); fs(g, '#1d1410', OUT, 1.2);
  },
  assembly(g, t, S) {
    bBase(g, S);
    rrect(g, 9, 9, 78, 62, 6); fs(g, lin(g, 0, 9, 0, 71, '#9ca7b3', '#68727e'), OUT, 2);
    g.strokeStyle = 'rgba(18,22,27,0.3)'; g.lineWidth = 1.2;
    for (let x = 18; x < 84; x += 9) { g.beginPath(); g.moveTo(x, 11); g.lineTo(x, 69); g.stroke(); }
    g.fillStyle = t.color; g.fillRect(10, 30, 76, 11);
    g.strokeStyle = OUT; g.lineWidth = 1; g.beginPath(); g.moveTo(10, 30); g.lineTo(86, 30); g.moveTo(10, 41); g.lineTo(86, 41); g.stroke();
    rrect(g, 58, 14, 21, 12, 2); fs(g, '#4a525d', OUT, 1.2);
    rrect(g, 28, 67, 40, 21, 3); fs(g, '#20242a', OUT, 1.8); hazard(g, 30.5, 69.5, 35, 5);
    circ(g, 17, 80, 3.2); fs(g, '#2b3139', OUT, 1);
  },
  foundry(g, t, S) {
    bBase(g, S);
    rrect(g, 9, 16, 78, 71, 5); fs(g, lin(g, 0, 16, 0, 87, '#808a96', '#525b66'), OUT, 2);
    rrect(g, 58, 10, 24, 8, 3.5); fs(g, '#b06f3d', OUT, 1.2);
    for (const [x, y, r] of [[26, 26, 12], [53, 23, 9]]) { circ(g, x, y, r); fs(g, '#3b424b', OUT, 2); circ(g, x, y, r - 4.5); fs(g, '#121418'); }
    gear(g, 62, 56, 16, 8); fs(g, t.color, OUT, 1.5); circ(g, 62, 56, 6); fs(g, '#272c33', OUT, 1.2);
    rrect(g, 14, 61, 27, 23, 3); fs(g, '#20242a', OUT, 1.6); hazard(g, 16.5, 63.5, 22, 5);
  },
  skydock(g, t, S) {
    bBase(g, S);
    ngon(g, 48, 48, 41, 8, TAU / 16); fs(g, '#3f4650', OUT, 2);
    g.setLineDash([9, 6]); circ(g, 48, 48, 28); g.strokeStyle = t.color; g.lineWidth = 4; g.stroke(); g.setLineDash([]);
    circ(g, 48, 48, 17); fs(g, '#2a2f37', OUT, 1.2);
    poly(g, [48, 37, 58, 55, 48, 50.5, 38, 55]); fs(g, t.light, OUT, 0.8);
    for (const [x, y] of [[13, 13], [83, 13], [13, 83], [83, 83]]) { rrect(g, x - 6.5, y - 6.5, 13, 13, 3); fs(g, '#8d97a4', OUT, 1.5); }
  },
  lab(g, t, S) {
    bBase(g, S);
    circ(g, 43, 53, 34); fs(g, '#59626d', OUT, 2);
    circ(g, 43, 53, 27); fs(g, rad(g, 34, 43, 3, 43, 53, 29, '#c4fff2', '#247079'), OUT, 2);
    g.beginPath(); g.arc(43, 53, 20.5, Math.PI * 1.05, Math.PI * 1.55); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 2.6; g.lineCap = 'round'; g.stroke(); g.lineCap = 'butt';
    rrect(g, 66, 10, 22, 25, 4); fs(g, t.color, OUT, 1.6); rrect(g, 70, 14.5, 14, 6, 2); fs(g, '#14202c');
    circ(g, 77, 77, 10); fs(g, '#cdd4dc', OUT, 1.5);
  },
  turret(g, t, S) {
    bBase(g, S);
    ngon(g, 32, 32, 24.5, 6, 0); fs(g, '#646d79', OUT, 2);
    circ(g, 32, 32, 15); fs(g, '#3a414b', OUT, 1.5);
  },
};
function drawTurretTop(g, t) {
  rrect(g, 5, -7.6, 20, 4.6, 1.5); fs(g, '#3a414b', OUT, 1.2);
  rrect(g, 5, 3, 20, 4.6, 1.5); fs(g, '#3a414b', OUT, 1.2);
  rrect(g, -11, -10, 20, 20, 6); fs(g, t.color, OUT, 1.6);
  circ(g, -2, 0, 4.6); fs(g, t.light, OUT, 1);
}

/* ---------- 스프라이트 캐시 ---------- */
const SS = 3;
const ART_R = { worker: 9, stinger: 9, brawler: 12, javelin: 12, thunder: 13, wasp: 11, titan: 18 };   // 그림을 그린 기준 반지름
const SPR = { u: {}, b: {}, ore: {}, top: {}, glow: {}, icon: {}, blob: {} };
function unitSprite(type, team) {
  const key = type + team;
  if (SPR.u[key]) return SPR.u[key];
  const d = UNITS[type], k = d.r / ART_R[type], ext = Math.ceil(d.r + 12 * k), size = ext * 2;
  const make = (top) => {
    const c = mk(size * SS, size * SS), g = c.getContext('2d');
    g.scale(SS, SS); g.translate(ext, ext); g.scale(k, k); g.lineJoin = 'round';
    DRAW_U[type](g, TEAMS[team], top);
    return c;
  };
  return (SPR.u[key] = { body: make(false), top: d.turret ? make(true) : null, ext, k });
}
function bldSprite(type, team) {
  const key = type + team;
  if (SPR.b[key]) return SPR.b[key];
  const S = BUILDINGS[type].size * TILE, c = mk(S * 2, S * 2), g = c.getContext('2d');
  g.scale(2, 2); g.lineJoin = 'round';
  DRAW_B[type](g, TEAMS[team], S);
  return (SPR.b[key] = c);
}
function turretTop(team) {
  if (SPR.top[team]) return SPR.top[team];
  const c = mk(64 * SS, 64 * SS), g = c.getContext('2d');
  g.scale(SS, SS); g.translate(32, 32); g.lineJoin = 'round';
  drawTurretTop(g, TEAMS[team]);
  return (SPR.top[team] = c);
}
function oreSprite(variant, level) {
  const key = variant * 3 + level;
  if (SPR.ore[key]) return SPR.ore[key];
  const c = mk(44 * SS, 44 * SS), g = c.getContext('2d');
  g.scale(SS, SS); g.translate(22, 22); g.lineJoin = 'round';
  const n = level === 0 ? 5 : level === 1 ? 4 : 2;
  g.fillStyle = 'rgba(0,0,0,0.28)'; ell(g, 2, 5, 15, 9); g.fill();
  for (let i = 0; i < n; i++) {
    const a = hash2(variant, i, 11) * TAU, dist = i === 0 ? 0 : 5 + hash2(variant, i, 12) * 5.5;
    const x = Math.cos(a) * dist, y = Math.sin(a) * dist * 0.8, r = (i === 0 ? 9 : 5 + hash2(variant, i, 13) * 3) * (level === 2 ? 0.8 : 1);
    const pts = [], m = 6;
    for (let k = 0; k < m; k++) { const b = (k * TAU) / m + hash2(variant, i * 7 + k, 14) * 0.5, rr = r * (0.75 + hash2(variant, i * 7 + k, 15) * 0.35); pts.push(x + Math.cos(b) * rr, y + Math.sin(b) * rr); }
    poly(g, pts); fs(g, lin(g, x - r, y - r, x + r, y + r, '#7cf0c4', '#1c7a66'), '#0c2e28', 1.2);
    poly(g, [pts[0], pts[1], pts[2], pts[3], x, y]); fs(g, 'rgba(255,255,255,0.28)');
    poly(g, [pts[6], pts[7], pts[8], pts[9], x, y]); fs(g, 'rgba(0,0,0,0.18)');
    circ(g, x + r * 0.25, y + r * 0.2, 1.1); fs(g, '#f0975a');
  }
  return (SPR.ore[key] = c);
}
function glowSprite(name, c0, c1) {
  if (SPR.glow[name]) return SPR.glow[name];
  const c = mk(64, 64), g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, c0); gr.addColorStop(0.35, c1); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return (SPR.glow[name] = c);
}
const GLOW = {
  get warm() { return glowSprite('warm', 'rgba(255,240,190,1)', 'rgba(255,150,50,0.55)'); },
  get cool() { return glowSprite('cool', 'rgba(230,250,255,1)', 'rgba(80,180,255,0.5)'); },
  get red() { return glowSprite('red', 'rgba(255,235,220,1)', 'rgba(255,90,50,0.5)'); },
  get green() { return glowSprite('green', 'rgba(220,255,240,1)', 'rgba(80,220,170,0.5)'); },
};
function glow(g, spr, x, y, r, a) { g.globalAlpha = a; g.drawImage(spr, x - r, y - r, r * 2, r * 2); }
// 가장자리가 풀어지는 단색 얼룩 (지형 질감, 그을음)
function blobSprite(rgb) {
  if (SPR.blob[rgb]) return SPR.blob[rgb];
  const c = mk(96, 96), g = c.getContext('2d'), gr = g.createRadialGradient(48, 48, 0, 48, 48, 48);
  gr.addColorStop(0, `rgba(${rgb},1)`); gr.addColorStop(0.45, `rgba(${rgb},0.62)`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 96, 96);
  return (SPR.blob[rgb] = c);
}
function blob(g, rgb, x, y, r, a) { g.globalAlpha = a; g.drawImage(blobSprite(rgb), x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; }

/* ---------- 버튼 아이콘 (data URL) ---------- */
const GLYPH = {
  attack(g) { g.lineWidth = 4; circ(g, 32, 32, 15); g.stroke(); g.beginPath(); g.moveTo(32, 8); g.lineTo(32, 22); g.moveTo(32, 42); g.lineTo(32, 56); g.moveTo(8, 32); g.lineTo(22, 32); g.moveTo(42, 32); g.lineTo(56, 32); g.stroke(); circ(g, 32, 32, 3.5); g.fill(); },
  stop(g) { rrect(g, 17, 17, 30, 30, 4); g.fill(); },
  hold(g) { g.beginPath(); g.moveTo(32, 10); g.lineTo(51, 17); g.lineTo(51, 32); g.quadraticCurveTo(50, 47, 32, 55); g.quadraticCurveTo(14, 47, 13, 32); g.lineTo(13, 17); g.closePath(); g.lineWidth = 4; g.stroke(); g.beginPath(); g.moveTo(32, 20); g.lineTo(32, 45); g.stroke(); },
  build(g) { g.lineWidth = 4; g.strokeRect(13, 28, 24, 23); g.beginPath(); g.moveTo(13, 28); g.lineTo(25, 15); g.lineTo(37, 28); g.stroke(); g.beginPath(); g.moveTo(47, 12); g.lineTo(47, 30); g.moveTo(38, 21); g.lineTo(56, 21); g.stroke(); },
  back(g) { g.lineWidth = 5; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(38, 16); g.lineTo(22, 32); g.lineTo(38, 48); g.stroke(); },
  cancel(g) { g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(19, 19); g.lineTo(45, 45); g.moveTo(45, 19); g.lineTo(19, 45); g.stroke(); },
  rally(g) { g.lineWidth = 4; g.beginPath(); g.moveTo(21, 54); g.lineTo(21, 11); g.stroke(); g.beginPath(); g.moveTo(21, 12); g.lineTo(48, 21); g.lineTo(21, 31); g.closePath(); g.fill(); },
  weapons(g) { g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(14, 50); g.lineTo(40, 24); g.stroke(); poly(g, [50, 14, 46, 32, 32, 18]); g.fill(); g.beginPath(); g.moveTo(12, 40); g.lineTo(24, 52); g.stroke(); },
  armor(g) { g.beginPath(); g.moveTo(32, 9); g.lineTo(52, 16); g.lineTo(52, 32); g.quadraticCurveTo(51, 48, 32, 56); g.quadraticCurveTo(13, 48, 12, 32); g.lineTo(12, 16); g.closePath(); g.fill(); g.strokeStyle = '#151c21'; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(22, 34); g.lineTo(32, 24); g.lineTo(42, 34); g.moveTo(22, 44); g.lineTo(32, 34); g.lineTo(42, 44); g.stroke(); },
  servo(g) { gear(g, 32, 32, 21, 8); g.fill(); g.fillStyle = '#151c21'; circ(g, 32, 32, 7); g.fill(); },
  optics(g) { g.lineWidth = 4; circ(g, 28, 28, 14); g.stroke(); g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(39, 39); g.lineTo(52, 52); g.stroke(); circ(g, 28, 28, 4); g.fill(); },
};
function iconURL(key) {
  if (SPR.icon[key]) return SPR.icon[key];
  const c = mk(128, 128), g = c.getContext('2d');
  g.scale(2, 2);
  if (UNITS[key]) {
    const s = unitSprite(key, P), k = 56 / (UNITS[key].r * 2 + 8);
    g.translate(32, 33); g.rotate(-0.6); g.scale(k, k);
    g.drawImage(s.body, -s.ext, -s.ext, s.ext * 2, s.ext * 2);
    if (s.top) g.drawImage(s.top, -s.ext, -s.ext, s.ext * 2, s.ext * 2);
  } else if (BUILDINGS[key]) {
    g.drawImage(bldSprite(key, P), 5, 5, 54, 54);
    if (key === 'turret') { g.translate(32, 32); g.rotate(-0.7); g.scale(0.84, 0.84); g.drawImage(turretTop(P), -32, -32, 64, 64); }
  } else if (key === 'ore') {
    g.drawImage(oreSprite(1, 0), 4, 4, 56, 56);
  } else if (GLYPH[key]) {
    g.fillStyle = g.strokeStyle = '#ffb37a'; GLYPH[key](g);
  }
  return (SPR.icon[key] = c.toDataURL());
}

/* ---------- 지형 청크 ---------- */
const CHUNK = 16, CHUNK_PX = CHUNK * TILE;
const chunks = new Map();
function blobPath(g, type, grow, rd, dx, dy, x0, y0, x1, y1) {
  const T = G.tiles;
  const is = (x, y) => (x < 0 || y < 0 || x >= MAP_W || y >= MAP_H ? false : T[y * MAP_W + x] === type);
  g.beginPath();
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    if (!is(x, y)) continue;
    const L = is(x - 1, y), R = is(x + 1, y), U = is(x, y - 1), D = is(x, y + 1);
    const ax = x * TILE - (L ? 1 : grow) + dx, ay = y * TILE - (U ? 1 : grow) + dy;
    const bx = (x + 1) * TILE + (R ? 1 : grow) + dx, by = (y + 1) * TILE + (D ? 1 : grow) + dy;
    const rTL = !L && !U ? rd : 0, rTR = !R && !U ? rd : 0, rBR = !R && !D ? rd : 0, rBL = !L && !D ? rd : 0;
    g.moveTo(ax + rTL, ay);
    g.lineTo(bx - rTR, ay); if (rTR) g.arcTo(bx, ay, bx, ay + rTR, rTR);
    g.lineTo(bx, by - rBR); if (rBR) g.arcTo(bx, by, bx - rBR, by, rBR);
    g.lineTo(ax + rBL, by); if (rBL) g.arcTo(ax, by, ax, by - rBL, rBL);
    g.lineTo(ax, ay + rTL); if (rTL) g.arcTo(ax, ay, ax + rTL, ay, rTL);
    g.closePath();
  }
}
function renderChunk(cx, cy) {
  const c = mk(CHUNK_PX, CHUNK_PX), g = c.getContext('2d');
  const ox = cx * CHUNK_PX, oy = cy * CHUNK_PX;
  g.translate(-ox, -oy);
  const x0 = cx * CHUNK - 3, y0 = cy * CHUNK - 3, x1 = (cx + 1) * CHUNK + 3, y1 = (cy + 1) * CHUNK + 3;
  const tile = (x, y) => (x < 0 || y < 0 || x >= MAP_W || y >= MAP_H ? T_CLIFF : G.tiles[y * MAP_W + x]);

  // 바닥
  g.fillStyle = '#615b52'; g.fillRect(ox, oy, CHUNK_PX, CHUNK_PX);
  for (let y = y0 - 2; y < y1 + 2; y++) for (let x = x0 - 2; x < x1 + 2; x++) {
    const h = hash2(x, y, 1);
    if (h < 0.5) blob(g, h < 0.25 ? '146,134,116' : '36,32,28', (x + hash2(x, y, 2)) * TILE, (y + hash2(x, y, 3)) * TILE, 46 + hash2(x, y, 4) * 90, 0.2 + hash2(x, y, 5) * 0.16);
  }
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    if (tile(x, y) !== T_GROUND) continue;
    for (let k = 0; k < 4; k++) {
      const px = (x + hash2(x, y, 20 + k)) * TILE, py = (y + hash2(x, y, 30 + k)) * TILE;
      g.fillStyle = hash2(x, y, 40 + k) < 0.5 ? 'rgba(255,244,225,0.09)' : 'rgba(0,0,0,0.13)';
      g.fillRect(px, py, 1.5 + hash2(x, y, 50 + k) * 2, 1.5);
    }
    const h = hash2(x, y, 5), px = (x + 0.2 + hash2(x, y, 6) * 0.6) * TILE, py = (y + 0.2 + hash2(x, y, 7) * 0.6) * TILE;
    if (h < 0.035) {                         // 크레이터
      const r = 5 + hash2(x, y, 8) * 7;
      circ(g, px, py, r); g.fillStyle = 'rgba(0,0,0,0.13)'; g.fill();
      g.lineWidth = 1.6;
      g.beginPath(); g.arc(px, py, r, Math.PI * 0.1, Math.PI * 0.95); g.strokeStyle = 'rgba(255,240,215,0.16)'; g.stroke();
      g.beginPath(); g.arc(px, py, r, Math.PI * 1.1, Math.PI * 1.95); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.stroke();
    } else if (h < 0.1) {                    // 자갈
      for (let k = 0; k < 3; k++) {
        const qx = px + (hash2(x, y, 60 + k) - 0.5) * 16, qy = py + (hash2(x, y, 70 + k) - 0.5) * 12, r = 1.4 + hash2(x, y, 80 + k) * 2.2;
        ell(g, qx + 1, qy + 1.2, r, r * 0.8); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fill();
        ell(g, qx, qy, r, r * 0.8); g.fillStyle = '#766f65'; g.fill();
      }
    } else if (h < 0.13) {                   // 균열
      g.beginPath(); g.moveTo(px, py);
      let qx = px, qy = py, a = hash2(x, y, 9) * TAU;
      for (let k = 0; k < 4; k++) { a += (hash2(x, y, 90 + k) - 0.5) * 1.4; qx += Math.cos(a) * 7; qy += Math.sin(a) * 7; g.lineTo(qx, qy); }
      g.strokeStyle = 'rgba(0,0,0,0.24)'; g.lineWidth = 1.1; g.stroke();
    }
  }

  // 분출구
  for (const v of G.vents) {
    if (v.x < ox - 48 || v.y < oy - 48 || v.x > ox + CHUNK_PX + 48 || v.y > oy + CHUNK_PX + 48) continue;
    circ(g, v.x, v.y, 29); g.fillStyle = rad(g, v.x, v.y, 4, v.x, v.y, 29, 'rgba(20,14,10,0.85)', 'rgba(20,14,10,0)'); g.fill();
    for (let k = 0; k < 7; k++) {
      const a = (k * TAU) / 7 + hash2(v.tx, v.ty, k) * 0.6, len = 15 + hash2(v.tx, v.ty, k + 10) * 12;
      g.beginPath(); g.moveTo(v.x + Math.cos(a) * 5, v.y + Math.sin(a) * 5);
      g.lineTo(v.x + Math.cos(a + 0.2) * len * 0.6, v.y + Math.sin(a + 0.2) * len * 0.6); g.lineTo(v.x + Math.cos(a) * len, v.y + Math.sin(a) * len);
      g.strokeStyle = '#1a120c'; g.lineWidth = 3; g.stroke();
      g.strokeStyle = 'rgba(255,150,60,0.75)'; g.lineWidth = 1.1; g.stroke();
    }
    circ(g, v.x, v.y, 8); g.fillStyle = rad(g, v.x, v.y, 1, v.x, v.y, 8, '#ffd27a', '#b84a12'); g.fill();
    for (let k = 0; k < 6; k++) {
      const a = (k * TAU) / 6 + 0.4, r = 2.5 + hash2(v.tx, v.ty, k + 20) * 2.5;
      ell(g, v.x + Math.cos(a) * 24, v.y + Math.sin(a) * 24, r, r * 0.8); g.fillStyle = '#3a342e'; g.fill();
    }
  }

  // 호수
  blobPath(g, T_LAKE, 4, 13, 0, 0, x0, y0, x1, y1); g.fillStyle = '#403c36'; g.fill();
  blobPath(g, T_LAKE, 0, 10, 0, 0, x0, y0, x1, y1); g.fillStyle = '#0c252b'; g.fill();
  g.save(); g.clip();
  blobPath(g, T_LAKE, 0, 10, 0, 4, x0, y0, x1, y1); g.fillStyle = '#16454d'; g.fill();
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    if (tile(x, y) !== T_LAKE) continue;
    if (hash2(x, y, 100) < 0.5) {
      const px = (x + hash2(x, y, 101)) * TILE, py = (y + hash2(x, y, 102)) * TILE, w = 8 + hash2(x, y, 103) * 16;
      g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + w / 2, py - 2.5, px + w, py);
      g.strokeStyle = 'rgba(140,225,225,0.16)'; g.lineWidth = 1.3; g.stroke();
    }
    if (hash2(x, y, 104) < 0.35) blob(g, hash2(x, y, 105) < 0.5 ? '52,140,146' : '6,24,30', (x + 0.5) * TILE, (y + 0.5) * TILE, 30 + hash2(x, y, 106) * 26, 0.3);
  }
  g.restore();

  // 절벽
  blobPath(g, T_CLIFF, 0, 10, 8, 11, x0, y0, x1, y1); g.fillStyle = 'rgba(0,0,0,0.4)'; g.fill();
  blobPath(g, T_CLIFF, 0, 10, 0, 0, x0, y0, x1, y1); g.fillStyle = '#151618'; g.fill();
  blobPath(g, T_CLIFF, 0, 10, 0, -7, x0, y0, x1, y1); g.fillStyle = '#8d877b'; g.fill();
  blobPath(g, T_CLIFF, 0, 10, 1.8, -5.2, x0, y0, x1, y1); g.fillStyle = '#34363b'; g.fill();
  g.save(); g.clip();
  for (let y = y0 - 1; y < y1 + 1; y++) for (let x = x0 - 1; x < x1 + 1; x++) {
    if (tile(x, y) !== T_CLIFF) continue;
    const h = hash2(x, y, 110);
    blob(g, h < 0.5 ? '92,96,104' : '12,13,15', (x + hash2(x, y, 111)) * TILE, (y + hash2(x, y, 112)) * TILE, 28 + hash2(x, y, 113) * 40, 0.3);
    if (h > 0.72) {
      const px = (x + 0.15) * TILE, py = (y + hash2(x, y, 114)) * TILE;
      g.beginPath(); g.moveTo(px, py); g.lineTo(px + 9, py - 3); g.lineTo(px + 20, py + 1);
      g.strokeStyle = 'rgba(0,0,0,0.28)'; g.lineWidth = 1.2; g.stroke();
      g.beginPath(); g.moveTo(px, py + 1.4); g.lineTo(px + 9, py - 1.6); g.lineTo(px + 20, py + 2.4);
      g.strokeStyle = 'rgba(255,240,220,0.07)'; g.stroke();
    }
  }
  g.restore();
  return c;
}
function getChunk(cx, cy) {
  const k = cy * 64 + cx;
  let c = chunks.get(k);
  if (!c) { c = renderChunk(cx, cy); chunks.set(k, c); }
  return c;
}

/* ---------- 안개 / 미니맵 텍스처 ---------- */
const fogCv = mk(MAP_W, MAP_H), fogCtx = fogCv.getContext('2d');
const fogImg = fogCtx.createImageData(MAP_W, MAP_H);
const fogA = new Float32Array(NCELL);
for (let i = 0; i < NCELL; i++) { fogImg.data[i * 4] = 6; fogImg.data[i * 4 + 1] = 8; fogImg.data[i * 4 + 2] = 10; }
function updateFogTex(dt, snap) {
  const d = fogImg.data, vis = G.vis, exp = G.exp, k = snap ? 1 : Math.min(1, dt * 7);
  for (let i = 0; i < NCELL; i++) {
    const t = vis[i] ? 0 : exp[i] ? 0.5 : 1;
    const a = (fogA[i] += (t - fogA[i]) * k);
    d[i * 4 + 3] = a * 255;
  }
  fogCtx.putImageData(fogImg, 0, 0);
}
const miniCv = document.getElementById('mini');
const miniCtx = miniCv.getContext('2d');
const miniTerrain = mk(MAP_W, MAP_H);
function resetView() {
  chunks.clear();
  const g = miniTerrain.getContext('2d'), im = g.createImageData(MAP_W, MAP_H);
  for (let i = 0; i < NCELL; i++) {
    const t = G.tiles[i], n = hash2(i % MAP_W, (i / MAP_W) | 0, 200) * 10 - 5;
    const c = t === T_CLIFF ? [44, 41, 38] : t === T_LAKE ? [22, 66, 74] : [96 + n, 91 + n, 83 + n];
    im.data[i * 4] = c[0]; im.data[i * 4 + 1] = c[1]; im.data[i * 4 + 2] = c[2]; im.data[i * 4 + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  if (G.fogOn) updateFogTex(0, true);
}

/* ---------- 가시성 ---------- */
function isVisible(e) {
  if (!G.fogOn || e.team === P) return true;
  if (e.kind === 'bld') return e.seen;
  if (e.kind === 'ore') return G.exp[cellIdx(e.x, e.y)] === 1;
  return G.vis[cellIdx(e.x, e.y)] === 1;
}
const cellVisible = (x, y) => !G.fogOn || (x >= 0 && y >= 0 && x < WORLD_W && y < WORLD_H && G.vis[cellIdx(x, y)] === 1);

/* ---------- 개체 그리기 ---------- */
function hpColor(k) { return k > 0.6 ? '#5ad67c' : k > 0.3 ? '#f2c94c' : '#f25c4c'; }
function drawBar(g, x, y, w, k, h) {
  g.fillStyle = 'rgba(8,10,12,0.85)'; g.fillRect(x - w / 2 - 1, y - 1, w + 2, h + 2);
  g.fillStyle = hpColor(k); g.fillRect(x - w / 2, y, w * clamp(k, 0, 1), h);
}
function drawUnit(g, u, t) {
  const s = unitSprite(u.type, u.team), e = s.ext;
  const y = u.y - (u.air ? AIR_H + Math.sin(t * 2.2 + u.bob) * 2 : 0);
  g.save(); g.translate(u.x, y); g.rotate(u.ang);
  g.drawImage(s.body, -e, -e, e * 2, e * 2);
  if (u.carry > 0) { g.fillStyle = '#5fe0b0'; g.strokeStyle = '#0c2e28'; g.lineWidth = 1; ngon(g, -8.5 * s.k, 0, 4.6, 5, 0.3); g.fill(); g.stroke(); }
  if (s.top) { g.rotate(u.aim - u.ang); g.drawImage(s.top, -e, -e, e * 2, e * 2); }
  g.restore();
}
function drawUnitGlow(g, u, t) {
  const y = u.y - (u.air ? AIR_H + Math.sin(t * 2.2 + u.bob) * 2 : 0);
  const kk = u.r / ART_R[u.type];
  if (u.air) {
    const c = Math.cos(u.ang), s = Math.sin(u.ang);
    for (const o of [-3 * kk, 3 * kk]) glow(g, u.team === P ? GLOW.cool : GLOW.red, u.x - c * 13 * kk - s * o, y - s * 13 * kk + c * o, 7 + Math.sin(t * 30 + u.bob) * 1, 0.8);
  }
  if (u.flash > 0 && u.def.atk.kind !== 'melee') {
    const a = u.aim, len = u.r + (u.type === 'thunder' ? 13 : 5);
    if (u.type === 'titan') {
      const c = Math.cos(a), s = Math.sin(a);
      for (const o of [-13 * kk, 13 * kk]) glow(g, GLOW.warm, u.x + c * 23 * kk - s * o, y + s * 23 * kk + c * o, 12, u.flash / 0.09);
    } else glow(g, GLOW.warm, u.x + Math.cos(a) * len, y + Math.sin(a) * len, u.type === 'thunder' ? 17 : 9, u.flash / 0.09);
  }
}
function drawBuilding(g, b, t) {
  const S = b.size * TILE, x = b.tx * TILE, y = b.ty * TILE, spr = bldSprite(b.type, b.team);
  g.fillStyle = 'rgba(0,0,0,0.3)'; rrect(g, x + 8, y + 10, S - 5, S - 5, 10); g.fill();
  if (!b.built) {
    rrect(g, x + 3, y + 3, S - 6, S - 6, 9); fs(g, '#2b3037', OUT, 2);
    g.save(); rrect(g, x + 3, y + 3, S - 6, S - 6, 9); g.clip();
    g.strokeStyle = 'rgba(242,194,48,0.22)'; g.lineWidth = 3;
    for (let k = -S; k < S; k += 14) { g.beginPath(); g.moveTo(x + k, y + S); g.lineTo(x + k + S, y); g.stroke(); }
    const p = b.progress, top = y + S * (1 - p);
    g.globalAlpha = 0.16; g.drawImage(spr, x, y, S, S); g.globalAlpha = 1;
    g.beginPath(); g.rect(x, top, S, S * p); g.clip();
    g.drawImage(spr, x, y, S, S);
    g.restore();
    if (b.working) { g.fillStyle = 'rgba(160,230,255,0.75)'; g.fillRect(x + 4, y + S * (1 - b.progress) - 1, S - 8, 2); }
    return;
  }
  g.drawImage(spr, x, y, S, S);
  const busy = b.queue.length > 0;
  switch (b.type) {
    case 'core': {
      const a = t * 1.3 + b.anim;
      g.strokeStyle = 'rgba(18,22,27,0.75)'; g.lineWidth = 2.5; g.lineCap = 'round';
      g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(b.x + Math.cos(a) * 19, b.y + Math.sin(a) * 19); g.stroke(); g.lineCap = 'butt';
      circ(g, b.x, b.y, 4.5); fs(g, TEAMS[b.team].color, OUT, 1.2);
      break;
    }
    case 'lab': {
      const a = t * 0.9 + b.anim, dx = x + 77, dy = y + 77;
      g.strokeStyle = OUT; g.lineWidth = 2.4; g.lineCap = 'round';
      g.beginPath(); g.moveTo(dx - Math.cos(a) * 8, dy - Math.sin(a) * 8); g.lineTo(dx + Math.cos(a) * 8, dy + Math.sin(a) * 8); g.stroke(); g.lineCap = 'butt';
      circ(g, dx, dy, 2.6); fs(g, TEAMS[b.team].color, OUT, 1);
      break;
    }
    case 'turret': {
      g.save(); g.translate(b.x, b.y); g.rotate(b.aim); g.drawImage(turretTop(b.team), -32, -32, 64, 64); g.restore();
      break;
    }
    case 'assembly': {
      circ(g, x + 17, y + 80, 2.2); g.fillStyle = busy && Math.sin(t * 8) > 0 ? '#ffd24a' : '#5d6570'; g.fill();
      break;
    }
    case 'foundry': {
      if (busy && Math.random() < 0.09) addFx('smoke', x + 26 + (Math.random() - 0.5) * 6, y + 24);
      break;
    }
  }
}
function drawBuildingGlow(g, b, t) {
  if (!b.built) return;
  const x = b.tx * TILE, y = b.ty * TILE, tm = b.team === P ? GLOW.cool : GLOW.red;
  switch (b.type) {
    case 'core':
      [[23, 23], [105, 23], [23, 105], [105, 105]].forEach(([px, py], i) => glow(g, tm, x + px, y + py, 9, 0.35 + 0.35 * Math.max(0, Math.sin(t * 3 + i * 1.6))));
      break;
    case 'reactor': glow(g, GLOW.warm, b.x, b.y, 17 + Math.sin(t * 4 + b.anim) * 2.5, 0.85); break;
    case 'skydock':
      [[13, 13], [83, 13], [13, 83], [83, 83]].forEach(([px, py], i) => glow(g, tm, x + px, y + py, 8, Math.sin(t * 4 + i * 1.57) > 0.3 ? 0.9 : 0.15));
      break;
    case 'lab': glow(g, GLOW.green, x + 43, y + 53, 30, 0.18 + 0.1 * Math.sin(t * 2 + b.anim)); break;
    case 'habitat': glow(g, GLOW.warm, b.x + 6, b.y, 26, 0.12); break;
    case 'turret':
      if (b.flash > 0) glow(g, GLOW.warm, b.x + Math.cos(b.aim) * 28, b.y + Math.sin(b.aim) * 28, 10, b.flash / 0.09);
      break;
  }
  const k = b.hp / b.maxHp;
  if (k < 0.55 && Math.random() < (0.6 - k) * 0.35) {
    const px = b.x + (hash2(b.id, 1, 300) - 0.5) * b.size * TILE * 0.6, py = b.y + (hash2(b.id, 2, 300) - 0.5) * b.size * TILE * 0.6;
    addFx(Math.random() < 0.5 ? 'fire' : 'smoke', px + (Math.random() - 0.5) * 8, py);
  }
}
function drawProj(g, p) {
  const k = clamp(hyp(p.tx - p.x, p.ty - p.y) / p.d0, 0, 1);
  const h = lerp(p.h1, p.h0, k) + (p.kind === 'shell' ? Math.sin(Math.PI * (1 - k)) * 46 : 0);
  const x = p.x, y = p.y - h, c = Math.cos(p.ang), s = Math.sin(p.ang);
  const warm = p.team === P ? GLOW.cool : GLOW.warm;
  if (p.kind === 'bullet') {
    g.globalAlpha = 1; g.strokeStyle = p.team === P ? '#d6f0ff' : '#ffe2b0'; g.lineWidth = 2; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - c * 10, y - s * 10); g.lineTo(x, y); g.stroke(); g.lineCap = 'butt';
  } else if (p.kind === 'cannon') {
    g.globalAlpha = 1; g.strokeStyle = '#fff3c8'; g.lineWidth = 3.5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - c * 14, y - s * 14); g.lineTo(x, y); g.stroke(); g.lineCap = 'butt';
    glow(g, warm, x, y, 10, 0.9);
  } else if (p.kind === 'missile') {
    glow(g, GLOW.warm, x - c * 6, y - s * 6, 7, 0.95);
  } else {
    glow(g, GLOW.warm, x, y, 7 + Math.sin(Math.PI * (1 - k)) * 5, 0.9);
  }
  g.globalAlpha = 1;
}
function drawProjSolid(g, p) {
  if (p.kind !== 'missile' && p.kind !== 'shell') return;
  const k = clamp(hyp(p.tx - p.x, p.ty - p.y) / p.d0, 0, 1);
  const arc = p.kind === 'shell' ? Math.sin(Math.PI * (1 - k)) * 46 : 0;
  const y = p.y - lerp(p.h1, p.h0, k) - arc;
  if (p.kind === 'shell') { g.fillStyle = 'rgba(0,0,0,0.3)'; ell(g, p.x, p.y, 4, 2.6); g.fill(); circ(g, p.x, y, 2.6 + arc * 0.03); fs(g, '#2a2d33', '#0c0e11', 1); return; }
  g.save(); g.translate(p.x, y); g.rotate(p.ang); rrect(g, -5, -1.6, 9, 3.2, 1.4); fs(g, '#e6ebf0', OUT, 0.8); g.restore();
}

/* ---------- 이펙트 ---------- */
function drawFxSolid(g, f) {
  const k = f.t / f.life;
  switch (f.kind) {
    case 'puff': circ(g, f.x, f.y - k * 5, 2 + k * 5); g.fillStyle = `rgba(190,195,200,${0.4 * (1 - k)})`; g.fill(); break;
    case 'smoke': circ(g, f.x + Math.sin(f.seed + k * 3) * 4, f.y - k * 26, 4 + k * 12); g.fillStyle = `rgba(48,48,52,${0.42 * (1 - k)})`; g.fill(); break;
    case 'die': case 'bdie': {
      const n = f.kind === 'die' ? 6 : 12, sp = f.s * (f.kind === 'die' ? 2.6 : 1.9);
      g.fillStyle = `rgba(26,28,32,${1 - k * k})`;
      for (let i = 0; i < n; i++) {
        const a = hash2(f.seed, i, 400) * TAU, d = (0.35 + hash2(f.seed, i, 401) * 0.65) * sp * (1 - (1 - k) * (1 - k));
        const px = f.x + Math.cos(a) * d, py = f.y + Math.sin(a) * d - Math.sin(k * Math.PI) * 10, sz = 1.6 + hash2(f.seed, i, 402) * 2.6;
        g.fillRect(px - sz / 2, py - sz / 2, sz, sz);
      }
      if (k > 0.25) { circ(g, f.x, f.y - k * 14, f.s * (0.5 + k * 0.7)); g.fillStyle = `rgba(40,40,44,${0.45 * (1 - k)})`; g.fill(); }
      break;
    }
    case 'txt':
      g.font = '600 12px "IBM Plex Sans KR", sans-serif'; g.textAlign = 'center';
      g.fillStyle = `rgba(8,10,12,${0.7 * (1 - k)})`; g.fillText(f.text, f.x + 1, f.y - k * 18 + 1);
      g.fillStyle = `rgba(110,235,185,${1 - k})`; g.fillText(f.text, f.x, f.y - k * 18);
      break;
  }
}
function drawFxGlow(g, f) {
  const k = f.t / f.life;
  switch (f.kind) {
    case 'hit': glow(g, GLOW.warm, f.x, f.y, 5 + k * 4, 1 - k); break;
    case 'spark': glow(g, GLOW.warm, f.x, f.y, 7 + k * 5, 1 - k); break;
    case 'weld': glow(g, GLOW.cool, f.x, f.y, 6 + k * 4, 1 - k); break;
    case 'mine': glow(g, GLOW.green, f.x, f.y - k * 4, 4 + k * 3, 0.9 * (1 - k)); break;
    case 'fire': glow(g, GLOW.warm, f.x, f.y - k * 12, 9 * (1 - k * 0.5), 0.8 * (1 - k)); break;
    case 'pop': {
      const s = f.s || 12;
      glow(g, GLOW.warm, f.x, f.y, s * (0.7 + k * 1.2), 1 - k);
      g.globalAlpha = (1 - k) * 0.7; circ(g, f.x, f.y, s * (0.4 + k * 1.3)); g.strokeStyle = '#ffd9a0'; g.lineWidth = 1.5; g.stroke();
      break;
    }
    case 'boom': case 'die': case 'bdie': {
      const s = f.kind === 'boom' ? f.s : f.kind === 'die' ? f.s * 1.5 : f.s * 1.25;
      if (f.kind === 'bdie') {
        for (let i = 0; i < 5; i++) {
          const kk = clamp((k - i * 0.1) / 0.5, 0, 1); if (kk <= 0 || kk >= 1) continue;
          const px = f.x + (hash2(f.seed, i, 410) - 0.5) * f.s * 1.5, py = f.y + (hash2(f.seed, i, 411) - 0.5) * f.s * 1.5;
          glow(g, GLOW.warm, px, py, f.s * (0.5 + kk * 0.9), 1 - kk);
        }
      }
      const kf = Math.min(1, k * 2.2);
      glow(g, GLOW.warm, f.x, f.y, s * (0.6 + kf * 1.3), (1 - kf) * 1);
      glow(g, GLOW.warm, f.x, f.y, s * (0.5 + k * 0.9), (1 - k) * 0.8);
      g.globalAlpha = (1 - k) * 0.6; circ(g, f.x, f.y, s * (0.5 + k * 1.2)); g.strokeStyle = '#ffe0b0'; g.lineWidth = 2; g.stroke();
      break;
    }
  }
}

/* ---------- 메인 렌더 ---------- */
function render(dt) {
  const g = ctx, z = cam.z, t = performance.now() / 1000;
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.fillStyle = '#06080a'; g.fillRect(0, 0, VW, VH);
  const shx = G.shake > 0 ? (Math.random() - 0.5) * G.shake : 0, shy = G.shake > 0 ? (Math.random() - 0.5) * G.shake : 0;
  const k = DPR * z;
  g.setTransform(k, 0, 0, k, Math.round((-cam.x * z + shx) * DPR), Math.round((-cam.y * z + shy) * DPR));
  const vx0 = cam.x - 40, vy0 = cam.y - 60, vx1 = cam.x + VW / z + 40, vy1 = cam.y + VH / z + 40;
  const inView = (e, m) => e.x > vx0 - m && e.x < vx1 + m && e.y > vy0 - m && e.y < vy1 + m;

  // 지형
  g.imageSmoothingEnabled = true;
  const c0x = Math.max(0, Math.floor(cam.x / CHUNK_PX)), c1x = Math.min(MAP_W / CHUNK - 1, Math.floor((cam.x + VW / z) / CHUNK_PX));
  const c0y = Math.max(0, Math.floor(cam.y / CHUNK_PX)), c1y = Math.min(MAP_H / CHUNK - 1, Math.floor((cam.y + VH / z) / CHUNK_PX));
  for (let cy = c0y; cy <= c1y; cy++) for (let cx = c0x; cx <= c1x; cx++) g.drawImage(getChunk(cx, cy), cx * CHUNK_PX, cy * CHUNK_PX, CHUNK_PX + 0.6, CHUNK_PX + 0.6);

  // 그을음
  for (const d of G.decals) {
    if (!inView(d, 80)) continue;
    blob(g, '16,13,11', d.x, d.y, d.r * 1.7, Math.min(1, (50 - (G.time - d.t)) / 12) * 0.5);
  }
  g.globalAlpha = 1;

  // 분출구 숨결
  g.globalCompositeOperation = 'lighter';
  for (const v of G.vents) if (!v.reactor && inView(v, 60)) glow(g, GLOW.warm, v.x, v.y, 20 + Math.sin(t * 2.4 + v.tx) * 4, 0.5);
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';

  // 광맥
  for (const o of G.ores) {
    if (!inView(o, 40) || !isVisible(o)) continue;
    const lvl = o.amount > o.max * 0.6 ? 0 : o.amount > o.max * 0.25 ? 1 : 2;
    g.drawImage(oreSprite(o.id % 5, lvl), o.x - 22, o.y - 22, 44, 44);
  }

  const sel = UI.selSet;
  // 예약된 건설 청사진
  if (!G.demo) for (const u of G.units) {
    if (u.team !== P || !u.def.worker) continue;
    const draw = (o) => {
      if (o.type !== 'build' || o.placed) return;
      const S = BUILDINGS[o.btype].size * TILE;
      g.globalAlpha = 0.32; g.drawImage(bldSprite(o.btype, P), o.tx * TILE, o.ty * TILE, S, S); g.globalAlpha = 1;
      g.setLineDash([6, 5]); g.strokeStyle = 'rgba(120,200,255,0.8)'; g.lineWidth = 1.5; g.strokeRect(o.tx * TILE + 2, o.ty * TILE + 2, S - 4, S - 4); g.setLineDash([]);
    };
    draw(u.order); for (const q of u.queue) draw(q);
  }

  // 선택 표시 (바닥)
  for (const e of UI.sel) {
    if (e.dead || !inView(e, 120)) continue;
    const col = e.team === P ? '#7dffb4' : e.team === E ? '#ff7a66' : '#ffe27a';
    g.strokeStyle = col; g.lineWidth = 1.6;
    if (e.kind === 'unit') {
      if (e.air) { g.globalAlpha = 0.5; ell(g, e.x, e.y, e.r * 0.8, e.r * 0.55); g.stroke(); g.globalAlpha = 1; ell(g, e.x, e.y - AIR_H, e.r + 5, (e.r + 5) * 0.86); g.stroke(); }
      else { ell(g, e.x, e.y + 1, e.r + 4.5, (e.r + 4.5) * 0.86); g.stroke(); }
    } else {
      const S = e.size * TILE, x = e.x - S / 2, y = e.y - S / 2, L = Math.min(14, S / 3);
      g.lineWidth = 2; g.beginPath();
      g.moveTo(x, y + L); g.lineTo(x, y); g.lineTo(x + L, y); g.moveTo(x + S - L, y); g.lineTo(x + S, y); g.lineTo(x + S, y + L);
      g.moveTo(x + S, y + S - L); g.lineTo(x + S, y + S); g.lineTo(x + S - L, y + S); g.moveTo(x + L, y + S); g.lineTo(x, y + S); g.lineTo(x, y + S - L);
      g.stroke();
      if (e.kind === 'bld' && e.def.atk && e.team === P) { g.globalAlpha = 0.25; g.setLineDash([8, 8]); circ(g, e.x, e.y, atkRange(e)); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
    }
  }

  // 건물
  const blds = [];
  for (const b of G.blds) if (!b.dead && inView(b, 110) && isVisible(b)) blds.push(b);
  for (const b of blds) drawBuilding(g, b, t);

  // 지상 유닛
  const ground = [], air = [];
  for (const u of G.units) if (!u.dead && inView(u, 50) && isVisible(u)) (u.air ? air : ground).push(u);
  g.fillStyle = 'rgba(0,0,0,0.3)';
  for (const u of ground) { ell(g, u.x + 2, u.y + 3.5, u.r * 0.95, u.r * 0.72); g.fill(); }
  for (const u of air) { ell(g, u.x + 2, u.y + 4, u.r * 0.85, u.r * 0.5); g.fill(); }
  for (const u of ground) drawUnit(g, u, t);

  // 실체가 있는 탄과 연기
  for (const p of G.projs) if (inView(p, 60) && cellVisible(p.x, p.y)) drawProjSolid(g, p);
  for (const f of G.fx) if (inView(f, 80) && cellVisible(f.x, f.y)) drawFxSolid(g, f);

  // 빛
  g.globalCompositeOperation = 'lighter';
  for (const b of blds) drawBuildingGlow(g, b, t);
  for (const u of ground) drawUnitGlow(g, u, t);
  for (const p of G.projs) if (inView(p, 60) && cellVisible(p.x, p.y)) drawProj(g, p);
  for (const f of G.fx) if (inView(f, 80) && cellVisible(f.x, f.y)) drawFxGlow(g, f);
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';

  // 공중 유닛
  for (const u of air) drawUnit(g, u, t);
  g.globalCompositeOperation = 'lighter';
  for (const u of air) drawUnitGlow(g, u, t);
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';

  // 체력 막대
  for (const u of ground.concat(air)) {
    if (u.hp >= u.maxHp && !sel.has(u)) continue;
    drawBar(g, u.x, u.y - u.r - 8 - (u.air ? AIR_H : 0), Math.max(18, u.r * 2.1), u.hp / u.maxHp, 3);
  }
  for (const b of blds) {
    const S = b.size * TILE;
    if (!b.built) { drawBar(g, b.x, b.y - S / 2 - 9, S * 0.7, b.hp / b.maxHp, 3); g.fillStyle = 'rgba(8,10,12,0.85)'; g.fillRect(b.x - S * 0.35 - 1, b.y - S / 2 - 4, S * 0.7 + 2, 4); g.fillStyle = '#7fd4ff'; g.fillRect(b.x - S * 0.35, b.y - S / 2 - 3, S * 0.7 * b.progress, 2); }
    else if (b.hp < b.maxHp || sel.has(b)) drawBar(g, b.x, b.y - S / 2 - 8, S * 0.7, b.hp / b.maxHp, 4);
    if (b.built && b.queue.length && b.team === P && !G.demo) {
      const it = b.queue[0];
      g.fillStyle = 'rgba(8,10,12,0.85)'; g.fillRect(b.x - S * 0.35 - 1, b.y + S / 2 + 3, S * 0.7 + 2, 5);
      g.fillStyle = '#ffb37a'; g.fillRect(b.x - S * 0.35, b.y + S / 2 + 4, S * 0.7 * (it.t / it.total), 3);
    }
  }

  // 안개
  if (G.fogOn) {
    updateFogTex(dt, false);
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(fogCv, 0, 0, WORLD_W, WORLD_H);
  }

  // 집결지
  for (const e of UI.sel) {
    if (e.kind !== 'bld' || e.team !== P || !e.rally) continue;
    const r = e.rally;
    g.setLineDash([5, 5]); g.strokeStyle = 'rgba(255,179,122,0.75)'; g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(e.x, e.y); g.lineTo(r.x, r.y); g.stroke(); g.setLineDash([]);
    g.strokeStyle = '#ffb37a'; g.lineWidth = 2; g.beginPath(); g.moveTo(r.x, r.y); g.lineTo(r.x, r.y - 16); g.stroke();
    poly(g, [r.x, r.y - 16, r.x + 10, r.y - 12, r.x, r.y - 8]); g.fillStyle = '#ffb37a'; g.fill();
  }

  // 명령 표식
  for (const m of UI.marks) {
    const q = m.t / 0.45, col = m.kind === 'atk' ? '255,110,90' : m.kind === 'work' ? '255,215,100' : '125,255,180';
    g.strokeStyle = `rgba(${col},${1 - q})`; g.lineWidth = 2;
    ell(g, m.x, m.y, 5 + (1 - q) * 16, (5 + (1 - q) * 16) * 0.8); g.stroke();
  }

  // 건설 배치 미리보기
  const md = UI.mode;
  if (md && md.type === 'place' && UI.mouse.inside) {
    const pl = placeAt(UI.mouse.wx, UI.mouse.wy, md.btype), d = BUILDINGS[md.btype], S = d.size * TILE, x = pl.tx * TILE, y = pl.ty * TILE;
    g.globalAlpha = 0.6; g.drawImage(bldSprite(md.btype, P), x, y, S, S); g.globalAlpha = 1;
    for (let cy = 0; cy < d.size; cy++) for (let cx = 0; cx < d.size; cx++) {
      const X = pl.tx + cx, Y = pl.ty + cy, i = Y * MAP_W + X;
      const ok = inMap(X, Y) && !G.block[i] && G.exp[i] && (d.onVent ? pl.ok : G.ventAt[i] < 0);
      g.fillStyle = ok ? 'rgba(90,230,150,0.3)' : 'rgba(255,80,60,0.42)';
      g.fillRect(X * TILE + 1, Y * TILE + 1, TILE - 2, TILE - 2);
    }
    g.strokeStyle = pl.ok ? '#7dffb4' : '#ff6a55'; g.lineWidth = 2; g.strokeRect(x, y, S, S);
    if (d.atk) { g.globalAlpha = 0.35; g.setLineDash([8, 8]); circ(g, x + S / 2, y + S / 2, d.atk.range); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
    if (d.onVent && !pl.ok) for (const v of G.vents) if (!v.reactor && inView(v, 40)) { g.strokeStyle = 'rgba(255,210,74,0.9)'; g.lineWidth = 2; g.setLineDash([6, 4]); g.strokeRect(v.tx * TILE, v.ty * TILE, 64, 64); g.setLineDash([]); }
  }

  // 드래그 선택 상자 (화면 좌표)
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  const dr = UI.drag;
  if (dr && dr.moved) {
    const x = Math.min(dr.x0, dr.x1), y = Math.min(dr.y0, dr.y1), w = Math.abs(dr.x1 - dr.x0), h = Math.abs(dr.y1 - dr.y0);
    g.fillStyle = 'rgba(125,255,180,0.08)'; g.fillRect(x, y, w, h);
    g.strokeStyle = 'rgba(125,255,180,0.9)'; g.lineWidth = 1; g.strokeRect(x + 0.5, y + 0.5, w, h);
  }
}

/* ---------- 미니맵 ---------- */
let miniSize = 0;
function renderMini() {
  const css = miniCv.clientWidth || 200;
  if (miniSize !== css) { miniSize = css; miniCv.width = miniCv.height = Math.round(css * DPR); }
  const g = miniCtx, S = miniCv.width, k = S / WORLD_W;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.imageSmoothingEnabled = true;
  g.drawImage(miniTerrain, 0, 0, S, S);
  for (const o of G.ores) if (isVisible(o)) { g.fillStyle = '#58d6a6'; g.fillRect(o.x * k - 1.2 * DPR, o.y * k - 1.2 * DPR, 2.4 * DPR, 2.4 * DPR); }
  for (const v of G.vents) if (!G.fogOn || G.exp[cellIdx(v.x, v.y)]) { g.fillStyle = '#ffb347'; g.fillRect(v.x * k - 1.5 * DPR, v.y * k - 1.5 * DPR, 3 * DPR, 3 * DPR); }
  if (G.fogOn) g.drawImage(fogCv, 0, 0, S, S);
  for (const b of G.blds) {
    if (b.dead || !isVisible(b)) continue;
    const w = Math.max(3 * DPR, b.size * TILE * k);
    g.fillStyle = b.team === P ? '#5fc0ff' : '#ff5b3c'; g.fillRect(b.x * k - w / 2, b.y * k - w / 2, w, w);
  }
  for (const u of G.units) {
    if (u.dead || !isVisible(u)) continue;
    const w = (u.r > 12 ? 3 : 2.2) * DPR;
    g.fillStyle = UI.selSet.has(u) ? '#ffffff' : u.team === P ? '#8fd4ff' : '#ff8a70'; g.fillRect(u.x * k - w / 2, u.y * k - w / 2, w, w);
  }
  for (const p of UI.pings) {
    const q = (p.t % 0.9) / 0.9;
    g.strokeStyle = `rgba(${p.kind === 'bad' ? '255,90,60' : '255,210,74'},${1 - q})`; g.lineWidth = 2 * DPR;
    circ(g, p.x * k, p.y * k, (3 + q * 13) * DPR); g.stroke();
  }
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = Math.max(1, DPR);
  g.strokeRect(cam.x * k + 0.5, cam.y * k + 0.5, (VW / cam.z) * k, (VH / cam.z) * k);
}

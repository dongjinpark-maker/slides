'use strict';
/* ============ map.js — 지형 생성, 경로 탐색(플로우 필드), 전장의 안개 ============ */

function makeNoise(rng, cell) {
  const w = Math.ceil(MAP_W / cell) + 2, h = Math.ceil(MAP_H / cell) + 2;
  const v = new Float32Array(w * h);
  for (let i = 0; i < v.length; i++) v[i] = rng();
  return (x, y) => {
    const fx = x / cell, fy = y / cell;
    const x0 = fx | 0, y0 = fy | 0;
    let tx = fx - x0, ty = fy - y0;
    tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
    const a = v[y0 * w + x0], b = v[y0 * w + x0 + 1], c = v[(y0 + 1) * w + x0], d = v[(y0 + 1) * w + x0 + 1];
    return lerp(lerp(a, b, tx), lerp(c, d, tx), ty);
  };
}

/* 점대칭(180도 회전) 맵을 만든다. 좌하단 = 코발트, 우상단 = 버밀리온 */
function genMap(seed) {
  const rng = mulberry32(seed);
  const nA = makeNoise(rng, 10), nB = makeNoise(rng, 5), nC = makeNoise(rng, 13), nD = makeNoise(rng, 6);
  let t = new Uint8Array(NCELL);
  for (let y = 0; y < MAP_H; y++) for (let x = 0; x < MAP_W; x++) {
    const v = nA(x, y) * 0.62 + nB(x, y) * 0.38;
    const w = nC(x, y) * 0.7 + nD(x, y) * 0.3;
    t[y * MAP_W + x] = v > 0.585 ? T_CLIFF : (w < 0.33 && v < 0.5) ? T_LAKE : T_GROUND;
  }
  for (let i = 0; i < NCELL / 2; i++) t[NCELL - 1 - i] = t[i];

  // 셀룰러 오토마타로 다듬기: 가는 조각을 없애고 덩어리를 둥글게
  for (let pass = 0; pass < 3; pass++) {
    const n = new Uint8Array(t);
    for (let y = 0; y < MAP_H; y++) for (let x = 0; x < MAP_W; x++) {
      const i = y * MAP_W + x, self = t[i];
      let c = 0, l = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const k = inMap(x + dx, y + dy) ? t[(y + dy) * MAP_W + x + dx] : self;
        if (k === T_CLIFF) c++; else if (k === T_LAKE) l++;
      }
      if (c >= 5) n[i] = T_CLIFF;
      else if (l >= 5) n[i] = T_LAKE;
      else if (self === T_CLIFF && c <= 2) n[i] = T_GROUND;
      else if (self === T_LAKE && l <= 2) n[i] = T_GROUND;
    }
    t = n;
  }

  // 너무 작은 호수(8칸 미만)는 메운다
  {
    const mark = new Uint8Array(NCELL);
    for (let s0 = 0; s0 < NCELL; s0++) {
      if (t[s0] !== T_LAKE || mark[s0]) continue;
      const comp = [s0]; mark[s0] = 1;
      for (let k = 0; k < comp.length; k++) {
        const i = comp[k], x = i % MAP_W, y = (i / MAP_W) | 0;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + dx, ny = y + dy;
          if (!inMap(nx, ny)) continue;
          const ni = ny * MAP_W + nx;
          if (t[ni] === T_LAKE && !mark[ni]) { mark[ni] = 1; comp.push(ni); }
        }
      }
      if (comp.length < 8) for (const i of comp) t[i] = T_GROUND;
    }
  }

  const clearDisc = (cx, cy, r) => {
    const x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(MAP_W - 1, Math.ceil(cx + r));
    const y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(MAP_H - 1, Math.ceil(cy + r));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const dx = x + 0.5 - cx, dy = y + 0.5 - cy;
      if (dx * dx + dy * dy <= r * r) t[y * MAP_W + x] = T_GROUND;
    }
  };
  const mir = (p) => ({ x: MAP_W - p.x, y: MAP_H - p.y });
  const carve = (a, b, bend) => {
    const mx = (a.x + b.x) / 2 + bend.x, my = (a.y + b.y) / 2 + bend.y;
    const n = Math.ceil(hyp(b.x - a.x, b.y - a.y) * 2);
    for (let k = 0; k <= n; k++) {
      const s = k / n, q = 1 - s;
      clearDisc(q * q * a.x + 2 * q * s * mx + s * s * b.x, q * q * a.y + 2 * q * s * my + s * s * b.y, 2.5);
    }
  };
  const carvePair = (a, b) => {
    const bend = { x: (rng() - 0.5) * 12, y: (rng() - 0.5) * 12 };
    carve(a, b, bend);
    carve(mir(a), mir(b), { x: -bend.x, y: -bend.y });
  };

  // 기지 터 (타일 꼭짓점 좌표: 코어 중심이 x*TILE 픽셀에 온다)
  const mainA = { x: 14, y: 82 }, natA = { x: 17, y: 57 }, thirdA = { x: 44, y: 82 }, cornTL = { x: 14, y: 14 };
  const center = { x: 48, y: 48 };
  const C = MAP_W / 2;
  const dirOf = (s) => Math.atan2(s.y - C, s.x - C);
  const sites = [];
  const addSite = (s, main, home) => sites.push({ x: s.x, y: s.y, main, home, dir: dirOf(s) });
  addSite(mainA, true, P); addSite(mir(mainA), true, E);
  addSite(natA, false, -1); addSite(mir(natA), false, -1);
  addSite(thirdA, false, -1); addSite(mir(thirdA), false, -1);
  addSite(cornTL, false, -1); addSite(mir(cornTL), false, -1);
  sites.push({ x: center.x, y: center.y, main: false, home: -1, dir: -Math.PI * 0.75 });
  for (const s of sites) clearDisc(s.x, s.y, s.main ? 12 : 9);

  carvePair(mainA, natA); carvePair(mainA, thirdA);
  carvePair(natA, center); carvePair(thirdA, center);
  carvePair(natA, cornTL); carvePair(thirdA, mir(cornTL));

  // 자원: A쪽을 만들고 점대칭으로 복사
  const ores = [], vents = [];
  const used = new Set();
  const addOre = (x, y, amount) => {
    if (x < 1 || y < 1 || x > MAP_W - 2 || y > MAP_H - 2) return;
    const k = y * MAP_W + x; if (used.has(k)) return;
    used.add(k); used.add(NCELL - 1 - k);
    ores.push({ x, y, amount }); ores.push({ x: MAP_W - 1 - x, y: MAP_H - 1 - y, amount });
  };
  const addArc = (s, dir, n, R, amount) => {
    for (let k = 0; k < n; k++) {
      const a = dir + (k - (n - 1) / 2) * 0.21, rr = R + (k % 2) * 1.15;
      addOre(Math.floor(s.x + Math.cos(a) * rr), Math.floor(s.y + Math.sin(a) * rr), amount);
    }
  };
  const addVent = (s, ang, R) => {
    const vx = clamp(Math.round(s.x + Math.cos(ang) * R) - 1, 1, MAP_W - 3);
    const vy = clamp(Math.round(s.y + Math.sin(ang) * R) - 1, 1, MAP_H - 3);
    vents.push({ x: vx, y: vy }); vents.push({ x: MAP_W - 2 - vx, y: MAP_H - 2 - vy });
  };
  const dA = dirOf(mainA);
  addArc(mainA, dA, 8, 6.6, 1500); addVent(mainA, dA + 1.85, 7.4); addVent(mainA, dA - 1.85, 7.4);
  const dN = dirOf(natA);
  addArc(natA, dN, 7, 6.2, 1500); addVent(natA, dN - 1.7, 6.6);
  const dT = dirOf(thirdA);
  addArc(thirdA, dT, 7, 6.2, 1500); addVent(thirdA, dT + 1.7, 6.6);
  const dC = dirOf(cornTL);
  addArc(cornTL, dC, 8, 6.4, 1800); addVent(cornTL, dC + 1.75, 6.8);
  addArc(center, -Math.PI * 0.75, 5, 5.6, 2000); addVent(center, Math.PI * 0.75, 6.2);

  for (const o of ores) clearDisc(o.x + 0.5, o.y + 0.5, 1.6);
  for (const v of vents) clearDisc(v.x + 1, v.y + 1, 2.4);

  // 본진에서 닿지 않는 땅은 절벽으로 메운다
  const seen = new Uint8Array(NCELL), stack = [mainA.y * MAP_W + mainA.x];
  seen[stack[0]] = 1;
  while (stack.length) {
    const i = stack.pop(), x = i % MAP_W, y = (i / MAP_W) | 0;
    if (x > 0 && !seen[i - 1] && t[i - 1] === T_GROUND) { seen[i - 1] = 1; stack.push(i - 1); }
    if (x < MAP_W - 1 && !seen[i + 1] && t[i + 1] === T_GROUND) { seen[i + 1] = 1; stack.push(i + 1); }
    if (y > 0 && !seen[i - MAP_W] && t[i - MAP_W] === T_GROUND) { seen[i - MAP_W] = 1; stack.push(i - MAP_W); }
    if (y < MAP_H - 1 && !seen[i + MAP_W] && t[i + MAP_W] === T_GROUND) { seen[i + MAP_W] = 1; stack.push(i + MAP_W); }
  }
  for (let i = 0; i < NCELL; i++) if (t[i] === T_GROUND && !seen[i]) t[i] = T_CLIFF;

  return { tiles: t, sites, ores, vents };
}

/* ---------- 플로우 필드: 목적지에서 모든 칸까지의 이동 비용 ---------- */
const FF_INF = 65535;
const ffCache = new Map();
const _heap = [];
function hpush(v) {
  let i = _heap.length; _heap.push(v);
  while (i > 0) { const p = (i - 1) >> 1; if (_heap[p] <= v) break; _heap[i] = _heap[p]; i = p; }
  _heap[i] = v;
}
function hpop() {
  const top = _heap[0], last = _heap.pop(), n = _heap.length;
  if (n > 0) {
    let i = 0;
    for (;;) {
      const l = 2 * i + 1; if (l >= n) break;
      const r = l + 1, c = r < n && _heap[r] < _heap[l] ? r : l;
      if (_heap[c] >= last) break;
      _heap[i] = _heap[c]; i = c;
    }
    _heap[i] = last;
  }
  return top;
}
function ffCompute(seeds) {
  const cost = new Uint16Array(NCELL).fill(FF_INF), block = G.block;
  _heap.length = 0;
  for (const s of seeds) { cost[s] = 0; hpush(s); }
  while (_heap.length) {
    const v = hpop(), c = Math.floor(v / 16384), i = v - c * 16384;
    if (c > cost[i]) continue;
    const x = i % MAP_W, y = (i / MAP_W) | 0;
    const L = x > 0 && !block[i - 1], R = x < MAP_W - 1 && !block[i + 1];
    const U = y > 0 && !block[i - MAP_W], D = y < MAP_H - 1 && !block[i + MAP_W];
    const c1 = c + 10, c2 = c + 14;
    if (L && c1 < cost[i - 1]) { cost[i - 1] = c1; hpush(c1 * 16384 + i - 1); }
    if (R && c1 < cost[i + 1]) { cost[i + 1] = c1; hpush(c1 * 16384 + i + 1); }
    if (U && c1 < cost[i - MAP_W]) { cost[i - MAP_W] = c1; hpush(c1 * 16384 + i - MAP_W); }
    if (D && c1 < cost[i + MAP_W]) { cost[i + MAP_W] = c1; hpush(c1 * 16384 + i + MAP_W); }
    let j;
    if (L && U) { j = i - MAP_W - 1; if (!block[j] && c2 < cost[j]) { cost[j] = c2; hpush(c2 * 16384 + j); } }
    if (R && U) { j = i - MAP_W + 1; if (!block[j] && c2 < cost[j]) { cost[j] = c2; hpush(c2 * 16384 + j); } }
    if (L && D) { j = i + MAP_W - 1; if (!block[j] && c2 < cost[j]) { cost[j] = c2; hpush(c2 * 16384 + j); } }
    if (R && D) { j = i + MAP_W + 1; if (!block[j] && c2 < cost[j]) { cost[j] = c2; hpush(c2 * 16384 + j); } }
  }
  return cost;
}
// 비용이 더 낮은 이웃 칸 (모서리 가로지르기 금지)
function ffNext(cost, i) {
  const block = G.block, x = i % MAP_W, y = (i / MAP_W) | 0;
  let best = -1, bc = cost[i];
  const L = x > 0 && !block[i - 1], R = x < MAP_W - 1 && !block[i + 1];
  const U = y > 0 && !block[i - MAP_W], D = y < MAP_H - 1 && !block[i + MAP_W];
  if (L && cost[i - 1] < bc) { bc = cost[i - 1]; best = i - 1; }
  if (R && cost[i + 1] < bc) { bc = cost[i + 1]; best = i + 1; }
  if (U && cost[i - MAP_W] < bc) { bc = cost[i - MAP_W]; best = i - MAP_W; }
  if (D && cost[i + MAP_W] < bc) { bc = cost[i + MAP_W]; best = i + MAP_W; }
  if (L && U && cost[i - MAP_W - 1] < bc) { bc = cost[i - MAP_W - 1]; best = i - MAP_W - 1; }
  if (R && U && cost[i - MAP_W + 1] < bc) { bc = cost[i - MAP_W + 1]; best = i - MAP_W + 1; }
  if (L && D && cost[i + MAP_W - 1] < bc) { bc = cost[i + MAP_W - 1]; best = i + MAP_W - 1; }
  if (R && D && cost[i + MAP_W + 1] < bc) { bc = cost[i + MAP_W + 1]; best = i + MAP_W + 1; }
  return best;
}
function ffGet(key, seedFn) {
  let f = ffCache.get(key);
  if (f && f.ver === G.mapVersion) { f.used = G.tick; return f; }
  f = { cost: ffCompute(seedFn()), ver: G.mapVersion, used: G.tick };
  ffCache.set(key, f);
  if (ffCache.size > 240) {
    const arr = [...ffCache.entries()].sort((a, b) => a[1].used - b[1].used);
    for (let i = 0; i < 100; i++) ffCache.delete(arr[i][0]);
  }
  return f;
}
function ffForPoint(x, y) {
  const ci = cellIdx(x, y);
  return ffGet(ci, () => { const f = nearestFreeCell(ci); return f < 0 ? [] : [f]; });
}
function ffForEnt(e) { return ffGet('e' + e.id, () => ringCells(e)); }

// 건물/광맥 둘레의 빈 칸
function ringCells(e) {
  const out = [];
  for (let y = e.ty - 1; y <= e.ty + e.size; y++) for (let x = e.tx - 1; x <= e.tx + e.size; x++) {
    if (x >= e.tx && x < e.tx + e.size && y >= e.ty && y < e.ty + e.size) continue;
    if (!inMap(x, y)) continue;
    const i = y * MAP_W + x;
    if (!G.block[i]) out.push(i);
  }
  return out;
}
function nearestFreeCell(ci) {
  if (!G.block[ci]) return ci;
  const x = ci % MAP_W, y = (ci / MAP_W) | 0;
  for (let r = 1; r < 16; r++) {
    let best = -1, bd = 1e9;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      const nx = x + dx, ny = y + dy;
      if (!inMap(nx, ny)) continue;
      const ni = ny * MAP_W + nx;
      if (G.block[ni]) continue;
      const d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = ni; }
    }
    if (best >= 0) return best;
  }
  return -1;
}
// 지상 유닛이 설 수 있는 지점으로 보정
function fixPoint(x, y, air) {
  x = clamp(x, 6, WORLD_W - 6); y = clamp(y, 6, WORLD_H - 6);
  if (air) return { x, y };
  const ci = cellIdx(x, y);
  if (!G.block[ci]) return { x, y };
  const f = nearestFreeCell(ci);
  return f < 0 ? { x, y } : { x: cellCX(f), y: cellCY(f) };
}

/* ---------- 시야선 ---------- */
function rayClear(x0, y0, x1, y1, ign) {
  let cx = Math.floor(x0 / TILE), cy = Math.floor(y0 / TILE);
  const ex = Math.floor(x1 / TILE), ey = Math.floor(y1 / TILE);
  const dx = x1 - x0, dy = y1 - y0;
  const sx = dx > 0 ? 1 : -1, sy = dy > 0 ? 1 : -1;
  const adx = Math.abs(dx), ady = Math.abs(dy);
  const tdx = adx > 1e-9 ? TILE / adx : Infinity, tdy = ady > 1e-9 ? TILE / ady : Infinity;
  let tmx = adx > 1e-9 ? (dx > 0 ? (cx + 1) * TILE - x0 : x0 - cx * TILE) / adx : Infinity;
  let tmy = ady > 1e-9 ? (dy > 0 ? (cy + 1) * TILE - y0 : y0 - cy * TILE) / ady : Infinity;
  let n = Math.abs(ex - cx) + Math.abs(ey - cy);
  const block = G.block, occ = G.occ;
  for (;;) {
    if (cx < 0 || cy < 0 || cx >= MAP_W || cy >= MAP_H) return false;
    const i = cy * MAP_W + cx;
    if (block[i] && !(ign && occ[i] === ign)) return false;
    if (n-- <= 0) break;
    if (tmx < tmy) { tmx += tdx; cx += sx; } else { tmy += tdy; cy += sy; }
  }
  return true;
}
// 유닛 폭을 고려한 시야선
function losClear(u, x1, y1, ign) {
  if (!rayClear(u.x, u.y, x1, y1, ign)) return false;
  const dx = x1 - u.x, dy = y1 - u.y, d = hyp(dx, dy);
  if (d < 1) return true;
  const r = Math.min(u.r, 13) * 0.85, nx = (-dy / d) * r, ny = (dx / d) * r;
  return rayClear(u.x + nx, u.y + ny, x1 + nx, y1 + ny, ign) && rayClear(u.x - nx, u.y - ny, x1 - nx, y1 - ny, ign);
}

/* ---------- 전장의 안개 ---------- */
const _circ = {};
function circleOffsets(r) {
  if (_circ[r]) return _circ[r];
  const out = [], rr = (r + 0.5) * (r + 0.5);
  for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (dx * dx + dy * dy <= rr) out.push(dx, dy);
  return (_circ[r] = out);
}
function updateFog() {
  const vis = G.vis, exp = G.exp;
  vis.fill(0);
  const stamp = (x, y, r) => {
    const cx = (x / TILE) | 0, cy = (y / TILE) | 0, o = circleOffsets(r);
    for (let i = 0; i < o.length; i += 2) {
      const X = cx + o[i], Y = cy + o[i + 1];
      if (X < 0 || Y < 0 || X >= MAP_W || Y >= MAP_H) continue;
      const k = Y * MAP_W + X; vis[k] = 1; exp[k] = 1;
    }
  };
  for (const u of G.units) if (u.team === P && !u.dead) stamp(u.x, u.y, u.def.sight);
  for (const b of G.blds) if (b.team === P && !b.dead) stamp(b.x, b.y, b.built ? b.def.sight : 3);
  for (const b of G.blds) {
    if (b.team === P || b.seen || b.dead) continue;
    const s = b.size - 1;
    if (vis[b.ty * MAP_W + b.tx] || vis[b.ty * MAP_W + b.tx + s] || vis[(b.ty + s) * MAP_W + b.tx] || vis[(b.ty + s) * MAP_W + b.tx + s]) b.seen = true;
  }
}

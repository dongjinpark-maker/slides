'use strict';
/* ============ render.js — 3D 장면 렌더러 ============ */

const cv = document.getElementById('view');
const ov = document.getElementById('ov'), ovc = ov.getContext('2d');
let VW = 1, VH = 1, DPR = 1, GDPR = 1;      // DPR: 2D 캔버스용, GDPR: WebGL 캔버스용 (픽셀 수 상한 적용)

const MAX_INST = 1400;
const QUALITY = {
  low:    { maxPx: 0.9e6, shadow: 0,    bloom: 0, fxaa: 0, parts: 0.55, label: '낮음' },
  medium: { maxPx: 1.6e6, shadow: 1024, bloom: 4, fxaa: 1, parts: 0.8,  label: '중간' },
  high:   { maxPx: 2.6e6, shadow: 2048, bloom: 5, fxaa: 1, parts: 1.0,  label: '높음' },
};
// 자동 품질이 내려가는 순서: [품질, 해상도 배율]
const LADDER = [['high', 1], ['high', 0.8], ['medium', 1], ['medium', 0.8], ['low', 1], ['low', 0.75]];
const R = {
  ok: false, auto: true, step: 0, qName: 'high', q: QUALITY.high, scaleMul: 1,
  bw: 1, bh: 1, rw: 1, rh: 1, time: 0,
  inst: new Float32Array(MAX_INST * 16), batches: [], prog: {},
  planes: new Float32Array(24), lplanes: new Float32Array(24),
  lightVP: M4.create(), stats: { draws: 0, tris: 0, inst: 0, parts: 0, fps: 0, ms: 0 },
  sun: (() => { const l = Math.hypot(-0.74, 0.47, 0.36); return [-0.74 / l, 0.47 / l, 0.36 / l]; })(),      // 낮게 뜬 해: 그림자가 오른쪽으로 길게 눕는다
  cinematic: false,
};

/* ---------- 카메라 ---------- */
// (x, y)는 시뮬레이션 좌표의 주시점, dist는 거리. g* 는 목표값이고 실제 값이 부드럽게 따라간다
const cam = {
  x: 0, y: 0, dist: 1050, yaw: 0, pitch: 0.95, gx: 0, gy: 0, gdist: 1050, fov: (30 * Math.PI) / 180, th: 0,
  view: M4.create(), proj: M4.create(), vp: M4.create(), inv: M4.create(),
  pos: [0, 0, 0], right: [1, 0, 0], up: [0, 1, 0], fwd: [0, 0, -1], shake: [0, 0],
};
const DIST_MIN = 430, DIST_MAX = 1750;
const pitchFor = (d) => lerp(0.7, 1.01, sstep(430, 1250, d));       // 가까이 당기면 카메라가 눕는다
function camUpdateMatrices() {
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  const ex = cam.x + Math.sin(cam.yaw) * cp * cam.dist + cam.shake[0], ey = sp * cam.dist, ez = cam.y + Math.cos(cam.yaw) * cp * cam.dist + cam.shake[1];
  M4.lookAt(cam.view, ex, ey, ez, cam.x + cam.shake[0], cam.th, cam.y + cam.shake[1], 0, 1, 0);
  M4.perspective(cam.proj, cam.fov, VW / VH, 40, 15000);
  M4.mul(cam.vp, cam.proj, cam.view);
  M4.invert(cam.inv, cam.vp);
  cam.pos[0] = ex; cam.pos[1] = ey; cam.pos[2] = ez;
  const v = cam.view;
  cam.right[0] = v[0]; cam.right[1] = v[4]; cam.right[2] = v[8];
  cam.up[0] = v[1]; cam.up[1] = v[5]; cam.up[2] = v[9];
  cam.fwd[0] = -v[2]; cam.fwd[1] = -v[6]; cam.fwd[2] = -v[10];
  extractPlanes(cam.vp, R.planes);
}
function extractPlanes(m, o) {
  const set = (i, a, b, c, d) => { const l = Math.hypot(a, b, c) || 1; o[i * 4] = a / l; o[i * 4 + 1] = b / l; o[i * 4 + 2] = c / l; o[i * 4 + 3] = d / l; };
  set(0, m[3] + m[0], m[7] + m[4], m[11] + m[8], m[15] + m[12]);
  set(1, m[3] - m[0], m[7] - m[4], m[11] - m[8], m[15] - m[12]);
  set(2, m[3] + m[1], m[7] + m[5], m[11] + m[9], m[15] + m[13]);
  set(3, m[3] - m[1], m[7] - m[5], m[11] - m[9], m[15] - m[13]);
  set(4, m[3] + m[2], m[7] + m[6], m[11] + m[10], m[15] + m[14]);
  set(5, m[3] - m[2], m[7] - m[6], m[11] - m[10], m[15] - m[14]);
}
function sphereVisible(pl, x, y, z, r) {
  for (let i = 0; i < 24; i += 4) if (pl[i] * x + pl[i + 1] * y + pl[i + 2] * z + pl[i + 3] < -r) return false;
  return true;
}
function boxVisible(pl, c) {
  for (let i = 0; i < 24; i += 4) {
    const a = pl[i], b = pl[i + 1], d = pl[i + 2];
    if (a * (a > 0 ? c.maxX : c.minX) + b * (b > 0 ? c.maxY : c.minY) + d * (d > 0 ? c.maxZ : c.minZ) + pl[i + 3] < 0) return false;
  }
  return true;
}
const _v4 = new Float32Array(4), _g = { x: 0, y: 0 };
// 화면 좌표 → 지면(y = 0)의 시뮬레이션 좌표. 지평선 위를 가리키면 null
function groundAt(sx, sy, out) {
  const nx = (sx / VW) * 2 - 1, ny = 1 - (sy / VH) * 2;
  M4.xform(cam.inv, nx, ny, 1, _v4);
  const fx = _v4[0] / _v4[3], fy = _v4[1] / _v4[3], fz = _v4[2] / _v4[3];
  const dx = fx - cam.pos[0], dy = fy - cam.pos[1], dz = fz - cam.pos[2];
  if (dy > -1e-4) return null;
  const t = -cam.pos[1] / dy;
  out = out || _g;
  out.x = cam.pos[0] + dx * t; out.y = cam.pos[2] + dz * t;
  return out;
}
// 월드 점 → 화면 좌표 [x, y, 깊이(w)]. 카메라 뒤면 w <= 0
function project(x, h, y, o) {
  M4.xform(cam.vp, x, h, y, _v4);
  const w = _v4[3];
  o[0] = (_v4[0] / w * 0.5 + 0.5) * VW; o[1] = (0.5 - _v4[1] / w * 0.5) * VH; o[2] = w;
  return o;
}
const pxPerUnit = (w) => VH / (2 * Math.tan(cam.fov / 2) * w);
function clampCam() {
  const m = 0.14 * cam.gdist;
  cam.gx = clamp(cam.gx, 0, WORLD_W); cam.gy = clamp(cam.gy, -m * 0.4, WORLD_H + (UI.screen === 'game' ? m * 1.3 : 0));
  cam.gdist = clamp(cam.gdist, DIST_MIN, DIST_MAX);
}
function centerOn(x, y, snap) { cam.gx = x; cam.gy = y; clampCam(); if (snap) { cam.x = cam.gx; cam.y = cam.gy; cam.dist = cam.gdist; cam.pitch = pitchFor(cam.dist); } }
// HUD에 가려지지 않는 영역의 가운데에 오도록 조금 남쪽을 본다
function focusOn(x, y, snap) { centerOn(x, y + cam.gdist * 0.07, snap); }

/* ---------- 초기화 ---------- */
function initRenderer() {
  if (!glCreate(cv)) return false;
  const P_ = R.prog;
  P_.terrain = mkProgram(SH.terrainV, SH.terrainF, 'terrain');
  P_.terrainSh = mkProgram(SH.terrainV, SH.depthF, 'terrainShadow');
  P_.sky = mkProgram(SH.skyV, SH.skyF, 'sky');
  P_.model = mkProgram(SH.modelV, SH.modelF, 'model');
  P_.modelSh = mkProgram(SH.modelV, SH.modelShadowF, 'modelShadow');
  P_.water = mkProgram(SH.waterV, SH.waterF, 'water');
  P_.decal = mkProgram(SH.decalV, SH.decalF, 'decal');
  P_.part = mkProgram(SH.partV, SH.partF, 'particle');
  P_.bPre = mkProgram(FS_VERT, SH.bloomPre, 'bloomPre');
  P_.bDown = mkProgram(FS_VERT, SH.bloomDown, 'bloomDown');
  P_.bUp = mkProgram(FS_VERT, SH.bloomUp, 'bloomUp');
  P_.comp = mkProgram(FS_VERT, SH.composite, 'composite');
  P_.final = mkProgram(FS_VERT, SH.final, 'final');
  buildNoiseTex(); buildAtlas(); buildModels();
  R.instBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, R.instBuf); gl.bufferData(gl.ARRAY_BUFFER, R.inst.byteLength, gl.DYNAMIC_DRAW);
  // 파티클, 데칼: 인스턴스 속성만 있는 VAO
  const instVao = (floats, n) => {
    const vao = gl.createVertexArray(), buf = gl.createBuffer();
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, floats.byteLength, gl.DYNAMIC_DRAW);
    for (let l = 0; l < n; l++) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, n * 16, l * 16); gl.vertexAttribDivisor(l, 1); }
    gl.bindVertexArray(null);
    return { vao, buf };
  };
  R.partGeo = instVao(FX.inst, 4);
  R.decalGeo = instVao(FX.dec, 3);
  R.emptyVao = gl.createVertexArray();
  // 전장의 안개 텍스처
  R.fowData = new Uint8Array(NCELL);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  R.fowTex = mkTex(MAP_W, MAP_H, { internal: gl.R8, format: gl.RED, type: gl.UNSIGNED_BYTE, data: R.fowData });
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
  R.iconFbo = null;
  R.ok = true;
  return true;
}
function mkShadow(size) {
  if (R.shadow) { gl.deleteFramebuffer(R.shadow.f); gl.deleteTexture(R.shadow.t); }
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, size, size, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
  const f = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, f);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0);
  gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  R.shadow = { f, t, size };
}
function setQuality(name, scaleMul, auto) {
  R.qName = name; R.q = QUALITY[name]; R.scaleMul = scaleMul || 1; R.auto = !!auto;
  FX.q = R.q.parts;
  mkShadow(R.q.shadow || 16);
  resizeView();
}
function resizeView() {
  VW = Math.max(2, window.innerWidth); VH = Math.max(2, window.innerHeight);
  DPR = Math.min(2, window.devicePixelRatio || 1);
  GDPR = Math.min(DPR, Math.sqrt(3.7e6 / (VW * VH)));          // 4K 화면에서도 캔버스는 약 370만 화소까지만
  R.bw = Math.max(2, Math.round(VW * GDPR)); R.bh = Math.max(2, Math.round(VH * GDPR));
  cv.width = R.bw; cv.height = R.bh;
  ov.width = Math.round(VW * DPR); ov.height = Math.round(VH * DPR);
  if (!R.ok) return;
  const s = Math.min(1, Math.sqrt(R.q.maxPx / (R.bw * R.bh))) * R.scaleMul;
  R.rw = Math.max(2, Math.round((R.bw * s) / 2) * 2); R.rh = Math.max(2, Math.round((R.bh * s) / 2) * 2);
  freeFBO(R.scene); freeFBO(R.ldr);
  if (R.bloom) R.bloom.forEach(freeFBO);
  const hdr = GLS.hdr;
  R.scene = mkFBO(mkTex(R.rw, R.rh, hdr ? { internal: gl.RGBA16F, format: gl.RGBA, type: gl.HALF_FLOAT } : {}), true);
  R.ldr = mkFBO(mkTex(R.rw, R.rh), false);
  R.bloom = [];
  let w = R.rw >> 1, h = R.rh >> 1;
  for (let i = 0; i < R.q.bloom && w >= 4 && h >= 4; i++, w >>= 1, h >>= 1) {
    R.bloom.push(mkFBO(mkTex(w, h, hdr ? { internal: gl.RGBA16F, format: gl.RGBA, type: gl.HALF_FLOAT } : {}), false));
  }
  R.enc = hdr ? 1 : 0.25;
}
// 새 지도를 받았을 때
function resetView() {
  buildTerrain();
  fxReset();
  fogA.fill(G.fogOn ? 1 : 0);
  if (G.fogOn) updateFogTex(0, true);
}

/* ---------- 전장의 안개 ---------- */
const fogA = new Float32Array(NCELL);
function updateFogTex(dt, snap) {
  const d = R.fowData, vis = G.vis, exp = G.exp, k = snap ? 1 : Math.min(1, dt * 6);
  if (!G.fogOn) { for (let i = 0; i < NCELL; i++) { fogA[i] += (0 - fogA[i]) * k; d[i] = fogA[i] * 255; } }
  else for (let i = 0; i < NCELL; i++) { const t = vis[i] ? 0 : exp[i] ? 0.5 : 1; fogA[i] += (t - fogA[i]) * k; d[i] = fogA[i] * 255; }
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.bindTexture(gl.TEXTURE_2D, R.fowTex.t);
  gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, MAP_W, MAP_H, gl.RED, gl.UNSIGNED_BYTE, d);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
}
function isVisible(e) {
  if (!G.fogOn || e.team === P) return true;
  if (e.kind === 'bld') return e.seen;
  if (e.kind === 'ore') return G.exp[cellIdx(e.x, e.y)] === 1;
  return G.vis[cellIdx(e.x, e.y)] === 1;
}

/* ---------- 장면 수집 ---------- */
const TEAM_RGB = TEAMS.map((t) => hexRGB(t.color));
const UNIT_KEYS = Object.keys(UNITS), BLD_KEYS = Object.keys(BUILDINGS);
const WALK = { worker: 0, stinger: 11, brawler: 9, titan: 6 };
const _buckets = {};
function unitAlt(u, t) { return u.air ? AIR_H + Math.sin(t * 2.2 + u.bob) * 2.5 : 0; }
function collect(dt) {
  const I = R.inst, t = R.time, pl = R.planes;
  let n = 0;
  R.batches.length = 0;
  const add = (model, start) => { if (n > start) R.batches.push({ model, start, count: n - start }); };
  for (const k of UNIT_KEYS) (_buckets[k] || (_buckets[k] = [])).length = 0;
  for (const k of BLD_KEYS) (_buckets[k] || (_buckets[k] = [])).length = 0;
  for (const u of G.units) if (!u.dead && isVisible(u) && sphereVisible(pl, u.x, u.air ? AIR_H : 10, u.y, 190)) _buckets[u.type].push(u);
  for (const b of G.blds) if (!b.dead && isVisible(b) && sphereVisible(pl, b.x, 30, b.y, 260)) _buckets[b.type].push(b);

  for (const k of UNIT_KEYS) {
    const start = n, wf = WALK[k] || 0;
    for (const u of _buckets[k]) {
      if (n >= MAX_INST) break;
      const o = n++ * 16, c = TEAM_RGB[u.team], alt = unitAlt(u, t);
      I[o] = u.x; I[o + 1] = alt; I[o + 2] = u.y; I[o + 3] = u.ang;
      I[o + 4] = u.aim; I[o + 5] = u.anim * wf; I[o + 6] = u.moving ? 1 : 0; I[o + 7] = clamp(u.flash / 0.09, 0, 1);
      I[o + 8] = c[0]; I[o + 9] = c[1]; I[o + 10] = c[2]; I[o + 11] = 1;
      I[o + 12] = 1; I[o + 13] = clamp(1 - (G.time - u.hitT) / 0.12, 0, 1) * 0.45; I[o + 14] = u.carry > 0 ? 1 : 0; I[o + 15] = u.hp / u.maxHp;
      sceneFxUnit(u, alt, dt);
      decalNow(0, u.x + (u.air ? 14 : 2), u.y + (u.air ? -10 : 2), u.r * (u.air ? 0.9 : 1.15), u.r * (u.air ? 0.9 : 1.15), 0, 0, 0, u.air ? 0.3 : 0.5);
    }
    add(Models[k], start);
  }
  for (const k of BLD_KEYS) {
    const start = n;
    for (const b of _buckets[k]) {
      if (n >= MAX_INST) break;
      const o = n++ * 16, c = TEAM_RGB[b.team];
      I[o] = b.x; I[o + 1] = 0; I[o + 2] = b.y; I[o + 3] = 0;
      I[o + 4] = b.aim; I[o + 5] = (b.id * 1.7) % TAU; I[o + 6] = b.built && (b.queue.length > 0 || k === 'reactor' || k === 'skydock') ? 1 : 0; I[o + 7] = clamp(b.flash / 0.09, 0, 1);
      I[o + 8] = c[0]; I[o + 9] = c[1]; I[o + 10] = c[2]; I[o + 11] = b.built ? 1 : Math.max(0.03, b.progress);
      I[o + 12] = 1; I[o + 13] = clamp(1 - (G.time - b.hitT) / 0.12, 0, 1) * 0.3; I[o + 14] = 0; I[o + 15] = b.built ? b.hp / b.maxHp : 1;
      sceneFxBuilding(b, dt);
    }
    add(Models[k], start);
  }
  // 광맥
  let start = n;
  for (const e of G.ores) {
    if (e.dead || n >= MAX_INST || !isVisible(e) || !sphereVisible(pl, e.x, 6, e.y, 60)) continue;
    const o = n++ * 16;
    I[o] = e.x; I[o + 1] = 0; I[o + 2] = e.y; I[o + 3] = (e.id * 1.31) % TAU;
    I[o + 4] = 0; I[o + 5] = 0; I[o + 6] = 0; I[o + 7] = 0; I[o + 8] = 1; I[o + 9] = 1; I[o + 10] = 1; I[o + 11] = 1;
    I[o + 12] = 0.5 + 0.5 * (e.amount / e.max); I[o + 13] = 0; I[o + 14] = 0; I[o + 15] = 1;
    if (Math.random() < dt * 0.5) emit(e.x + rnd(-8, 8), rnd(6, 16), e.y + rnd(-8, 8), 0, rnd(4, 10), 0, rnd(0.5, 0.9), 1.6, 0.2, [1.2, 6, 4, 1], [0.3, 2.4, 1.6, 0], SPR.FLARE, 1);
  }
  add(Models.ore, start);
  // 분출구
  start = n;
  for (const v of G.vents) {
    if (n >= MAX_INST || !sphereVisible(pl, v.x, 4, v.y, 80)) continue;
    if (G.fogOn && !G.exp[cellIdx(v.x, v.y)]) continue;
    const o = n++ * 16;
    I[o] = v.x; I[o + 1] = 0; I[o + 2] = v.y; I[o + 3] = (v.tx * 0.9) % TAU;
    for (let q = 4; q < 16; q++) I[o + q] = q >= 8 && q <= 12 ? 1 : 0;
    I[o + 6] = 1; I[o + 15] = 1;
    if (!v.reactor) {
      decalNow(3, v.x, v.y, 70, 70, 1.5, 0.6, 0.16, 0.5 + 0.12 * Math.sin(t * 2.2 + v.tx));
      if (Math.random() < dt * 9 * FX.q) emit(v.x + rnd(-7, 7), 3, v.y + rnd(-7, 7), rnd(-5, 5), rnd(26, 58), rnd(-5, 5), rnd(0.8, 1.6), rnd(1, 2), 0.3, [9, 3.6, 0.8, 1], [3, 0.5, 0.1, 0], SPR.EMBER, 1, -6, 0.4);
      if (Math.random() < dt * 2.5 * FX.q) emit(v.x + rnd(-5, 5), 4, v.y + rnd(-5, 5), rnd(-3, 3), rnd(16, 26), rnd(-3, 3), rnd(1.6, 2.6), 6, 20, [0.4, 0.3, 0.26, 0.2], [0.2, 0.18, 0.17, 0], SPR.SMOKE, 0, -2, 0.4, rnd(-0.4, 0.4));
    }
  }
  add(Models.vent, start);
  // 파편
  start = n;
  for (const p of FX.debris) {
    if (n >= MAX_INST) break;
    const o = n++ * 16, fade = Math.min(1, (p.life - p.t) * 2.5);
    I[o] = p.x; I[o + 1] = p.y; I[o + 2] = p.z; I[o + 3] = p.ang * 0.6;
    I[o + 4] = 0; I[o + 5] = p.ang; I[o + 6] = 0; I[o + 7] = 0; I[o + 8] = p.r; I[o + 9] = p.g; I[o + 10] = p.b; I[o + 11] = 1;
    I[o + 12] = p.size * fade; I[o + 13] = 0; I[o + 14] = 0; I[o + 15] = 1;
  }
  add(Models.cube, start);
  R.instN = n;
}

// 유닛에 딸린 연출: 포구 섬광, 분사 불꽃, 손상 연기
function sceneFxUnit(u, alt, dt) {
  const a = u.def.atk;
  if (u.flash > (u._fl || 0) + 0.02 && a && a.kind !== 'melee') {
    const c = Math.cos(u.aim), s = Math.sin(u.aim), len = u.r + (u.type === 'thunder' ? 12 : 5), my = alt + (u.def.mh || 10);
    const big = u.type === 'thunder' || u.type === 'titan';
    const flash = (ox) => {
      const mx = u.x + c * len - s * ox, mz = u.y + s * len + c * ox;
      emit(mx, my, mz, 0, 0, 0, 0.07, big ? 7 : 4, big ? 15 : 8.5, [6, 4.4, 2.4, 1], [5, 1.8, 0.5, 0], SPR.FLARE, 1);
      emit(mx, my, mz, c * 40, 4, s * 40, 0.2, big ? 5 : 3, big ? 12 : 7, [0.5, 0.48, 0.46, 0.35], [0.3, 0.3, 0.3, 0], SPR.SMOKE, 0, 0, 3);
    };
    if (u.type === 'titan') { flash(-17.6); flash(17.6); } else flash(0);
    if (!u.air) decalAnim(3, u.x + c * len, u.y + s * len, big ? 54 : 32, big ? 68 : 42, 0.11, [1.2, 0.8, 0.4], 0.9);
  }
  u._fl = u.flash;
  if (u.air) {
    const c = Math.cos(u.ang), s = Math.sin(u.ang), fl = 4.6 + Math.sin(R.time * 40 + u.bob) * 0.7, col = u.team === P ? [1.5, 4, 9] : [9, 3, 1.2];
    for (const o of [-3.2, 3.2]) spriteNow(u.x - c * 15 - s * o, alt + 0.4, u.y - s * 15 + c * o, fl, col[0], col[1], col[2], 0.9, SPR.GLOW, 1);
  }
  if (u.hp < u.maxHp * 0.4 && Math.random() < dt * 5 * FX.q) emit(u.x + rnd(-4, 4), alt + (u.def.h || 14) * 0.7, u.y + rnd(-4, 4), rnd(-4, 4), rnd(14, 26), rnd(-4, 4), rnd(0.7, 1.2), 3, 9, [0.07, 0.07, 0.07, 0.5], SMOKE1, SPR.SMOKE, 0, -3, 0.8, rnd(-0.6, 0.6));
}
function sceneFxBuilding(b, dt) {
  const t = R.time;
  if (!b.built) return;
  if (b.type === 'reactor') {
    spriteNow(b.x, 37, b.y, 24 + Math.sin(t * 4 + b.anim) * 3, 4, 1.8, 0.5, 0.3, SPR.GLOW, 1);
    decalNow(3, b.x, b.y, 90, 90, 1.6, 0.8, 0.25, 0.45);
    if (Math.random() < dt * 6 * FX.q) emit(b.x + rnd(-6, 6), 44, b.y + rnd(-6, 6), 0, rnd(30, 60), 0, rnd(0.6, 1.1), 1.4, 0.3, [9, 5, 1.5, 1], [4, 1, 0.2, 0], SPR.EMBER, 1);
  } else if (b.type === 'foundry' && b.queue.length) {
    if (Math.random() < dt * 7 * FX.q) emit(b.x - 24 + rnd(-3, 3), 82, b.y - 22 + rnd(-3, 3), rnd(-4, 4) + 6, rnd(18, 30), rnd(-4, 4), rnd(1.6, 2.6), 7, 24, [0.09, 0.085, 0.085, 0.5], SMOKE1, SPR.SMOKE2, 0, -3, 0.5, rnd(-0.5, 0.5));
  } else if (b.type === 'turret' && b.flash > (b._fl || 0) + 0.02) {
    const c = Math.cos(b.aim), s = Math.sin(b.aim);
    for (const o of [-5.4, 5.4]) emit(b.x + c * 29 - s * o, 23, b.y + s * 29 + c * o, 0, 0, 0, 0.07, 4.5, 10, [6, 4.4, 2.4, 1], [5, 1.8, 0.5, 0], SPR.FLARE, 1);
    decalAnim(3, b.x + c * 26, b.y + s * 26, 40, 52, 0.11, [1.2, 0.8, 0.4], 0.9);
  } else if (b.type === 'lab') spriteNow(b.x - 4, 30, b.y + 4, 44, 0.5, 2.6, 2.1, 0.22 + 0.06 * Math.sin(t * 2 + b.anim), SPR.GLOW, 1);
  b._fl = b.flash;
  const k = b.hp / b.maxHp;
  if (k < 0.6) {
    const S = b.size * TILE * 0.3, rate = (0.65 - k) * 16 * FX.q;
    if (Math.random() < dt * rate) {
      const px = b.x + (hash2(b.id, 1, 300) - 0.5) * S * 2 + rnd(-6, 6), pz = b.y + (hash2(b.id, 2, 300) - 0.5) * S * 2 + rnd(-6, 6), py = b.def.h * 0.55;
      if (Math.random() < 0.55) emit(px, py, pz, rnd(-5, 5), rnd(20, 40), rnd(-5, 5), rnd(0.4, 0.7), 6, 12, FIRE0, FIRE1, SPR.FIRE, 1, -12, 1.5, rnd(-1.5, 1.5));
      else emit(px, py + 6, pz, rnd(-5, 5) + 5, rnd(20, 34), rnd(-5, 5), rnd(1.6, 2.6), 8, 26, SMOKE0, SMOKE1, SPR.SMOKE, 0, -3, 0.6, rnd(-0.5, 0.5));
    }
  }
}
// 탄환
function sceneProjectiles() {
  for (const p of G.projs) {
    if (G.fogOn && !G.vis[cellIdx(clamp(p.x, 0, WORLD_W - 1), clamp(p.y, 0, WORLD_H - 1))]) continue;
    const k = clamp(hyp(p.tx - p.x, p.ty - p.y) / p.d0, 0, 1);
    const y = lerp(p.h1, p.h0, k) + (p.kind === 'shell' ? Math.sin(Math.PI * (1 - k)) * 95 : 0);
    let dx = Math.cos(p.ang), dz = Math.sin(p.ang), dy = 0;
    if (p._py !== undefined) { const ddx = p.x - p._px, ddy = y - p._py, ddz = p.y - p._pz, l = Math.hypot(ddx, ddy, ddz); if (l > 0.5) { dx = ddx / l; dy = ddy / l; dz = ddz / l; } }
    p._px = p.x; p._py = y; p._pz = p.y;
    const c = p.team === P ? [2, 5, 10] : [10, 5.5, 2];
    if (p.kind === 'bullet') {
      beamNow(p.x - dx * 26, y - dy * 26, p.y - dz * 26, p.x, y, p.y, 1.25, c[0], c[1], c[2], 1);
      spriteNow(p.x, y, p.y, 3.4, c[0], c[1], c[2], 0.8, SPR.GLOW, 1);
    } else if (p.kind === 'cannon') {
      beamNow(p.x - dx * 40, y - dy * 40, p.y - dz * 40, p.x, y, p.y, 2.4, c[0], c[1], c[2], 1);
      spriteNow(p.x, y, p.y, 6.5, c[0], c[1], c[2], 0.85, SPR.GLOW, 1);
    } else if (p.kind === 'missile') {
      beamNow(p.x - dx * 9, y - dy * 9, p.y - dz * 9, p.x, y, p.y, 1.7, 3, 3, 3.2, 1);
      spriteNow(p.x - dx * 9, y - dy * 9, p.y - dz * 9, 6.5, 10, 4.6, 1.2, 0.95, SPR.GLOW, 1);
      p._tr = (p._tr || 0) + 1;
      if (p._tr % (FX.q < 0.7 ? 3 : 2) === 0) emit(p.x - dx * 11, y - dy * 11, p.y - dz * 11, rnd(-5, 5), rnd(2, 9), rnd(-5, 5), rnd(0.45, 0.75), 2.2, 7, [0.55, 0.55, 0.58, 0.42], [0.3, 0.3, 0.3, 0], SPR.SMOKE, 0, 0, 1.5, rnd(-1, 1));
    } else {
      spriteNow(p.x, y, p.y, 3.6, 0.05, 0.05, 0.06, 1, SPR.EMBER, 0);
      spriteNow(p.x, y, p.y, 8, 6, 2.6, 0.7, 0.7, SPR.GLOW, 1);
      p._tr = (p._tr || 0) + 1;
      if (p._tr % 2 === 0) emit(p.x, y, p.y, rnd(-3, 3), rnd(-2, 4), rnd(-3, 3), rnd(0.5, 0.9), 2.5, 6, [0.4, 0.38, 0.36, 0.34], [0.25, 0.25, 0.25, 0], SPR.SMOKE2, 0, 0, 1, rnd(-1, 1));
    }
  }
}
// 화면 위 표시: 선택 고리, 청사진, 집결지, 배치 미리보기, 지시 표식
function sceneUi() {
  const t = R.time;
  for (const d of G.decals) {
    const a = Math.min(1, (50 - (G.time - d.t)) / 12);
    if (a > 0) decalNow(2, d.x, d.y, d.r * 1.2, d.r * 1.2, 0, 0, 0, a, (d.t * 7) % TAU);
  }
  if (G.demo) return;
  for (const e of UI.sel) {
    if (e.dead) continue;
    const c = e.team === P ? [0.28, 1.9, 0.95] : e.team === E ? [2.2, 0.42, 0.28] : [2.0, 1.6, 0.45];
    if (e.kind === 'unit') {
      const r = e.r + 6;
      decalNow(1, e.x, e.y, r, r, c[0], c[1], c[2], 1, t * 0.6, 0.13, e.r > 16 ? 14 : 9);
    } else {
      const S = (e.size * TILE) / 2 + 5;
      decalNow(4, e.x, e.y, S, S, c[0], c[1], c[2], 1, 0, 0.035);
      if (e.kind === 'bld' && e.def.atk && e.team === P && e.built) { const rr = atkRange(e) + 4; decalNow(7, e.x, e.y, rr, rr, 0.5, 2.4, 1.3, 0.8, 0, 0.012, 64); }
      if (e.kind === 'bld' && e.team === P && e.rally) {
        const r = e.rally;
        beamNow(e.x, 6, e.y, r.x, 6, r.y, 1.1, 3, 1.6, 0.7, 0.5);
        decalNow(1, r.x, r.y, 13, 13, 3.4, 1.9, 0.8, 1, -t, 0.16, 6);
        beamNow(r.x, 0, r.y, r.x, 36, r.y, 1.4, 4, 2.2, 0.9, 0.9);
      }
    }
  }
  // 예약된 건설 자리
  for (const u of G.units) {
    if (u.team !== P || !u.def.worker || u.dead) continue;
    const draw = (o) => {
      if (o.type !== 'build' || o.placed) return;
      const S = (BUILDINGS[o.btype].size * TILE) / 2;
      decalNow(4, (o.tx * TILE) + S, (o.ty * TILE) + S, S, S, 0.6, 2, 3.4, 0.9, 0, 0.03);
    };
    draw(u.order); for (const q of u.queue) draw(q);
  }
  for (const m of UI.marks) {
    const c = m.kind === 'atk' ? [3.6, 0.8, 0.5] : m.kind === 'work' ? [3.4, 2.6, 0.7] : [0.6, 3.4, 1.7];
    decalNow(8, m.x, m.y, 26, 26, c[0], c[1], c[2], 1, 0, m.t / 0.45);
  }
  const md = UI.mode;
  if (md && md.type === 'place' && UI.mouse.inside && UI.mouse.onMap) {
    const pl = placeAt(UI.mouse.wx, UI.mouse.wy, md.btype), d = BUILDINGS[md.btype], S = (d.size * TILE) / 2;
    R.ghost = { type: md.btype, x: pl.tx * TILE + S, y: pl.ty * TILE + S, ok: pl.ok };
    for (let cy = 0; cy < d.size; cy++) for (let cx = 0; cx < d.size; cx++) {
      const X = pl.tx + cx, Y = pl.ty + cy, i = Y * MAP_W + X;
      const ok = inMap(X, Y) && !G.block[i] && G.exp[i] && (d.onVent ? pl.ok : G.ventAt[i] < 0);
      decalNow(5, (X + 0.5) * TILE, (Y + 0.5) * TILE, TILE / 2, TILE / 2, ok ? 0.3 : 3.4, ok ? 2.8 : 0.5, ok ? 1.3 : 0.3, 0.85);
    }
    if (d.atk) decalNow(7, R.ghost.x, R.ghost.y, d.atk.range, d.atk.range, 0.5, 2.4, 1.3, 0.8, 0, 0.012, 64);
    if (d.onVent && !pl.ok) for (const v of G.vents) if (!v.reactor) decalNow(4, v.x, v.y, 36, 36, 3.4, 2.6, 0.6, 1, 0, 0.05);
  } else R.ghost = null;
}

/* ---------- 그리기 ---------- */
function setCommon(pr, vp) {
  gl.useProgram(pr.p);
  gl.uniformMatrix4fv(U(pr, 'uVP'), false, vp || cam.vp);
  gl.uniform3fv(U(pr, 'uCamPos'), cam.pos);
  gl.uniform1f(U(pr, 'uTime'), R.time);
  gl.uniform3fv(U(pr, 'uSunDir'), R.sun);
  gl.uniform3f(U(pr, 'uSunCol'), 2.5, 2.05, 1.52);
  gl.uniform3f(U(pr, 'uSkyCol'), 0.27, 0.36, 0.56);
  gl.uniform3f(U(pr, 'uGndCol'), 0.2, 0.15, 0.115);
  gl.uniform3fv(U(pr, 'uFogCol'), R.fogCol);
  gl.uniform2fv(U(pr, 'uFogP'), R.fogP);
  gl.uniform1f(U(pr, 'uEnc'), R.enc);
  gl.uniformMatrix4fv(U(pr, 'uShadowVP'), false, R.lightVP);
  gl.uniform2f(U(pr, 'uShadowP'), R.q.shadow ? 1 : 0, 1 / R.shadow.size);
  gl.uniform1i(U(pr, 'uShadow'), 5);
  gl.uniform1i(U(pr, 'uFow'), 6);
  gl.uniform3f(U(pr, 'uFowP'), 1 / WORLD_W, 1 / WORLD_H, R.fowOn ? 1 : 0);
  gl.uniform1i(U(pr, 'uNoise'), 7);
}
function drawModels(pr) {
  gl.bindBuffer(gl.ARRAY_BUFFER, R.instBuf);
  for (const b of R.batches) {
    const m = b.model;
    gl.bindVertexArray(m.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, R.instBuf);
    for (let l = 0; l < 4; l++) gl.vertexAttribPointer(4 + l, 4, gl.FLOAT, false, 64, b.start * 64 + l * 16);
    gl.uniform3fv(U(pr, 'uTurret'), m.turret);
    gl.uniform4fv(U(pr, 'uSpin'), m.spin);
    gl.uniform3fv(U(pr, 'uSpinAxis'), m.spinAxis);
    gl.uniform3fv(U(pr, 'uLeg'), m.leg);
    gl.uniform3fv(U(pr, 'uCarry'), m.carry);
    gl.uniform1f(U(pr, 'uHeight'), m.height);
    gl.uniform1f(U(pr, 'uPulse'), m.pulse);
    gl.drawElementsInstanced(gl.TRIANGLES, m.count, gl.UNSIGNED_SHORT, 0, b.count);
    GLS.draws++; GLS.tris += m.tris * b.count;
  }
}
function drawTerrain(planes) {
  gl.bindVertexArray(Terrain.vao);
  for (const c of Terrain.chunks) {
    if (!boxVisible(planes, c)) continue;
    gl.drawElements(gl.TRIANGLES, c.count, gl.UNSIGNED_INT, c.start * 4);
    GLS.draws++; GLS.tris += c.count / 3;
  }
}
const _lv = M4.create(), _lp = M4.create(), _c = [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }];
function setupShadow() {
  // 화면에 보이는 지면을 감싸는 범위에 맞춘다
  let cx = 0, cz = 0, k = 0;
  const far = R.cinematic ? 1700 : 2600;
  const pts = [[0, 0], [VW, 0], [0, VH], [VW, VH]];
  for (let i = 0; i < 4; i++) {
    let g = groundAt(pts[i][0], pts[i][1], _c[i]);
    if (!g) { g = _c[i]; g.x = cam.pos[0] + cam.fwd[0] * far; g.y = cam.pos[2] + cam.fwd[2] * far; }
    const dx = g.x - cam.x, dy = g.y - cam.y, d = Math.hypot(dx, dy);
    if (d > far) { g.x = cam.x + (dx / d) * far; g.y = cam.y + (dy / d) * far; }
    cx += g.x; cz += g.y; k++;
  }
  cx /= k; cz /= k;
  let rad = 0;
  for (let i = 0; i < 4; i++) rad = Math.max(rad, Math.hypot(_c[i].x - cx, _c[i].y - cz));
  rad = Math.ceil((rad + 150) / 96) * 96;
  const s = R.sun, D = 3200;
  M4.lookAt(_lv, cx + s[0] * D, s[1] * D, cz + s[2] * D, cx, 0, cz, 0, 1, 0);
  // 텍셀 단위로 맞춰 그림자가 일렁이지 않게
  const tex = (rad * 2) / R.shadow.size;
  _lv[12] = Math.round(_lv[12] / tex) * tex; _lv[13] = Math.round(_lv[13] / tex) * tex;
  M4.ortho(_lp, -rad, rad, -rad, rad, D - 1500, D + 1500);
  M4.mul(R.lightVP, _lp, _lv);
  extractPlanes(R.lightVP, R.lplanes);
}
function renderScene(dt) {
  const q = R.q, P_ = R.prog;
  GLS.draws = 0; GLS.tris = 0;
  if (G.fogOn) R.fowT = 2.5; else R.fowT = Math.max(0, (R.fowT || 0) - dt);     // 안개가 꺼지면 서서히 걷힌다
  R.fowOn = R.fowT > 0;
  if (R.fowOn) updateFogTex(dt, false);
  // 분위기: 처음 화면은 안개가 짙고 낮게 깔린다
  R.fogCol = R.cinematic ? [0.36, 0.25, 0.185] : [0.3, 0.215, 0.165];
  R.fogP = R.cinematic ? [520, 0.00042] : [1500, 0.00033];

  FX.decN = 0;
  collect(dt);
  sceneProjectiles();
  sceneUi();
  fxUpdate(dt, cam.pos[0], cam.pos[1], cam.pos[2], cam.fwd[0], cam.fwd[1], cam.fwd[2]);
  // 배치 미리보기 건물: 홀로그램으로
  if (R.ghost && R.instN < MAX_INST) {
    const I = R.inst, o = R.instN * 16, c = R.ghost.ok ? [0.3, 0.9, 0.55] : [1, 0.3, 0.2];
    I[o] = R.ghost.x; I[o + 1] = 0; I[o + 2] = R.ghost.y; I[o + 3] = 0; I[o + 4] = -Math.PI / 2; I[o + 5] = 0; I[o + 6] = 0; I[o + 7] = 0;
    I[o + 8] = c[0]; I[o + 9] = c[1]; I[o + 10] = c[2]; I[o + 11] = 0.001; I[o + 12] = 1; I[o + 13] = 0; I[o + 14] = 0; I[o + 15] = 1;
    R.batches.push({ model: Models[R.ghost.type], start: R.instN, count: 1, ghost: true });
    R.instN++;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, R.instBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, R.inst, 0, R.instN * 16);
  gl.bindBuffer(gl.ARRAY_BUFFER, R.partGeo.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, FX.inst, 0, FX.instN * 16);
  gl.bindBuffer(gl.ARRAY_BUFFER, R.decalGeo.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, FX.dec, 0, FX.decN * 12);

  gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, R.fowTex.t);
  gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, Terrain.noiseTex.t);
  gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, null);

  // ---- 그림자 패스 ----
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND);
  if (q.shadow) {
    setupShadow();
    gl.bindFramebuffer(gl.FRAMEBUFFER, R.shadow.f);
    gl.viewport(0, 0, R.shadow.size, R.shadow.size);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2.0, 4.0);
    gl.disable(gl.CULL_FACE);
    setCommon(P_.terrainSh, R.lightVP);
    drawTerrain(R.lplanes);
    setCommon(P_.modelSh, R.lightVP);
    drawModels(P_.modelSh);
    gl.disable(gl.POLYGON_OFFSET_FILL);
  }
  gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, R.shadow.t);

  // ---- 본 패스 ----
  gl.bindFramebuffer(gl.FRAMEBUFFER, R.scene.f);
  gl.viewport(0, 0, R.rw, R.rh);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
  setCommon(P_.terrain);
  gl.uniform2f(U(P_.terrain, 'uWorld'), WORLD_W, WORLD_H);
  drawTerrain(R.planes);
  gl.disable(gl.CULL_FACE);
  setCommon(P_.model);
  gl.uniform1f(U(P_.model, 'uDirect'), 0);
  drawModels(P_.model);
  // 하늘: 가장 먼 깊이에만
  gl.depthMask(false);
  setCommon(P_.sky);
  gl.uniformMatrix4fv(U(P_.sky, 'uInvVP'), false, cam.inv);
  gl.bindVertexArray(R.emptyVao);
  gl.drawArrays(gl.TRIANGLES, 0, 3); GLS.draws++;
  // 물
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  setCommon(P_.water);
  const span = GT * TILE, org = -PAD * TILE;
  gl.uniform4f(U(P_.water, 'uRect'), 0, 0, WORLD_W, WORLD_H);
  gl.uniform1f(U(P_.water, 'uY'), WATER_Y);
  gl.uniform4f(U(P_.water, 'uDepthP'), org, org, 1 / span, 1 / span);
  gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, Terrain.heightTex.t);
  gl.uniform1i(U(P_.water, 'uDepth'), 4);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); GLS.draws++;
  // 데칼
  if (FX.decN) {
    setCommon(P_.decal);
    gl.bindVertexArray(R.decalGeo.vao);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, FX.decN); GLS.draws++;
  }
  // 파티클
  if (FX.instN) {
    setCommon(P_.part);
    gl.uniform3fv(U(P_.part, 'uCamR'), cam.right); gl.uniform3fv(U(P_.part, 'uCamU'), cam.up);
    gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, FX.atlas.t);
    gl.uniform1i(U(P_.part, 'uAtlas'), 4);
    gl.bindVertexArray(R.partGeo.vao);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, FX.instN); GLS.draws++;
  }
  gl.disable(gl.BLEND); gl.depthMask(true); gl.disable(gl.DEPTH_TEST);

  // ---- 후처리 ----
  const dec = 1 / R.enc;
  let src = R.scene.color;
  if (R.bloom.length) {
    let pr = P_.bPre;
    gl.useProgram(pr.p);
    for (let i = 0; i < R.bloom.length; i++) {
      const dst = R.bloom[i];
      if (i === 1) { pr = P_.bDown; gl.useProgram(pr.p); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f); gl.viewport(0, 0, dst.w, dst.h);
      bindTex(0, src); gl.uniform1i(U(pr, 'uTex'), 0);
      gl.uniform2f(U(pr, 'uPx'), 1 / src.w, 1 / src.h);
      if (i === 0) gl.uniform1f(U(pr, 'uDec'), dec);
      drawFS();
      src = dst.color;
    }
    pr = P_.bUp; gl.useProgram(pr.p);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    for (let i = R.bloom.length - 1; i > 0; i--) {
      const dst = R.bloom[i - 1], s = R.bloom[i].color;
      gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f); gl.viewport(0, 0, dst.w, dst.h);
      bindTex(0, s); gl.uniform1i(U(pr, 'uTex'), 0); gl.uniform2f(U(pr, 'uPx'), 0.5 / s.w, 0.5 / s.h);
      drawFS();
    }
    gl.disable(gl.BLEND);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, R.ldr.f); gl.viewport(0, 0, R.rw, R.rh);
  gl.useProgram(P_.comp.p);
  bindTex(0, R.scene.color); gl.uniform1i(U(P_.comp, 'uScene'), 0);
  bindTex(1, R.bloom.length ? R.bloom[0].color : R.scene.color); gl.uniform1i(U(P_.comp, 'uBloom'), 1);
  gl.uniform4f(U(P_.comp, 'uP'), GLS.hdr ? 0.29 : 0.22, 0.95, dec, R.bloom.length ? 1 : 0);
  drawFS();
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, R.bw, R.bh);
  gl.useProgram(P_.final.p);
  bindTex(0, R.ldr.color); gl.uniform1i(U(P_.final, 'uTex'), 0);
  gl.uniform2f(U(P_.final, 'uPx'), 1 / R.rw, 1 / R.rh);
  gl.uniform3f(U(P_.final, 'uP'), q.fxaa, R.time % 100, R.cinematic ? 0.75 : 0.42);
  drawFS();
  R.stats.draws = GLS.draws; R.stats.tris = GLS.tris; R.stats.inst = R.instN; R.stats.parts = FX.instN;
}

/* ---------- 2D 덧그림: 체력 막대, 생산 진행, 떠오르는 숫자, 선택 상자 ---------- */
const _p = [0, 0, 0];
function hpColor(k) { return k > 0.6 ? '#5ad67c' : k > 0.3 ? '#f2c94c' : '#f25c4c'; }
function drawOverlay() {
  const g = ovc;
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.clearRect(0, 0, VW, VH);
  if (UI.screen !== 'game') return;
  const sel = UI.selSet, t = R.time;
  const bar = (x, y, w, h, k, col) => {
    g.fillStyle = 'rgba(6,9,11,0.85)'; g.fillRect(x - w / 2 - 1, y - 1, w + 2, h + 2);
    g.fillStyle = col; g.fillRect(x - w / 2, y, w * clamp(k, 0, 1), h);
  };
  for (const u of G.units) {
    if (u.dead || (u.hp >= u.maxHp && !sel.has(u)) || !isVisible(u)) continue;
    project(u.x, unitAlt(u, t) + (u.def.h || 16) + 7, u.y, _p);
    if (_p[2] <= 0 || _p[0] < -40 || _p[0] > VW + 40 || _p[1] < -20 || _p[1] > VH + 20) continue;
    const w = clamp(u.r * 2.3 * pxPerUnit(_p[2]), 16, 70);
    bar(_p[0], _p[1], w, 3, u.hp / u.maxHp, hpColor(u.hp / u.maxHp));
  }
  for (const b of G.blds) {
    if (b.dead || !isVisible(b)) continue;
    const show = !b.built || b.hp < b.maxHp || sel.has(b), prod = b.built && b.queue.length && b.team === P;
    if (!show && !prod) continue;
    project(b.x, b.def.h + 12, b.y, _p);
    if (_p[2] <= 0 || _p[0] < -80 || _p[0] > VW + 80 || _p[1] < -30 || _p[1] > VH + 30) continue;
    const w = clamp(b.size * TILE * 0.7 * pxPerUnit(_p[2]), 30, 150);
    if (show) bar(_p[0], _p[1], w, 4, b.hp / b.maxHp, hpColor(b.hp / b.maxHp));
    if (!b.built) bar(_p[0], _p[1] + 7, w, 3, b.progress, '#7fd4ff');
    else if (prod) bar(_p[0], _p[1] + 7, w, 3, b.queue[0].t / b.queue[0].total, '#ffb37a');
  }
  g.font = '600 13px "IBM Plex Sans KR", sans-serif'; g.textAlign = 'center';
  for (const f of G.fx) {
    if (f.kind !== 'txt') continue;
    const k = f.t / f.life;
    project(f.x, (f.h || 20) + k * 26, f.y, _p);
    if (_p[2] <= 0) continue;
    g.fillStyle = `rgba(4,8,10,${0.7 * (1 - k)})`; g.fillText(f.text, _p[0] + 1, _p[1] + 1);
    g.fillStyle = `rgba(120,245,195,${1 - k})`; g.fillText(f.text, _p[0], _p[1]);
  }
  const dr = UI.drag;
  if (dr && dr.moved) {
    const x = Math.min(dr.x0, dr.x1), y = Math.min(dr.y0, dr.y1), w = Math.abs(dr.x1 - dr.x0), h = Math.abs(dr.y1 - dr.y0);
    g.fillStyle = 'rgba(125,255,180,0.07)'; g.fillRect(x, y, w, h);
    g.strokeStyle = 'rgba(125,255,180,0.95)'; g.lineWidth = 1; g.strokeRect(x + 0.5, y + 0.5, w, h);
    g.strokeStyle = 'rgba(125,255,180,0.35)'; g.lineWidth = 4; g.strokeRect(x + 0.5, y + 0.5, w, h);
  }
  const pt = R.portrait;
  if (pt) g.clearRect(pt.x - 1, pt.y - 1, pt.w + 2, pt.h + 2);
}

/* ---------- 모델 하나만 따로 그리기 (버튼 아이콘, 초상 창) ---------- */
const _iv = M4.create(), _ip = M4.create(), _ivp = M4.create();
// o: { key, yaw, aim, team, aspect, time, phase, move, build, hp, scale, carry, flash }
function drawSolo(o) {
  const m = Models[o.key], isB = !!BUILDINGS[o.key] || o.key === 'ore';
  const asp = o.aspect || 1, fov = 0.38;
  const ext = Math.max(m.radius * (isB ? 1.22 : 1.2), m.height * (isB ? 0.85 : 0.86)), d = ext / Math.tan(fov / 2) / Math.min(1, asp);
  const el = isB ? 0.62 : 0.5, cy = m.height * (isB ? 0.36 : 0.45), ey = cy + Math.sin(el) * d, ez = Math.cos(el) * d;
  const pr = R.prog.model, I = R.inst, s = (MAX_INST - 1) * 16, c = TEAM_RGB[o.team] || [1, 1, 1];
  M4.lookAt(_iv, 0, ey, ez, 0, cy, 0, 0, 1, 0);
  M4.perspective(_ip, fov, asp, d * 0.2, d * 4);
  M4.mul(_ivp, _ip, _iv);
  gl.useProgram(pr.p);
  gl.uniformMatrix4fv(U(pr, 'uVP'), false, _ivp);
  gl.uniform3f(U(pr, 'uCamPos'), 0, ey, ez);
  gl.uniform1f(U(pr, 'uTime'), o.time || 0);
  gl.uniform3fv(U(pr, 'uSunDir'), R.sun);
  gl.uniform3f(U(pr, 'uSunCol'), 2.5, 2.25, 1.95); gl.uniform3f(U(pr, 'uSkyCol'), 0.42, 0.5, 0.66); gl.uniform3f(U(pr, 'uGndCol'), 0.26, 0.2, 0.16);
  gl.uniform3f(U(pr, 'uFogCol'), 0, 0, 0); gl.uniform2f(U(pr, 'uFogP'), 1e9, 0); gl.uniform1f(U(pr, 'uEnc'), 1);
  gl.uniform2f(U(pr, 'uShadowP'), 0, 1); gl.uniform1i(U(pr, 'uShadow'), 5); gl.uniform1i(U(pr, 'uFow'), 6); gl.uniform3f(U(pr, 'uFowP'), 0, 0, 0); gl.uniform1i(U(pr, 'uNoise'), 7);
  gl.uniform1f(U(pr, 'uDirect'), 1);
  gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, R.shadow.t);
  gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, R.fowTex.t);
  gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, Terrain.noiseTex.t);
  I[s] = 0; I[s + 1] = 0; I[s + 2] = 0; I[s + 3] = o.yaw; I[s + 4] = o.aim === undefined ? o.yaw : o.aim; I[s + 5] = o.phase || 0; I[s + 6] = o.move || 0; I[s + 7] = o.flash || 0;
  I[s + 8] = c[0]; I[s + 9] = c[1]; I[s + 10] = c[2]; I[s + 11] = o.build === undefined ? 1 : o.build;
  I[s + 12] = o.scale || 1; I[s + 13] = 0; I[s + 14] = o.carry || 0; I[s + 15] = o.hp === undefined ? 1 : o.hp;
  gl.bindBuffer(gl.ARRAY_BUFFER, R.instBuf); gl.bufferSubData(gl.ARRAY_BUFFER, s * 4, I, s, 16);
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
  R.batches.length = 0; R.batches.push({ model: m, start: MAX_INST - 1, count: 1 });
  drawModels(pr);
  R.batches.length = 0;
  gl.disable(gl.DEPTH_TEST);
}
// 모델을 투명 배경 그림으로 굽는다 → 캔버스
function bakeModel(key, size, team) {
  if (!R.iconFbo || R.iconFbo.w !== size) { freeFBO(R.iconFbo); R.iconFbo = mkFBO(mkTex(size, size), true); }
  const out = document.createElement('canvas');
  out.width = out.height = size;
  const g = out.getContext('2d'), px = new Uint8Array(size * size * 4), img = g.createImageData(size, size);
  const isB = !!BUILDINGS[key] || key === 'ore';
  gl.bindFramebuffer(gl.FRAMEBUFFER, R.iconFbo.f); gl.viewport(0, 0, size, size);
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  drawSolo({ key, yaw: isB ? 0 : 0.75, aim: isB ? (key === 'turret' ? 0.9 : 0) : 0.75, team: team || 0, time: 1.2 });
  gl.readPixels(0, 0, size, size, gl.RGBA, gl.UNSIGNED_BYTE, px);
  for (let y = 0; y < size; y++) img.data.set(px.subarray((size - 1 - y) * size * 4, (size - y) * size * 4), y * size * 4);
  g.putImageData(img, 0, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return out;
}
// 초상 창: HUD에 뚫어 둔 창 뒤에, 선택한 개체를 천천히 돌려 가며 그린다
function drawPortrait() {
  const pt = R.portrait;
  if (!pt || pt.w < 8 || UI.screen !== 'game') return;
  const x = Math.round(pt.x * GDPR), w = Math.round(pt.w * GDPR), h = Math.round(pt.h * GDPR), y = R.bh - Math.round(pt.y * GDPR) - h;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(x, y, w, h); gl.enable(gl.SCISSOR_TEST); gl.scissor(x, y, w, h);
  gl.clearColor(0.016, 0.028, 0.038, 1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  const e = pt.ent;
  if (e && !e.dead) {
    const yaw = R.time * 0.42 + 0.7;
    if (e.kind === 'unit') drawSolo({ key: e.type, yaw, aim: yaw + angDiff(e.ang, e.aim), team: e.team, aspect: w / h, time: R.time, phase: e.anim * (WALK[e.type] || 0), move: e.moving ? 1 : 0, hp: e.hp / e.maxHp, carry: e.carry > 0 ? 1 : 0, flash: clamp(e.flash / 0.09, 0, 1) });
    else if (e.kind === 'bld') drawSolo({ key: e.type, yaw, aim: yaw + e.aim, team: e.team, aspect: w / h, time: R.time, phase: (e.id * 1.7) % TAU, move: e.built && e.queue.length ? 1 : 0, build: e.built ? 1 : Math.max(0.03, e.progress), hp: e.built ? e.hp / e.maxHp : 1, flash: clamp(e.flash / 0.09, 0, 1) });
    else drawSolo({ key: 'ore', yaw, team: -1, aspect: w / h, time: R.time, scale: 0.5 + 0.5 * (e.amount / e.max) });
  }
  gl.disable(gl.SCISSOR_TEST);
}

/* ---------- 미니맵 ---------- */
const miniCv = document.getElementById('mini'), miniCtx = miniCv.getContext('2d');
const fogMini = document.createElement('canvas'); fogMini.width = MAP_W; fogMini.height = MAP_H;
const fogMiniCtx = fogMini.getContext('2d'), fogMiniImg = fogMiniCtx.createImageData(MAP_W, MAP_H);
for (let i = 0; i < NCELL; i++) { fogMiniImg.data[i * 4] = 4; fogMiniImg.data[i * 4 + 1] = 7; fogMiniImg.data[i * 4 + 2] = 10; }
let miniSize = 0;
const _mg = [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }];
function renderMini() {
  const css = miniCv.clientWidth || 216;
  if (miniSize !== css) { miniSize = css; miniCv.width = miniCv.height = Math.round(css * DPR); }
  const g = miniCtx, S = miniCv.width, k = S / WORLD_W;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.imageSmoothingEnabled = true;
  g.drawImage(Terrain.relief, 0, 0, S, S);
  for (const o of G.ores) if (isVisible(o)) { g.fillStyle = '#58e6b0'; g.fillRect(o.x * k - 1.2 * DPR, o.y * k - 1.2 * DPR, 2.4 * DPR, 2.4 * DPR); }
  for (const v of G.vents) if (!G.fogOn || G.exp[cellIdx(v.x, v.y)]) { g.fillStyle = '#ffb347'; g.fillRect(v.x * k - 1.5 * DPR, v.y * k - 1.5 * DPR, 3 * DPR, 3 * DPR); }
  if (G.fogOn) {
    for (let i = 0; i < NCELL; i++) fogMiniImg.data[i * 4 + 3] = fogA[i] * 245;
    fogMiniCtx.putImageData(fogMiniImg, 0, 0);
    g.drawImage(fogMini, 0, 0, S, S);
  }
  for (const b of G.blds) {
    if (b.dead || !isVisible(b)) continue;
    const w = Math.max(3 * DPR, b.size * TILE * k);
    g.fillStyle = b.team === P ? '#5fc0ff' : '#ff5b3c'; g.fillRect(b.x * k - w / 2, b.y * k - w / 2, w, w);
  }
  for (const u of G.units) {
    if (u.dead || !isVisible(u)) continue;
    const w = (u.r > 12 ? 3 : 2.2) * DPR;
    g.fillStyle = UI.selSet.has(u) ? '#ffffff' : u.team === P ? '#9ad8ff' : '#ff8a70'; g.fillRect(u.x * k - w / 2, u.y * k - w / 2, w, w);
  }
  for (const p of UI.pings) {
    const q = (p.t % 0.9) / 0.9;
    g.strokeStyle = `rgba(${p.kind === 'bad' ? '255,90,60' : '255,210,74'},${1 - q})`; g.lineWidth = 2 * DPR;
    g.beginPath(); g.arc(p.x * k, p.y * k, (3 + q * 13) * DPR, 0, TAU); g.stroke();
  }
  // 카메라가 보는 범위 (사다리꼴)
  const c = [[0, 0], [VW, 0], [VW, VH], [0, VH]];
  g.beginPath();
  for (let i = 0; i < 4; i++) {
    const p = groundAt(c[i][0], c[i][1], _mg[i]);
    const x = p ? p.x : cam.x, y = p ? p.y : cam.y - 3000;
    if (i === 0) g.moveTo(x * k, y * k); else g.lineTo(x * k, y * k);
  }
  g.closePath();
  g.strokeStyle = 'rgba(255,255,255,0.92)'; g.lineWidth = Math.max(1, DPR * 1.2); g.stroke();
}

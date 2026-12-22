'use strict';
/* ============ render.js — 3D 장면 렌더러 ============ */
// 한 프레임: 그림자 맵 → 깊이만 먼저 → 화면 공간 그늘 → 본 그림(다중 표본) → 물 → 바닥 데칼 → 연기·불꽃 → 번짐·톤 곡선·마감

const cv = document.getElementById('view');
const ov = document.getElementById('ov'), ovc = ov.getContext('2d');
let VW = 1, VH = 1, DPR = 1, GDPR = 1;      // DPR: 2D 캔버스용, GDPR: WebGL 캔버스용 (픽셀 수 상한 적용)

const MAX_INST = 1400, INST_F = 20;
const QUALITY = {
  low:    { maxPx: 0.9e6, shadow: 0,    ao: 0, ms: 0, bloom: 0, fxaa: 1, lights: 4,  lod: 0.6, parts: 0.55, label: '낮음' },
  medium: { maxPx: 1.6e6, shadow: 2048, ao: 1, ms: 0, bloom: 4, fxaa: 1, lights: 8,  lod: 0.8, parts: 0.8,  label: '중간' },
  high:   { maxPx: 2.6e6, shadow: 4096, ao: 1, ms: 4, bloom: 5, fxaa: 1, lights: 12, lod: 1,   parts: 1.0,  label: '높음' },
};
// 자동 품질이 내려가는 순서: [품질, 해상도 배율]
const LADDER = [['high', 1], ['high', 0.8], ['medium', 1], ['medium', 0.8], ['low', 1], ['low', 0.75]];
const R = {
  ok: false, auto: true, step: 0, qName: 'high', q: QUALITY.high, scaleMul: 1,
  bw: 1, bh: 1, rw: 1, rh: 1, time: 0,
  inst: new Float32Array(MAX_INST * INST_F), batches: [], prog: {},
  planes: new Float32Array(24), lplanes: new Float32Array(24),
  lightVP: M4.create(), shTex: 1, stats: { draws: 0, tris: 0, inst: 0, parts: 0, fps: 0, ms: 0 },
  sun: (() => { const l = Math.hypot(-0.74, 0.47, 0.36); return [-0.74 / l, 0.47 / l, 0.36 / l]; })(),      // 낮게 뜬 해: 그림자가 오른쪽으로 길게 눕는다
  sunCol: [3.55, 2.86, 2.12], skyCol: [0.28, 0.335, 0.43], gndCol: [0.17, 0.108, 0.072], exposure: 1.2,
  lc: [], lp: new Float32Array(MAX_LIGHTS * 4), lcol: new Float32Array(MAX_LIGHTS * 3), ln: 0,                 // 점광원 후보와 이번 프레임에 쓸 것
  wearQ: new Float32Array(512 * 8), wearN: 0, wearT: 0,
  cinematic: false,
};

/* ---------- 카메라 ---------- */
// (x, y)는 시뮬레이션 좌표의 주시점, dist는 거리. g* 는 목표값이고 실제 값이 부드럽게 따라간다
const cam = {
  x: 0, y: 0, dist: 1050, yaw: 0, pitch: 0.95, gx: 0, gy: 0, gdist: 1050, fov: (30 * Math.PI) / 180, th: 0,
  view: M4.create(), proj: M4.create(), vp: M4.create(), inv: M4.create(),
  pos: [0, 0, 0], right: [1, 0, 0], up: [0, 1, 0], fwd: [0, 0, -1], shake: [0, 0],
};
const DIST_MIN = 430, DIST_MAX = 1750, CAM_NEAR = 40, CAM_FAR = 15000;
const pitchFor = (d) => lerp(0.7, 1.01, sstep(430, 1250, d));       // 가까이 당기면 카메라가 눕는다
function camUpdateMatrices() {
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  const ex = cam.x + Math.sin(cam.yaw) * cp * cam.dist + cam.shake[0], ey = sp * cam.dist, ez = cam.y + Math.cos(cam.yaw) * cp * cam.dist + cam.shake[1];
  M4.lookAt(cam.view, ex, ey, ez, cam.x + cam.shake[0], cam.th, cam.y + cam.shake[1], 0, 1, 0);
  M4.perspective(cam.proj, cam.fov, VW / VH, CAM_NEAR, CAM_FAR);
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
// 화면 좌표 → 지면의 시뮬레이션 좌표. 지평선 위를 가리키면 null. flat이면 y = 0 평면으로만 계산한다
function groundAt(sx, sy, out, flat) {
  const nx = (sx / VW) * 2 - 1, ny = 1 - (sy / VH) * 2;
  M4.xform(cam.inv, nx, ny, 1, _v4);
  const fx = _v4[0] / _v4[3], fy = _v4[1] / _v4[3], fz = _v4[2] / _v4[3];
  const dx = fx - cam.pos[0], dy = fy - cam.pos[1], dz = fz - cam.pos[2];
  if (dy > -1e-4) return null;
  let t = -cam.pos[1] / dy;
  out = out || _g;
  // 땅의 완만한 굴곡만큼 되짚는다 (절벽 높이는 따라가지 않는다)
  if (!flat && Terrain.h) for (let k = 0; k < 3; k++) t = (clamp(terrainH(cam.pos[0] + dx * t, cam.pos[2] + dz * t), -9, 12) - cam.pos[1]) / dy;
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
const PROGS = () => ({
  terrain: [SH.terrainV, SH.terrainF], terrainD: [SH.terrainV, SH.depthF], rock: [SH.rockV, SH.rockF], rockD: [SH.rockV, SH.depthF],
  model: [SH.modelV, SH.modelF], modelD: [SH.modelV, SH.modelShadowF], sky: [SH.skyV, SH.skyF], water: [SH.waterV, SH.waterF], decal: [SH.decalV, SH.decalF], part: [SH.partV, SH.partF],
  wear: [SH.wearV, SH.wearF], flat: [FS_VERT, SH.flat], copy: [FS_VERT, SH.copy], ssao: [FS_VERT, SH.ssao], aoBlur: [FS_VERT, SH.aoBlur],
  bPre: [FS_VERT, SH.bloomPre], bDown: [FS_VERT, SH.bloomDown], bUp: [FS_VERT, SH.bloomUp], comp: [FS_VERT, SH.composite], final: [FS_VERT, SH.final],
});
// 무거운 준비를 잘게 나눠 진행한다. step(0~1)을 부르고 다음 화면까지 기다리므로 준비 막대가 실제 진행을 보여 준다
async function initRenderer(step) {
  if (!glCreate(cv)) return false;
  if (!GLS.cbf) throw new Error('이 그래픽 장치는 실수형 화면 버퍼(EXT_color_buffer_float)를 지원하지 않습니다. 최신 Chrome, Edge에서 하드웨어 가속을 켠 뒤 다시 열어 주세요.');
  const defs = PROGS();
  for (const k in defs) startProgram(...defs[k]);
  startTextures();
  for (const f of [SH.atlas, TER.height, TER.normal, TER.down]) startProgram(FS_VERT, f);
  startProgram(AO_SH.dV, AO_SH.dF); startProgram(AO_SH.pV, AO_SH.pF);
  const all = [..._started.values()];
  for (let n = 0; n < all.length;) { n = all.filter(programReady).length; await step(0.02 + 0.58 * n / all.length); }
  const P_ = R.prog;
  for (const key in defs) {
    const pr = P_[key] = mkProgram(...defs[key], key);
    gl.useProgram(pr.p);
    for (const k in UNITS_TX) { const l = gl.getUniformLocation(pr.p, k); if (l) gl.uniform1i(l, UNITS_TX[k]); }
  }
  await step(0.62);
  [Tex.gA, Tex.gB] = genArrays(1024, GROUND_LAYERS, TX.groundH, TX.groundF, 'ground'); await step(0.68);
  [Tex.mA, Tex.mB] = genArrays(512, MAT_LAYERS, TX.matH, TX.matF, 'material'); await step(0.72);
  buildEnv(R.sun); buildNoiseTex(); buildAtlas(); await step(0.75);
  let mk = 0; const mn = Object.keys(MODEL_DEFS).length;
  for (const _ of buildModels()) await step(0.75 + 0.17 * ++mk / mn);
  R.instBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, R.instBuf); gl.bufferData(gl.ARRAY_BUFFER, R.inst.byteLength, gl.DYNAMIC_DRAW);
  // 파티클, 데칼, 자국: 인스턴스 속성만 있는 VAO
  const instVao = (floats, n) => {
    const vao = gl.createVertexArray(), buf = gl.createBuffer();
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, floats.byteLength, gl.DYNAMIC_DRAW);
    for (let l = 0; l < n; l++) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, n * 16, l * 16); gl.vertexAttribDivisor(l, 1); }
    gl.bindVertexArray(null);
    return { vao, buf };
  };
  R.partGeo = instVao(FX.inst, 4);
  R.decalGeo = instVao(FX.dec, 3);
  R.wearGeo = instVao(R.wearQ, 2);
  R.emptyVao = gl.createVertexArray();
  R.wear = mkFBO(mkTex(2048, 2048, { internal: gl.RG8, format: gl.RG }), false);
  R.white = mkTex(1, 1, { data: new Uint8Array([255, 255, 255, 255]) });
  // 전장의 안개 텍스처
  R.fowData = new Uint8Array(NCELL);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  R.fowTex = mkTex(MAP_W, MAP_H, { internal: gl.R8, format: gl.RED, type: gl.UNSIGNED_BYTE, data: R.fowData });
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
  R.solo = null;
  R.ok = true;
  return true;
}
function mkShadow(size) {
  if (R.shadow) { if (R.shadow.size === size) return; gl.deleteFramebuffer(R.shadow.f); gl.deleteTexture(R.shadow.t); }
  const t = mkDepthTex(size, size, true);
  R.shadow = { f: mkDepthFBO(t), t: t.t, size };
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
  const s = Math.min(1, Math.sqrt(R.q.maxPx / (R.bw * R.bh))) * R.scaleMul, q = R.q;
  R.rw = Math.max(2, Math.round((R.bw * s) / 2) * 2); R.rh = Math.max(2, Math.round((R.bh * s) / 2) * 2);
  for (const k of ['scene', 'copy', 'ldr', 'ms', 'aoA', 'aoB']) { freeFBO(R[k]); R[k] = null; }
  if (R.sceneD) gl.deleteFramebuffer(R.sceneD.f);
  if (R.depth) { gl.deleteFramebuffer(R.pre); gl.deleteTexture(R.depth.t); }
  if (R.bloom) R.bloom.forEach(freeFBO);
  R.depth = mkDepthTex(R.rw, R.rh, false); R.pre = mkDepthFBO(R.depth);
  R.scene = mkFBO(mkTex(R.rw, R.rh, HDR_TEX()), false);
  R.sceneD = mkFBO(R.scene.color, R.depth);                    // 같은 색 버퍼에 깊이까지 붙인 것 (다중 표본을 안 쓸 때)
  R.copy = mkFBO(mkTex(R.rw, R.rh, HDR_TEX()), false);
  if (q.ms && GLS.maxSamples >= 2) R.ms = mkMSFBO(R.rw, R.rh, Math.min(q.ms, GLS.maxSamples));
  if (q.ao) { R.aoA = mkFBO(mkTex(R.rw >> 1, R.rh >> 1, HDR_TEX()), false); R.aoB = mkFBO(mkTex(R.rw >> 1, R.rh >> 1, HDR_TEX()), false); }
  R.ldr = mkFBO(mkTex(R.rw, R.rh), false);
  R.bloom = [];
  let w = R.rw >> 1, h = R.rh >> 1;
  for (let i = 0; i < q.bloom && w >= 4 && h >= 4; i++, w >>= 1, h >>= 1) R.bloom.push(mkFBO(mkTex(w, h, HDR_TEX()), false));
}
// 새 지도를 받았을 때
function resetView() {
  buildTerrain();
  fxReset();
  R.wearN = 0; R.lc.length = 0;
  gl.bindFramebuffer(gl.FRAMEBUFFER, R.wear.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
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
// 땅에 남기는 자국: 궤도·바퀴 [좌우 간격, 반폭], 발 [좌우 간격, 반지름, 보폭]
const TREAD = { worker: [6.3, 1.9], javelin: [8.1, 1.5], thunder: [8.8, 2.4] }, FOOT = { stinger: [3.9, 2.2, 8], brawler: [5.6, 3.6, 9], titan: [11, 6, 17] };
// 포구 자리 [앞, 위, 좌우...] — 모델의 포신 끝과 맞춘다
const MUZ = { stinger: [14.6, 15.6, 7.1], javelin: [5, 17, -4.4, 4.4], thunder: [30, 23.4, 0], wasp: [11.4, -1.7, -3, 3], titan: [24.6, 28, -17.4, 17.4], turret: [28.4, 22.8, -5.4, 5.4] };
const _buckets = {};
// 유닛이 서 있는 높이(월드). 공중 유닛은 절벽 위를 지날 때 더 높이 난다
function unitAlt(u, t) {
  if (!u.air) return terrainH(u.x, u.y);
  return (u._alt === undefined ? AIR_H : u._alt) + Math.sin(t * 2.2 + u.bob) * 2.5;
}
function bldY(b) {                                       // 기초가 덮는 땅에서 가장 높은 곳에 바닥을 맞춘다
  if (b._y !== undefined) return b._y;
  let m = -1e9; const S = (b.size * TILE) / 2 - 4;
  for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) m = Math.max(m, terrainH(b.x + (i * S) / 2, b.y + (j * S) / 2));
  hideRocks(b.x, b.y, S + 8); stampWear(b.x, b.y, S * 1.45, S * 1.45, 0, 0.5, 1, 0);
  return (b._y = m - 1.2);
}
function hideRocks(x, z, r) { for (const c of Terrain.chunks) { if (c.minX - r > x || c.maxX + r < x || c.minZ - r > z || c.maxZ + r < z) continue; for (const k of c.rocks) if (Math.abs(k.x - x) < r + k.s && Math.abs(k.z - z) < r + k.s) k.hide = true; } }
function stampWear(x, z, hw, hl, ang, k, type, ch) { if (R.wearN >= 512) return; const o = R.wearN++ * 8, q = R.wearQ; q[o] = x; q[o + 1] = z; q[o + 2] = hw; q[o + 3] = hl; q[o + 4] = ang; q[o + 5] = k; q[o + 6] = type; q[o + 7] = ch; }
// 점광원 후보. 화면 밖이면 버린다
function light(x, y, z, rad, r, g, b) { if (sphereVisible(R.planes, x, y, z, rad)) R.lc.push({ x, y, z, rad, r, g, b, w: (r + g + b) * rad * rad / (1 + 0.000004 * ((x - cam.x) * (x - cam.x) + (z - cam.y) * (z - cam.y))) }); }
function packLights() {
  const l = R.lc; if (l.length > R.q.lights) l.sort((a, b) => b.w - a.w);
  R.ln = Math.min(l.length, R.q.lights);
  for (let i = 0; i < R.ln; i++) { const q = l[i]; R.lp.set([q.x, q.y, q.z, q.rad], i * 4); R.lcol.set([q.r, q.g, q.b], i * 3); }
  l.length = 0;
}
// 이동 거리, 기울기, 땅 자국처럼 보이는 것에만 쓰는 값. 시뮬레이션 값은 건드리지 않는다
function trackUnit(u, dt) {
  if (u._px === undefined) { u._px = u.x; u._pz = u.y; u._d = 0; u._ds = 0; u._tx = u._tz = 0; u._pa = u.ang; u._ft = 1; if (u.air) u._alt = Math.max(AIR_H, terrainH(u.x, u.y) + 26); }
  const dx = u.x - u._px, dz = u.y - u._pz, d = Math.hypot(dx, dz), k = Math.min(1, dt * 7);
  u._px = u.x; u._pz = u.y;
  if (d < 40) { u._d = (u._d + d) % 5000; u._ds += d; }
  let tx, tz;
  if (u.air) {
    const c = Math.cos(u.ang), s = Math.sin(u.ang), w = dt > 0 ? clamp(angDiff(u._pa, u.ang) / dt, -3, 3) * 0.13 : 0, f = dt > 0 ? clamp(d / dt / 150, 0, 1) * 0.10 : 0;
    tx = -s * w + c * f; tz = c * w + s * f; u._pa = u.ang;
    const ah = c * 60, bh = s * 60, want = Math.max(AIR_H, terrainH(u.x, u.y) + 26, terrainH(u.x + ah, u.y + bh) + 22); u._alt += (want - u._alt) * Math.min(1, dt * 3.5);
  } else {
    const r = Math.max(7, u.r * 0.8), q = WALK[u.type] ? 0.35 : 1;
    tx = ((terrainH(u.x - r, u.y) - terrainH(u.x + r, u.y)) / (2 * r)) * q; tz = ((terrainH(u.x, u.y - r) - terrainH(u.x, u.y + r)) / (2 * r)) * q;
    const c = Math.cos(u.ang), s = Math.sin(u.ang), T = TREAD[u.type], F = FOOT[u.type];
    if (T && u._ds > 5) { u._ds = 0; for (const o of [-1, 1]) stampWear(u.x - s * o * T[0], u.y + c * o * T[0], T[1], 3.2, u.ang, 0.34, 0, 0); }
    else if (F && u._ds > F[2]) { u._ds = 0; u._ft = -u._ft; stampWear(u.x - s * u._ft * F[0], u.y + c * u._ft * F[0], F[1], F[1], 0, 0.36, 1, 0); }
  }
  u._tx += (clamp(tx, -0.7, 0.7) - u._tx) * k; u._tz += (clamp(tz, -0.7, 0.7) - u._tz) * k;
}
function collect(dt) {
  const I = R.inst, t = R.time, pl = R.planes;
  let n = 0;
  R.batches.length = 0;
  const add = (model, start) => { if (n > start) R.batches.push({ model, start, count: n - start }); };
  // 인스턴스 한 칸: 위치·방향 / 조준·위상·움직임·반동 / 팀색·건설 / 크기·섬광·광석·체력 / 기울기·난수·이동 거리
  const put = (x, y, z, yaw, aim, ph, mv, rec, c, prog, scl, fl, car, hp, tx, tz, rn, dist) => {
    const o = n++ * INST_F;
    I[o] = x; I[o + 1] = y; I[o + 2] = z; I[o + 3] = yaw; I[o + 4] = aim; I[o + 5] = ph; I[o + 6] = mv; I[o + 7] = rec;
    I[o + 8] = c[0]; I[o + 9] = c[1]; I[o + 10] = c[2]; I[o + 11] = prog; I[o + 12] = scl; I[o + 13] = fl; I[o + 14] = car; I[o + 15] = hp;
    I[o + 16] = tx; I[o + 17] = tz; I[o + 18] = rn; I[o + 19] = dist;
  };
  R.put = put;
  for (const k of UNIT_KEYS) (_buckets[k] || (_buckets[k] = [])).length = 0;
  for (const k of BLD_KEYS) (_buckets[k] || (_buckets[k] = [])).length = 0;
  for (const u of G.units) { if (u.dead) continue; trackUnit(u, dt); if (isVisible(u) && sphereVisible(pl, u.x, u.air ? u._alt : 10, u.y, 190)) _buckets[u.type].push(u); }
  for (const b of G.blds) if (!b.dead && isVisible(b) && sphereVisible(pl, b.x, 30, b.y, 260)) _buckets[b.type].push(b);

  for (const k of UNIT_KEYS) {
    const start = n, wf = WALK[k] || 0;
    for (const u of _buckets[k]) {
      if (n >= MAX_INST - 2) break;
      const alt = unitAlt(u, t);
      u._mv = (u._mv || 0) + ((u.moving ? 1 : 0) - (u._mv || 0)) * Math.min(1, dt * 9);                       // 걷기 시작과 멈춤을 부드럽게
      put(u.x, alt, u.y, u.ang, u.aim, u.anim * wf, u._mv, clamp(u.flash / 0.09, 0, 1), TEAM_RGB[u.team], 1, 1, clamp(1 - (G.time - u.hitT) / 0.12, 0, 1) * 0.16, u.carry > 0 ? 1 : 0, u.hp / u.maxHp, u._tx, u._tz, (u.id * 0.37) % 1, u._d);
      sceneFxUnit(u, alt, dt);
      if (!R.q.shadow) castBlob(u.x, u.y, u.r * 1.05, u.air ? 6 : u.r * 2.2, u.air ? alt - terrainH(u.x, u.y) : 0);
    }
    add(Models[k], start);
  }
  for (const k of BLD_KEYS) {
    const start = n;
    for (const b of _buckets[k]) {
      if (n >= MAX_INST - 2) break;
      put(b.x, bldY(b), b.y, 0, b.aim, (b.id * 1.7) % TAU, b.built && (b.queue.length > 0 || k === 'reactor' || k === 'skydock') ? 1 : 0, clamp(b.flash / 0.09, 0, 1), TEAM_RGB[b.team], b.built ? 1 : Math.max(0.03, b.progress), 1, clamp(1 - (G.time - b.hitT) / 0.12, 0, 1) * 0.3, 0, b.built ? b.hp / b.maxHp : 1, 0, 0, (b.id * 0.37) % 1, 0);
      sceneFxBuilding(b, dt);
      if (!R.q.shadow) castBlob(b.x, b.y, b.size * TILE * 0.52, b.def.h * (b.built ? 0.8 : b.progress * 0.8), 0);
    }
    add(Models[k], start);
  }
  // 광맥
  const W1 = [1, 1, 1];
  let start = n;
  for (const e of G.ores) {
    if (e.dead || n >= MAX_INST - 2 || !isVisible(e) || !sphereVisible(pl, e.x, 6, e.y, 60)) continue;
    if (e._y === undefined) { e._y = terrainH(e.x, e.y) - 0.6; hideRocks(e.x, e.y, 13); }
    put(e.x, e._y, e.y, (e.id * 1.31) % TAU, 0, 0, 0, 0, W1, 1, 0.55 + 0.5 * (e.amount / e.max), 0, 0, 1, 0, 0, (e.id * 0.37) % 1, 0);
    if (Math.random() < dt * 0.22) emit(e.x + rnd(-8, 8), e._y + rnd(6, 16), e.y + rnd(-8, 8), 0, rnd(2, 5), 0, rnd(0.4, 0.7), 2.2, 0.4, [2.6, 5, 4, 0.8], [0.8, 2, 1.5, 0], SPR.FLARE, 1);
  }
  add(Models.ore, start);
  // 분출구
  start = n;
  for (const v of G.vents) {
    if (n >= MAX_INST - 2 || v.reactor || !sphereVisible(pl, v.x, 4, v.y, 80)) continue;
    if (G.fogOn && !G.exp[cellIdx(v.x, v.y)]) continue;
    if (v._y === undefined) v._y = terrainH(v.x, v.y);
    put(v.x, v._y, v.y, (v.tx * 0.9) % TAU, 0, 0, 1, 0, W1, 1, 1, 0, 0, 1, 0, 0, (v.tx * 0.37) % 1, 0);
    const y = v._y;
    light(v.x, y + 14, v.y, 95, 2.4 + 0.5 * Math.sin(t * 2.2 + v.tx), 0.85, 0.22);
    if (Math.random() < dt * 7 * FX.q) emit(v.x + rnd(-7, 7), y + 3, v.y + rnd(-7, 7), rnd(-5, 5), rnd(26, 58), rnd(-5, 5), rnd(0.8, 1.6), rnd(0.7, 1.4), 0.3, [9, 3.6, 0.8, 1], [3, 0.5, 0.1, 0], SPR.EMBER, 1, -6, 0.4);
    if (Math.random() < dt * 2.2 * FX.q) emit(v.x + rnd(-5, 5), y + 5, v.y + rnd(-5, 5), rnd(1, 6), rnd(15, 24), rnd(-3, 3), rnd(2.6, 4.2), 8, 34, [0.42, 0.38, 0.35, 0.32], [0.45, 0.42, 0.4, 0], Math.random() < 0.5 ? SPR.SMOKE : SPR.SMOKE2, 0, -2, 0.4, rnd(-0.4, 0.4));
  }
  add(Models.vent, start);
  // 파편
  start = n;
  for (const p of FX.debris) {
    if (n >= MAX_INST - 2) break;
    put(p.x, p.y, p.z, p.ang * 0.6, 0, p.ang, 0, 0, [p.r, p.g, p.b], 1, p.size * Math.min(1, (p.life - p.t) * 2.5), 0, 0, 0.55, 0, 0, 0.5, 0);
  }
  add(Models.cube, start);
  // 배치 미리보기 건물: 홀로그램으로
  if (R.ghost) {
    start = n; const s = (BUILDINGS[R.ghost.type].size * TILE) / 2 - 4; let y = -1e9;
    for (const [i, j] of [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]]) y = Math.max(y, terrainH(R.ghost.x + i * s, R.ghost.y + j * s));
    put(R.ghost.x, y, R.ghost.y, 0, -Math.PI / 2, 0, 0, 0, R.ghost.ok ? [0.3, 0.9, 0.55] : [1, 0.3, 0.2], 0.001, 1, 0, 0, 1, 0, 0, 0, 0);
    add(Models[R.ghost.type], start);
  }
  R.instN = n;
}

// 유닛에 딸린 연출: 포구 섬광, 분사 불꽃, 흙먼지, 손상 연기
function sceneFxUnit(u, alt, dt) {
  const a = u.def.atk, mz = MUZ[u.type];
  if (u.flash > (u._fl || 0) + 0.02 && a && mz) {
    const c = Math.cos(u.aim), s = Math.sin(u.aim), big = u.type === 'thunder' || u.type === 'titan', my = alt + mz[1];
    for (let i = 2; i < mz.length; i++) {
      const mx = u.x + c * mz[0] - s * mz[i], z = u.y + s * mz[0] + c * mz[i];
      muzzle(mx, my, z, c, s, big ? 1.9 : 1);
    }
    FX.lights.push({ x: u.x + c * (mz[0] + 6), y: my + 3, z: u.y + s * (mz[0] + 6), rad: big ? 120 : 62, col: big ? [9, 5.4, 2.4] : [6, 3.8, 1.8], t: 0, life: big ? 0.13 : 0.08 });
    if (big && !u.air) for (let i = 0; i < 2 * FX.q; i++) emit(u.x + c * mz[0] * 0.8 + rnd(-10, 10), terrainH(u.x, u.y) + 2, u.y + s * mz[0] * 0.8 + rnd(-10, 10), c * rnd(10, 40) + rnd(-20, 20), rnd(3, 9), s * rnd(10, 40) + rnd(-20, 20), rnd(0.6, 1.1), 7, 18, DUST0, DUST1, SPR.DUST, 0, 0, 2, rnd(-0.6, 0.6));
  }
  u._fl = u.flash;
  if (u.air) {
    const c = Math.cos(u.ang), s = Math.sin(u.ang), fl = Math.sin(R.time * 47 + u.bob) * 0.5, T = u._mv;
    for (const o of [-4, 4]) { const bx = u.x - c * 13.4 - s * o, bz = u.y - s * 13.4 + c * o; beamNow(bx - c * (7 + 9 * T + fl * 3), alt + 0.2, bz - s * (7 + 9 * T + fl * 3), bx, alt + 0.2, bz, 1.35, 2.2, 3.4, 7.5, 0.9, SPR.STREAK); spriteNow(bx, alt + 0.2, bz, 2.9 + fl * 0.4, 5, 6, 9, 0.6, SPR.GLOW, 1); }
  } else if (u.moving && Math.random() < dt * (TREAD[u.type] ? 7 : 2.4) * FX.q) {
    const c = Math.cos(u.ang), s = Math.sin(u.ang), o = (Math.random() < 0.5 ? -1 : 1) * u.r * 0.55, k = u.r / 14;
    emit(u.x - c * u.r * 0.7 - s * o, alt + 1.5, u.y - s * u.r * 0.7 + c * o, -c * 8 + rnd(-4, 4), rnd(3, 8), -s * 8 + rnd(-4, 4), rnd(0.9, 1.7), 3.4 * k, 12 * k, DUST0, DUST1, SPR.DUST, 0, -1, 1.2, rnd(-0.6, 0.6));
  }
  if (u.hp < u.maxHp * 0.4 && Math.random() < dt * 6 * FX.q) emit(u.x + rnd(-4, 4), alt + (u.def.h || 14) * 0.7, u.y + rnd(-4, 4), rnd(2, 8), rnd(14, 26), rnd(-4, 4), rnd(1.1, 1.9), 4, 15, [0.05, 0.048, 0.046, 0.6], SMOKE1, SPR.SMOKE, 0, -3, 0.8, rnd(-0.6, 0.6));
}
function sceneFxBuilding(b, dt) {
  const t = R.time, y0 = b._y;
  if (!b.built) {
    if (b.working && Math.random() < dt * 9 * FX.q) { const S = b.size * TILE * 0.36, y = y0 + b.progress * b.def.h * 0.9; fxFlashSmall(b.x + rnd(-S, S), y, b.y + rnd(-S, S)); }
    return;
  }
  if (b.type === 'reactor') {
    light(b.x, y0 + 44, b.y, 105, 3 + 0.4 * Math.sin(t * 4 + b.anim), 1.35, 0.42);
    if (Math.random() < dt * 3 * FX.q) emit(b.x + rnd(-6, 6), y0 + 48, b.y + rnd(-6, 6), rnd(2, 8), rnd(18, 30), rnd(-3, 3), rnd(1.8, 3), 9, 34, [0.55, 0.54, 0.52, 0.34], [0.6, 0.58, 0.56, 0], Math.random() < 0.5 ? SPR.SMOKE : SPR.SMOKE2, 0, -2, 0.4, rnd(-0.4, 0.4));
  } else if (b.type === 'foundry') {
    light(b.x - 22, y0 + 12, b.y + 46, 62, 2.6, 1.05, 0.3);
    const on = b.queue.length ? 1 : 0.22;
    if (Math.random() < dt * 6 * on * FX.q) emit(b.x - 24 + rnd(-3, 3), y0 + 80, b.y - 22 + rnd(-3, 3), rnd(3, 9), rnd(18, 28), rnd(-4, 4), rnd(2.6, 4.4), 9, 40, [0.10, 0.095, 0.09, 0.62], [0.26, 0.25, 0.24, 0], SPR.SMOKE2, 0, -3, 0.45, rnd(-0.5, 0.5));
    if (Math.random() < dt * 3.4 * on * FX.q) emit(b.x - 24 + rnd(-2, 2), y0 + 68, b.y + 5 + rnd(-2, 2), rnd(3, 9), rnd(18, 28), rnd(-4, 4), rnd(2.2, 3.4), 7, 28, [0.34, 0.32, 0.30, 0.42], [0.4, 0.38, 0.37, 0], SPR.SMOKE, 0, -3, 0.45, rnd(-0.5, 0.5));
  } else if (b.type === 'turret' && b.flash > (b._fl || 0) + 0.02) {
    const c = Math.cos(b.aim), s = Math.sin(b.aim), mz = MUZ.turret;
    for (const o of [-5.4, 5.4]) muzzle(b.x + c * mz[0] - s * o, y0 + mz[1], b.y + s * mz[0] + c * o, c, s, 1.2);
    FX.lights.push({ x: b.x + c * 34, y: y0 + 25, z: b.y + s * 34, rad: 74, col: [6.4, 4, 1.9], t: 0, life: 0.08 });
  }
  b._fl = b.flash;
  const k = b.hp / b.maxHp;
  if (k < 0.6) {
    const S = b.size * TILE * 0.3, rate = (0.65 - k) * 18 * FX.q, px = b.x + (hash2(b.id, 1, 300) - 0.5) * S * 2, pz = b.y + (hash2(b.id, 2, 300) - 0.5) * S * 2, py = y0 + b.def.h * 0.55;
    light(px, py + 12, pz, 60 + (0.6 - k) * 90, 3.4 + Math.sin(t * 13 + b.id) * 0.7, 1.45, 0.4);
    if (Math.random() < dt * rate) {
      if (Math.random() < 0.6) emit(px + rnd(-6, 6), py, pz + rnd(-6, 6), rnd(-3, 7), rnd(20, 40), rnd(-5, 5), rnd(0.4, 0.75), 6, 13, FIRE0, FIRE1, SPR.FIRE, 1, -12, 1.5, rnd(-1.5, 1.5));
      else emit(px + rnd(-6, 6), py + 8, pz + rnd(-6, 6), rnd(2, 10), rnd(22, 36), rnd(-5, 5), rnd(2.4, 4), 9, 38, SMOKE0, SMOKE1, Math.random() < 0.5 ? SPR.SMOKE : SPR.SMOKE2, 0, -3, 0.5, rnd(-0.5, 0.5));
    }
  }
}
// 그림자 지도를 쓰지 않는 낮음 품질: 해 반대쪽으로 늘인 둥근 그늘로 대신한다
function castBlob(x, z, r, h, up) {
  const s = R.sun, l = Math.hypot(s[0], s[2]), cx = -s[0] / l, cz = -s[2] / l, k = l / s[1], L = h * k, o = up * k + L * 0.5;
  decalNow(0, x + cx * o, z + cz * o, r + L * 0.5, r, 0, 0, 0, up ? 0.4 : 0.62, Math.atan2(cz, cx));
}
// 탄환
function sceneProjectiles() {
  for (const p of G.projs) {
    if (G.fogOn && !G.vis[cellIdx(clamp(p.x, 0, WORLD_W - 1), clamp(p.y, 0, WORLD_H - 1))]) continue;
    if (p._g0 === undefined) p._g0 = terrainH(p.x, p.y);
    const k = clamp(hyp(p.tx - p.x, p.ty - p.y) / p.d0, 0, 1);
    const y = lerp(p.h1 + terrainH(p.tx, p.ty), p.h0 + p._g0, k) + (p.kind === 'shell' ? Math.sin(Math.PI * (1 - k)) * 95 : 0);
    let dx = Math.cos(p.ang), dz = Math.sin(p.ang), dy = 0;
    if (p._py !== undefined) { const ddx = p.x - p._px, ddy = y - p._py, ddz = p.y - p._pz, l = Math.hypot(ddx, ddy, ddz); if (l > 0.5) { dx = ddx / l; dy = ddy / l; dz = ddz / l; } }
    p._px = p.x; p._py = y; p._pz = p.y;
    const c = p.team === P ? [5, 6.5, 10] : [11, 6, 2.2];
    if (p.kind === 'bullet') {
      beamNow(p.x - dx * 30, y - dy * 30, p.y - dz * 30, p.x, y, p.y, 0.95, c[0], c[1], c[2], 1, SPR.STREAK);
    } else if (p.kind === 'cannon') {
      beamNow(p.x - dx * 44, y - dy * 44, p.y - dz * 44, p.x, y, p.y, 1.9, c[0], c[1], c[2], 1, SPR.STREAK);
      spriteNow(p.x, y, p.y, 2.4, c[0], c[1], c[2], 0.7, SPR.GLOW, 1); light(p.x, y, p.y, 48, c[0] * 0.35, c[1] * 0.35, c[2] * 0.35);
    } else if (p.kind === 'missile') {
      beamNow(p.x - dx * 9, y - dy * 9, p.y - dz * 9, p.x, y, p.y, 1.3, 0.9, 0.9, 0.9, 1);
      beamNow(p.x - dx * 22, y - dy * 22, p.y - dz * 22, p.x - dx * 8, y - dy * 8, p.y - dz * 8, 2, 12, 6, 2, 1, SPR.STREAK);
      spriteNow(p.x - dx * 9, y - dy * 9, p.y - dz * 9, 2.6, 10, 5, 1.6, 0.8, SPR.GLOW, 1); light(p.x - dx * 12, y, p.y - dz * 12, 46, 4, 1.9, 0.6);
      // 연기 꼬리: 지나온 거리에 맞춰 고르게 남긴다
      const st = 3.6 / FX.q; if (p._sx === undefined) { p._sx = p.x; p._sy = y; p._sz = p.y; }
      for (let l = Math.hypot(p.x - p._sx, y - p._sy, p.y - p._sz), g = 0; l > st && g < 12; l -= st, g++) {
        p._sx += dx * st; p._sy += dy * st; p._sz += dz * st;
        emit(p._sx - dx * 13, p._sy - dy * 13, p._sz - dz * 13, rnd(-2, 2), rnd(1, 4), rnd(-2, 2), rnd(0.55, 1.05), 1.7, 6.5, [0.62, 0.60, 0.58, 0.30], [0.6, 0.58, 0.56, 0], Math.random() < 0.5 ? SPR.SMOKE : SPR.SMOKE2, 0, 0, 1.5, rnd(-1, 1));
      }
    } else {
      beamNow(p.x - dx * 16, y - dy * 16, p.y - dz * 16, p.x, y, p.y, 1.1, 7, 3, 0.9, 0.9, SPR.STREAK);      // 달아오른 포탄
      p._tr = (p._tr || 0) + 1;
      if (p._tr % 3 === 0) emit(p.x, y, p.y, rnd(-2, 2), rnd(-2, 3), rnd(-2, 2), rnd(0.5, 0.9), 2, 6, [0.4, 0.38, 0.36, 0.3], [0.4, 0.38, 0.36, 0], SPR.SMOKE2, 0, 0, 1, rnd(-1, 1));
    }
  }
}
// 화면 위 표시: 선택 고리, 청사진, 집결지, 배치 미리보기, 지시 표식
function sceneUi() {
  const t = R.time;
  for (const d of G.decals) {
    const a = Math.min(1, (50 - (G.time - d.t)) / 12);
    if (a > 0) decalNow(2, d.x, d.y, d.r * 1.35, d.r * 1.35, 0, 0, 0, a, (d.t * 7) % TAU);
    if (!d._w) { d._w = 1; stampWear(d.x, d.y, d.r * 0.9, d.r * 0.9, 0, 0.42, 1, 1); }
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
        { const N = 10, ya = terrainH(e.x, e.y), yb = terrainH(r.x, r.y); for (let i = 0; i < N; i++) { const p = i / N, q = (i + 0.6) / N, h = (s) => Math.max(lerp(ya, yb, s), terrainH(lerp(e.x, r.x, s), lerp(e.y, r.y, s))) + 6; beamNow(lerp(e.x, r.x, p), h(p), lerp(e.y, r.y, p), lerp(e.x, r.x, q), h(q), lerp(e.y, r.y, q), 1.1, 3, 1.6, 0.7, 0.6); } }
        decalNow(1, r.x, r.y, 13, 13, 3.4, 1.9, 0.8, 1, -t, 0.16, 6);
        { const gy = terrainH(r.x, r.y); beamNow(r.x, gy, r.y, r.x, gy + 36, r.y, 1.4, 4, 2.2, 0.9, 0.9); }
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
function setCommon(pr, vp, solo) {
  gl.useProgram(pr.p);
  const S = R.shadow;
  gl.uniformMatrix4fv(U(pr, 'uVP'), false, vp || cam.vp);
  gl.uniform3fv(U(pr, 'uCamPos'), solo || cam.pos);
  gl.uniform1f(U(pr, 'uTime'), R.time);
  gl.uniform3fv(U(pr, 'uSunDir'), R.sun);
  gl.uniform3fv(U(pr, 'uSunCol'), R.sunCol); gl.uniform3fv(U(pr, 'uSkyCol'), R.skyCol); gl.uniform3fv(U(pr, 'uGndCol'), R.gndCol);
  gl.uniform2fv(U(pr, 'uFogP'), R.fogP);
  gl.uniformMatrix4fv(U(pr, 'uShadowVP'), false, R.lightVP);
  gl.uniform4f(U(pr, 'uShadowP'), R.q.shadow && !solo ? 1 : 0, 1 / S.size, R.shTex, clamp(1.5 / R.shTex, 1.1, 5));
  gl.uniform3f(U(pr, 'uFowP'), 1 / WORLD_W, 1 / WORLD_H, R.fowOn && !solo ? 1 : 0);
  gl.uniform3f(U(pr, 'uAOP'), R.aoA && !solo ? 1 : 0, 1 / R.rw, 1 / R.rh);
  const ln = solo ? 0 : R.ln;
  gl.uniform1i(U(pr, 'uLN'), ln);
  if (ln) { gl.uniform4fv(U(pr, 'uLP[0]'), R.lp, 0, ln * 4); gl.uniform3fv(U(pr, 'uLC[0]'), R.lcol, 0, ln * 3); }
}
// 깊이를 읽는 셰이더에 필요한 값
function setDepthU(pr) {
  gl.uniform2f(U(pr, 'uNF'), CAM_NEAR, CAM_FAR); gl.uniform2f(U(pr, 'uRes'), R.rw, R.rh);
  gl.uniformMatrix4fv(U(pr, 'uInvVP'), false, cam.inv);
}
function drawModels(pr) {
  for (const b of R.batches) {
    const m = b.model;
    gl.bindVertexArray(m.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, R.instBuf);
    for (let l = 0; l < 5; l++) gl.vertexAttribPointer(l < 4 ? 4 + l : 9, 4, gl.FLOAT, false, INST_F * 4, b.start * INST_F * 4 + l * 16);
    gl.uniform3fv(U(pr, 'uTurret'), m.turret);
    gl.uniform4fv(U(pr, 'uSpin'), m.spin);
    gl.uniform3fv(U(pr, 'uSpinAxis'), m.spinAxis);
    gl.uniform3fv(U(pr, 'uLeg'), m.leg);
    gl.uniform4fv(U(pr, 'uJoint'), m.joint);
    gl.uniform3fv(U(pr, 'uTrack'), m.track);
    gl.uniform3fv(U(pr, 'uCarry'), m.carry);
    gl.uniform1f(U(pr, 'uHeight'), m.height);
    gl.uniform1f(U(pr, 'uPulse'), m.pulse);
    gl.uniform1f(U(pr, 'uTexS'), m.texS);
    gl.uniform1f(U(pr, 'uDust'), m.dust);
    gl.drawElementsInstanced(gl.TRIANGLES, m.count, m.itype, 0, b.count);
    GLS.draws++; GLS.tris += m.tris * b.count;
  }
}
// 카메라에서 먼 청크는 성긴 격자로 그린다. 그림자와 본 그림이 같은 단계를 써야 얼룩이 없다
function pickLods() {
  const k = R.q.lod;
  for (const c of Terrain.chunks) { const d = Math.hypot(c.cx - cam.pos[0], cam.pos[1] - c.minY, c.cz - cam.pos[2]); c.dist = d; c.lod = d < 1500 * k ? 0 : d < 3000 * k ? 1 : 2; }
}
function drawTerrain(planes) {
  const L = Terrain.lods;
  for (const l of L) l.n = 0;
  for (const c of Terrain.chunks) if (boxVisible(planes, c)) { const l = L[c.lod]; l.data[l.n * 2] = c.minX; l.data[l.n * 2 + 1] = c.minZ; l.n++; }
  for (const l of L) {
    if (!l.n) continue;
    gl.bindVertexArray(l.vao); gl.bindBuffer(gl.ARRAY_BUFFER, l.inst); gl.bufferSubData(gl.ARRAY_BUFFER, 0, l.data, 0, l.n * 2);
    gl.drawElementsInstanced(gl.TRIANGLES, l.count, gl.UNSIGNED_INT, 0, l.n);
    GLS.draws++; GLS.tris += (l.count / 3) * l.n;
  }
}
// 바위는 프레임마다 보이는 것만 모아 올린다. 그림자용은 화면 밖에서 그늘을 드리우는 것까지 담는다
function gatherRocks(planes) {
  const g = Terrain.rockGeo; for (const r of g) r.n = 0;
  const small = 1500 * R.q.lod;
  for (const c of Terrain.chunks) {
    if (!c.rocks.length || !boxVisible(planes, c)) continue;
    const s0 = c.dist > small ? 1.6 + (c.dist - small) * 0.003 : 0;
    for (const k of c.rocks) { if (k.hide || k.s < s0) continue; const r = g[k.k]; if (r.n < MAX_ROCK) r.data.set(k.d, r.n++ * ROCK_F); }
  }
  for (const r of g) if (r.n) { gl.bindBuffer(gl.ARRAY_BUFFER, r.inst); gl.bufferSubData(gl.ARRAY_BUFFER, 0, r.data, 0, r.n * ROCK_F); }
}
function drawRocks() {
  for (const r of Terrain.rockGeo) { if (!r.n) continue; gl.bindVertexArray(r.vao); gl.drawElementsInstanced(gl.TRIANGLES, r.count, gl.UNSIGNED_SHORT, 0, r.n); GLS.draws++; GLS.tris += (r.count / 3) * r.n; }
}
const _lv = M4.create(), _lp = M4.create(), _c = [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }];
function setupShadow() {
  // 화면에 보이는 지면을 감싸는 범위에 맞춘다
  let cx = 0, cz = 0, k = 0;
  const far = R.cinematic ? 1500 : 2600;
  const pts = [[0, 0], [VW, 0], [0, VH], [VW, VH]];
  for (let i = 0; i < 4; i++) {
    let g = groundAt(pts[i][0], pts[i][1], _c[i], true);
    if (!g) { g = _c[i]; g.x = cam.pos[0] + cam.fwd[0] * far; g.y = cam.pos[2] + cam.fwd[2] * far; }
    const dx = g.x - cam.x, dy = g.y - cam.y, d = Math.hypot(dx, dy);
    if (d > far) { g.x = cam.x + (dx / d) * far; g.y = cam.y + (dy / d) * far; }
    cx += g.x; cz += g.y; k++;
  }
  cx /= k; cz /= k;
  let rad = 0;
  for (let i = 0; i < 4; i++) rad = Math.max(rad, Math.hypot(_c[i].x - cx, _c[i].y - cz));
  rad = Math.ceil((rad + 90) / 96) * 96;
  const s = R.sun, D = 3200;
  M4.lookAt(_lv, cx + s[0] * D, s[1] * D, cz + s[2] * D, cx, 0, cz, 0, 1, 0);
  // 텍셀 단위로 맞춰 그림자가 일렁이지 않게
  const tex = R.shTex = (rad * 2) / R.shadow.size;
  _lv[12] = Math.round(_lv[12] / tex) * tex; _lv[13] = Math.round(_lv[13] / tex) * tex;
  M4.ortho(_lp, -rad, rad, -rad, rad, D - 1500, D + 1500);
  M4.mul(R.lightVP, _lp, _lv);
  extractPlanes(R.lightVP, R.lplanes);
}
// 땅에 찍힌 자국을 자국 지도에 더하고, 오래된 것은 천천히 지운다
function updateWear(dt) {
  R.wearT += dt; const fade = R.wearT > 0.45;
  if (!R.wearN && !fade) return;
  gl.bindFramebuffer(gl.FRAMEBUFFER, R.wear.f); gl.viewport(0, 0, 2048, 2048); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND);
  if (fade) {
    R.wearT = 0; R.wearK = (R.wearK || 0) + 1;
    gl.useProgram(R.prog.flat.p); gl.uniform4f(U(R.prog.flat, 'uCol'), 1 / 255, R.wearK % 3 ? 0 : 1 / 255, 0, 0);
    gl.blendEquation(gl.FUNC_REVERSE_SUBTRACT); gl.blendFunc(gl.ONE, gl.ONE); drawFS(); gl.blendEquation(gl.FUNC_ADD);
  }
  if (R.wearN) {
    gl.bindBuffer(gl.ARRAY_BUFFER, R.wearGeo.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, R.wearQ, 0, R.wearN * 8);
    gl.useProgram(R.prog.wear.p); gl.uniform2f(U(R.prog.wear, 'uWorld'), WORLD_W, WORLD_H); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR);
    gl.bindVertexArray(R.wearGeo.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, R.wearN); GLS.draws++; R.wearN = 0;
  }
  gl.disable(gl.BLEND);
}
// 재질·지형처럼 프레임 내내 쓰는 텍스처를 정해진 자리에 묶는다
function bindShared() {
  bindArr(UNITS_TX.uGA, Tex.gA); bindArr(UNITS_TX.uGB, Tex.gB); bindArr(UNITS_TX.uMA, Tex.mA); bindArr(UNITS_TX.uMB, Tex.mB);
  gl.activeTexture(gl.TEXTURE0 + UNITS_TX.uEnv); gl.bindTexture(gl.TEXTURE_CUBE_MAP, Tex.env.t);
  bindTex(UNITS_TX.uFow, R.fowTex); bindTex(UNITS_TX.uNoise, Terrain.noiseTex); bindTex(UNITS_TX.uTN, Terrain.normTex); bindTex(UNITS_TX.uTM, Terrain.maskTex);
  bindTex(UNITS_TX.uWear, R.wear.color); bindTex(UNITS_TX.uHT, Terrain.heightTex); bindTex(UNITS_TX.uAtlas, FX.atlas); bindTex(UNITS_TX.uShadow, R.shadow.t); bindTex(UNITS_TX.uAO, R.aoA ? R.aoA.color : R.white);
}
const _sv = [0, 0, 0];
function renderScene(dt) {
  const q = R.q, P_ = R.prog;
  GLS.draws = 0; GLS.tris = 0;
  if (G.fogOn) R.fowT = 2.5; else R.fowT = Math.max(0, (R.fowT || 0) - dt);     // 안개가 꺼지면 서서히 걷힌다
  R.fowOn = R.fowT > 0;
  if (R.fowOn) updateFogTex(dt, false);
  R.fogP = R.cinematic ? [760, 0.00027] : [1350, 0.00026];

  FX.decN = 0;
  sceneProjectiles();
  sceneUi();
  collect(dt);
  fxUpdate(dt, cam.pos[0], cam.pos[1], cam.pos[2], cam.fwd[0], cam.fwd[1], cam.fwd[2]);
  packLights();
  gl.bindBuffer(gl.ARRAY_BUFFER, R.instBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, R.inst, 0, R.instN * INST_F);
  gl.bindBuffer(gl.ARRAY_BUFFER, R.partGeo.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, FX.inst, 0, FX.instN * 16);
  gl.bindBuffer(gl.ARRAY_BUFFER, R.decalGeo.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, FX.dec, 0, FX.decN * 12);
  updateWear(dt);
  pickLods();
  bindShared();

  // ---- 그림자 ----
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
  if (q.shadow) {
    setupShadow();
    bindTex(UNITS_TX.uShadow, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, R.shadow.f); gl.viewport(0, 0, R.shadow.size, R.shadow.size); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.6, 3.0);
    setCommon(P_.terrainD, R.lightVP); drawTerrain(R.lplanes);
    gatherRocks(R.lplanes); setCommon(P_.rockD, R.lightVP); drawRocks();
    setCommon(P_.modelD, R.lightVP); drawModels(P_.modelD);
    gl.disable(gl.POLYGON_OFFSET_FILL);
    bindTex(UNITS_TX.uShadow, R.shadow.t);
  }
  gatherRocks(R.planes);

  // ---- 깊이만 먼저: 그늘, 물, 데칼, 연기가 이 깊이를 읽는다 ----
  const ms = R.ms, pre = q.ao || ms;
  if (pre) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, R.pre); gl.viewport(0, 0, R.rw, R.rh); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
    setCommon(P_.modelD); drawModels(P_.modelD);
    setCommon(P_.rockD); drawRocks();
    gl.disable(gl.CULL_FACE); setCommon(P_.terrainD); drawTerrain(R.planes);
  }
  if (R.aoA) {
    gl.disable(gl.DEPTH_TEST);
    const w = R.aoA.w, h = R.aoA.h, v = cam.view, s = R.sun;
    for (let i = 0; i < 3; i++) _sv[i] = v[i] * s[0] + v[4 + i] * s[1] + v[8 + i] * s[2];
    bindTex(UNITS_TX.uDepth, R.depth); bindTex(UNITS_TX.uAO, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, R.aoA.f); gl.viewport(0, 0, w, h);
    gl.useProgram(P_.ssao.p); setDepthU(P_.ssao);
    gl.uniform3f(U(P_.ssao, 'uPI'), 1 / cam.proj[0], 1 / cam.proj[5], (R.rh / 2) * cam.proj[5]); gl.uniform3fv(U(P_.ssao, 'uSunV'), _sv);
    drawFS();
    gl.useProgram(P_.aoBlur.p);
    for (const [src, dst, x, y] of [[R.aoA, R.aoB, 1, 0], [R.aoB, R.aoA, 0, 1]]) { gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f); bindTex(0, src.color); gl.uniform1i(U(P_.aoBlur, 'uTex'), 0); gl.uniform2f(U(P_.aoBlur, 'uPx'), x / w, y / h); drawFS(); }
    bindTex(UNITS_TX.uAO, R.aoA.color); bindArr(UNITS_TX.uGA, Tex.gA);
    gl.enable(gl.DEPTH_TEST);
  }

  // ---- 본 그림 ----
  bindTex(UNITS_TX.uDepth, null);
  gl.bindFramebuffer(gl.FRAMEBUFFER, ms ? ms.f : R.sceneD.f); gl.viewport(0, 0, R.rw, R.rh);
  gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | (ms || !pre ? gl.DEPTH_BUFFER_BIT : 0));
  gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
  setCommon(P_.model); gl.uniform1f(U(P_.model, 'uDirect'), 0); drawModels(P_.model);
  setCommon(P_.rock); drawRocks();
  gl.disable(gl.CULL_FACE);
  setCommon(P_.terrain); gl.uniform2f(U(P_.terrain, 'uWorld'), WORLD_W, WORLD_H); drawTerrain(R.planes);
  gl.depthMask(false);                                          // 하늘: 가장 먼 깊이에만
  setCommon(P_.sky); gl.uniformMatrix4fv(U(P_.sky, 'uInvVP'), false, cam.inv);
  gl.bindVertexArray(R.emptyVao); gl.drawArrays(gl.TRIANGLES, 0, 3); GLS.draws++;
  if (ms) {
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, ms.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, R.scene.f);
    gl.blitFramebuffer(0, 0, R.rw, R.rh, 0, 0, R.rw, R.rh, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  }

  // ---- 비치는 것들: 깊이 버퍼를 읽어 스스로 가린다 ----
  const lakes = Terrain.lakes ? Terrain.chunks.filter((c) => c.lake && boxVisible(R.planes, c)) : [];
  if (lakes.length) {                                           // 물속이 굴절돼 보이도록 지금까지 그린 장면을 복사해 둔다
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, R.scene.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, R.copy.f);
    gl.blitFramebuffer(0, 0, R.rw, R.rh, 0, 0, R.rw, R.rh, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, R.scene.f);
  gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  bindTex(UNITS_TX.uDepth, R.depth);
  if (lakes.length) {
    bindTex(UNITS_TX.uScene, R.copy.color);
    setCommon(P_.water); setDepthU(P_.water); gl.bindVertexArray(R.emptyVao);
    for (const c of lakes) { gl.uniform4f(U(P_.water, 'uRect'), c.minX, c.minZ, c.maxX, c.maxZ); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); GLS.draws++; }
    bindTex(UNITS_TX.uScene, null);
  }
  if (FX.decN) {
    setCommon(P_.decal); setDepthU(P_.decal);
    gl.bindVertexArray(R.decalGeo.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, FX.decN); GLS.draws++;
  }
  if (FX.instN) {
    setCommon(P_.part); setDepthU(P_.part);
    gl.uniform3fv(U(P_.part, 'uCamR'), cam.right); gl.uniform3fv(U(P_.part, 'uCamU'), cam.up); gl.uniform3fv(U(P_.part, 'uCamF'), cam.fwd);
    gl.bindVertexArray(R.partGeo.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, FX.instN); GLS.draws++;
  }
  gl.disable(gl.BLEND); gl.depthMask(true);
  bindTex(UNITS_TX.uDepth, null);

  // ---- 후처리 ----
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
  bindTex(0, R.scene.color); gl.uniform1i(U(P_.comp, 'uTex'), 0);
  bindTex(1, R.bloom.length ? R.bloom[0].color : R.scene.color); gl.uniform1i(U(P_.comp, 'uBloom'), 1);
  gl.uniform4f(U(P_.comp, 'uP'), 0.16, R.exposure, 0, R.bloom.length ? 1 : 0);
  drawFS();
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, R.bw, R.bh);
  gl.useProgram(P_.final.p);
  bindTex(0, R.ldr.color); gl.uniform1i(U(P_.final, 'uTex'), 0);
  gl.uniform2f(U(P_.final, 'uPx'), 1 / R.rw, 1 / R.rh);
  gl.uniform4f(U(P_.final, 'uP'), q.fxaa, R.time % 100, R.cinematic ? 0.62 : 0.34, R.ms ? 0.55 : 0.3);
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
    project(b.x, (b._y || 0) + b.def.h + 12, b.y, _p);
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
    project(f.x, terrainH(f.x, f.y) + (f.h || 20) + k * 26, f.y, _p);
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
// o: { key, yaw, aim, team, aspect, time, phase, move, build, hp, scale, carry, flash, dist }
function drawSolo(o) {
  const m = Models[o.key], isB = !!BUILDINGS[o.key] || o.key === 'ore';
  const asp = o.aspect || 1, fov = 0.38;
  const ext = Math.max(m.radius * (isB ? 1.16 : 1.16), m.height * (isB ? 0.85 : 0.84)), d = ext / Math.tan(fov / 2) / Math.min(1, asp);
  const el = isB ? 0.62 : 0.5, cy = m.height * (isB ? 0.36 : 0.45), ey = cy + Math.sin(el) * d, ez = Math.cos(el) * d;
  const pr = R.prog.model, I = R.inst, s = (MAX_INST - 1) * INST_F, c = TEAM_RGB[o.team] || [1, 1, 1];
  M4.lookAt(_iv, 0, ey, ez, 0, cy, 0, 0, 1, 0);
  M4.perspective(_ip, fov, asp, d * 0.2, d * 4);
  M4.mul(_ivp, _ip, _iv);
  bindShared();
  const fp = R.fogP; R.fogP = [1e9, 0]; setCommon(pr, _ivp, [0, ey, ez]); R.fogP = fp;
  gl.uniform1f(U(pr, 'uTime'), o.time || 0);
  gl.uniform3f(U(pr, 'uSkyCol'), 0.5, 0.54, 0.62); gl.uniform3f(U(pr, 'uGndCol'), 0.28, 0.21, 0.17);
  gl.uniform1f(U(pr, 'uDirect'), 1);
  I.set([0, 0, 0, o.yaw, o.aim === undefined ? o.yaw : o.aim, o.phase || 0, o.move || 0, o.flash || 0, c[0], c[1], c[2], o.build === undefined ? 1 : o.build, o.scale || 1, 0, o.carry || 0, o.hp === undefined ? 1 : o.hp, 0, 0, 0.3, o.dist || 0], s);
  gl.bindBuffer(gl.ARRAY_BUFFER, R.instBuf); gl.bufferSubData(gl.ARRAY_BUFFER, s * 4, I, s, INST_F);
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
  const keep = R.batches; R.batches = [{ model: m, start: MAX_INST - 1, count: 1 }];
  drawModels(pr);
  R.batches = keep;
  gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
}
// 두 배 크기로 그려 줄이면 가장자리가 매끈하다
function soloTarget(w, h) { if (!R.solo || R.solo.w !== w || R.solo.h !== h) { freeFBO(R.solo); R.solo = mkFBO(mkTex(w, h), true); } gl.bindFramebuffer(gl.FRAMEBUFFER, R.solo.f); gl.viewport(0, 0, w, h); gl.depthMask(true); return R.solo; }
// 모델을 투명 배경 그림으로 굽는다 → 캔버스
function bakeModel(key, size, team) {
  const S = size * 2, big = document.createElement('canvas'), out = document.createElement('canvas');
  big.width = big.height = S; out.width = out.height = size;
  const g = big.getContext('2d'), px = new Uint8Array(S * S * 4), img = g.createImageData(S, S), isB = !!BUILDINGS[key] || key === 'ore';
  soloTarget(S, S);
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  drawSolo({ key, yaw: isB ? 0 : 0.75, aim: isB ? (key === 'turret' ? 0.9 : 0) : 0.75, team: team || 0, time: 1.2 });
  gl.readPixels(0, 0, S, S, gl.RGBA, gl.UNSIGNED_BYTE, px);
  for (let y = 0; y < S; y++) img.data.set(px.subarray((S - 1 - y) * S * 4, (S - y) * S * 4), y * S * 4);
  g.putImageData(img, 0, 0);
  const q = out.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(big, 0, 0, size, size);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return out;
}
// 초상 창: HUD에 뚫어 둔 창 뒤에, 선택한 개체를 천천히 돌려 가며 그린다
function drawPortrait() {
  const pt = R.portrait;
  if (!pt || pt.w < 8 || UI.screen !== 'game') return;
  const x = Math.round(pt.x * GDPR), w = Math.round(pt.w * GDPR), h = Math.round(pt.h * GDPR), y = R.bh - Math.round(pt.y * GDPR) - h;
  const T = soloTarget(w * 2, h * 2);
  gl.clearColor(0.016, 0.028, 0.038, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  const e = pt.ent;
  if (e && !e.dead) {
    const yaw = R.time * 0.42 + 0.7;
    if (e.kind === 'unit') drawSolo({ key: e.type, yaw, aim: yaw + angDiff(e.ang, e.aim), team: e.team, aspect: w / h, time: R.time, phase: e.anim * (WALK[e.type] || 0), move: e._mv || 0, hp: e.hp / e.maxHp, carry: e.carry > 0 ? 1 : 0, flash: clamp(e.flash / 0.09, 0, 1), dist: e._d || 0 });
    else if (e.kind === 'bld') drawSolo({ key: e.type, yaw, aim: yaw + e.aim, team: e.team, aspect: w / h, time: R.time, phase: (e.id * 1.7) % TAU, move: e.built && e.queue.length ? 1 : 0, build: e.built ? 1 : Math.max(0.03, e.progress), hp: e.built ? e.hp / e.maxHp : 1, flash: clamp(e.flash / 0.09, 0, 1) });
    else drawSolo({ key: 'ore', yaw, team: -1, aspect: w / h, time: R.time, scale: 0.5 + 0.5 * (e.amount / e.max) });
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(x, y, w, h);
  gl.useProgram(R.prog.copy.p); bindTex(0, T.color); gl.uniform1i(U(R.prog.copy, 'uTex'), 0); drawFS();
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
    const p = groundAt(c[i][0], c[i][1], _mg[i], true);
    const x = p ? p.x : cam.x, y = p ? p.y : cam.y - 3000;
    if (i === 0) g.moveTo(x * k, y * k); else g.lineTo(x * k, y * k);
  }
  g.closePath();
  g.strokeStyle = 'rgba(255,255,255,0.92)'; g.lineWidth = Math.max(1, DPR * 1.2); g.stroke();
}

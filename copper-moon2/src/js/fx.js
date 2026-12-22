'use strict';
/* ============ fx.js — 파티클, 파편, 바닥 데칼, 이펙트 연출 ============ */

const MAX_PART = 4096, MAX_IMM = 1024, MAX_DECAL = 1024, MAX_DEBRIS = 220;
const SPR = { GLOW: 0, SMOKE: 1, SMOKE2: 2, FLARE: 3, STREAK: 4, RING: 5, FIRE: 6, EMBER: 7, DUST: 8, BEAM: 9 };
const FX = {
  n: 0, q: 1, sched: [], debris: [], danim: [], lights: [],
  f: new Float32Array(MAX_PART * 24),          // 파티클 상태 (24칸씩)
  inst: new Float32Array((MAX_PART + MAX_IMM) * 16), instN: 0,
  imm: new Float32Array(MAX_IMM * 16), immN: 0,
  dec: new Float32Array(MAX_DECAL * 12), decN: 0,
  order: new Int32Array(MAX_PART), depth: new Float32Array(MAX_PART),
  atlas: null,
};
// 파티클 한 칸의 배치
// 0-2 위치, 3-5 속도, 6 나이, 7 수명, 8-9 크기(처음, 끝), 10 회전, 11 회전 속도, 12 중력, 13 감쇠,
// 14-17 처음 색, 18-21 끝 색, 22 스프라이트 + 가산(0.5), 23 줄기 길이 계수

function fxReset() { FX.n = 0; FX.sched.length = 0; FX.debris.length = 0; FX.danim.length = 0; FX.lights.length = 0; FX.immN = 0; FX.decN = 0; }

/* 스프라이트 아틀라스 (4×4칸): r = 짙기, gb = 굴곡의 방향, a = 속 그늘. GPU로 한 번 그린다 */
function buildAtlas() {
  const S = 1024, t = mkTex(S, S, {}), f = mkFBO(t, false), pr = mkProgram(FS_VERT, SH.atlas, 'atlas');
  gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
  gl.bindFramebuffer(gl.FRAMEBUFFER, f.f); gl.viewport(0, 0, S, S); gl.useProgram(pr.p); drawFS();
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f.f); gl.deleteProgram(pr.p);
  gl.bindTexture(gl.TEXTURE_2D, t.t); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LEVEL, 5);
  FX.atlas = t;
}

/* ---------- 생성 ---------- */
// c0, c1: [r, g, b, a] (HDR 가능). add: 1이면 빛처럼 더해진다
function emit(x, y, z, vx, vy, vz, life, s0, s1, c0, c1, spr, add, grav, drag, rv, streak) {
  if (FX.n >= MAX_PART) return;
  const f = FX.f, o = FX.n++ * 24;
  f[o] = x; f[o + 1] = y; f[o + 2] = z; f[o + 3] = vx; f[o + 4] = vy; f[o + 5] = vz;
  f[o + 6] = 0; f[o + 7] = life; f[o + 8] = s0; f[o + 9] = s1; f[o + 10] = Math.random() * TAU; f[o + 11] = rv || 0;
  f[o + 12] = grav || 0; f[o + 13] = drag || 0;
  f[o + 14] = c0[0]; f[o + 15] = c0[1]; f[o + 16] = c0[2]; f[o + 17] = c0[3];
  f[o + 18] = c1[0]; f[o + 19] = c1[1]; f[o + 20] = c1[2]; f[o + 21] = c1[3];
  f[o + 22] = spr + (add ? 0.5 : 0); f[o + 23] = streak || 0;
}
const rnd = (a, b) => a + Math.random() * (b - a);
function rndDir(up) {            // 무작위 방향. up > 0이면 위쪽 반구로 치우친다
  const a = Math.random() * TAU, y = up ? rnd(0.15, 1) : rnd(-1, 1), r = Math.sqrt(Math.max(0, 1 - y * y));
  return [Math.cos(a) * r, y, Math.sin(a) * r];
}
// 이번 프레임만 그리는 스프라이트 (탄, 분사 불꽃 등)
function spriteNow(x, y, z, size, r, g, b, a, spr, add, rot) {
  if (FX.immN >= MAX_IMM) return;
  const f = FX.imm, o = FX.immN++ * 16;
  f[o] = x; f[o + 1] = y; f[o + 2] = z; f[o + 3] = size; f[o + 4] = r; f[o + 5] = g; f[o + 6] = b; f[o + 7] = a;
  f[o + 8] = 0; f[o + 9] = 0; f[o + 10] = 0; f[o + 11] = 0; f[o + 12] = rot || 0; f[o + 13] = spr; f[o + 14] = add; f[o + 15] = 0;
}
function beamNow(x0, y0, z0, x1, y1, z1, width, r, g, b, a, spr) {
  if (FX.immN >= MAX_IMM) return;
  const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, l = Math.hypot(dx, dy, dz) || 1;
  const f = FX.imm, o = FX.immN++ * 16;
  f[o] = (x0 + x1) / 2; f[o + 1] = (y0 + y1) / 2; f[o + 2] = (z0 + z1) / 2; f[o + 3] = width; f[o + 4] = r; f[o + 5] = g; f[o + 6] = b; f[o + 7] = a;
  f[o + 8] = dx / l; f[o + 9] = dy / l; f[o + 10] = dz / l; f[o + 11] = l; f[o + 12] = 0; f[o + 13] = spr === undefined ? SPR.BEAM : spr; f[o + 14] = 1; f[o + 15] = 0;
}
// 바닥 데칼 (이번 프레임)
function decalNow(type, x, z, sx, sz, r, g, b, a, rot, p1, p2) {
  if (FX.decN >= MAX_DECAL) return;
  const f = FX.dec, o = FX.decN++ * 12;
  f[o] = x; f[o + 1] = z; f[o + 2] = sx; f[o + 3] = sz; f[o + 4] = r; f[o + 5] = g; f[o + 6] = b; f[o + 7] = a;
  f[o + 8] = type; f[o + 9] = rot || 0; f[o + 10] = p1 || 0; f[o + 11] = p2 || 0;
}
// 시간에 따라 변하는 데칼 (충격파, 섬광, 지시 표식)
function decalAnim(type, x, z, s0, s1, life, col, a) { FX.danim.push({ type, x, z, s0, s1, life, t: 0, col, a }); if (FX.danim.length > 160) FX.danim.shift(); }
function debris(x, y, z, n, speed, size, col) {
  for (let i = 0; i < n && FX.debris.length < MAX_DEBRIS; i++) {
    const d = rndDir(1), sp = speed * rnd(0.5, 1.2);
    const k = rnd(0.55, 1.05);
    FX.debris.push({ x, y, z, vx: d[0] * sp, vy: d[1] * sp * 1.3 + speed * 0.3, vz: d[2] * sp, ang: rnd(0, 6), av: rnd(-14, 14), size: size * rnd(0.6, 1.3), t: 0, life: rnd(1.6, 3), r: col[0] * k, g: col[1] * k, b: col[2] * k });
  }
}

/* ---------- 연출 ---------- */
// 불꽃은 스스로 빛나는 색(HDR), 연기와 먼지는 햇빛을 받는 바탕색이다
const FIRE0 = [6.5, 2.3, 0.42, 0.95], FIRE1 = [0.8, 0.10, 0.02, 0], SMOKE0 = [0.045, 0.04, 0.038, 0.92], SMOKE1 = [0.24, 0.225, 0.21, 0], DUST0 = [0.26, 0.155, 0.095, 0.26], DUST1 = [0.28, 0.175, 0.112, 0];
const flashLight = (x, y, z, rad, r, g, b, life) => { FX.lights.push({ x, y, z, rad, col: [r, g, b], t: 0, life }); if (FX.lights.length > 80) FX.lights.shift(); };
function fxExplosion(x, y, z, s, o) {
  o = o || {};
  const q = FX.q, gh = terrainH(x, z), ground = y - gh < 14;
  flashLight(x, y + s * 0.5, z, 60 + s * 7, 9, 4.2, 1.3, 0.26 + s * 0.006);
  emit(x, y, z, 0, 0, 0, 0.07, s * 0.6, s * 1.2, [11, 8, 4.8, 0.8], [6, 2.4, 0.7, 0], SPR.GLOW, 1);
  emit(x, y, z, 0, 0, 0, 0.1, s * 0.7, s * 1.5, [9, 6.6, 3.8, 0.9], [4, 1.4, 0.4, 0], SPR.FLARE, 1);
  for (let i = 0, n = Math.round((6 + s / 4) * q); i < n; i++) {                                  // 불덩이
    const d = rndDir(ground), sp = s * rnd(0.8, 2.8);
    emit(x + d[0] * s * 0.22, y + d[1] * s * 0.22, z + d[2] * s * 0.22, d[0] * sp, d[1] * sp + s * 0.6, d[2] * sp, rnd(0.3, 0.72), s * rnd(0.24, 0.4), s * rnd(0.55, 0.9), FIRE0, FIRE1, SPR.FIRE, 1, -18, 3.2, rnd(-2.4, 2.4));
  }
  // 불이 식으며 생기는 검은 연기. 작은 폭발은 옅고 짧게 남겨 유닛이 가려지지 않게 한다
  const big = clamp((s - 14) / 30, 0, 1), sm0 = [SMOKE0[0], SMOKE0[1], SMOKE0[2], 0.34 + 0.56 * big];
  for (let i = 0, n = Math.round((2 + s / 6) * q); i < n; i++) {
    const d = rndDir(1), sp = s * rnd(0.4, 1.4);
    emit(x + d[0] * s * 0.3, y + rnd(0, s * 0.4), z + d[2] * s * 0.3, d[0] * sp + 4, rnd(14, 34), d[2] * sp, rnd(0.8, 1.4) * (1 + 1.3 * big), s * rnd(0.28, 0.42), s * rnd(0.85, 1.3), sm0, SMOKE1, Math.random() < 0.5 ? SPR.SMOKE : SPR.SMOKE2, 0, -4, 1.4, rnd(-0.7, 0.7));
  }
  for (let i = 0, n = Math.round((6 + s / 3) * q); i < n; i++) {                                  // 불똥
    const d = rndDir(ground), sp = s * rnd(4, 11);
    emit(x, y, z, d[0] * sp, d[1] * sp, d[2] * sp, rnd(0.3, 0.9), rnd(0.45, 0.95), 0.2, [16, 8, 2.6, 1], [5, 1.2, 0.2, 0], SPR.STREAK, 1, 260, 1.4, 0, 0.032);
  }
  if (ground) {
    decalAnim(6, x, z, s * 0.6, s * 3.4, 0.42, [0.62, 0.42, 0.28], 0.8);
    for (let i = 0, n = Math.round((2 + s / 6) * q); i < n; i++) {                         // 땅을 타고 퍼지는 흙먼지
      const a = Math.random() * TAU, sp = s * rnd(1.6, 4);
      emit(x + Math.cos(a) * s * 0.3, gh + 2, z + Math.sin(a) * s * 0.3, Math.cos(a) * sp, rnd(2, 9), Math.sin(a) * sp, rnd(0.8, 1.2) * (1 + big), s * 0.3, s * rnd(0.8, 1.2), DUST0, DUST1, SPR.DUST, 0, 0, 2.6, rnd(-0.6, 0.6));
    }
    debris(x, gh + 2, z, Math.round((3 + s / 8) * q), s * 5, 0.9, [0.16, 0.10, 0.066]);            // 튀어 오르는 흙덩이
  }
  if (o.debris) debris(x, y + 3, z, Math.round(o.debris * q), s * 5.5, o.dsize || 2.4, o.dcol || [0.2, 0.21, 0.23]);
}
function fxSparks(x, y, z, n, speed, col, up) {
  for (let i = 0; i < Math.round(n * FX.q); i++) {
    const d = rndDir(up), sp = speed * rnd(0.4, 1.2);
    emit(x, y, z, d[0] * sp, d[1] * sp, d[2] * sp, rnd(0.14, 0.42), rnd(0.4, 0.75), 0.15, [col[0] * 2, col[1] * 2, col[2] * 2, 1], [col[0] * 0.5, col[1] * 0.2, col[2] * 0.1, 0], SPR.STREAK, 1, 220, 2, 0, 0.03);
  }
}
// 포구 섬광: 앞으로 길게 뻗는 불꽃과 옅은 화약 연기
function muzzle(x, y, z, c, s, k) {
  emit(x + c * 3 * k, y, z + s * 3 * k, 0, 0, 0, 0.055, 3.6 * k, 6.4 * k, [12, 8, 4, 0.9], [7, 2.6, 0.7, 0], SPR.FLARE, 1);
  emit(x + c * 4.5 * k, y, z + s * 4.5 * k, c * 60, 0, s * 60, 0.06, 1.8 * k, 2.6 * k, [16, 9, 3.6, 1], [8, 2.6, 0.6, 0], SPR.STREAK, 1, 0, 0, 0, 0.16 * k);
  if (Math.random() < FX.q) emit(x + c * 4, y, z + s * 4, c * 34 * k, rnd(2, 6), s * 34 * k, rnd(0.35, 0.8), 1.8 * k, 7.5 * k, [0.42, 0.40, 0.38, 0.34], [0.5, 0.48, 0.46, 0], SPR.SMOKE, 0, 0, 3.4, rnd(-1, 1));
}
// 용접 불빛
function fxFlashSmall(x, y, z) {
  emit(x, y, z, 0, 0, 0, 0.06, 1.5, 3.4, [4, 6, 9, 0.9], [1.5, 3, 6, 0], SPR.FLARE, 1);
  flashLight(x, y + 3, z, 38, 1.1, 1.7, 2.6, 0.09);
  fxSparks(x, y, z, 3, 90, [4, 3, 1.6, 1], 1);
}

// 시뮬레이션이 남긴 이벤트(G.fx)를 3D 연출로 바꾼다. 이벤트마다 한 번만 부른다
function fxFromSim(f) {
  const x = f.x, z = f.y, y = (f.h || 0) + terrainH(f.x, f.y);
  if (G.fogOn && !G.vis[cellIdx(clamp(x, 0, WORLD_W - 1), clamp(z, 0, WORLD_H - 1))]) return;
  switch (f.kind) {
    case 'hit':
      emit(x, y, z, 0, 0, 0, 0.07, 1.8, 4, [9, 6, 3, 1], [4, 1.3, 0.4, 0], SPR.GLOW, 1);
      fxSparks(x, y, z, 4, 150, [6, 4, 1.8, 1], 0);
      if (Math.random() < 0.5 * FX.q) emit(x, y, z, rnd(-4, 4), rnd(4, 10), rnd(-4, 4), rnd(0.4, 0.8), 1.5, 6, [0.3, 0.27, 0.24, 0.35], [0.4, 0.38, 0.36, 0], SPR.SMOKE, 0, 0, 1.5, rnd(-1, 1));
      break;
    case 'spark':
      emit(x, y, z, 0, 0, 0, 0.09, 3, 7, [9, 6.6, 3.8, 1], [4, 1.3, 0.4, 0], SPR.FLARE, 1); flashLight(x, y + 3, z, 44, 5, 3.2, 1.6, 0.08);
      fxSparks(x, y, z, 9, 190, [6, 4, 1.8, 1], 1);
      break;
    case 'pop': fxExplosion(x, y, z, f.s || 12); break;
    case 'boom': fxExplosion(x, y + 3, z, f.s * 0.62, { debris: 5, dsize: 2 }); break;
    case 'die': {
      const tc = hexRGB(TEAMS[f.team].color);
      fxExplosion(x, y + 8, z, 9 + f.s * 0.95, { debris: 4 + f.s * 0.35, dsize: 1.6 + f.s * 0.09, dcol: Math.random() < 0.5 ? tc : [0.25, 0.27, 0.3] });
      debris(x, y + 8, z, Math.round(2 * FX.q), 90, 2 + f.s * 0.08, tc);
      break;
    }
    case 'bdie': {
      const s = f.s, tc = hexRGB(TEAMS[f.team].color), bh = f.bh || 40;
      fxExplosion(x, y + bh * 0.4, z, s * 0.85, { debris: 18, dsize: 4.2, dcol: [0.3, 0.3, 0.3] }); fxExplosion(x, y + 4, z, s * 0.7);
      debris(x, y + bh * 0.5, z, Math.round(8 * FX.q), 150, 4, tc);
      for (let k = 0; k < 5; k++) FX.sched.push({ t: R.time + 0.1 + k * 0.13, fn: () => fxExplosion(x + rnd(-s, s) * 0.7, y + rnd(4, bh * 0.8), z + rnd(-s, s) * 0.7, s * rnd(0.3, 0.55), { debris: 3, dsize: 3 }) });
      for (let k = 0; k < Math.round(10 * FX.q); k++) {      // 길게 남는 연기 기둥
        emit(x + rnd(-s, s) * 0.5, y + rnd(4, 20), z + rnd(-s, s) * 0.5, rnd(-2, 12), rnd(22, 50), rnd(-6, 6), rnd(3.4, 6), s * 0.35, s * 1.25, [0.05, 0.046, 0.043, 0.85], SMOKE1, k & 1 ? SPR.SMOKE : SPR.SMOKE2, 0, -4, 0.7, rnd(-0.5, 0.5));
      }
      break;
    }
    case 'mine':
      emit(x, y, z, rnd(-14, 14), rnd(14, 40), rnd(-14, 14), rnd(0.3, 0.55), rnd(0.7, 1.3), 0.2, [1.4, 4, 2.9, 1], [0.4, 1.8, 1.3, 0], SPR.EMBER, 1, 60, 1.5);
      if (Math.random() < 0.4) emit(x, y, z, rnd(-5, 5), rnd(4, 9), rnd(-5, 5), rnd(0.7, 1.3), 2, 9, DUST0, DUST1, SPR.DUST, 0, 0, 1.4, rnd(-0.6, 0.6));
      break;
    case 'weld': fxFlashSmall(x, y, z); break;
  }
}

/* ---------- 매 프레임 ---------- */
// 파티클을 갱신하고 인스턴스 버퍼를 채운다. fwd는 카메라 정면 방향
function fxUpdate(dt, cx, cy, cz, fx, fy, fz) {
  while (FX.sched.length && FX.sched[0].t <= R.time) FX.sched.shift().fn();
  const f = FX.f, inst = FX.inst, ord = FX.order, dep = FX.depth;
  let n = FX.n, na = 0, w = 0;
  // 1. 적분, 죽은 것 제거
  for (let i = 0; i < n;) {
    const o = i * 24;
    f[o + 6] += dt;
    if (f[o + 6] >= f[o + 7]) { n--; if (i !== n) f.copyWithin(o, n * 24, n * 24 + 24); continue; }
    const dr = Math.max(0, 1 - f[o + 13] * dt);
    f[o + 3] *= dr; f[o + 4] = f[o + 4] * dr - f[o + 12] * dt; f[o + 5] *= dr;
    f[o] += f[o + 3] * dt; f[o + 1] += f[o + 4] * dt; f[o + 2] += f[o + 5] * dt;
    f[o + 10] += f[o + 11] * dt;
    i++;
  }
  FX.n = n;
  // 2. 연기류(알파)는 먼 것부터, 그 뒤에 빛(가산)
  for (let i = 0; i < n; i++) {
    const o = i * 24;
    if (f[o + 22] % 1 < 0.25) { ord[na] = i; dep[i] = (f[o] - cx) * fx + (f[o + 1] - cy) * fy + (f[o + 2] - cz) * fz; na++; }
  }
  const sub = ord.subarray(0, na);
  sub.sort((a, b) => dep[b] - dep[a]);
  const write = (i) => {
    const o = i * 24, k = f[o + 6] / f[o + 7], d = w * 16, sprA = f[o + 22], spr = Math.floor(sprA), add = sprA - spr > 0.25 ? 1 : 0;
    inst[d] = f[o]; inst[d + 1] = f[o + 1]; inst[d + 2] = f[o + 2]; inst[d + 3] = f[o + 8] + (f[o + 9] - f[o + 8]) * k;
    const fade = add ? 1 : Math.min(1, k * 8);                // 연기는 살짝 피어오르듯 나타난다
    inst[d + 4] = f[o + 14] + (f[o + 18] - f[o + 14]) * k; inst[d + 5] = f[o + 15] + (f[o + 19] - f[o + 15]) * k;
    inst[d + 6] = f[o + 16] + (f[o + 20] - f[o + 16]) * k; inst[d + 7] = (f[o + 17] + (f[o + 21] - f[o + 17]) * (add ? k : k * k)) * fade;      // 연기는 오래 머물다 끝에 흩어진다
    const st = f[o + 23];
    if (st > 0) {
      const vx = f[o + 3], vy = f[o + 4], vz = f[o + 5], sp = Math.hypot(vx, vy, vz) || 1;
      inst[d + 8] = vx / sp; inst[d + 9] = vy / sp; inst[d + 10] = vz / sp; inst[d + 11] = Math.max(inst[d + 3] * 2.5, sp * st);
    } else { inst[d + 8] = 0; inst[d + 9] = 0; inst[d + 10] = 0; inst[d + 11] = 0; }
    inst[d + 12] = f[o + 10]; inst[d + 13] = spr; inst[d + 14] = add ? (spr === SPR.FIRE ? 0.3 : 1) : 0; inst[d + 15] = k;       // 불꽃은 뒤를 조금 가린다
    w++;
  };
  for (let j = 0; j < na; j++) write(sub[j]);
  for (let i = 0; i < n; i++) if (f[i * 24 + 22] % 1 >= 0.25) write(i);
  // 3. 이번 프레임 스프라이트
  inst.set(FX.imm.subarray(0, FX.immN * 16), w * 16);
  FX.instN = w + FX.immN; FX.immN = 0;
  // 순간 조명
  for (let i = FX.lights.length - 1; i >= 0; i--) {
    const l = FX.lights[i], k = 1 - l.t / l.life; l.t += dt;
    if (k <= 0) { FX.lights.splice(i, 1); continue; }
    light(l.x, l.y, l.z, l.rad, l.col[0] * k * k, l.col[1] * k * k, l.col[2] * k * k);
  }
  // 4. 움직이는 데칼
  for (let i = FX.danim.length - 1; i >= 0; i--) {
    const d = FX.danim[i];
    d.t += dt;
    if (d.t >= d.life) { FX.danim.splice(i, 1); continue; }
    const k = d.t / d.life, s = d.s0 + (d.s1 - d.s0) * (1 - (1 - k) * (1 - k));
    if (d.type === 6) decalNow(6, d.x, d.z, s, s, d.col[0], d.col[1], d.col[2], d.a, 0, k, 0);
    else if (d.type === 8) decalNow(8, d.x, d.z, d.s0, d.s0, d.col[0], d.col[1], d.col[2], d.a, 0, k, 0);
    else decalNow(d.type, d.x, d.z, s, s, d.col[0], d.col[1], d.col[2], d.a * (1 - k) * (1 - k));
  }
  // 5. 파편
  const db = FX.debris;
  for (let i = db.length - 1; i >= 0; i--) {
    const p = db[i];
    p.t += dt;
    if (p.t >= p.life) { db[i] = db[db.length - 1]; db.pop(); continue; }
    p.vy -= 300 * dt;
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.ang += p.av * dt;
    const gh = terrainH(p.x, p.z) + p.size * 0.5;
    if (p.y < gh) {
      p.y = gh;
      if (p.vy < -30) { p.vy = -p.vy * 0.32; p.vx *= 0.6; p.vz *= 0.6; p.av *= 0.6; }
      else { p.vy = 0; p.vx *= 0.86; p.vz *= 0.86; p.av *= 0.8; }
    }
  }
}

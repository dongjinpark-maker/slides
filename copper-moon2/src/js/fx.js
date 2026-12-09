'use strict';
/* ============ fx.js — 파티클, 파편, 바닥 데칼, 이펙트 연출 ============ */

const MAX_PART = 4096, MAX_IMM = 1024, MAX_DECAL = 1024, MAX_DEBRIS = 220;
const SPR = { GLOW: 0, SMOKE: 1, SMOKE2: 2, FLARE: 3, STREAK: 4, RING: 5, FIRE: 6, EMBER: 7, DUST: 8, BEAM: 9 };
const FX = {
  n: 0, q: 1, sched: [], debris: [], danim: [],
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

function fxReset() { FX.n = 0; FX.sched.length = 0; FX.debris.length = 0; FX.danim.length = 0; FX.immN = 0; FX.decN = 0; }

/* 스프라이트 아틀라스 (4×4칸, 칸당 128px, 알파만) */
function buildAtlas() {
  const C = 128, S = C * 4, d = new Uint8Array(S * S);
  const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const shapes = [
    (u, v, r) => Math.exp(-r * r * 3.4) * ss(1, 0.7, r),
    (u, v, r) => ss(1, 0.15, r + (fbm(u * 2.2 + 5, v * 2.2 + 3, 31) - 0.5) * 1.0) * (0.55 + 0.45 * fbm(u * 3.1, v * 3.1, 32)),
    (u, v, r) => ss(1, 0.15, r + (fbm(u * 2.4 + 9, v * 2.4 + 7, 41) - 0.5) * 1.1) * (0.5 + 0.5 * fbm(u * 3.6 + 2, v * 3.6, 42)),
    (u, v, r) => clamp(Math.exp(-r * r * 16) + (Math.exp(-Math.abs(u) * 20) * Math.exp(-Math.abs(v) * 2.4) + Math.exp(-Math.abs(v) * 20) * Math.exp(-Math.abs(u) * 2.4)) * 0.85, 0, 1) * ss(1, 0.8, r),
    (u, v) => Math.exp(-v * v * 11) * ss(1, 0.25, Math.abs(u)) * (0.35 + 0.65 * (u * 0.5 + 0.5)),
    (u, v, r) => Math.exp(-Math.pow((r - 0.8) / 0.075, 2)),
    (u, v, r) => Math.pow(ss(1, 0.05, r + (fbm(u * 2.6 + 4, v * 2.6 + 8, 51) - 0.5) * 1.1), 1.4),
    (u, v, r) => ss(0.6, 0.22, r),
    (u, v, r) => ss(1, 0.1, r + (fbm(u * 1.7 + 1, v * 1.7 + 6, 61) - 0.5) * 1.3) * 0.75 * fbm(u * 4 + 3, v * 4, 62),
    (u, v) => Math.exp(-v * v * 9) * ss(1, 0.86, Math.abs(u)),
  ];
  shapes.forEach((fn, k) => {
    const ox = (k % 4) * C, oy = ((k / 4) | 0) * C;
    for (let y = 0; y < C; y++) for (let x = 0; x < C; x++) {
      const u = ((x + 0.5) / C) * 2 - 1, v = ((y + 0.5) / C) * 2 - 1;
      d[(oy + y) * S + ox + x] = Math.round(clamp(fn(u, v, Math.hypot(u, v)), 0, 1) * 255);
    }
  });
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  FX.atlas = mkTex(S, S, { internal: gl.R8, format: gl.RED, type: gl.UNSIGNED_BYTE, data: d });
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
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
// 밝기 기준: 불꽃 몸통은 1~4, 순간 섬광만 5 안팎. 그보다 밝으면 톤 매핑에서 하얗게 날아간다
const FIRE0 = [3.6, 1.55, 0.4, 0.8], FIRE1 = [0.8, 0.12, 0.02, 0], SMOKE0 = [0.028, 0.026, 0.025, 0.85], SMOKE1 = [0.11, 0.105, 0.1, 0];
function fxExplosion(x, y, z, s, o) {
  o = o || {};
  const q = FX.q, ground = y < 14;
  emit(x, y, z, 0, 0, 0, 0.1, s * 0.7, s * 1.5, [5, 3.9, 2.6, 0.9], [3, 1.1, 0.3, 0], SPR.GLOW, 1);
  emit(x, y, z, 0, 0, 0, 0.15, s * 0.8, s * 1.8, [3.4, 2.7, 1.7, 0.9], [2, 0.7, 0.2, 0], SPR.FLARE, 1);
  for (let i = 0, n = Math.round((4 + s / 6) * q); i < n; i++) {
    const d = rndDir(ground), sp = s * rnd(1.0, 2.6);
    emit(x + d[0] * s * 0.25, y + d[1] * s * 0.25, z + d[2] * s * 0.25, d[0] * sp, d[1] * sp + s * 0.5, d[2] * sp, rnd(0.35, 0.7), s * rnd(0.28, 0.45), s * rnd(0.6, 0.95), FIRE0, FIRE1, SPR.FIRE, 1, -18, 3, rnd(-2, 2));
  }
  for (let i = 0, n = Math.round((3 + s / 8) * q); i < n; i++) {
    const d = rndDir(1), sp = s * rnd(0.4, 1.2);
    emit(x + d[0] * s * 0.3, y + rnd(0, s * 0.4), z + d[2] * s * 0.3, d[0] * sp, rnd(12, 30), d[2] * sp, rnd(1.2, 2.3), s * rnd(0.3, 0.45), s * rnd(0.9, 1.35), SMOKE0, SMOKE1, Math.random() < 0.5 ? SPR.SMOKE : SPR.SMOKE2, 0, -5, 1.4, rnd(-0.8, 0.8));
  }
  for (let i = 0, n = Math.round((5 + s / 4) * q); i < n; i++) {
    const d = rndDir(ground), sp = s * rnd(4, 10);
    emit(x, y, z, d[0] * sp, d[1] * sp, d[2] * sp, rnd(0.25, 0.7), rnd(0.8, 1.4), 0.3, [6, 3.6, 1.3, 1], [3, 0.8, 0.15, 0], SPR.STREAK, 1, 260, 1.2, 0, 0.04);
  }
  if (ground) {
    decalAnim(6, x, z, s * 0.5, s * 2.8, 0.36, [1.5, 0.95, 0.5], 1);
    decalAnim(3, x, z, s * 2.4, s * 3, 0.28, [1.5, 0.8, 0.3], 1);
    for (let i = 0, n = Math.round((2 + s / 12) * q); i < n; i++) {
      const a = Math.random() * TAU, sp = s * rnd(1.5, 3);
      emit(x, 2, z, Math.cos(a) * sp, rnd(2, 8), Math.sin(a) * sp, rnd(0.7, 1.3), s * 0.35, s * 0.95, [0.32, 0.28, 0.24, 0.36], [0.2, 0.18, 0.16, 0], SPR.DUST, 0, 0, 2.2, rnd(-0.6, 0.6));
    }
  }
  if (o.debris) debris(x, y + 3, z, Math.round(o.debris * q), s * 5.5, o.dsize || 2.4, o.dcol || [0.2, 0.21, 0.23]);
}
function fxSparks(x, y, z, n, speed, col, up) {
  for (let i = 0; i < Math.round(n * FX.q); i++) {
    const d = rndDir(up), sp = speed * rnd(0.4, 1.2);
    emit(x, y, z, d[0] * sp, d[1] * sp, d[2] * sp, rnd(0.14, 0.4), rnd(0.7, 1.2), 0.2, col, [col[0] * 0.4, col[1] * 0.15, col[2] * 0.1, 0], SPR.STREAK, 1, 200, 2, 0, 0.035);
  }
}
const teamHDR = (team, k) => (team === P ? [1.2 * k, 3.4 * k, 9 * k, 1] : [9 * k, 2.6 * k, 1.1 * k, 1]);

// 시뮬레이션이 남긴 이벤트(G.fx)를 3D 연출로 바꾼다. 이벤트마다 한 번만 부른다
function fxFromSim(f) {
  const x = f.x, z = f.y, y = f.h || 0;
  if (G.fogOn && !G.vis[cellIdx(clamp(x, 0, WORLD_W - 1), clamp(z, 0, WORLD_H - 1))]) return;
  switch (f.kind) {
    case 'hit':
      emit(x, y, z, 0, 0, 0, 0.09, 3, 7, [5, 3.6, 2, 1], [4, 1.3, 0.4, 0], SPR.GLOW, 1);
      fxSparks(x, y, z, 3, 150, [6, 4, 1.8, 1], 0);
      break;
    case 'spark':
      emit(x, y, z, 0, 0, 0, 0.1, 4, 10, [5.5, 4.2, 2.4, 1], [4, 1.3, 0.4, 0], SPR.FLARE, 1);
      fxSparks(x, y, z, 6, 190, [6, 4, 1.8, 1], 1);
      break;
    case 'pop': fxExplosion(x, y, z, f.s || 12); break;
    case 'boom': fxExplosion(x, 3, z, f.s * 0.62, { debris: 5, dsize: 2 }); break;
    case 'die': {
      const tc = hexRGB(TEAMS[f.team].color);
      fxExplosion(x, y + 8, z, 9 + f.s * 0.95, { debris: 4 + f.s * 0.35, dsize: 1.6 + f.s * 0.09, dcol: Math.random() < 0.5 ? tc : [0.25, 0.27, 0.3] });
      debris(x, y + 8, z, Math.round(2 * FX.q), 90, 2 + f.s * 0.08, tc);
      break;
    }
    case 'bdie': {
      const s = f.s, tc = hexRGB(TEAMS[f.team].color), bh = f.bh || 40;
      fxExplosion(x, bh * 0.4, z, s * 0.85, { debris: 16, dsize: 4.2, dcol: [0.3, 0.32, 0.35] });
      debris(x, bh * 0.5, z, Math.round(8 * FX.q), 150, 4, tc);
      for (let k = 0; k < 5; k++) FX.sched.push({ t: R.time + 0.1 + k * 0.13, fn: () => fxExplosion(x + rnd(-s, s) * 0.7, rnd(4, bh * 0.8), z + rnd(-s, s) * 0.7, s * rnd(0.3, 0.55), { debris: 3, dsize: 3 }) });
      for (let k = 0; k < Math.round(10 * FX.q); k++) {      // 길게 남는 연기 기둥
        emit(x + rnd(-s, s) * 0.5, rnd(4, 20), z + rnd(-s, s) * 0.5, rnd(-6, 6), rnd(22, 50), rnd(-6, 6), rnd(2.4, 4.2), s * 0.35, s * 0.95, [0.045, 0.042, 0.04, 0.7], SMOKE1, k & 1 ? SPR.SMOKE : SPR.SMOKE2, 0, -4, 0.7, rnd(-0.5, 0.5));
      }
      decalAnim(3, x, z, s * 2.6, s * 3.4, 0.45, [2.2, 1.2, 0.45], 1);
      break;
    }
    case 'mine':
      emit(x, y, z, rnd(-14, 14), rnd(14, 40), rnd(-14, 14), rnd(0.3, 0.55), rnd(1.2, 2.2), 0.3, [1.5, 7, 4.6, 1], [0.4, 3, 2, 0], SPR.EMBER, 1, 60, 1.5);
      break;
    case 'weld':
      emit(x, y, z, 0, 0, 0, 0.08, 3, 7, [2.4, 4, 6, 1], [1.2, 2.4, 5, 0], SPR.FLARE, 1);
      fxSparks(x, y, z, 2, 120, [3, 5, 6.5, 1], 1);
      break;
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
    inst[d + 12] = f[o + 10]; inst[d + 13] = spr; inst[d + 14] = add; inst[d + 15] = 0;
    w++;
  };
  for (let j = 0; j < na; j++) write(sub[j]);
  for (let i = 0; i < n; i++) if (f[i * 24 + 22] % 1 >= 0.25) write(i);
  // 3. 이번 프레임 스프라이트
  inst.set(FX.imm.subarray(0, FX.immN * 16), w * 16);
  FX.instN = w + FX.immN; FX.immN = 0;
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

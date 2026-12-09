'use strict';
/* ============ meshes.js — 절차적 3D 모델 (유닛, 건물, 광맥) ============ */
// 로컬 좌표: +X가 정면, +Y가 위. 건물은 정문이 +Z(카메라 쪽)를 본다.
// 부품 번호: 0 몸통, 1 포탑, 2 계속 도는 부품, 3·4 다리, 5 포탑의 포신(반동), 6 운반 광석, 7 몸통의 포신(반동)

const C_LIGHT = '#cfd6de', C_MID = '#8d97a4', C_DARK = '#4a525d', C_BLACK = '#22262c', C_YELLOW = '#e6b53c';
const C_GLASS = '#101c28', C_COPPER = '#b8713a', C_HAZ = '#f2c230', C_CONC = '#3a4049', C_WARM = '#ffe2a0';

class MeshB {
  constructor() {
    this.v = []; this.i = []; this.n = 0;
    this.m = M4.create(); this.stack = [];
    this.c = { col: [0.6, 0.6, 0.6], team: 0, emis: 0, gloss: 0.25, part: 0, ao: -1 };
  }
  mat(o) {
    for (const k in o) this.c[k] = k === 'col' && typeof o[k] === 'string' ? hexRGB(o[k]) : o[k];
    return this;
  }
  push() { this.stack.push(new Float32Array(this.m)); return this; }
  pop() { this.m = this.stack.pop(); return this; }
  _mul(t) { M4.mul(this.m, this.m, t); return this; }
  move(x, y, z) { const t = M4.create(); t[12] = x; t[13] = y; t[14] = z; return this._mul(t); }
  scale(x, y, z) { const t = M4.create(); t[0] = x; t[5] = y; t[10] = z; return this._mul(t); }
  rotY(a) { const t = M4.create(), c = Math.cos(a), s = Math.sin(a); t[0] = c; t[2] = s; t[8] = -s; t[10] = c; return this._mul(t); }
  rotX(a) { const t = M4.create(), c = Math.cos(a), s = Math.sin(a); t[5] = c; t[6] = s; t[9] = -s; t[10] = c; return this._mul(t); }
  rotZ(a) { const t = M4.create(), c = Math.cos(a), s = Math.sin(a); t[0] = c; t[1] = s; t[4] = -s; t[5] = c; return this._mul(t); }
  _p(p) { const m = this.m; return [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]]; }
  _d(d) { const m = this.m; const x = m[0] * d[0] + m[4] * d[1] + m[8] * d[2], y = m[1] * d[0] + m[5] * d[1] + m[9] * d[2], z = m[2] * d[0] + m[6] * d[1] + m[10] * d[2], l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; }
  _vert(p, n) {
    const c = this.c;
    this.v.push(p[0], p[1], p[2], n[0], n[1], n[2], c.col[0], c.col[1], c.col[2], c.team, c.emis, c.gloss, c.part, c.ao);
    return this.n++;
  }
  // 꼭짓점은 이미 변환된 좌표. 바깥에서 볼 때 반시계 방향
  _flat(ps) {
    const a = ps[0], b = ps[1], c = ps[2];
    let nx = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]);
    let ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
    let nz = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const base = this.n;
    for (const p of ps) this._vert(p, [nx, ny, nz]);
    for (let k = 1; k < ps.length - 1; k++) this.i.push(base, base + k, base + k + 1);
  }
  face(...ps) { this._flat(ps.map((p) => this._p(p))); return this; }
  box(cx, cy, cz, sx, sy, sz) {
    const x0 = cx - sx / 2, x1 = cx + sx / 2, y0 = cy - sy / 2, y1 = cy + sy / 2, z0 = cz - sz / 2, z1 = cz + sz / 2;
    this.face([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]);
    this.face([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
    this.face([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]);
    this.face([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
    this.face([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
    this.face([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]);
    return this;
  }
  // 세로축 원기둥/원뿔대. (cx, cy, cz)는 밑면 중심. rot은 시작 각도
  cyl(cx, cy, cz, r0, r1, h, n, smooth, rot) {
    rot = rot || 0;
    const ring = (r, y) => { const o = []; for (let k = 0; k < n; k++) { const a = rot + (k * TAU) / n; o.push([cx + Math.cos(a) * r, y, cz + Math.sin(a) * r]); } return o; };
    const b = ring(r0, cy), t = ring(r1, cy + h);
    for (let k = 0; k < n; k++) {
      const k1 = (k + 1) % n;
      if (smooth) {
        const a0 = rot + (k * TAU) / n, a1 = rot + (k1 * TAU) / n, sl = (r0 - r1) / (h || 1);
        const n0 = this._d([Math.cos(a0), sl, Math.sin(a0)]), n1 = this._d([Math.cos(a1), sl, Math.sin(a1)]);
        const base = this.n;
        this._vert(this._p(b[k1]), n1); this._vert(this._p(b[k]), n0); this._vert(this._p(t[k]), n0); this._vert(this._p(t[k1]), n1);
        this.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
      } else if (r1 < 0.001) this.face(b[k1], b[k], t[k]);
      else if (r0 < 0.001) this.face(b[k], t[k], t[k1]);
      else this.face(b[k1], b[k], t[k], t[k1]);
    }
    if (r1 > 0.001) this.face(...t.slice().reverse());
    if (r0 > 0.001) this.face(...b);
    return this;
  }
  // 가로축(+X) 원기둥: (x, y, z)에서 시작해 +X로 len만큼
  cylX(x, y, z, r0, r1, len, n, smooth) {
    this.push().move(x, y, z).rotZ(-Math.PI / 2).cyl(0, 0, 0, r0, r1, len, n, smooth).pop();
    return this;
  }
  // 세로로 누운(+Z축) 원기둥: 중심 (x, y, z), 두께 len
  cylZ(x, y, z, r, len, n, smooth) {
    this.push().move(x, y, z - len / 2).rotX(Math.PI / 2).cyl(0, 0, 0, r, r, len, n, smooth).pop();
    return this;
  }
  sphere(cx, cy, cz, r, seg, rings, half) {
    const top = half ? Math.PI / 2 : Math.PI;
    const pt = (i, j) => { const th = (j / rings) * top, ph = (i / seg) * TAU; return [cx + Math.sin(th) * Math.cos(ph) * r, cy + Math.cos(th) * r, cz + Math.sin(th) * Math.sin(ph) * r]; };
    for (let j = 0; j < rings; j++) for (let i = 0; i < seg; i++) {
      const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1);
      if (j === 0) this.face(a, c, d); else if (!half && j === rings - 1) this.face(a, b, d); else this.face(a, b, c, d);
    }
    return this;
  }
  // 위에서 본 볼록 다각형 [[x, z], ...]을 y0~y1로 밀어 올린다 (반시계: x→z 방향으로 도는 순서)
  prism(poly, y0, y1) {
    const n = poly.length;
    for (let k = 0; k < n; k++) {
      const a = poly[k], b = poly[(k + 1) % n];
      this.face([b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]]);
    }
    this.face(...poly.map((p) => [p[0], y1, p[1]]).reverse());
    this.face(...poly.map((p) => [p[0], y0, p[1]]));
    return this;
  }
  finish() {
    const n = this.n, buf = new ArrayBuffer(n * 24), f32 = new Float32Array(buf), i8 = new Int8Array(buf), u8 = new Uint8Array(buf);
    let maxY = 0, maxR = 0;
    for (let k = 0; k < n; k++) {
      const s = k * 14, v = this.v;
      f32[k * 6] = v[s]; f32[k * 6 + 1] = v[s + 1]; f32[k * 6 + 2] = v[s + 2];
      i8[k * 24 + 12] = Math.round(v[s + 3] * 127); i8[k * 24 + 13] = Math.round(v[s + 4] * 127); i8[k * 24 + 14] = Math.round(v[s + 5] * 127);
      u8[k * 24 + 16] = Math.round(v[s + 6] * 255); u8[k * 24 + 17] = Math.round(v[s + 7] * 255); u8[k * 24 + 18] = Math.round(v[s + 8] * 255);
      u8[k * 24 + 19] = Math.round(v[s + 9] * 255);
      u8[k * 24 + 20] = Math.round(clamp(v[s + 10], 0, 1) * 255); u8[k * 24 + 21] = Math.round(clamp(v[s + 11], 0, 1) * 255); u8[k * 24 + 22] = v[s + 12];
      // 따로 주지 않았으면 바닥에 가까울수록 어둡게 (접지 느낌)
      const ao = v[s + 13] >= 0 ? v[s + 13] : 0.58 + 0.42 * sstep(0, 11, v[s + 1]);
      u8[k * 24 + 23] = Math.round(ao * 255);
      if (v[s + 1] > maxY) maxY = v[s + 1];
      maxR = Math.max(maxR, Math.hypot(v[s], v[s + 2]));
    }
    return { buf, idx: new Uint16Array(this.i), verts: n, tris: this.i.length / 3, maxY, maxR };
  }
}

const hazard = (m, x, y, z, w, h, d, n) => {         // 노랑·검정 경고 줄무늬 (가로로 n칸)
  for (let k = 0; k < n; k++) { m.mat({ col: k & 1 ? C_BLACK : C_HAZ, team: 0, emis: 0, gloss: 0.3 }); m.box(x - w / 2 + (k + 0.5) * (w / n), y, z, w / n, h, d); }
};
const slab = (m, S) => {                             // 건물 바닥판
  m.mat({ col: C_CONC, team: 0, emis: 0, gloss: 0.15, part: 0 });
  const a = S / 2 - 3, b = a - 5;
  m.prism([[-b, -a], [b, -a], [a, -b], [a, b], [b, a], [-b, a], [-a, b], [-a, -b]], 0, 3);
};

/* 각 함수는 모델을 만들고 셰이더 매개변수를 돌려준다 */
const MODEL_DEFS = {
  worker(m) {
    m.mat({ col: C_BLACK, gloss: 0.2 }).box(0, 2.8, -7.4, 21, 5.6, 5).box(0, 2.8, 7.4, 21, 5.6, 5);
    m.mat({ col: C_DARK }).box(0, 5.2, 0, 17, 2.4, 10);
    m.mat({ col: C_YELLOW, gloss: 0.4 }).box(-0.5, 9.4, 0, 16, 6.4, 11.5);
    m.mat({ col: '#8a8a8a', team: 1, gloss: 0.55 }).box(-3.2, 14.6, 0, 8.4, 5, 9);
    m.mat({ col: C_GLASS, team: 0, gloss: 0.95 }).box(1.3, 14.8, 0, 1, 3.4, 7.4);
    m.mat({ col: C_MID, gloss: 0.5 });
    for (const s of [-1, 1]) m.push().move(7, 8, s * 4.6).rotY(s * -0.22).box(4.2, 0, 0, 9.5, 2.6, 2.6).box(9.4, 0, s * -1.2, 2.2, 2.2, 4.4).pop();
    m.mat({ col: '#ffffff', team: 1, emis: 1 }).sphere(-5.4, 18.2, 0, 1.5, 6, 4);
    m.mat({ col: C_BLACK, team: 0, emis: 0 }).box(-5.4, 17, 0, 1, 1.6, 1);
    m.mat({ col: '#63e6b5', emis: 0.75, gloss: 0.9, part: 6 }).cyl(-8.8, 12.4, 0, 0.01, 3.6, 3, 5, false).cyl(-8.8, 15.4, 0, 3.6, 0.01, 4, 5, false);
    return { carry: [-8.8, 15, 0] };
  },
  stinger(m) {
    for (const [s, part] of [[-1, 3], [1, 4]]) {
      m.mat({ col: C_DARK, gloss: 0.3, part }).box(0.5, 5.6, s * 4.4, 4.2, 9, 3.8);
      m.mat({ col: C_BLACK, part }).box(1.6, 1.3, s * 4.4, 7.4, 2.6, 4.6);
    }
    m.mat({ col: C_DARK, part: 0 }).box(0, 11, 0, 6, 3, 9.6);
    m.mat({ col: C_LIGHT, gloss: 0.5 }).box(0, 16.4, 0, 8.4, 8.6, 11.6);
    m.mat({ col: '#888', team: 1, gloss: 0.6 }).box(2.2, 16.8, 0, 4.6, 6.4, 8).box(-0.6, 21.2, -6, 6.4, 3, 3.6);
    m.mat({ col: C_DARK, team: 0 }).box(-4.6, 17.4, 0, 2.6, 6.6, 7);
    m.mat({ col: C_BLACK, gloss: 0.5, part: 7 }).cylX(1, 16.6, 7.4, 1.5, 1.5, 13, 6, true);
    m.mat({ col: C_MID, part: 7 }).box(1, 16.6, 7.4, 6, 4.2, 3.6);
    m.mat({ col: C_BLACK, part: 0 }).box(0.8, 22.8, 0, 4.6, 3.8, 5);
    m.mat({ col: '#ffffff', team: 1, emis: 1 }).box(3.2, 23, 0, 0.6, 1.5, 3.6);
    return { leg: [3.4, 2.2, 2.4] };
  },
  brawler(m) {
    for (const [s, part] of [[-1, 3], [1, 4]]) {
      m.mat({ col: C_BLACK, gloss: 0.25, part }).box(0, 4.4, s * 6, 7, 8.8, 6);
      m.mat({ col: C_DARK, part }).box(1.4, 1.5, s * 6, 10, 3, 7);
    }
    m.mat({ col: '#5d6672', gloss: 0.45, part: 0 }).cyl(0, 8, 0, 10.6, 10.6, 10, 6, false);
    m.mat({ col: '#7f8996', gloss: 0.5 }).cyl(0, 18, 0, 10.6, 7.4, 4.4, 6, false);
    m.mat({ col: C_BLACK }).box(-10.4, 13, 0, 3.4, 5, 8);
    m.mat({ col: '#ffb060', emis: 0.9 }).box(-12.2, 13, 0, 0.5, 3, 5.6);
    for (const s of [-1, 1]) {
      m.mat({ col: '#888', team: 1, gloss: 0.6, emis: 0 }).box(6, 12.4, s * 12.2, 13, 11.4, 5.4);
      m.mat({ col: C_LIGHT, team: 0, gloss: 0.7 }).box(12.8, 12.4, s * 12.2, 1.4, 9, 4);
      m.mat({ col: C_DARK }).box(0, 13.6, s * 9.6, 5, 5, 4);
    }
    m.mat({ col: '#ffffff', team: 1, emis: 0.55 }).sphere(1.6, 20.4, 0, 3, 8, 5);
    return { leg: [3, 1.8, 0] };
  },
  javelin(m) {
    m.mat({ col: C_BLACK, gloss: 0.2 });
    for (const x of [-9.4, 0, 9.4]) for (const s of [-1, 1]) m.cylZ(x, 4, s * 8.6, 4, 3.6, 10, true);
    m.mat({ col: '#aab4c0', gloss: 0.5 }).box(0, 7.6, 0, 27, 5.6, 13.6);
    m.mat({ col: '#888', team: 1, gloss: 0.5 }).box(-11, 10.8, 0, 4.4, 1.4, 13.6);
    m.mat({ col: C_DARK, team: 0 }).box(9, 11.8, 0, 7.4, 5, 11);
    m.mat({ col: '#9fe4ff', gloss: 0.95, emis: 0.15 }).box(12.9, 12.2, 0, 0.6, 3, 8.6);
    m.mat({ col: C_MID, emis: 0, gloss: 0.4 }).cyl(-2, 10.4, 0, 5, 5, 2, 8, true);
    // 미사일 포드 (포탑)
    m.mat({ col: '#6a737f', gloss: 0.45, part: 1 }).box(-2, 16, 0, 14, 7.4, 13);
    m.mat({ col: '#888', team: 1, part: 1 }).box(-2, 20, 0, 14.2, 1, 3);
    m.mat({ col: C_BLACK, team: 0, part: 1 });
    for (const y of [14.2, 17.8]) for (const z of [-3.4, 3.4]) m.cylX(4.6, y, z, 1.9, 1.9, 0.9, 6, true);
    m.mat({ col: '#ff7a50', emis: 0.8, part: 1 });
    for (const y of [14.2, 17.8]) for (const z of [-3.4, 3.4]) m.cylX(5.2, y, z, 1.1, 0.01, 1, 6, false);
    return { turret: [-2, 12, 0] };
  },
  thunder(m) {
    for (const s of [-1, 1]) {
      m.mat({ col: C_BLACK, gloss: 0.2, part: 0, emis: 0 }).box(0, 3.6, s * 9, 29, 7.2, 6.4);
      m.mat({ col: C_DARK });
      for (let x = -12; x <= 12; x += 4) m.box(x, 7.5, s * 9, 1.4, 0.8, 6.8);
    }
    m.mat({ col: '#97a1ad', gloss: 0.5 }).box(0, 8.6, 0, 24, 6, 13);
    m.mat({ col: '#888', team: 1, gloss: 0.5 }).box(-9.4, 12, 0, 5, 1.4, 13);
    m.mat({ col: C_DARK, team: 0 }).box(8, 11.8, 0, 6, 1.2, 10);
    m.mat({ col: '#7a8490', gloss: 0.5, part: 1 }).cyl(-1, 11.6, 0, 7.4, 6.4, 6.4, 8, false);
    m.mat({ col: '#ffffff', team: 1, emis: 0.9, part: 1 }).cyl(-1, 18, 0, 2.6, 2.6, 0.8, 8, true);
    // 포신: 위로 살짝 든 곡사포
    m.push().move(3, 15.4, 0).rotZ(0.3);
    m.mat({ col: C_DARK, team: 0, emis: 0, gloss: 0.55, part: 5 }).cylX(0, 0, 0, 2.3, 1.9, 22, 8, true);
    m.mat({ col: C_BLACK, part: 5 }).cylX(20, 0, 0, 3, 3, 3.4, 8, true).box(4, 0, 0, 7, 5, 5);
    m.pop();
    return { turret: [-1, 12, 0], leg: [0, 0, 5] };
  },
  wasp(m) {
    m.mat({ col: '#d7dde5', gloss: 0.65 });
    m.prism([[15, 0], [5, 3.6], [-9, 3.2], [-11.5, 0], [-9, -3.2], [5, -3.6]], -1.6, 2.4);
    m.mat({ col: C_GLASS, gloss: 0.98 }).box(5.4, 3, 0, 6.4, 1.6, 3.6);
    m.mat({ col: '#888', team: 1, gloss: 0.5 });
    m.prism([[-6.4, 14], [-11, 14], [-5.5, 3], [3, 3]], -0.6, 0.8);
    m.prism([[3, -3], [-5.5, -3], [-11, -14], [-6.4, -14]], -0.6, 0.8);
    m.mat({ col: C_DARK, team: 0 }).box(-9.4, 3.6, 0, 5, 4.6, 0.9);
    m.mat({ col: C_BLACK }).cylX(-13.4, 0.4, -3.2, 2, 2.3, 6, 6, true).cylX(-13.4, 0.4, 3.2, 2, 2.3, 6, 6, true);
    m.mat({ col: '#ffffff', team: 1, emis: 1 }).cylX(-13.8, 0.4, -3.2, 0.01, 1.7, 0.5, 6, false).cylX(-13.8, 0.4, 3.2, 0.01, 1.7, 0.5, 6, false);
    m.mat({ col: C_BLACK, team: 0, emis: 0, part: 7 }).cylX(4, -1.4, -5.6, 0.8, 0.8, 7, 5, true).cylX(4, -1.4, 5.6, 0.8, 0.8, 7, 5, true);
    return { leg: [0, 0, 1.6] };
  },
  titan(m) {
    for (const [s, part] of [[-1, 3], [1, 4]]) {
      m.mat({ col: '#3a414b', gloss: 0.3, part }).box(-1, 12, s * 11.4, 9, 17, 8.4);
      m.mat({ col: C_BLACK, part }).box(1, 2.4, s * 11.4, 16, 4.8, 11);
      m.mat({ col: C_MID, part }).box(4.6, 15, s * 11.4, 2.4, 8, 6);
    }
    m.mat({ col: C_DARK, part: 0 }).box(-1, 21, 0, 12, 5, 16);
    m.mat({ col: '#8d98a5', gloss: 0.5 }).box(0, 30.6, 0, 21, 15, 25);
    m.mat({ col: '#a3adb9' }).box(7, 27.6, 0, 8, 7, 17);
    for (const s of [-1, 1]) {
      m.mat({ col: '#888', team: 1, gloss: 0.55, part: 0 }).box(-1, 39.4, s * 13.4, 15, 4.6, 9.4).box(-1, 33, s * 16.6, 13, 9, 3);
      m.mat({ col: C_DARK, team: 0, part: 7 }).cylX(0, 28, s * 17.6, 2.9, 2.5, 23, 8, true);
      m.mat({ col: C_BLACK, part: 7 }).cylX(20.4, 28, s * 17.6, 3.5, 3.5, 3.4, 8, true).box(3.6, 28, s * 17.6, 8, 7.4, 6.4);
      m.mat({ col: C_BLACK, part: 0 }).box(-6, 43, s * 10, 7, 3.6, 5.6);
      m.mat({ col: '#ff7a50', emis: 0.8 }).box(-2.3, 43, s * 10, 0.6, 2.4, 4.4);
    }
    m.mat({ col: C_BLACK, gloss: 0.4, emis: 0 }).box(4.6, 41, 0, 9.4, 6.4, 9.6);
    m.mat({ col: '#ffffff', team: 1, emis: 1 }).box(9.5, 41.4, 0, 0.6, 2.4, 7);
    m.mat({ col: '#ffffff', team: 1, emis: 0.6 }).sphere(-11.4, 32, 0, 4.2, 8, 5);
    m.mat({ col: C_BLACK, team: 0, emis: 0 }).box(-10.6, 32, 0, 3, 10.4, 10.4);
    return { leg: [5, 3, 3.6] };
  },

  /* ---------- 건물 ---------- */
  core(m) {
    slab(m, 128);
    for (const [x, z] of [[-42, -42], [42, -42], [-42, 42], [42, 42]]) {
      m.mat({ col: '#4b535e', gloss: 0.35 }).cyl(x, 3, z, 13, 11.4, 7, 10, false);
      m.mat({ col: C_BLACK }).cyl(x, 10, z, 7, 7, 0.8, 10, false);
      m.mat({ col: '#ffffff', team: 1, emis: 1 }).cyl(x, 10.6, z, 3, 2.2, 1.6, 8, false);
      m.mat({ col: '#ffffff', team: 0, emis: 0 });
    }
    m.mat({ col: '#7c8693', gloss: 0.45 }).cyl(0, 3, 0, 52, 47, 18, 8, false, TAU / 16);
    m.mat({ col: '#aab4c0', gloss: 0.5 }).cyl(0, 21, 0, 44, 39, 13, 8, false, TAU / 16);
    m.mat({ col: '#ffffff', team: 1, emis: 0.85 }).cyl(0, 34, 0, 39.6, 39.6, 2.4, 24, true);
    m.mat({ col: '#59626d', team: 0, emis: 0 }).cyl(0, 36.4, 0, 36, 30, 6, 16, false);
    m.mat({ col: '#b4bec6', gloss: 0.8 }).sphere(0, 42, 0, 23, 16, 5, true);
    m.mat({ col: C_DARK, gloss: 0.3 });
    for (let k = 0; k < 8; k++) m.push().rotY((k * TAU) / 8).box(41.5, 14, 0, 9, 22, 5).pop();
    m.mat({ col: C_BLACK }).box(0, 12, 50, 26, 18, 6);
    hazard(m, 0, 22.2, 51, 26, 2.4, 6.4, 8);
    m.mat({ col: C_WARM, emis: 0.7 }).box(0, 10, 53.2, 18, 10, 0.5);
    // 레이더 (회전)
    m.mat({ col: C_DARK, emis: 0, part: 2 }).cyl(0, 64, 0, 1.6, 1.6, 9, 6, true).box(0, 73, 0, 26, 1.6, 2.4);
    m.mat({ col: C_LIGHT, gloss: 0.7, part: 2 }).box(12, 76.6, 0, 3, 7, 12).box(-12, 75.6, 0, 2, 5, 5);
    m.mat({ col: '#ffffff', team: 1, emis: 1, part: 2 }).sphere(0, 75, 0, 1.8, 6, 4);
    return { spin: [0, 0, 0, 0.9], spinAxis: [0, 1, 0] };
  },
  habitat(m) {
    slab(m, 64);
    for (const z of [-12.4, 12.4]) {
      m.mat({ col: '#b7c0c8', gloss: 0.6, emis: 0 }).cylX(-21, 12, z, 9.4, 9.4, 42, 12, true);
      m.sphere(-21, 12, z, 9.4, 12, 6).sphere(21, 12, z, 9.4, 12, 6);
      m.mat({ col: '#888', team: 1, gloss: 0.5 }).cylX(-14, 12, z, 9.9, 9.9, 6, 12, true);
      m.mat({ col: C_WARM, team: 0, emis: 0.75 });
      for (const x of [-2, 6.5, 15]) m.box(x, 14.4, z + (z > 0 ? 9.2 : -9.2), 4.6, 4, 0.8).box(x, 21.4, z, 4.6, 0.8, 4);
      m.mat({ col: C_DARK, emis: 0 }).box(0, 4, z, 30, 3, 10);
    }
    m.mat({ col: C_MID, gloss: 0.4 }).box(4, 11, 0, 9, 7, 8);
    m.mat({ col: C_DARK }).cyl(-18, 20, 0, 0.7, 0.7, 12, 5, true);
    m.mat({ col: '#ff5a4a', emis: 1 }).sphere(-18, 32.6, 0, 1.3, 6, 4);
    return {};
  },
  reactor(m) {
    slab(m, 64);
    m.mat({ col: '#4b535e', gloss: 0.4 }).cyl(0, 3, 0, 23, 20, 24, 12, false);
    m.mat({ col: '#7a8490', gloss: 0.45 });
    for (let k = 0; k < 6; k++) m.push().rotY((k * TAU) / 6 + 0.26).box(22.6, 15, 0, 7, 22, 6).pop();
    m.mat({ col: C_COPPER, gloss: 0.8 });
    for (const y of [9, 15, 21]) m.cyl(0, y, 0, 21.6, 21.6, 1.6, 16, true);
    m.mat({ col: '#ffffff', team: 1, emis: 0.9 }).cyl(0, 27, 0, 20.4, 20.4, 2, 20, true);
    m.mat({ col: C_BLACK, team: 0, emis: 0 }).cyl(0, 29, 0, 17, 12, 5, 12, false);
    m.mat({ col: '#ffb24a', emis: 0.8, gloss: 0.9 }).sphere(0, 37, 0, 9, 12, 8);
    m.mat({ col: C_DARK, emis: 0, gloss: 0.4 });
    for (let k = 0; k < 3; k++) m.push().rotY((k * TAU) / 3 + 0.5).box(11, 39, 0, 1.6, 15, 1.6).box(5.4, 46.6, 0, 12, 1.6, 1.6).pop();
    return { pulse: 1 };
  },
  assembly(m) {
    slab(m, 96);
    m.mat({ col: '#77818d', gloss: 0.4 }).box(0, 15, -6, 80, 24, 62);
    // 둥근 지붕 (X축으로 긴 반팔각 기둥)
    m.mat({ col: '#99a4b0', gloss: 0.5 });
    const prof = [[-31, 27], [-22, 39], [-8, 44], [8, 44], [22, 39], [31, 27]];
    for (let k = 0; k < prof.length - 1; k++) {
      const a = prof[k], b = prof[k + 1];
      m.face([-40, a[1], a[0] - 6], [-40, b[1], b[0] - 6], [40, b[1], b[0] - 6], [40, a[1], a[0] - 6]);
    }
    for (const x of [-40, 40]) m.face(...(x < 0 ? prof.slice().reverse() : prof).map((p) => [x, p[1], p[0] - 6]));
    m.mat({ col: C_DARK });
    for (let x = -32; x <= 32; x += 16) m.box(x, 36.4, -6, 2, 17, 60);
    m.mat({ col: '#888', team: 1, gloss: 0.5 }).box(0, 23.4, 25.4, 80.6, 5, 1.4).box(40.4, 23.4, -6, 1.4, 5, 62.6).box(-40.4, 23.4, -6, 1.4, 5, 62.6);
    m.mat({ col: C_BLACK, team: 0 }).box(0, 12, 25.6, 40, 18, 2);
    hazard(m, 0, 22, 26.2, 40, 2.6, 2, 10);
    m.mat({ col: C_CONC, emis: 0 }).box(0, 2.6, 34, 44, 2, 16);
    m.mat({ col: C_HAZ, emis: 0.9 }).box(-27, 20, 26, 3, 3, 1.4).box(27, 20, 26, 3, 3, 1.4);
    m.mat({ col: C_MID, emis: 0 }).box(26, 47, -22, 12, 5, 12).cyl(-26, 44, -22, 4, 4, 7, 8, true);
    return { pulse: 0.6 };
  },
  foundry(m) {
    slab(m, 96);
    m.mat({ col: '#5f6873', gloss: 0.4 }).box(0, 17, -4, 80, 28, 70);
    m.mat({ col: '#7b8591' }).box(12, 39, -10, 50, 16, 46);
    m.mat({ col: '#3b424b' }).cyl(-24, 31, -22, 11, 9, 46, 10, false).cyl(-24, 31, 4, 8.6, 7, 36, 10, false);
    m.mat({ col: C_BLACK }).cyl(-24, 77, -22, 10, 10, 3, 10, false).cyl(-24, 67, 4, 8, 8, 3, 10, false);
    m.mat({ col: '#ff9a40', emis: 1 }).cyl(-24, 79.6, -22, 6.4, 6.4, 0.6, 10, false).cyl(-24, 69.6, 4, 5, 5, 0.6, 10, false);
    m.mat({ col: C_COPPER, emis: 0, gloss: 0.85 }).cylX(-12, 50, -26, 3, 3, 46, 8, true).cylX(-12, 50, 4, 2.4, 2.4, 40, 8, true);
    m.mat({ col: '#ff8a3a', emis: 0.9 }).box(-22, 14, 31.4, 16, 8, 0.6);
    m.mat({ col: C_BLACK, emis: 0 }).box(-22, 14, 31, 20, 12, 1);
    m.mat({ col: C_BLACK }).box(20, 13, 31, 30, 20, 2);
    hazard(m, 20, 24, 31.6, 30, 2.6, 2, 8);
    m.mat({ col: '#888', team: 1, gloss: 0.5, emis: 0 }).box(0, 30, 31.2, 80.6, 3, 1.2);
    // 톱니 문장 (회전)
    m.push().move(22, 39, 13.2).rotX(Math.PI / 2);
    m.mat({ col: '#888', team: 1, gloss: 0.6, part: 2 }).cyl(0, 0, 0, 6.4, 6.4, 2.6, 8, false);
    for (let k = 0; k < 8; k++) m.push().rotY((k * TAU) / 8).box(7.2, 1.3, 0, 3, 2.6, 2.8).pop();
    m.mat({ col: C_BLACK, team: 0, part: 2 }).cyl(0, 2.6, 0, 2.6, 2.6, 0.8, 8, false);
    m.pop();
    return { spin: [22, 39, 14.5, 1.4], spinAxis: [0, 0, 1], pulse: 0.5 };
  },
  skydock(m) {
    slab(m, 96);
    m.mat({ col: '#414852', gloss: 0.35 }).cyl(0, 3, 0, 42, 40, 7, 8, false, TAU / 16);
    m.mat({ col: C_BLACK }).cyl(0, 10, 0, 30, 30, 0.6, 24, true);
    m.mat({ col: '#ffffff', team: 1, emis: 0.9 });
    for (let k = 0; k < 16; k++) m.push().rotY((k * TAU) / 16).box(30, 10.8, 0, 2, 0.8, 5).pop();
    m.box(0, 10.9, -4, 3, 0.8, 16).push().move(0, 10.9, -12).rotY(0.7).box(0, 0, 5, 3, 0.8, 11).pop().push().move(0, 10.9, -12).rotY(-0.7).box(0, 0, 5, 3, 0.8, 11).pop();
    for (const [x, z] of [[-38, -38], [38, -38], [-38, 38], [38, 38]]) {
      m.mat({ col: '#8d97a4', team: 0, emis: 0, gloss: 0.45 }).box(x, 13, z, 9, 20, 9);
      m.mat({ col: '#ffffff', team: 1, emis: 1 }).box(x, 24.4, z, 5, 2.8, 5);
    }
    m.mat({ col: '#6a737f', team: 0, emis: 0 }).box(-30, 26, -30, 15, 34, 15);
    m.mat({ col: '#9fe4ff', emis: 0.55, gloss: 0.95 }).box(-30, 46.4, -30, 17, 6.4, 17);
    m.mat({ col: C_DARK, emis: 0 }).box(-30, 51, -30, 19, 2.4, 19).cyl(-30, 52, -30, 0.8, 0.8, 9, 5, true);
    m.mat({ col: '#ff5a4a', emis: 1 }).sphere(-30, 62, -30, 1.4, 6, 4);
    return { pulse: 0.5 };
  },
  lab(m) {
    slab(m, 96);
    m.mat({ col: '#59626d', gloss: 0.4 }).cyl(-4, 3, 4, 36, 34, 9, 14, false);
    m.mat({ col: C_COPPER, gloss: 0.85 }).cyl(-4, 12, 4, 31, 31, 1.8, 20, true);
    m.mat({ col: '#7af0dc', emis: 0.32, gloss: 0.98 }).sphere(-4, 13, 4, 28, 18, 6, true);
    m.mat({ col: C_DARK, emis: 0, gloss: 0.4 });
    for (let k = 0; k < 6; k++) m.push().move(-4, 0, 4).rotY((k * TAU) / 6).box(29.4, 21, 0, 2, 18, 2.6).pop();
    m.mat({ col: '#888', team: 1, gloss: 0.5 }).box(30, 17, -28, 22, 28, 24);
    m.mat({ col: C_GLASS, team: 0, gloss: 0.95 }).box(30, 24, -15.6, 14, 6, 0.8);
    m.mat({ col: '#9fe4ff', emis: 0.6 }).box(30, 12, -15.6, 14, 3, 0.8);
    m.mat({ col: C_DARK, emis: 0 }).cyl(32, 3, 32, 5, 4, 30, 8, false);
    // 접시 안테나 (회전)
    m.mat({ col: C_LIGHT, gloss: 0.75, part: 2 }).cyl(32, 34, 32, 3, 12, 6, 12, false).cyl(32, 40, 32, 0.8, 0.8, 9, 5, true);
    m.mat({ col: '#ffffff', team: 1, emis: 1, part: 2 }).sphere(32, 49.6, 32, 1.6, 6, 4);
    m.mat({ col: C_DARK, team: 0, emis: 0, part: 2 }).box(40, 37, 32, 8, 1.4, 1.4);
    return { spin: [32, 0, 32, 0.7], spinAxis: [0, 1, 0] };
  },
  turret(m) {
    slab(m, 64);
    m.mat({ col: '#646d79', gloss: 0.4 }).cyl(0, 3, 0, 25, 22, 8, 6, false);
    m.mat({ col: C_DARK }).cyl(0, 11, 0, 13, 11.4, 6, 10, false);
    m.mat({ col: '#888', team: 1, gloss: 0.55, part: 1 }).box(-1, 22.6, 0, 22, 10.4, 19);
    m.mat({ col: C_DARK, team: 0, part: 1 }).box(-10, 23, 0, 6, 7, 13);
    m.mat({ col: '#ffffff', team: 1, emis: 1, part: 1 }).box(-1, 28.4, 0, 6, 1.2, 6);
    m.mat({ col: C_BLACK, team: 0, emis: 0, gloss: 0.5, part: 5 });
    for (const z of [-5.4, 5.4]) m.cylX(8, 23, z, 2, 1.8, 20, 8, true).cylX(25.4, 23, z, 2.7, 2.7, 3, 8, true);
    return { turret: [0, 17, 0], leg: [0, 0, 4] };
  },

  /* ---------- 자원과 소품 ---------- */
  ore(m) {
    const rnd = mulberry32(4242);
    m.mat({ col: '#2a2623', gloss: 0.2, emis: 0, ao: 0.8 }).cyl(0, 0, 0, 15, 12, 2.4, 9, false);
    for (let k = 0; k < 6; k++) {
      const a = (k * TAU) / 5 + rnd() * 0.6, d = k === 0 ? 0 : 5.5 + rnd() * 4.5, r = k === 0 ? 5 : 2.6 + rnd() * 2, h = k === 0 ? 17 : 6 + rnd() * 9;
      m.push().move(Math.cos(a) * d, 1.6, Math.sin(a) * d).rotZ((rnd() - 0.5) * 0.7).rotX((rnd() - 0.5) * 0.7).rotY(rnd() * 3);
      m.mat({ col: '#46d6a6', emis: 0.3, gloss: 0.95, ao: 1 }).cyl(0, 0, 0, r * 0.7, r, h * 0.62, 6, false).cyl(0, h * 0.62, 0, r, 0.01, h * 0.38, 6, false);
      m.pop();
    }
    return {};
  },
  vent(m) {
    const rnd = mulberry32(777);
    for (let k = 0; k < 9; k++) {
      const a = (k * TAU) / 9 + rnd() * 0.4, d = 22 + rnd() * 5;
      m.push().move(Math.cos(a) * d, 0, Math.sin(a) * d).rotY(rnd() * 3);
      m.mat({ col: '#3a3531', gloss: 0.2, emis: 0, ao: 0.9 }).cyl(0, 0, 0, 5 + rnd() * 3, 2 + rnd() * 2, 4 + rnd() * 6, 5, false);
      m.pop();
    }
    m.mat({ col: '#241c17', ao: 0.7 }).cyl(0, 0, 0, 22, 12, 2.4, 12, false);
    m.mat({ col: '#ff9c3c', emis: 1, gloss: 0.6, ao: 1 }).cyl(0, 2.4, 0, 11.6, 9, 0.6, 12, false);
    return { pulse: 0.35 };
  },
  cube(m) {          // 파편: 인스턴스 색을 그대로 쓴다
    m.mat({ col: '#888', team: 1, gloss: 0.3, part: 2, ao: 1 }).box(0, 0, 0, 1, 1, 1);
    return { spin: [0, 0, 0, 0], spinAxis: [0.55, 0.62, 0.56] };
  },
};

const Models = {};
function buildModels() {
  for (const key in MODEL_DEFS) {
    const m = new MeshB(), p = MODEL_DEFS[key](m) || {}, g = m.finish();
    const vao = gl.createVertexArray(), vbo = gl.createBuffer(), ibo = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo); gl.bufferData(gl.ARRAY_BUFFER, g.buf, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.BYTE, true, 24, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, 24, 16);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, true, 24, 20);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, g.idx, gl.STATIC_DRAW);
    for (let l = 4; l < 8; l++) { gl.enableVertexAttribArray(l); gl.vertexAttribDivisor(l, 1); }
    gl.bindVertexArray(null);
    Models[key] = {
      key, vao, count: g.idx.length, tris: g.tris, height: g.maxY, radius: g.maxR,
      turret: p.turret || [0, 0, 0], spin: p.spin || [0, 0, 0, 0], spinAxis: p.spinAxis || [0, 1, 0],
      leg: p.leg || [0, 0, 0], carry: p.carry || [0, 0, 0], pulse: p.pulse || 0,
    };
  }
}

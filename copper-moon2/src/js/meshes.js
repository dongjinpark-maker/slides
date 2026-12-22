'use strict';
/* ============ meshes.js — 절차적 3D 모델 (유닛, 건물, 광맥) ============ */
// 로컬 좌표: +X가 정면, +Y가 위. 건물은 정문이 +Z(카메라 쪽)를 본다.
// 부품 번호: 0 몸통, 1 포탑, 2 계속 도는 부품, 3·4 허벅지, 8·9 정강이, 5 포탑의 포신(반동), 6 운반 광석, 7 몸통의 포신(반동), 10 궤도판, 11 바퀴

// 재질: col 색, tx 질감 번호, rough 거칠기, metal 금속성
const MATS = {
  paint:  { col: '#9a958a', tx: 0, rough: 0.56, metal: 0 },          // 도장한 장갑판
  team:   { col: '#8a8a8a', tx: 0, rough: 0.50, metal: 0, team: 1 }, // 팀 색 도장
  yellow: { col: '#c08a1e', tx: 0, rough: 0.52, metal: 0 },
  white:  { col: '#b9b6ae', tx: 0, rough: 0.50, metal: 0 },
  olive:  { col: '#6d6a60', tx: 0, rough: 0.62, metal: 0 },
  steel:  { col: '#a5a39e', tx: 1, rough: 0.36, metal: 1 },
  gun:    { col: '#55565a', tx: 2, rough: 0.46, metal: 0.85 },
  dark:   { col: '#3b3c3e', tx: 2, rough: 0.68, metal: 0.35 },
  black:  { col: '#232325', tx: 2, rough: 0.80, metal: 0.1 },
  rubber: { col: '#262524', tx: 2, rough: 0.93, metal: 0 },
  tread:  { col: '#3d3a37', tx: 2, rough: 0.62, metal: 0.7 },
  conc:   { col: '#938c80', tx: 4, rough: 0.88, metal: 0 },
  louver: { col: '#5b5c5e', tx: 5, rough: 0.55, metal: 0.5 },
  siding: { col: '#8d8a82', tx: 5, rough: 0.60, metal: 0.15 },
  tech:   { col: '#6d6d6f', tx: 6, rough: 0.52, metal: 0.6 },
  copper: { col: '#c07c50', tx: 1, rough: 0.34, metal: 1 },
  glass:  { col: '#1a2226', tx: 7, rough: 0.08, metal: 0 },
  hazY:   { col: '#c79a22', tx: 7, rough: 0.60, metal: 0 },
  hazK:   { col: '#28282a', tx: 7, rough: 0.70, metal: 0 },
  rock:   { col: '#6d5a4c', tx: 8, rough: 0.90, metal: 0 },
  lamp:   { col: '#ffe0ac', tx: 7, rough: 0.30, metal: 0, emis: 0.75 },
  win:    { col: '#ffd9a0', tx: 7, rough: 0.20, metal: 0, emis: 0.42 },
  red:    { col: '#ff5a3a', tx: 7, rough: 0.30, metal: 0, emis: 0.85 },
  teamL:  { col: '#ffffff', tx: 7, rough: 0.30, metal: 0, emis: 0.62, team: 1 },
  hot:    { col: '#ff9a45', tx: 7, rough: 0.60, metal: 0, emis: 0.80 },
  crystal:{ col: '#35b48c', tx: 7, rough: 0.16, metal: 0, cry: 1 },
};
const VF = 20;              // 만들 때 정점 하나에 담는 값의 수

class MeshB {
  constructor(maxE) {
    this.v = []; this.i = []; this.n = 0;
    this.m = M4.create(); this.stack = []; this.maxE = maxE || 8;
    this.c = { col: [0.6, 0.6, 0.6], team: 0, emis: 0, rough: 0.5, metal: 0, tx: 0, part: 0, edge: 0, cry: 0 };
    this.jit = 1; this.rng = mulberry32(77);
  }
  // 재질을 고른다. 부품 번호는 유지된다
  u(name, o) {
    const p = MATS[name], c = this.c;
    c.team = 0; c.emis = 0; c.cry = 0;
    for (const k in p) c[k] = k === 'col' ? hexRGB(p[k]) : p[k];
    if (o) for (const k in o) c[k] = k === 'col' ? hexRGB(o[k]) : o[k];
    return this;
  }
  part(n) { this.c.part = n; return this; }
  push() { this.stack.push(new Float32Array(this.m)); return this; }
  pop() { this.m = this.stack.pop(); return this; }
  _mul(t) { M4.mul(this.m, this.m, t); return this; }
  move(x, y, z) { const t = M4.create(); t[12] = x; t[13] = y; t[14] = z; return this._mul(t); }
  scale(x, y, z) { const t = M4.create(); t[0] = x; t[5] = y; t[10] = z; return this._mul(t); }
  rotY(a) { const t = M4.create(), c = Math.cos(a), s = Math.sin(a); t[0] = c; t[2] = s; t[8] = -s; t[10] = c; return this._mul(t); }
  rotX(a) { const t = M4.create(), c = Math.cos(a), s = Math.sin(a); t[5] = c; t[6] = s; t[9] = -s; t[10] = c; return this._mul(t); }
  rotZ(a) { const t = M4.create(), c = Math.cos(a), s = Math.sin(a); t[0] = c; t[1] = s; t[4] = -s; t[5] = c; return this._mul(t); }
  _p(p) { const m = this.m; return [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]]; }
  // 법선은 여인수 행렬로 옮긴다 (찌그러뜨려도 맞다)
  _d(d) {
    const m = this.m, a = m[0], b = m[4], c = m[8], e = m[1], f = m[5], g = m[9], h = m[2], i = m[6], j = m[10];
    const x = (f * j - g * i) * d[0] + (g * h - e * j) * d[1] + (e * i - f * h) * d[2], y = (c * i - b * j) * d[0] + (a * j - c * h) * d[1] + (b * h - a * i) * d[2], z = (b * g - c * f) * d[0] + (c * e - a * g) * d[1] + (a * f - b * e) * d[2];
    const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l];
  }
  vert(p, n, edge) {
    const c = this.c, q = this._p(p), r = this._d(n), k = this.jit;
    this.v.push(q[0], q[1], q[2], r[0], r[1], r[2], c.col[0] * k, c.col[1] * k, c.col[2] * k, c.team, c.emis, c.rough, c.part, c.tx, c.metal, edge || 0, c.cry, 1, 0, 0);
    return this.n++;
  }
  tri(a, b, c) { this.i.push(a, b, c); }
  _jit() { this.jit = 0.93 + this.rng() * 0.13; }
  // 면 하나. 사각형이 크면 잘게 나눠 정점 그늘이 고르게 먹도록 한다
  _face(ps, n, e) {
    if (ps.length === 4) {
      const L = (a, b) => Math.hypot(ps[a][0] - ps[b][0], ps[a][1] - ps[b][1], ps[a][2] - ps[b][2]);
      const nu = clamp(Math.ceil(Math.max(L(0, 1), L(2, 3)) / this.maxE), 1, 9), nv = clamp(Math.ceil(Math.max(L(1, 2), L(3, 0)) / this.maxE), 1, 9), id = [];
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
        const u = i / nu, v = j / nv;
        id.push(this.vert([0, 1, 2].map((k) => lerp(lerp(ps[0][k], ps[1][k], u), lerp(ps[3][k], ps[2][k], u), v)), n, e));
      }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; this.tri(id[a], id[b], id[d]); this.tri(id[a], id[d], id[c]); }
      return;
    }
    if (ps.length > 6) {      // 다각형은 가운데 점과 중간 고리를 두고 나눈다
      const c = [0, 1, 2].map((k) => ps.reduce((s, p) => s + p[k], 0) / ps.length), ci = this.vert(c, n, 0), md = ps.map((p) => this.vert(p.map((v, k) => (v + c[k]) / 2), n, 0)), o = ps.map((p) => this.vert(p, n, e));
      for (let k = 0; k < ps.length; k++) { const q = (k + 1) % ps.length; this.tri(ci, md[k], md[q]); this.tri(md[k], o[k], o[q]); this.tri(md[k], o[q], md[q]); }
      return;
    }
    const o = ps.map((p) => this.vert(p, n, e));
    for (let k = 1; k < ps.length - 1; k++) this.tri(o[0], o[k], o[k + 1]);
  }
  /* 볼록 다면체. 모든 모서리를 b만큼 깎고 법선을 부드럽게 이어 빛이 모서리를 타고 흐르게 한다 */
  solid(V, F, b) {
    this._jit();
    const sub = (a, c) => [a[0] - c[0], a[1] - c[1], a[2] - c[2]], len = (a) => Math.hypot(a[0], a[1], a[2]) || 1, crs = (a, c) => [a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]];
    const nr = F.map((f) => { const s = [0, 0, 0]; for (let k = 0; k < f.length; k++) { const a = V[f[k]], c = V[f[(k + 1) % f.length]]; s[0] += (a[1] - c[1]) * (a[2] + c[2]); s[1] += (a[2] - c[2]) * (a[0] + c[0]); s[2] += (a[0] - c[0]) * (a[1] + c[1]); } const l = len(s); return s.map((v) => v / l); });
    if (!b) { F.forEach((f, k) => this._face(f.map((i) => V[i]), nr[k], 0)); return this; }
    const E = {}, C = V.map(() => []);
    F.forEach((f, k) => {
      const N = f.length, ins = f.map((vi, i) => {
        const c = V[vi]; let e1 = sub(V[f[(i + N - 1) % N]], c), e2 = sub(V[f[(i + 1) % N]], c); const l1 = len(e1), l2 = len(e2);
        e1 = e1.map((v) => v / l1); e2 = e2.map((v) => v / l2);
        const s = Math.min(b / Math.max(0.25, len(crs(e1, e2))), l1 * 0.48, l2 * 0.48);
        return [c[0] + (e1[0] + e2[0]) * s, c[1] + (e1[1] + e2[1]) * s, c[2] + (e1[2] + e2[2]) * s];
      });
      this._face(ins, nr[k], 0);
      for (let i = 0; i < N; i++) { const j = (i + 1) % N; E[f[i] + '_' + f[j]] = [ins[i], ins[j], nr[k]]; C[f[i]].push([ins[i], nr[k]]); }
    });
    for (const key in E) {
      const [i, j] = key.split('_'), o = E[j + '_' + i]; if (+i > +j || !o) continue;
      const a = E[key], q = [this.vert(a[1], a[2], 1), this.vert(a[0], a[2], 1), this.vert(o[1], o[2], 1), this.vert(o[0], o[2], 1)];
      this.tri(q[0], q[1], q[2]); this.tri(q[0], q[2], q[3]);
    }
    C.forEach((l) => {
      if (l.length < 3) return;
      let n = [0, 0, 0]; for (const [, q] of l) n = n.map((v, k) => v + q[k]); const ln = len(n); n = n.map((v) => v / ln);
      const ct = [0, 1, 2].map((k) => l.reduce((s, q) => s + q[0][k], 0) / l.length), ax = crs(Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], n), la = len(ax), T = ax.map((v) => v / la), B = crs(n, T);
      const so = l.map((q) => { const d = sub(q[0], ct); return [Math.atan2(d[0] * B[0] + d[1] * B[1] + d[2] * B[2], d[0] * T[0] + d[1] * T[1] + d[2] * T[2]), q]; }).sort((x, y) => x[0] - y[0]).map((x) => this.vert(x[1][0], x[1][1], 1));
      for (let k = 1; k < so.length - 1; k++) this.tri(so[0], so[k], so[k + 1]);
    });
    return this;
  }
  // 위아래 크기가 다른 상자 (밑면 중심 기준). dx, dz는 윗면이 밀린 거리
  taper(cx, y0, cz, sx, sz, h, tx, tz, dx, dz, b) {
    const a = sx / 2, c = sz / 2, d = tx / 2, e = tz / 2, X = cx + (dx || 0), Z = cz + (dz || 0), y1 = y0 + h;
    const V = [[cx - a, y0, cz - c], [cx + a, y0, cz - c], [cx + a, y0, cz + c], [cx - a, y0, cz + c], [X - d, y1, Z - e], [X + d, y1, Z - e], [X + d, y1, Z + e], [X - d, y1, Z + e]];
    return this.solid(V, [[0, 1, 2, 3], [7, 6, 5, 4], [3, 2, 6, 7], [1, 0, 4, 5], [2, 1, 5, 6], [0, 3, 7, 4]], b === undefined ? clamp(Math.min(sx, sz, h, Math.max(tx, 0.1), Math.max(tz, 0.1)) * 0.17, 0.08, this.maxE * 0.13) : b);
  }
  box(cx, cy, cz, sx, sy, sz, b) { return this.taper(cx, cy - sy / 2, cz, sx, sz, sy, sx, sz, 0, 0, b); }
  // 위에서 본 볼록 다각형 [[x, z], ...] (x→z 방향으로 도는 순서)을 y0~y1로 세운다. k는 윗면 축소 비율
  prism(poly, y0, y1, b, k) {
    const n = poly.length, V = poly.map((p) => [p[0], y0, p[1]]).concat(poly.map((p) => [p[0] * (k || 1), y1, p[1] * (k || 1)])), F = [poly.map((_, i) => i), poly.map((_, i) => n + n - 1 - i)];
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; F.push([j, i, n + i, n + j]); }
    return this.solid(V, F, b === undefined ? 0.6 : b);
  }
  // 옆에서 본 단면 [[x, y], ...] (반시계)을 z0~z1로 민다
  extZ(poly, z0, z1, b) {
    const n = poly.length, V = poly.map((p) => [p[0], p[1], z0]).concat(poly.map((p) => [p[0], p[1], z1])), F = [poly.map((_, i) => n - 1 - i), poly.map((_, i) => n + i)];
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; F.push([i, j, n + j, n + i]); }
    return this.solid(V, F, b === undefined ? 0.5 : b);
  }
  extX(poly, x0, x1, b) { return this.push().rotY(-Math.PI / 2).extZ(poly, -x1, -x0, b).pop(); }        // 단면 [[z, y], ...]
  /* 회전체. 단면 [[반지름, 높이], ...]을 아래에서 위로. 꺾임이 완만하면 법선을 잇는다 */
  lathe(cx, cy, cz, pr, n, o) {
    this._jit(); o = o || {};
    const rot = o.rot || 0, cr = o.crease === undefined ? 0.72 : o.crease, seg = [];
    for (let k = 0; k < pr.length - 1; k++) {
      const [r0, y0] = pr[k], [r1, y1] = pr[k + 1], l = Math.hypot(r1 - r0, y1 - y0); if (l < 1e-5) continue;
      const m = clamp(Math.ceil(Math.abs(y1 - y0) / (this.maxE * 1.3)), 1, 6), nx = (y1 - y0) / l, ny = (r0 - r1) / l;
      for (let q = 0; q < m; q++) seg.push({ a: [lerp(r0, r1, q / m), lerp(y0, y1, q / m)], b: [lerp(r0, r1, (q + 1) / m), lerp(y0, y1, (q + 1) / m)], n: [nx, ny], e: l < this.maxE * 0.13 ? 1 : 0 });
    }
    const avg = (p, q) => { const x = p[0] + q[0], y = p[1] + q[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
    seg.forEach((s, k) => {
      const p = seg[k - 1], q = seg[k + 1], jn = (t) => t && Math.acos(clamp(t.n[0] * s.n[0] + t.n[1] * s.n[1], -1, 1)) < cr;
      const n0 = jn(p) ? avg(p.n, s.n) : s.n, n1 = jn(q) ? avg(q.n, s.n) : s.n, ids = [];
      for (let i = 0; i <= n; i++) {
        const a = rot + (i * TAU) / n, c = Math.cos(a), t = Math.sin(a);
        ids.push(this.vert([cx + c * s.a[0], cy + s.a[1], cz + t * s.a[0]], [c * n0[0], n0[1], t * n0[0]], s.e), this.vert([cx + c * s.b[0], cy + s.b[1], cz + t * s.b[0]], [c * n1[0], n1[1], t * n1[0]], s.e));
      }
      for (let i = 0; i < n; i++) { const a = ids[i * 2], b = ids[i * 2 + 1], c = ids[i * 2 + 2], d = ids[i * 2 + 3]; if (s.a[0] > 1e-4) this.tri(c, a, b); if (s.b[0] > 1e-4) this.tri(c, b, d); }
    });
    return this;
  }
  // 원기둥(뚜껑과 깎은 입술 포함)
  cyl(cx, cy, cz, r0, r1, h, n, lip) {
    const l = lip === undefined ? Math.min(Math.max(r0, r1) * 0.12, h * 0.2, this.maxE * 0.12) : lip;
    return this.lathe(cx, cy, cz, [[0, 0], [Math.max(0, r0 - l), 0], [r0, l], [r1, h - l], [Math.max(0, r1 - l), h], [0, h]], n || 14);
  }
  cylX(x, y, z, r0, r1, len, n, lip) { return this.push().move(x, y, z).rotZ(-Math.PI / 2).cyl(0, 0, 0, r0, r1, len, n, lip).pop(); }
  cylZ(x, y, z, r, len, n, lip) { return this.push().move(x, y, z - len / 2).rotX(Math.PI / 2).cyl(0, 0, 0, r, r, len, n, lip).pop(); }
  dome(cx, cy, cz, r, h, n, rings) { const p = []; for (let k = 0; k <= rings; k++) { const a = (k / rings) * Math.PI / 2; p.push([Math.cos(a) * r, Math.sin(a) * h]); } p[rings][0] = 0; return this.lathe(cx, cy, cz, p, n, { crease: 1.2 }); }
  ball(cx, cy, cz, r, n, rings) { const p = []; for (let k = 0; k <= rings; k++) { const a = (k / rings - 0.5) * Math.PI; p.push([Math.max(0, Math.cos(a)) * r, Math.sin(a) * r]); } p[0][0] = 0; p[rings][0] = 0; return this.lathe(cx, cy, cz, p, n, { crease: 1.6 }); }
  // 관: 점들을 잇는 둥근 막대
  tube(pts, r, n) {
    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k], b = pts[k + 1], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d);
      this.push().move(a[0], a[1], a[2]).rotY(Math.atan2(d[2], d[0])).rotZ(Math.atan2(d[1], Math.hypot(d[0], d[2])) - Math.PI / 2);
      this.lathe(0, 0, 0, [[r, 0], [r, l]], n || 7).pop();
      if (k) this.ball(a[0], a[1], a[2], r * 1.12, n || 7, 4);
    }
    return this;
  }
  // 두 점을 잇는 각진 팔다리 (x-y 평면). w0, w1은 양 끝 굵기, d는 z 두께
  limb(x0, y0, x1, y1, z, w0, w1, d, b) {
    const l = Math.hypot(x1 - x0, y1 - y0);
    return this.push().move(x0, y0, z).rotZ(Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2).taper(0, 0, 0, w0, d, l, w1, d * 0.92, 0, 0, b).pop();
  }
  // 모난 바위 (바위 메시를 빌려 쓴다)
  boulder(k, cx, cy, cz, sx, sy, sz, a) {
    this._jit(); const r = _rockCache[k] || (_rockCache[k] = rockMesh(k)), base = this.n; this.push().move(cx, cy, cz).rotY(a || 0).scale(sx, sy, sz);
    for (let i = 0; i < r.data.length; i += 6) this.vert([r.data[i], r.data[i + 1], r.data[i + 2]], [r.data[i + 3], r.data[i + 4], r.data[i + 5]], 0);
    for (const i of r.idx) this.i.push(base + i);
    return this.pop();
  }
  // 광석 결정: 끝이 뾰족한 육각 기둥
  shard(x, y, z, r, h, lean, dir, n) {
    this._jit(); this.push().move(x, y, z).rotY(dir).rotZ(-lean); const a = (n || 6), rt = this.rng() * 2, V = [], F = [], tip = [r * 0.3 * (this.rng() - 0.5), h, r * 0.3 * (this.rng() - 0.5)];
    for (let k = 0; k < a; k++) { const t = rt + (k * TAU) / a, q = r * (0.85 + this.rng() * 0.3); V.push([Math.cos(t) * q * 0.86, 0, Math.sin(t) * q * 0.86]); V.push([Math.cos(t) * q, h * (0.6 + this.rng() * 0.14), Math.sin(t) * q]); }
    V.push(tip); for (let k = 0; k < a; k++) { const j = (k + 1) % a; F.push([j * 2, k * 2, k * 2 + 1, j * 2 + 1], [k * 2 + 1, a * 2, j * 2 + 1]); }
    F.push(Array.from({ length: a }, (_, k) => k * 2));
    return this.solid(V, F, 0).pop();
  }
  finish() {
    const n = this.n, buf = new ArrayBuffer(n * 28), f32 = new Float32Array(buf), i8 = new Int8Array(buf), u8 = new Uint8Array(buf), b = (x) => Math.round(clamp(x, 0, 1) * 255);
    let maxY = 0, maxR = 0;
    for (let k = 0; k < n; k++) {
      const s = k * VF, v = this.v, o = k * 28;
      f32[k * 7] = v[s]; f32[k * 7 + 1] = v[s + 1]; f32[k * 7 + 2] = v[s + 2];
      for (let q = 0; q < 3; q++) i8[o + 12 + q] = Math.round(v[s + 3 + q] * 127);
      for (let q = 0; q < 4; q++) u8[o + 16 + q] = b(v[s + 6 + q]);
      u8[o + 20] = b(v[s + 10]); u8[o + 21] = b(v[s + 11]); u8[o + 22] = v[s + 12]; u8[o + 23] = 255;
      u8[o + 24] = v[s + 13]; u8[o + 25] = b(v[s + 14]); u8[o + 26] = b(v[s + 15]); u8[o + 27] = b(v[s + 16]);
      if (v[s + 1] > maxY) maxY = v[s + 1];
      maxR = Math.max(maxR, Math.hypot(v[s], v[s + 2]));
    }
    return { buf, idx: n > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i), verts: n, tris: this.i.length / 3, maxY, maxR };
  }
}
const _rockCache = {};

/* ---------- 여러 모델이 같이 쓰는 덩어리 ---------- */
const hazard = (m, x, y, z, w, h, d, n) => {         // 노랑·검정 경고 줄무늬 (가로로 n칸)
  for (let k = 0; k < n; k++) m.u(k & 1 ? 'hazK' : 'hazY').box(x - w / 2 + (k + 0.5) * (w / n), y, z, w / n, h, d, 0);
};
const slab = (m, S) => {                             // 건물 기초. 기운 땅에 묻히도록 아래로 깊다
  const a = S / 2 - 3, b = a - 6, oct = (a, b) => [[-b, -a], [b, -a], [a, -b], [a, b], [b, a], [-b, a], [-a, b], [-a, -b]];
  m.part(0).u('conc').prism(oct(a, b), -18, 2.2, 0.7);
  m.u('gun'); for (const [x, z] of [[-b, -b], [b, -b], [-b, b], [b, b]]) m.cyl(x + Math.sign(x) * 1.5, 1.6, z + Math.sign(z) * 1.5, 2.2, 2.2, 1.6, 8);
};
// 무한궤도 한 짝: 궤도판, 보기륜, 구동륜
const track = (m, z, L, H, W, wheels) => {
  const r = H / 2, x = L / 2 - r, pts = [], per = 2 * (2 * x) + TAU * r, N = Math.round(per / 2.1);
  for (let k = 0; k < N; k++) {
    let s = (k / N) * per, p;
    if (s < 2 * x) p = [-x + s, H, 0]; else if ((s -= 2 * x) < Math.PI * r) { const a = Math.PI / 2 - s / r; p = [x + Math.cos(a) * r, r + Math.sin(a) * r, a - Math.PI / 2]; }
    else if ((s -= Math.PI * r) < 2 * x) p = [x - s, 0, Math.PI]; else { s -= 2 * x; const a = -Math.PI / 2 - s / r; p = [-x + Math.cos(a) * r, r + Math.sin(a) * r, a - Math.PI / 2]; }
    pts.push(p);
  }
  m.part(10).u('tread'); for (const [px, py, a] of pts) m.push().move(px, py + 0.1, z).rotZ(a).box(0, -0.28, 0, 1.7, 0.62, W, 0).pop();
  m.part(0); m.trk = [x, r + 0.1, per / N];
  m.u('black').box(0, r, z, L - H * 0.9, H * 0.62, W * 0.62, 0.2);
  for (let k = 0; k < wheels; k++) { const wx = -x + (k / (wheels - 1)) * 2 * x, end = k === 0 || k === wheels - 1, rr = end ? r * 0.74 : r * 0.68; m.u('rubber').cylZ(wx, r - (end ? -0.1 : 0.45), z, rr, W * 0.92, 12, 0.25); m.u('gun').cylZ(wx, r - (end ? -0.1 : 0.45), z, rr * 0.55, W * 1.0, 8, 0.2); }
};
const wheel = (m, x, y, z, r, w, s) => {             // 고무 타이어와 휠. s는 바깥쪽 방향
  m.u('rubber').push().move(x, y, z - w / 2).rotX(Math.PI / 2).lathe(0, 0, 0, [[r * 0.5, 0], [r * 0.82, 0], [r * 0.98, w * 0.16], [r, w * 0.3], [r, w * 0.7], [r * 0.98, w * 0.84], [r * 0.82, w], [r * 0.5, w]], 16).pop();
  m.u('gun').cylZ(x, y, z, r * 0.56, w * 0.8, 12, 0.2); m.u('steel').cylZ(x, y, z + s * w * 0.4, r * 0.24, 0.8, 8, 0.15);
  m.u('dark'); for (let k = 0; k < 6; k++) { const a = (k * TAU) / 6; m.cylZ(x + Math.cos(a) * r * 0.4, y + Math.sin(a) * r * 0.4, z + s * w * 0.38, 0.28, 0.7, 5, 0); }
};
const rail = (m, pts, h) => {                        // 난간
  m.u('gun'); for (const p of pts) m.lathe(p[0], p[1], p[2], [[0.32, 0], [0.32, h]], 5);
  for (let k = 0; k < pts.length - 1; k++) for (const q of [h, h * 0.55]) m.tube([[pts[k][0], pts[k][1] + q, pts[k][2]], [pts[k + 1][0], pts[k + 1][1] + q, pts[k + 1][2]]], 0.26, 4);
};
const lampPost = (m, x, y, z, h, a) => { m.u('gun').tube([[x, y, z], [x, y + h, z]], 0.45, 6); m.push().move(x, y + h, z).rotY(a || 0); m.u('dark').box(1, 0, 0, 3, 1, 1.8, 0.2); m.u('lamp').box(1.2, -0.55, 0, 2.2, 0.3, 1.3, 0); m.pop(); };
const ac = (m, x, y, z, w, h, d) => { m.u('siding').box(x, y + h / 2, z, w, h, d); m.u('black').cyl(x, y + h - 0.1, z, Math.min(w, d) * 0.36, Math.min(w, d) * 0.36, 0.5, 12, 0.1); m.u('gun'); for (let k = 0; k < 3; k++) m.push().move(x, y + h + 0.5, z).rotY(k * 1.047).box(0, 0, 0, Math.min(w, d) * 0.7, 0.3, 0.5, 0).pop(); };
const antenna = (m, x, y, z, h) => { m.u('gun').lathe(x, y, z, [[0.7, 0], [0.7, 1.2], [0.3, 1.4], [0.16, h]], 6); };

/* 각 함수는 모델을 만들고 셰이더 매개변수를 돌려준다 */
const MODEL_DEFS = {
  worker(m) {                                         // 채굴 궤도차: 앞에 절삭 드럼, 뒤에 적재함
    for (const s of [-1, 1]) track(m, s * 6.3, 19, 5.6, 3.8, 5);
    m.u('dark').box(0, 5.4, 0, 16, 2.8, 8.6);
    m.u('yellow').taper(-1.6, 6.4, 0, 15.5, 10.4, 3.6, 13.6, 9.6, -0.5);
    for (const s of [-1, 1]) { m.u('yellow').box(-0.4, 6.4, s * 6.4, 16.6, 0.7, 4.2, 0.2); m.u('team').box(-3.2, 8.3, s * 5.3, 8.6, 2.2, 0.7, 0.15); m.u('gun').tube([[-8.4, 9.6, s * 5.5], [2.4, 9.6, s * 5.5]], 0.24, 5); }
    // 운전실
    m.u('glass').taper(1.9, 10, -1.2, 6.4, 6.8, 5, 4.7, 5.8, -0.6, 0, 0.2);
    m.u('yellow'); for (const z of [-4.55, 2.15]) for (const x of [-1.3, 5]) m.limb(x, 9.9, x > 0 ? 3.7 : -1.1, 15.2, z * 0.98, 0.75, 0.65, 0.75, 0.12);
    m.u('team').box(1.2, 15.4, -1.2, 6.4, 0.9, 7.4, 0.25); m.u('yellow').box(-0.6, 11, -1.2, 1.6, 2.2, 7, 0.2);
    m.u('lamp').box(4.6, 15.2, -3.4, 0.5, 0.8, 1.4, 0).box(4.6, 15.2, 1, 0.5, 0.8, 1.4, 0); m.u('teamL').lathe(-0.6, 15.8, -1.2, [[0.75, 0], [0.75, 0.9], [0, 1.2]], 8);
    // 기관부와 적재함
    m.u('louver').box(-7.4, 9.7, 2.6, 4, 3.6, 4.4, 0.25); m.u('gun').lathe(-5.2, 10, 4.2, [[0.6, 0], [0.6, 4.4], [0.45, 4.6], [0.45, 5]], 8);
    m.u('gun').box(-5.4, 10.4, -2.4, 6.6, 0.8, 5.6, 0.15); for (const [x, z, a, b] of [[-5.4, -5.1, 6.6, 0.5], [-5.4, 0.3, 6.6, 0.5], [-8.6, -2.4, 0.5, 5.6], [-2.3, -2.4, 0.5, 5.6]]) m.box(x, 11.7, z, a, 2.6, b, 0.1);
    // 절삭 드럼과 팔
    for (const s of [-1, 1]) { m.u('yellow').limb(5.4, 8.8, 10.4, 5.2, s * 4.6, 2.2, 1.7, 1.5, 0.25); m.u('steel').tube([[4.6, 6.4, s * 3.2], [8.8, 5.6, s * 3.2]], 0.5, 6); }
    m.u('gun').cylZ(11, 4, 0, 2.3, 8.6, 14, 0.3); m.u('steel'); for (let k = 0; k < 18; k++) { const a = k * 1.05; m.push().move(11, 4, -3.6 + (k % 6) * 1.44).rotZ(a).taper(2, -0.45, 0, 1, 0.9, 0.9, 0.4, 0.4, 0.9, 0, 0).pop(); }
    m.part(6).u('crystal'); m.shard(-6.2, 10.8, -2.8, 1.5, 4.6, 0.25, 0.4); m.shard(-4.2, 10.8, -1.4, 1.2, 3.6, 0.3, 3.4); m.shard(-4.6, 10.8, -3.8, 1.1, 3, 0.35, 5);
    return { carry: [-5.4, 11, -2.4], dust: 9 };
  },
  stinger(m) {                                        // 2족 경량 사격 기체
    for (const [s, p] of [[-1, 0], [1, 1]]) {
      const z = s * 3.9;
      m.part(3 + p); m.u('dark').cylZ(-0.4, 11.8, z, 1.7, 3.2, 10, 0.3); m.u('gun').limb(-0.4, 11.8, 2, 7, z, 2.4, 2, 2.2); m.u('team').limb(1.2, 11.9, 3.4, 7.7, z, 1, 0.8, 3, 0.2); m.u('steel').tube([[-1.6, 10.6, z + s], [0.8, 6.8, z + s]], 0.32, 5);
      m.part(8 + p); m.u('dark').cylZ(2, 7, z, 1.35, 3, 10, 0.25); m.u('gun').limb(2, 7, -0.9, 1.8, z, 1.9, 1.5, 1.9); m.u('paint').limb(3, 6.9, 0.4, 2.4, z, 1.1, 0.9, 2.8, 0.2); m.u('steel').tube([[0.4, 6.6, z - s * 0.9], [-1.7, 2.6, z - s * 0.9]], 0.3, 5);
      m.u('dark').box(-0.8, 1.5, z, 2.2, 1.5, 2.6, 0.25); m.u('gun').taper(1.3, 0, z, 5.4, 3.4, 1.3, 3.8, 2.8, -0.5); m.box(-2.2, 0.6, z, 2.2, 1.2, 2, 0.2);
    }
    m.part(0); m.u('dark').box(-0.4, 12.2, 0, 4.6, 2.4, 6.2); m.u('gun').lathe(-0.2, 13.2, 0, [[2.3, 0], [2.3, 1.2]], 12);
    m.u('paint').taper(0, 14, 0, 5.6, 7.8, 6, 7.4, 9, 0.5); m.u('team').taper(3.1, 14.8, 0, 1.5, 6.4, 4.6, 2, 7.4, 0.6); m.u('dark').box(4.7, 15.2, 0, 0.8, 1.4, 3.4, 0.15);
    m.u('louver').taper(-4.3, 14.6, 0, 2.6, 6, 5.4, 2.2, 5.2, 0.2); m.u('gun').lathe(-4.6, 19.6, -1.9, [[0.7, 0], [0.7, 1.8], [0.5, 1.8]], 8).lathe(-4.6, 19.6, 1.9, [[0.7, 0], [0.7, 1.8], [0.5, 1.8]], 8);
    m.u('gun').lathe(0.8, 19.8, 0, [[1.5, 0], [1.5, 0.9]], 10); m.u('paint').taper(1, 20.6, 0, 4.2, 3.8, 2.5, 3, 3, -0.4); m.u('glass').box(2.85, 21.8, 0, 0.8, 0.9, 3, 0.1); m.u('teamL').box(3.2, 21.8, 0.8, 0.25, 0.35, 0.8, 0); antenna(m, -0.6, 22.6, -1.3, 4.6);
    for (const s of [-1, 1]) { m.u('dark').cylZ(0.6, 18, s * 5, 1.4, 1.6, 10, 0.2); m.u('team').taper(0.5, 16.8, s * 6.7, 4.6, 2.8, 3.7, 3.6, 2, 0, -s * 0.3); }
    m.part(7); m.u('gun').limb(0.6, 16.9, 2, 14.8, 7, 1.7, 1.5, 1.7); m.box(3.4, 15.3, 7.1, 6.4, 2.4, 2, 0.25); m.u('dark').box(2.2, 13.3, 7.1, 1.5, 2.6, 1.3, 0.15); m.u('gun').lathe(0, 0, 0, [], 3);
    m.cylX(6.4, 15.6, 7.1, 1.05, 0.95, 4, 10, 0.15); m.u('steel').cylX(10.2, 15.6, 7.1, 0.5, 0.5, 4.2, 8, 0.1); m.u('dark').cylX(13.2, 15.6, 7.1, 0.85, 0.85, 1.4, 8, 0.15); m.box(3.6, 16.9, 7.1, 2.6, 0.7, 0.8, 0.1);
    m.part(0); m.u('gun').limb(0.4, 17, 1.6, 14.2, -7, 1.6, 1.4, 1.6); m.limb(1.6, 14.2, 5, 14.8, -6.8, 1.6, 1.3, 1.6); m.u('paint').taper(4.6, 11.6, -7.9, 5, 0.9, 6.4, 4.2, 0.8, 0.3, 0, 0.2); m.u('team').box(4.8, 15.2, -8.45, 2.8, 2.2, 0.4, 0.1);
    return { joint: [-0.4, 11.8, 2, 7], leg: [0.5, 0.75, 1.6], dust: 7 };
  },
  brawler(m) {                                        // 충각과 유압 주먹을 단 근접 기체
    for (const [s, p] of [[-1, 0], [1, 1]]) {
      const z = s * 5.6;
      m.part(3 + p); m.u('dark').cylZ(-0.6, 9.8, z, 2.3, 4, 12, 0.35); m.u('gun').limb(-0.6, 9.8, 1.6, 5.4, z, 3.6, 3, 3.4); m.u('paint').limb(1.4, 9.8, 3.4, 5.9, z, 1.3, 1.1, 4.4, 0.25);
      m.part(8 + p); m.u('dark').cylZ(1.6, 5.4, z, 1.9, 4.2, 10, 0.3); m.u('gun').limb(1.6, 5.4, -0.4, 1.6, z, 3, 2.6, 3); m.u('team').limb(3.1, 5.5, 1.5, 1.9, z, 1.2, 1.1, 4.4, 0.25); m.u('gun').taper(1, 0, z, 9, 5.6, 1.9, 6.6, 4.6, -0.6); m.u('steel').box(5.2, 0.7, z, 1.2, 1.2, 4.8, 0.2);
    }
    m.part(0); m.u('dark').cyl(-0.4, 8.6, 0, 6.4, 6.4, 2, 14);
    m.u('paint').prism([[-8.4, -5.4], [-3, -8.8], [5.4, -8.2], [9, -4.4], [9, 4.4], [5.4, 8.2], [-3, 8.8], [-8.4, 5.4]], 10, 17, 0.7);
    m.u('olive').prism([[-7.8, -5], [-2.8, -8.2], [5, -7.6], [8.3, -4], [8.3, 4], [5, 7.6], [-2.8, 8.2], [-7.8, 5]], 17, 21, 0.7, 0.72);
    m.u('team').taper(9, 9.6, 0, 1.8, 11, 7.4, 1.4, 8.4, -0.8, 0, 0.4); m.u('steel'); for (const z of [-3.6, 0, 3.6]) m.taper(10.2, 10.6, z, 1.6, 1.2, 4.6, 0.6, 0.8, -0.3, 0, 0.12);
    m.u('glass').box(6, 19, 0, 1.8, 1.2, 5, 0.15); m.u('team').box(0.4, 21.2, 0, 7, 0.7, 4.4, 0.2); m.u('teamL').lathe(-1.6, 21.4, 0, [[0.9, 0], [0.9, 0.7], [0, 1]], 8);
    m.u('louver').box(-9, 13.4, 0, 2.6, 5.4, 8.2, 0.3); m.u('gun').lathe(-9.2, 15.6, -3.2, [[1, 0], [1, 6], [0.75, 6.2], [0.75, 5.4]], 9).lathe(-9.2, 15.6, 3.2, [[1, 0], [1, 6], [0.75, 6.2], [0.75, 5.4]], 9); m.u('hot', { emis: 0.45 }).box(-10.4, 12.4, 0, 0.3, 0.8, 5.4, 0);
    for (const s of [-1, 1]) {
      m.part(0); m.u('dark').cylZ(0, 15.4, s * 9.6, 2.9, 3.2, 12, 0.4); m.u('team').push().move(0, 15.6, s * 11.4).rotX(s * 0.2).taper(0, 0, 0, 8.4, 4.4, 4.2, 6, 3, 0, 0, 0.6).pop();
      m.part(7); m.u('gun').limb(0, 14.8, 3.6, 12, s * 12, 3.2, 2.8, 3); m.u('steel').cylX(1.5, 14, s * 10.6, 0.7, 0.7, 6, 8); m.u('paint').taper(6.6, 8, s * 12, 9, 5.8, 7.6, 8.4, 5, 0.2, 0, 0.6); m.u('team').box(6, 12, s * 15, 5, 3.6, 0.5, 0.15);
      m.u('steel').box(11.6, 11.8, s * 12, 1.8, 6.4, 5, 0.35); for (const y of [9.6, 11.8, 14]) m.taper(12.4, y - 0.8, s * 12, 1, 4.2, 1.6, 0.8, 4, 0.3, 0, 0.2);
    }
    return { joint: [-0.6, 9.8, 1.6, 5.4], leg: [0.42, 0.6, -5], dust: 7 };
  },
  javelin(m) {                                        // 6륜 미사일 차량
    for (const x of [-9.4, 0, 9.4]) for (const s of [-1, 1]) { m.part(11); wheel(m, x, 4, s * 8.1, 4, 3.6, s); m.part(0); m.u('dark').cylZ(x, 4, s * 5, 0.9, 5, 6, 0.1); }
    m.u('dark').box(0, 5.6, 0, 26, 2.6, 7.6); m.u('paint').taper(-0.4, 6.8, 0, 27, 12.4, 3, 27.6, 13.4, 0, 0, 0.4);
    for (const s of [-1, 1]) { m.u('paint').box(-0.4, 9.2, s * 8, 27, 0.8, 4.4, 0.2); m.u('dark').box(-4.6, 6.4, s * 7, 4.4, 2.4, 1.8, 0.2); m.u('steel').box(4.8, 5.8, s * 7.6, 3, 0.5, 1.8, 0.1); }
    // 운전실
    m.u('paint').taper(9.4, 9.6, 0, 8, 12.4, 4.8, 5.4, 10.4, -1.1, 0, 0.45); m.u('glass').push().move(12.1, 12.1, 0).rotZ(0.47).box(0, 0, 0, 0.4, 2.7, 9, 0.1).pop(); for (const s of [-1, 1]) m.u('glass').push().move(8.9, 12.4, s * 5.72).rotX(s * 0.2).box(0, 0, 0, 3.4, 2, 0.35, 0.08).pop();
    m.u('team').box(8.2, 14.6, 0, 4.6, 0.5, 9.4, 0.15).box(13.2, 8.6, 0, 1, 2.2, 10, 0.2); m.u('gun').box(13.8, 6.4, 0, 1.2, 1.6, 12, 0.25); m.u('lamp').box(13.9, 8.4, -4.4, 0.4, 1, 1.6, 0).box(13.9, 8.4, 4.4, 0.4, 1, 1.6, 0); antenna(m, 6.2, 14.6, -4, 6);
    m.u('olive').box(-12.6, 10.6, 3.8, 3, 2.4, 4.4, 0.25).box(-12.6, 10.4, -3.2, 3, 2, 6, 0.25); m.u('gun').lathe(4, 9.6, 5.6, [[0.6, 0], [0.6, 4.6], [0.45, 4.8]], 7); m.u('tech').box(3.6, 10.4, 0, 2.8, 1.8, 9, 0.2);
    // 발사대
    m.part(1); m.u('gun').cyl(-4, 9.8, 0, 4.6, 4.4, 1.5, 16); m.u('dark').box(-4, 12.2, 0, 5, 2.4, 3.4, 0.3);
    m.push().move(-4, 15.6, 0).rotZ(0.1);
    for (const s of [-1, 1]) {
      m.u('paint').box(0, 0, s * 4.4, 15, 6.4, 5.6, 0.35); m.u('team').box(-0.6, 0.2, s * 7.3, 9, 3.4, 0.4, 0.12).box(0, 3.3, s * 4.4, 8, 0.4, 3.4, 0.1); m.u('dark').box(7.5, 0, s * 4.4, 0.4, 5.6, 4.8, 0.1).box(-7.6, 0, s * 4.4, 0.4, 5.6, 4.8, 0.1);
      for (const y of [-1.5, 1.5]) for (const z of [-1.2, 1.2]) { m.u('gun').lathe(0, 0, 0, [], 3); m.push().move(7.3, y, s * 4.4 + z).rotZ(-Math.PI / 2); m.u('gun').lathe(0, 0, 0, [[1.1, 0], [1.1, 0.9], [0.92, 0.9], [0.92, 0.2]], 10); m.u('white').lathe(0, 0, 0, [[0.62, 0], [0.62, 0.6], [0.4, 1.2], [0, 1.6]], 8); m.pop(); }
    }
    m.u('tech').box(-0.6, 0.6, 0, 9, 3.4, 2.8, 0.25); m.u('glass').cylX(3.8, 1.2, 0, 0.9, 0.9, 1.2, 10, 0.15); m.pop();
    m.trk = [9.4, 4, 9.4];
    return { turret: [-4, 12, 0], dust: 9 };
  },
  thunder(m) {                                        // 궤도형 자주 곡사포
    for (const s of [-1, 1]) track(m, s * 8.8, 30, 6.4, 5, 7);
    m.u('paint').extZ([[-14, 5], [11.5, 4.4], [15.2, 7.6], [9.6, 11], [-13.4, 11], [-14.8, 8]], -6.4, 6.4, 0.45);
    for (const s of [-1, 1]) {
      m.u('paint').box(-0.4, 7.4, s * 8.9, 29.6, 0.8, 5.8, 0.2); m.u('team'); for (let k = 0; k < 4; k++) m.box(-10.4 + k * 6.8, 5.8, s * 11.7, 6.3, 3.2, 0.7, 0.18);
      m.u('olive').box(-9, 8.8, s * 9.4, 6, 2.2, 3.6, 0.25).box(-1.4, 8.6, s * 9.6, 6.6, 1.8, 3, 0.25); m.u('gun').cylX(4, 8.8, s * 9.2, 0.9, 0.9, 6, 8); m.u('lamp').box(12.6, 8.8, s * 4.8, 0.7, 0.9, 1.5, 0); m.u('steel').lathe(13.4, 6.2, s * 4, [[0.7, 0], [0.7, 1.2], [0, 1.2]], 6);
    }
    m.u('louver').box(-10.4, 11.2, 0, 6.4, 0.8, 9.6, 0.15); m.u('glass').box(8.6, 11.4, -3, 1.6, 0.8, 2.2, 0.12); m.u('gun').cylZ(-14.6, 9, -4, 1, 3.6, 9); m.u('tread'); for (let k = 0; k < 5; k++) m.push().move(12.6, 9.4, -3 + k * 1.5).rotZ(0.54).box(0, 0, 0, 2.2, 0.5, 1.2, 0).pop();
    m.part(1); m.u('gun').cyl(-1, 10.9, 0, 6.8, 6.6, 1.3, 20);
    m.u('paint').extZ([[-9, 12.2], [5.2, 12.2], [7.6, 14.2], [4.4, 18], [-8, 18.4], [-10.6, 15.4]], -5.6, 5.6, 0.9);
    for (const s of [-1, 1]) { m.u('team').push().move(-1.4, 15, s * 5.9).box(0, 0, 0, 9, 3.4, 0.9, 0.25).pop(); m.u('gun'); for (let k = 0; k < 3; k++) m.push().move(4.8, 13.6 + k * 1.1, s * 6).rotY(s * 0.5).cylX(0, 0, 0, 0.45, 0.45, 1.8, 6).pop(); }
    m.u('team').box(-4.4, 18.5, 0, 5.4, 0.5, 6, 0.15); m.u('gun').cyl(0.6, 18, -2.4, 2, 1.9, 1.2, 12); m.u('glass').box(2.2, 18.7, 2.4, 1.4, 1.2, 1.8, 0.15); m.u('teamL').box(-6.6, 18.9, 2, 0.8, 0.5, 0.8, 0);
    m.u('gun'); for (const y of [13.4, 16.4]) m.tube([[-10.4, y, -5], [-12.6, y, -5], [-12.6, y, 5], [-10.4, y, 5]], 0.25, 4); m.u('olive').box(-11.6, 14.8, 1.8, 2, 2.4, 5, 0.3).cylZ(-11.6, 14.4, -3, 1.1, 3, 8); antenna(m, -7.6, 18.2, -4.2, 8);
    m.part(5).push().move(4.6, 15.4, 0).rotZ(0.3); m.u('dark').box(0.6, 0, 0, 4.4, 4.2, 4.6, 0.6); m.u('gun').cylX(2, 0, 0, 1.9, 1.65, 9, 14, 0.2); m.cylX(11, 0, 0, 1.35, 1.2, 12.4, 14, 0.15); m.u('steel').cylX(10.4, 0, 0, 1.75, 1.75, 1.2, 14).cylX(16.4, 0, 0, 1.5, 1.5, 0.8, 14);
    m.u('gun').box(24.6, 0, 0, 3.6, 2.6, 3.4, 0.4); m.u('black').box(24, 0, 0, 0.7, 1.6, 3.6, 0.05).box(25.4, 0, 0, 0.7, 1.6, 3.6, 0.05).cylX(26.2, 0, 0, 0.8, 0.8, 0.4, 10, 0.05); m.pop();
    return { turret: [-1, 12, 0], leg: [0, 0, 5], dust: 10 };
  },
  wasp(m) {                                           // 쌍발 공격기
    m.push().move(0, 0.4, 0).rotZ(-Math.PI / 2).scale(0.72, 1, 1); m.u('white').lathe(0, 0, 0, [[0.9, -12], [2.2, -10.5], [3.1, -6], [3.4, 0], [3.1, 5], [2.3, 9.5], [1.3, 13], [0.35, 15.6], [0, 15.8]], 18, { crease: 1 }); m.pop();
    m.u('glass').push().move(6, 1.7, 0).scale(4.2, 1.7, 1.55).ball(0, 0, 0, 1, 14, 8).pop(); m.u('gun').lathe(15.4, 0.4, 0, [], 3).cylX(15, 0.4, 0, 0.18, 0.12, 2.6, 5, 0);
    for (const s of [-1, 1]) {
      // 날개와 꼬리
      const fz = (l) => (s > 0 ? l : l.map(([x, z]) => [x, -z]).reverse());
      m.u('white').prism(fz([[4.6, 2.2], [-1.4, 8.4], [-6.4, 8.4], [-7.4, 2.2]]), -0.45, 0.55, 0.22); m.u('team').prism(fz([[-1.4, 8.4], [-5.6, 14], [-9.4, 14], [-6.4, 8.4]]), -0.32, 0.42, 0.2);
      m.u('dark').box(-7.2, 0.05, s * 14.2, 5.4, 0.9, 0.8, 0.2); m.u('teamL').box(-4.4, 0.1, s * 14.3, 0.5, 0.5, 0.5, 0);
      m.u('team').push().move(-9.4, 1.8, s * 2.6).rotX(s * 0.42); m.extZ([[-3, 0], [2.4, 0], [-1.6, 5], [-3.6, 5]], -0.25, 0.25, 0.12); m.pop();
      // 엔진
      m.push().move(0.6, 0.2, s * 4).rotZ(Math.PI / 2); m.u('white').lathe(0, 0, 0, [[1.3, 0], [1.75, 0.3], [2.05, 3], [2.05, 9], [1.6, 12]], 14); m.u('black').lathe(0, 0, 0, [[0, 0.8], [1.3, 0.02]], 14); m.u('gun').lathe(0, 0, 0, [[1.62, 11.8], [1.75, 14], [1.55, 15], [1.35, 14.6], [1.2, 13]], 14); m.u('teamL', { emis: 0.9 }).lathe(0, 0, 0, [[1.25, 13], [0, 13.4]], 14); m.pop();
      // 무장
      m.u('gun').box(-3, -1, s * 7.2, 4, 1.2, 0.5, 0.1); m.u('olive').cylX(-6, -1.9, s * 7.2, 0.62, 0.62, 6.4, 8, 0.12); m.u('dark').push().move(0.4, -1.9, s * 7.2).rotZ(-Math.PI / 2).lathe(0, 0, 0, [[0.62, 0], [0.45, 0.8], [0, 1.4]], 8).pop();
      m.part(7); m.u('gun').box(3.4, -1.7, s * 3, 5, 1.3, 1.2, 0.2).cylX(5.8, -1.7, s * 3, 0.36, 0.32, 5.4, 7, 0.05); m.part(0);
    }
    return { leg: [0, 0, 1.6], dust: -99 };
  },
  titan(m) {                                          // 대형 보행 전차
    for (const [s, p] of [[-1, 0], [1, 1]]) {
      const z = s * 11;
      m.part(3 + p); m.u('dark').cylZ(-1, 23, z, 4.2, 7, 16, 0.5); m.u('gun').limb(-1, 23, 3.4, 13, z, 6.4, 5.4, 5.6); m.u('paint').limb(2.6, 22.6, 6.4, 13.8, z, 2.4, 2, 7.6, 0.45); m.u('steel').tube([[-4.4, 20.6, z + s * 2], [0.6, 12.2, z + s * 2]], 0.8, 8); m.u('gun').tube([[-4.8, 21.4, z + s * 2], [-2.2, 17, z + s * 2]], 1.2, 8);
      m.part(8 + p); m.u('dark').cylZ(3.4, 13, z, 3.4, 7.4, 14, 0.4); m.u('gun').limb(3.4, 13, -1.6, 3.8, z, 5, 4, 4.8); m.u('team').limb(6, 12.8, 1.6, 4.4, z, 2.4, 2.2, 7.4, 0.45); m.u('steel').tube([[0.6, 12.4, z - s * 2], [-4, 4.8, z - s * 2]], 0.7, 8);
      m.u('dark').cylZ(-1.6, 3.8, z, 2.4, 6.6, 12, 0.3); m.u('gun').taper(1.4, 0, z, 13.4, 9.6, 3, 9, 7.4, -1.4, 0, 0.6); m.u('paint').taper(3.4, 2.4, z, 6.6, 7, 1.8, 4.4, 5.6, -0.8, 0, 0.35); m.u('steel').box(8, 0.9, z - 3, 2.4, 1.8, 2.4, 0.3).box(8, 0.9, z + 3, 2.4, 1.8, 2.4, 0.3); m.u('gun').box(-7, 1, z, 3.4, 2, 6, 0.4);
    }
    m.part(0); m.u('dark').box(-1, 22.6, 0, 9, 5.4, 15, 0.8); m.u('tech').cyl(-1, 24.6, 0, 6.6, 6.6, 2.6, 18); m.u('gun'); for (const s of [-1, 1]) m.tube([[-5, 24, s * 4], [-7.4, 27, s * 5], [-7, 31, s * 5]], 0.7, 6);
    m.u('olive').taper(-0.4, 27, 0, 15, 19, 5, 19, 23, 0.6, 0, 0.8); m.u('paint').taper(0.2, 32, 0, 19, 23, 7, 15, 19, -0.8, 0, 0.9);
    m.u('team').taper(9.2, 29, 0, 2, 13, 7.4, 2, 10.6, -0.8, 0, 0.5); m.u('dark').box(9.8, 27.4, 0, 2.4, 2.4, 9, 0.4); m.u('tech').box(-9.6, 32, 0, 3.4, 9.6, 15, 0.5);
    m.u('paint').taper(4.4, 39, 0, 8.4, 8.4, 4.4, 5.4, 6.4, -0.8, 0, 0.5); m.u('glass').push().move(7.7, 41, 0).rotZ(0.28).box(0, 0, 0, 0.8, 1.8, 6.2, 0.15).pop(); m.u('teamL').box(8.3, 39.2, 2.6, 0.4, 0.5, 1, 0).box(8.3, 39.2, -2.6, 0.4, 0.5, 1, 0); m.u('lamp').box(6.6, 43.4, 0, 0.8, 0.7, 1.8, 0); antenna(m, 1, 43, 3, 7); antenna(m, 1, 43, -3, 5);
    // 등의 기관부
    m.u('louver').taper(-9.8, 28, 0, 5.4, 12, 11, 4.6, 10, 0.4, 0, 0.6); m.u('hot', { emis: 0.42 }); for (let k = 0; k < 3; k++) m.box(-12.7, 30 + k * 2.6, 0, 0.3, 0.7, 7.4, 0); m.u('gun'); for (const s of [-1, 1]) m.lathe(-9, 38.6, s * 3.4, [[1.7, 0], [1.7, 5], [1.35, 5.4], [1.35, 4.4]], 10);
    for (const s of [-1, 1]) {
      m.part(0); m.u('dark').cylZ(0, 34, s * 13, 4, 4.4, 16, 0.5); m.u('team').push().move(-0.4, 34.6, s * 15.8).rotX(s * 0.16).taper(0, 0, 0, 14, 8.4, 5.6, 10.4, 6, 0, -s * 0.4, 0.9).pop(); m.u('paint').box(-0.4, 32.4, s * 19.4, 11, 5, 1, 0.3);
      // 어깨 로켓함
      m.u('olive').box(-4.6, 42.4, s * 9.6, 8, 4.4, 5.4, 0.4); m.u('black').box(-0.5, 42.4, s * 9.6, 0.4, 3.6, 4.6, 0.05); m.u('white'); for (const y of [-0.9, 0.9]) for (const q of [-1.3, 1.3]) m.push().move(-0.5, 42.4 + y, s * 9.6 + q).rotZ(-Math.PI / 2).lathe(0, 0, 0, [[0.6, 0], [0.45, 0.6], [0, 1]], 7).pop();
      // 주포
      m.part(7); m.u('gun').limb(0, 33, 2, 28.6, s * 16.8, 5, 4.4, 4); m.u('paint').box(3.6, 28, s * 17.4, 10, 6.6, 6, 0.7); m.u('team').box(3.4, 28.4, s * 20.6, 6.6, 3.6, 0.5, 0.15); m.u('tech').cylX(-3.4, 28, s * 17.4, 2.6, 2.6, 3, 12);
      m.u('gun').cylX(8.4, 28, s * 17.4, 2.5, 2.3, 5, 16, 0.3).cylX(13, 28, s * 17.4, 1.65, 1.5, 9.4, 14, 0.2); m.u('steel').cylX(12.8, 28, s * 17.4, 2.1, 2.1, 1, 14).cylX(16.8, 28, s * 17.4, 1.9, 1.9, 0.8, 14); m.u('dark').cylX(21, 28, s * 17.4, 2.4, 2.4, 3, 14, 0.35); m.u('black').cylX(23.9, 28, s * 17.4, 1.3, 1.3, 0.3, 12, 0.03);
    }
    return { joint: [-1, 23, 3.4, 13], leg: [0.34, 0.5, 3.6], dust: 9 };
  },

  /* ---------- 건물 ---------- */
  core(m) {                                           // 지휘 본부 겸 광석 하역장
    slab(m, 128);
    const oct = (r, y0, y1, b, k) => m.prism(Array.from({ length: 8 }, (_, i) => { const a = (i + 0.5) * TAU / 8; return [Math.cos(a) * r, Math.sin(a) * r]; }), y0, y1, b, k);
    m.u('conc'); oct(50, 2, 8, 0.8); m.u('paint'); oct(47, 8, 22, 1.2, 0.94); m.u('dark'); oct(42.4, 22, 23.6, 0.3); m.u('white'); oct(43, 23.6, 33, 0.9, 0.95); m.u('team'); oct(41.8, 33, 35.4, 0.6);
    for (let k = 0; k < 8; k++) {
      m.push().rotY((k * TAU) / 8);
      if (k !== 2) { m.u('paint').taper(44.6, 2, 0, 9, 8, 17, 4, 6, -2.4, 0, 0.6); m.u('gun').box(47.6, 8.4, 0, 1.4, 5, 4.4, 0.25); }
      m.u('dark').box(39.2, 28.4, 0, 1.6, 4.4, 22, 0.2); m.u('win'); for (let q = -4; q <= 4; q++) if ((q * 7 + k * 5) % 4 !== 0) m.box(40.15, 28.4, q * 2.35, 0.2, 2.6, 1.7, 0); m.pop();
      m.push().rotY(((k + 0.5) * TAU) / 8); m.u('gun').box(43.6, 15, 0, 2, 13, 3, 0.3).box(41, 29, 0, 1.6, 9, 2, 0.25); m.u('lamp').box(44.8, 19, 0, 0.5, 1.2, 1.6, 0); m.pop();
    }
    // 옥상: 난간, 설비, 관제 돔
    rail(m, Array.from({ length: 17 }, (_, i) => { const a = (i * TAU) / 16; return [Math.cos(a) * 36, 35.2, Math.sin(a) * 36]; }), 3.2);
    m.u('siding').cyl(0, 35, 0, 25, 24.4, 5.4, 24, 0.5); m.u('glass').lathe(0, 40.2, 0, [[23.6, 0], [22.8, 4.6]], 24); m.u('gun'); for (let k = 0; k < 12; k++) m.push().rotY((k * TAU) / 12).box(23.5, 42.6, 0, 0.7, 5, 0.9, 0.1).pop(); m.u('dark').lathe(0, 44.6, 0, [[23.6, 0], [24, 0.8], [23, 1.6]], 24);
    m.u('white').dome(0, 45.8, 0, 22.6, 15.4, 28, 8); m.u('gun'); for (let k = 0; k < 8; k++) { m.push().rotY((k * TAU) / 8 + 0.2); for (let q = 0; q < 6; q++) { const a = (q / 7) * 1.5708, b = ((q + 1) / 7) * 1.5708; m.tube([[Math.cos(a) * 22.8, 45.8 + Math.sin(a) * 15.6, 0], [Math.cos(b) * 22.8, 45.8 + Math.sin(b) * 15.6, 0]], 0.42, 4); } m.pop(); } m.cyl(0, 60.4, 0, 4.4, 3.8, 2.4, 14);
    ac(m, 30, 35.2, -10, 6, 4, 6); ac(m, -30, 35.2, 8, 7, 4.4, 6); ac(m, -29, 35.2, -4, 5, 3.4, 4.4); m.u('copper').tube([[28, 36.4, 8], [31, 36.4, 14], [24, 36.4, 22], [12, 36.4, 29]], 0.9, 7);
    // 하역 문과 경사로
    m.u('dark').box(0, 12, 46.4, 30, 20, 7, 0.7); m.u('black').box(0, 11, 49.8, 24, 15.6, 1.2, 0.1); m.u('siding'); for (let k = 0; k < 4; k++) m.box(0, 16.8 - k * 0.1, 50 + k * 0.05, 23, 1.6, 0.6, 0.1); hazard(m, 0, 20.4, 50.2, 26, 2, 0.8, 10); m.u('win', { emis: 0.36 }).box(0, 7.4, 50.5, 20, 7, 0.2, 0);
    m.u('conc').extZ([[-13, 0], [13, 0], [13, 3], [-13, 3]], 49, 58, 0.4); m.u('steel').box(0, 3.1, 54, 18, 0.5, 8, 0.1); for (const s of [-1, 1]) { m.u('hazY').box(s * 13.6, 5.4, 54.6, 1.4, 5, 1.4, 0.2); lampPost(m, s * 17.6, 3, 52, 17, -Math.PI / 2); }
    // 모서리의 저장 탱크와 배관
    for (const [x, z, h] of [[-46, -46, 19], [46, -46, 24], [-46, 46, 15], [46, 46, 19]]) {
      m.u('white').lathe(x, 2, z, [[8.6, 0], [9.4, 0.6], [9.4, h - 4], [8, h - 1], [4.4, h + 0.4], [0, h + 0.8]], 20); m.u('team').lathe(x, 2, z, [[9.55, h * 0.45], [9.55, h * 0.45 + 2.4]], 20); m.u('gun').lathe(x, 2, z, [[9.6, 1.4], [9.8, 1.8], [9.8, 2.6], [9.6, 3]], 20).cyl(x, h + 2, z, 1.6, 1.6, 1.4, 10);
      const sx = Math.sign(x), sz = Math.sign(z); m.u('copper').tube([[x - sx * 8, 6, z], [sx * 33, 6, z], [sx * 33, 6, sz * 34]], 1.2, 8); m.u('steel').tube([[x, 9, z - sz * 9], [x, 9, sz * 30], [sx * 38, 9, sz * 24]], 0.9, 7);
    }
    // 레이더 (회전)
    m.part(2); m.u('gun').lathe(0, 62.6, 0, [[1.9, 0], [1.9, 5], [1.2, 5.4], [1.2, 7]], 10).box(0, 69.4, 0, 3, 3, 9, 0.4); m.u('white').push().move(2.4, 70.4, 0).rotZ(0.12); for (let k = -3; k <= 3; k++) m.push().rotY(k * -0.05).box(0, 0, k * 3.6, 0.7, 7, 3.5, 0.12).pop(); m.pop(); m.u('gun').box(1, 70.4, 0, 1.4, 1, 24, 0.2); m.u('red').lathe(0, 71, 0, [[0.7, 0], [0.7, 0.9], [0, 1.2]], 7);
    return { spin: [0, 0, 0, 0.8], spinAxis: [0, 1, 0], dust: 16 };
  },
  habitat(m) {                                        // 원통형 거주 모듈 두 동
    slab(m, 64);
    for (const z of [-12.6, 12.6]) {
      m.push().move(0, 12.4, z).rotZ(-Math.PI / 2); m.u('white').lathe(0, 0, 0, [[0, -26.6], [4, -26.2], [7.4, -24.4], [9.2, -21], [9.4, -19], [9.4, 19], [9.2, 21], [7.4, 24.4], [4, 26.2], [0, 26.6]], 24, { crease: 0.9 });
      m.u('gun'); for (const y of [-19.6, -6.4, 6.4, 19.6]) m.lathe(0, 0, 0, [[9.4, y - 0.8], [10, y - 0.5], [10, y + 0.5], [9.4, y + 0.8]], 24); m.u('team').lathe(0, 0, 0, [[9.62, -17.6], [9.62, -9.4]], 24); m.u('dark').lathe(0, 0, 0, [[4.4, 25.8], [4.4, 27.6], [3.6, 28], [0, 28]], 14); m.u('steel').lathe(0, 0, 0, [[1.4, 28], [1.4, 28.7], [0, 28.7]], 8); m.pop();
      const s = Math.sign(z); for (const x of [-3.6, 0, 3.6, 10, 13.4, 16.8]) { m.push().move(x, 12.4, z).rotX(s * -0.28); m.u('dark').box(0, 0, s * 9.4, 2.7, 2.7, 0.7, 0.2); m.u('win', { emis: x > 9 ? 0.45 : 0.36 }).box(0, 0, s * 9.72, 1.9, 1.9, 0.2, 0); m.pop(); }
      m.u('conc'); for (const x of [-15, 13]) m.taper(x, 1.8, z, 5, 17, 4.6, 4, 14, 0, 0, 0.4); m.u('gun').box(-4, 21.9, z, 14, 0.5, 3.4, 0.1); rail(m, [[-10.6, 22, z + s * 1.7], [2.6, 22, z + s * 1.7]], 2.2);
      m.u('siding').box(9, 22.6, z, 5, 2.4, 4.4, 0.3); m.u('copper').tube([[11.6, 22.4, z], [16, 22.4, z], [18, 19.6, z + s * 5], [18, 3, z + s * 9.6]], 0.6, 6);
    }
    m.u('paint').box(2, 11, 0, 11, 8, 10, 0.7); m.u('dark').box(2, 9, 0, 7, 9, 10.4, 0.4); m.u('team').box(2, 15.6, 0, 8, 1.4, 6.4, 0.25);
    m.u('dark'); for (let k = 0; k < 6; k++) m.box(-22 - k * 0.0, 3 + k * 1.5, 0, 4, 0.4, 5 - k * 0.0, 0.05); m.u('gun').tube([[-24, 2, 2.6], [-24, 14, 2.6]], 0.35, 5).tube([[-24, 2, -2.6], [-24, 14, -2.6]], 0.35, 5); m.u('siding').box(-14, 6, 0, 6, 8, 5, 0.4); m.u('white').lathe(17, 2, 0, [[3.2, 0], [3.4, 0.5], [3.4, 7], [2.4, 8.6], [0, 9]], 14);
    antenna(m, -16, 21.6, -12.6, 13); m.u('red').lathe(-16, 34.4, -12.6, [[0.55, 0], [0.55, 0.8], [0, 1.1]], 6);
    return { dust: 12 };
  },
  reactor(m) {                                        // 지열 발전로
    slab(m, 64);
    m.u('conc').cyl(0, 2, 0, 24.6, 23.6, 4, 28, 0.6); m.u('paint').lathe(0, 5.8, 0, [[20.6, 0], [21, 0.6], [20.4, 9], [18, 17], [17.2, 21], [17.2, 21.4]], 28); m.u('dark').lathe(0, 5.8, 0, [[17.2, 21], [18.2, 21.4], [18.2, 23.6], [16.4, 24.2]], 28); m.u('team').lathe(0, 5.8, 0, [[18.35, 21.8], [18.35, 23.2]], 28);
    m.u('copper'); for (const [y, r] of [[8.4, 22], [10.6, 21.9], [12.8, 21.8], [15, 21.4]]) m.lathe(0, y, 0, [[r - 0.8, -0.8], [r, -0.55], [r + 0.4, 0], [r, 0.55], [r - 0.8, 0.8]], 28, { crease: 1.4 });
    for (let k = 0; k < 8; k++) { m.push().rotY((k * TAU) / 8 + 0.2); m.u('gun').extZ([[19, 5], [26.4, 3], [26.4, 7], [21, 20], [18, 24], [17, 24]], -1.2, 1.2, 0.3); m.u('steel').box(25, 5, 0, 3.4, 0.8, 3.6, 0.15); m.pop(); }
    m.u('dark').lathe(0, 29.6, 0, [[16.4, 0], [15, 2.6], [12.4, 4], [11, 4.4]], 24); m.u('hot', { emis: 0.92 }).lathe(0, 33, 0, [[11.2, 0], [7, 1.2], [0, 1.8]], 20); m.u('gun').lathe(0, 33.6, 0, [[11.2, 0], [12, 0.4], [12, 1.8], [10.8, 2.2], [10.4, 0.8]], 24);
    m.u('gun'); for (let k = 0; k < 6; k++) m.push().rotY((k * TAU) / 6).tube([[12.4, 33, 0], [12.4, 41, 0], [6, 46.4, 0]], 0.8, 6).pop(); m.u('dark').lathe(0, 45, 0, [[7.6, 0], [8, 0.4], [8, 2.2], [6.6, 3], [0, 3.2]], 18); m.u('steel').lathe(0, 40.6, 0, [[12.2, 0], [13, 0.3], [13, 0.9], [12.2, 1.2]], 24);
    m.u('white').lathe(-22, 2, 22, [[4.6, 0], [5, 0.6], [5, 11], [3.6, 13.4], [0, 14]], 16).lathe(23, 2, 22, [[3.6, 0], [4, 0.5], [4, 8], [2.8, 10], [0, 10.4]], 14); m.u('steel').tube([[-22, 13, 22], [-22, 18, 22], [-14, 18, 14]], 1, 7).tube([[23, 8, 22], [16, 8, 15]], 0.9, 7); m.u('tech').box(24, 6, -21, 7, 9, 9, 0.5); m.u('siding').box(-23, 6, -22, 9, 8, 7, 0.5); m.u('win').box(-23, 7, -18.4, 5, 1.4, 0.2, 0); m.u('teamL').box(24, 10.8, -21, 2, 0.5, 2, 0);
    return { pulse: 0.35, dust: 12 };
  },
  assembly(m) {                                       // 조립 공장
    slab(m, 96);
    m.u('conc').box(0, 4, -6, 84, 5, 66, 0.6); m.u('siding').box(0, 16.6, -6, 80, 21, 62, 0.6);
    m.u('gun'); for (let x = -40; x <= 40; x += 16) for (const z of [25.4, -37.4]) m.box(x, 15.4, z, 2.2, 23, 1.8, 0.25); for (const s of [-1, 1]) for (let z = -30; z <= 20; z += 12.5) m.box(s * 40.4, 15.4, z, 1.8, 23, 2.2, 0.25);
    m.u('paint').extX([[-33, 27], [33, 27], [30, 32], [22, 38], [10, 41.4], [-10, 41.4], [-22, 38], [-30, 32]].map(([z, y]) => [z - 6, y]), -41, 41, 0.7);
    m.u('gun'); for (let x = -36; x <= 36; x += 12) m.extX([[-34.4, 26.4], [-31.4, 32.6], [-22.8, 39], [-10.2, 42.6], [10.2, 42.6], [22.8, 39], [31.4, 32.6], [34.4, 26.4]].map(([z, y]) => [z - 6, y]).reverse().slice().reverse(), x - 0.8, x + 0.8, 0.2);
    for (let k = 0; k < 6; k++) { const x = -30 + k * 12; m.push().move(x, 36.4, 13.6).rotX(0.52); m.u('dark').box(0, 0, 0, 8.4, 0.8, 7.6, 0.15); m.u('glass').box(0, 0.45, 0, 7.4, 0.3, 6.6, 0.05); m.pop(); }
    m.u('team').box(0, 25, 25.4, 82, 3.4, 1.4, 0.3).box(41, 25, -6, 1.4, 3.4, 62, 0.3).box(-41, 25, -6, 1.4, 3.4, 62, 0.3);
    // 정문
    m.u('gun').box(0, 13, 26.2, 44, 22.4, 2.4, 0.5); m.u('black').box(0, 11.6, 27.4, 38, 18, 0.6, 0.1); m.u('siding'); for (let k = 0; k < 5; k++) m.box(0, 19.6 - k * 2.1, 27.9, 37, 1.9, 0.5, 0.12); hazard(m, 0, 23, 27.6, 40, 2, 0.8, 14); m.u('win', { emis: 0.4 }).box(0, 6.6, 27.8, 36, 6, 0.15, 0);
    m.u('conc').box(0, 2.4, 36, 42, 1.4, 17, 0.3); m.u('hazY').box(-15, 3.2, 36, 0.8, 0.12, 15, 0).box(15, 3.2, 36, 0.8, 0.12, 15, 0); for (const s of [-1, 1]) { m.u('hazY').box(s * 23.4, 6, 33, 1.6, 7, 1.6, 0.2); m.u('lamp').box(s * 25.6, 21, 27.4, 3, 1.4, 0.8, 0); m.u('dark').box(s * 25.6, 22.2, 27.6, 3.6, 0.8, 2, 0.15); }
    m.u('win', { emis: 0.34 }); for (const x of [-35, -30.4, 30.4, 35]) m.box(x, 15, 26.4, 3, 3.4, 0.4, 0); m.u('dark').box(33, 7.4, 26.4, 5, 8.6, 1, 0.2);
    ac(m, 24, 40.4, -16, 9, 5, 9); ac(m, -24, 40.4, -18, 8, 4.4, 8); m.u('gun').lathe(-8, 41, -18, [[2.6, 0], [2.6, 8], [3.2, 8.4], [3.2, 9.6], [2.2, 9.8], [2.2, 8]], 12).lathe(4, 41, -18, [[2, 0], [2, 6], [2.5, 6.3], [2.5, 7.4], [1.7, 7.4], [1.7, 6]], 12); m.u('copper').tube([[41.6, 8, -30], [41.6, 20, -30], [41.6, 20, 12], [41.6, 8, 12]], 1.1, 7);
    m.u('olive').box(-33, 6, 37, 7, 6, 6, 0.4).box(-26, 5, 39, 5, 4, 5, 0.35).box(-33, 11, 37.4, 5.4, 4, 5, 0.35); m.u('team').box(33, 6, 38, 11, 6.4, 6, 0.4); m.u('gun'); for (let k = -2; k <= 2; k++) m.box(33 + k * 2.2, 6, 41.1, 0.5, 5.4, 0.3, 0.05);
    return { pulse: 0.5, dust: 14 };
  },
  foundry(m) {                                        // 제련소를 낀 중장비 공장
    slab(m, 96);
    m.u('conc').box(0, 5, -4, 84, 7, 74, 0.7); m.u('siding', { col: '#77726a' }).box(0, 19, -4, 80, 24, 70, 0.7); m.u('gun'); for (let x = -40; x <= 40; x += 20) m.box(x, 18, 31.2, 2.8, 27, 2, 0.3); for (const s of [-1, 1]) for (let z = -34; z <= 26; z += 15) m.box(s * 40.4, 18, z, 2, 27, 2.8, 0.3);
    m.u('dark').box(0, 31.6, -4, 82, 1.6, 72, 0.3); m.u('paint').box(13, 40, -10, 50, 16, 44, 0.8); m.u('louver').box(13, 41, 12.2, 42, 9, 1, 0.2).box(38.4, 41, -10, 1, 9, 36, 0.2); m.u('siding').extX([[-24, 48], [24, 48], [14, 54], [-14, 54]].map(([z, y]) => [z - 10, y]), -12, 38, 0.6);
    // 굴뚝
    for (const [x, z, r, y1] of [[-24, -22, 8.4, 80], [-24, 5, 6.6, 68]]) {
      const h = y1 - 32; m.u('conc', { col: '#7f776c' }).lathe(x, 32, z, [[r + 2.4, 0], [r + 2, 3], [r, 6], [r * 0.8, h], [r * 0.62, h], [r * 0.6, h - 8]], 22); m.u('gun'); for (const q of [0.3, 0.56, 0.8]) { const rr = lerp(r, r * 0.8, q) + 0.2; m.lathe(x, 32 + h * q, z, [[rr, 0], [rr + 0.9, 0.2], [rr + 0.9, 1.4], [rr, 1.6]], 22); }
      const rr = r * 0.82 + 0.15; m.u('team').lathe(x, 32 + h * 0.87, z, [[rr, 0], [rr - 0.15, h * 0.075]], 22); m.u('black').lathe(x, 32 + h - 3, z, [[r * 0.62, 0], [0, 0.1]], 16); m.u('red').box(x + r * 0.8 + 0.4, 32 + h * 0.8 + 2, z, 0.8, 0.8, 0.8, 0); m.u('gun').tube([[x + r * 0.95 + 1, 34, z + 1], [x + r * 0.8 + 1, 32 + h - 1, z + 1]], 0.3, 4).tube([[x + r * 0.95 + 1, 34, z - 1], [x + r * 0.8 + 1, 32 + h - 1, z - 1]], 0.3, 4);
    }
    // 배관과 탱크
    m.u('copper').tube([[-22, 38, -8], [-10, 38, -8], [-10, 46, -8]], 2, 9).tube([[-20, 44, -26], [-6, 44, -26], [-6, 52, -26], [6, 56, -26]], 2.4, 9); m.u('steel').tube([[-36, 33, 22], [-36, 38, 22], [-14, 38, 22], [-14, 33, 24]], 1.4, 8).tube([[-36, 33, 26], [-36, 36, 26], [-14, 36, 26], [-14, 33, 28]], 1, 8);
    ac(m, 2, 53.8, -10, 9, 4.6, 9); ac(m, 26, 53.8, -10, 9, 4.6, 9); m.u('white').push().move(-28, 36.6, 16).rotZ(-Math.PI / 2).lathe(0, 0, 0, [[0, -9], [3, -8.4], [4.4, -6], [4.4, 6], [3, 8.4], [0, 9]], 16, { crease: 0.9 }).pop();
    // 용광로 입구
    m.u('gun').box(-22, 14, 31.8, 24, 17, 3, 0.6); m.u('black').box(-22, 13, 33.2, 19, 11.6, 0.8, 0.2); m.u('hot', { emis: 0.86 }).box(-22, 11.4, 33.7, 16, 7, 0.15, 0); m.u('gun'); for (let k = -3; k <= 3; k++) m.box(-22 + k * 2.5, 12.6, 34, 0.8, 10.4, 0.7, 0.1);
    // 출고 문
    m.u('gun').box(20, 14, 31.8, 36, 23, 2.4, 0.5); m.u('siding'); for (let k = 0; k < 8; k++) m.box(20, 4.6 + k * 2.3, 33.3, 30, 2.1, 0.6, 0.12); hazard(m, 20, 24.2, 33.2, 33, 2, 0.8, 12); m.u('conc').box(20, 2.4, 39, 34, 1.4, 12, 0.3); for (const s of [2, 38.6]) m.u('hazY').box(s, 6, 37, 1.6, 7, 1.6, 0.2); m.u('team').box(0, 29.4, 31.6, 82, 3, 1.2, 0.3); m.u('lamp').box(4.6, 25.6, 33.2, 2.4, 1, 0.6, 0).box(35.4, 25.6, 33.2, 2.4, 1, 0.6, 0).box(-34, 25.6, 33.2, 2.4, 1, 0.6, 0);
    // 환풍기 (회전)
    m.push().move(22, 40, 12.6).rotX(Math.PI / 2); m.u('gun').lathe(0, 0, 0, [[8.4, -0.6], [8.8, 0], [8.8, 2.4], [7.6, 2.6], [7.4, 0.4], [0, 0.3]], 24); m.part(2); m.u('steel'); for (let k = 0; k < 6; k++) m.push().rotY((k * TAU) / 6).move(4, 1.5, 0).rotX(0.5).box(0, 0, 0, 6.4, 0.3, 3, 0.05).pop(); m.u('dark').cyl(0, 0.6, 0, 1.6, 1.4, 2, 10); m.part(0); m.pop();
    return { spin: [22, 40, 14, 3.2], spinAxis: [0, 0, 1], pulse: 0.3, dust: 14 };
  },
  skydock(m) {                                        // 착륙장과 관제탑
    slab(m, 96);
    const ring = (r) => Array.from({ length: 12 }, (_, i) => { const a = (i + 0.5) * TAU / 12; return [Math.cos(a) * r, Math.sin(a) * r]; });
    m.u('gun').prism(ring(39), 2, 7, 0.5, 1.04); m.u('conc', { col: '#77736c' }).prism(ring(41.4), 7, 9.6, 0.5);
    m.u('hazY'); for (let k = 0; k < 24; k++) m.push().rotY((k * TAU) / 24).box(29, 9.66, 0, 1.3, 0.12, 5.4, 0).pop(); m.u('white'); for (const s of [-1, 1]) m.box(s * 6, 9.66, 2, 2.4, 0.12, 18, 0); m.box(0, 9.66, 2, 9.8, 0.12, 2.4, 0); m.u('teamL', { emis: 0.7 }); for (let k = 0; k < 12; k++) m.push().rotY((k * TAU) / 12).cyl(37, 9.5, 0, 0.8, 0.7, 0.7, 8, 0.1).pop();
    m.u('black'); for (let k = 0; k < 12; k++) m.push().rotY(((k + 0.5) * TAU) / 12).box(39.3, 4.6, 0, 1.6, 2.6, 12, 0.2).pop();
    rail(m, Array.from({ length: 11 }, (_, i) => { const a = 0.5 + (i * 2.2) / 10; return [Math.cos(a) * 40.4, 9.5, Math.sin(a) * 40.4]; }), 3);
    for (const [x, z] of [[38, -38], [-38, 38], [38, 38]]) { m.u('paint').taper(x, 2, z, 9, 9, 16, 6, 6, 0, 0, 0.6); m.u('team').box(x, 14, z, 7.4, 3, 7.4, 0.3); m.u('gun').lathe(x, 18, z, [[1, 0], [1, 7], [0.6, 7.2], [0.6, 9]], 8); m.u('lamp').push().move(x, 24, z).rotY(Math.atan2(-z, -x)).box(1.6, 0, 0, 1.4, 1.8, 4, 0).pop(); }
    // 관제탑
    m.u('conc').box(-31, 5, -31, 20, 7, 20, 0.6); m.u('paint').taper(-31, 8, -31, 14, 14, 30, 11, 11, 0, 0, 0.8); m.u('gun').box(-31, 23, -24.6, 3, 28, 1.6, 0.3).box(-24.6, 23, -31, 1.6, 28, 3, 0.3); m.u('team').taper(-31, 36, -31, 11.6, 11.6, 3, 16, 16, 0, 0, 0.4); m.u('dark').box(-31, 39.4, -31, 17.4, 1.2, 17.4, 0.3);
    m.u('glass').taper(-31, 40, -31, 14.6, 14.6, 6, 17, 17, 0, 0, 0.2); m.u('gun'); for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) m.tube([[-31 + a * 7.3, 40, -31 + b * 7.3], [-31 + a * 8.5, 46, -31 + b * 8.5]], 0.6, 5); for (const q of [-3, 3]) m.tube([[-31 + q, 40, -23.6], [-31 + q, 46, -22.4]], 0.35, 4).tube([[-23.6, 40, -31 + q], [-22.4, 46, -31 + q]], 0.35, 4); m.u('win', { emis: 0.35 }).box(-31, 40.6, -31, 11, 1, 11, 0);
    m.u('white').box(-31, 47, -31, 18.6, 1.8, 18.6, 0.5); ac(m, -34, 47.8, -34, 5, 2.6, 5); m.u('white').push().move(-27, 48, -28).rotZ(0.7).lathe(0, 0, 0, [[0.5, 0], [0.5, 1.4], [2.6, 2.4], [3.4, 3.6], [3.2, 3.6], [0, 2.2]], 14).pop(); antenna(m, -35, 48, -27, 12); m.u('red').lathe(-35, 59.8, -27, [[0.6, 0], [0.6, 0.8], [0, 1.1]], 6); m.u('win', { emis: 0.3 }); for (let k = 0; k < 4; k++) m.box(-28.4 + (k & 1) * -5, 14 + k * 5, -24.5 + k * 0.23, 1.6, 2, 0.4, 0);
    m.u('white').push().move(8, 7, -41).rotZ(-Math.PI / 2).lathe(0, 0, 0, [[0, -11], [3, -10.2], [4.4, -8], [4.4, 8], [3, 10.2], [0, 11]], 16, { crease: 0.9 }).pop(); m.u('gun').box(2, 4, -41, 2, 5, 8, 0.2).box(14, 4, -41, 2, 5, 8, 0.2);
    return { pulse: 0.5, dust: 12 };
  },
  lab(m) {                                            // 유리 돔 연구동
    slab(m, 96);
    m.u('conc').cyl(-4, 2, 4, 37, 36, 4.6, 30, 0.6); m.u('paint').lathe(-4, 6.4, 4, [[33.4, 0], [33.6, 0.6], [32.6, 8.4], [31.6, 9], [28, 9.4]], 30); m.u('team').lathe(-4, 6.4, 4, [[33.7, 5.2], [33.4, 7.4]], 30); m.u('copper').lathe(-4, 15, 4, [[29.4, 0], [30.2, 0.5], [30.2, 1.7], [29.2, 2.2]], 30);
    m.u('win', { emis: 0.36 }); for (let k = 0; k < 20; k++) if (k % 5 !== 4) m.push().move(-4, 10, 4).rotY((k * TAU) / 20).box(33.3, 0, 0, 0.4, 2, 4.4, 0).pop();
    m.u('glass', { col: '#22413f', rough: 0.07 }).dome(-4, 16.8, 4, 28, 25, 30, 9);
    m.u('white'); const R = 28.3, H = 25.3, pt = (a, k) => { const t = (k / 5) * 1.5708; return [-4 + Math.cos(a) * Math.cos(t) * R, 16.8 + Math.sin(t) * H, 4 + Math.sin(a) * Math.cos(t) * R]; };
    for (let k = 0; k < 10; k++) { const a = (k * TAU) / 10; for (let q = 0; q < 4; q++) { const o = (q & 1) * TAU / 20, o2 = ((q + 1) & 1) * TAU / 20; m.tube([pt(a + o, q), pt(a + o2, q + 1)], 0.42, 4); m.tube([pt(a + o, q), pt(a + o2 - TAU / 10 * (o2 > o ? 0 : 0) + (o2 > o ? -TAU / 10 : TAU / 10), q + 1)], 0.42, 4); if (q) m.tube([pt(a + o, q), pt(a + o + TAU / 10, q)], 0.42, 4); } } m.u('gun').cyl(-4, 40.4, 4, 5.4, 4.6, 2.4, 14);
    m.u('white').box(31, 17, -29, 26, 30, 26, 0.9); m.u('gun').box(31, 32.6, -29, 27, 1.4, 27, 0.4); m.u('dark').box(31, 25, -15.6, 21, 5, 0.8, 0.2).box(31, 14, -15.6, 21, 5, 0.8, 0.2).box(44.4, 25, -29, 0.8, 5, 21, 0.2); m.u('win'); for (const y of [25, 14]) for (let k = 0; k < 6; k++) if ((k + y) % 4) m.box(22.6 + k * 3.4, y, -15.1, 2.6, 3.4, 0.3, 0); m.u('team').box(31, 20, -15.6, 26.4, 2, 0.9, 0.2).box(44.4, 20, -29, 0.9, 2, 26.4, 0.2);
    ac(m, 26, 33.2, -34, 8, 4, 8); ac(m, 38, 33.2, -24, 7, 3.6, 7); m.u('steel').tube([[18, 20, -22], [10, 20, -20], [6, 16, -20]], 1.6, 9); antenna(m, 40, 33.2, -38, 14); m.u('white').lathe(-37, 2, -36, [[5, 0], [5.4, 0.6], [5.4, 13], [4, 15.4], [0, 16]], 16).lathe(-26, 2, -40, [[4, 0], [4.4, 0.5], [4.4, 9], [3.2, 11], [0, 11.6]], 14); m.u('copper').tube([[-37, 14, -36], [-37, 19, -36], [-24, 19, -22], [-18, 14, -16]], 1, 7);
    // 접시 안테나 (회전)
    m.u('conc').cyl(32, 2, 32, 8, 7, 3, 16); m.u('gun').lathe(32, 5, 32, [[4.4, 0], [3.4, 2], [2.8, 16], [3.4, 17]], 12); m.part(2); m.u('dark').box(32, 24.4, 32, 6, 6, 7, 0.6); m.u('white').push().move(33.4, 29, 32).rotZ(-0.72).lathe(0, 0, 0, [[1.4, -2], [4, 0], [8.4, 2.4], [11.6, 6], [11.9, 6.2], [11.7, 6.5], [8, 3.1], [3.6, 1], [0, 0.4]], 26, { crease: 0.9 }); m.u('gun'); for (let k = 0; k < 3; k++) m.push().rotY((k * TAU) / 3).tube([[8.6, 3.4, 0], [0.5, 11, 0]], 0.3, 4).pop(); m.u('dark').cyl(0, 9.8, 0, 1.2, 0.8, 2.4, 9); m.pop();
    return { spin: [32, 0, 32, 0.35], spinAxis: [0, 1, 0], dust: 12 };
  },
  turret(m) {                                         // 쌍열 포탑
    slab(m, 64);
    m.u('conc').prism(Array.from({ length: 6 }, (_, i) => { const a = (i + 0.5) * TAU / 6; return [Math.cos(a) * 27, Math.sin(a) * 27]; }), 2, 9.4, 0.8, 0.86); m.u('paint'); for (let k = 0; k < 6; k++) { m.push().rotY((k * TAU) / 6); m.taper(20.6, 5, 0, 3, 17, 6.4, 1.6, 14, -2.4, 0, 0.4); m.u('gun').box(24, 3.6, 0, 1.6, 3, 5, 0.3); m.u('paint'); m.pop(); }
    m.u('dark').cyl(0, 9, 0, 14, 13.4, 3, 24, 0.4); m.u('gun').cyl(0, 11.6, 0, 11, 9.6, 5, 24, 0.4); m.u('steel').lathe(0, 13, 0, [[11, 0], [11.4, 0.2], [11.4, 1], [10.8, 1.2]], 24);
    for (const [x, z] of [[-17, 15], [17, -15]]) { m.u('olive').box(x, 11, z, 6, 4, 4, 0.35); m.u('gun').box(x, 13.2, z, 5, 0.4, 1, 0.05); } lampPost(m, -20, 8, -14, 9, 0.6);
    m.part(1); m.u('paint').taper(-1.4, 16.4, 0, 20, 17, 4.6, 22, 20, 0, 0, 0.6); m.taper(-1.4, 21, 0, 22, 20, 7.6, 14, 13, -1.6, 0, 0.8);
    for (const s of [-1, 1]) { m.u('team').push().move(-1, 21.4, s * 10).rotX(s * -0.38).taper(0, 0, 0, 17, 1.6, 7.6, 11, 1.4, -1, 0, 0.35).pop(); m.u('gun').box(-1, 18.6, s * 10.2, 13, 3.4, 2, 0.35); }
    m.u('tech').box(-11.6, 22, 0, 5, 7.4, 12, 0.6); m.u('gun').cyl(-5, 28, 3, 2.4, 2.2, 1.4, 14); m.u('glass').box(0.6, 29.4, -3, 3, 2.4, 3.4, 0.3); m.u('dark').box(-0.2, 28.6, -3, 4.2, 1, 4.4, 0.2); m.u('teamL').lathe(-5, 29.2, 3, [[0.8, 0], [0.8, 0.7], [0, 1]], 8); antenna(m, -9.6, 25.6, 4.4, 9);
    for (const z of [-5.4, 5.4]) { m.part(5); m.u('dark').box(8.6, 22.6, z, 5, 5.4, 5.2, 0.7); m.u('gun').cylX(10, 22.8, z, 1.9, 1.7, 7, 14, 0.2).cylX(16.6, 22.8, z, 1.2, 1.1, 9, 12, 0.12); m.u('steel').cylX(16.4, 22.8, z, 1.7, 1.7, 0.9, 12); m.u('dark').cylX(25, 22.8, z, 1.7, 1.7, 3, 12, 0.3); m.u('black').cylX(27.9, 22.8, z, 0.85, 0.85, 0.3, 10, 0.02); }
    return { turret: [0, 17, 0], leg: [0, 0, 4], dust: 10 };
  },

  /* ---------- 자원과 소품 ---------- */
  ore(m) {                                            // 바위를 뚫고 나온 공작석 결정
    const r = mulberry32(4242);
    m.u('rock', { col: '#5c4a3e' }).boulder(3, 0, 0.6, 0, 11.5, 5.4, 11, 0.4).boulder(1, 8, 0.4, 5.4, 5, 3.2, 4.6, 1).boulder(2, -8.4, 0.4, -4.4, 4.6, 3, 5, 2.2).boulder(4, -5, 0.2, 8, 5, 2.8, 4.4, 3); m.u('copper', { rough: 0.5 }).boulder(0, 6.4, 1.6, -6, 2.6, 2, 2.4, 1);
    const sh = (n, d, r0, h0) => { for (let k = 0; k < n; k++) { const a = (k * TAU) / n + r() * 0.7, q = d * (0.7 + r() * 0.5); m.u('crystal', { col: ['#2fa884', '#3dbd96', '#278f7c', '#46b7a4'][(r() * 4) | 0] }); m.shard(Math.cos(a) * q, 1.4, Math.sin(a) * q, r0 * (0.7 + r() * 0.6), h0 * (0.65 + r() * 0.6), 0.18 + (d / 14) * (0.4 + r() * 0.4), -a, 5 + ((r() * 2) | 0)); } };
    sh(3, 1.6, 2.7, 17); sh(6, 5, 1.9, 11.5); sh(8, 8.4, 1.25, 6.6);
    return { dust: -99 };
  },
  vent(m) {                                           // 용암이 비치는 분출구
    const r = mulberry32(777);
    m.u('rock', { col: '#40342c' }).lathe(0, -3, 0, [[31, 0], [27, 3.4], [22, 6.4], [17.6, 9], [15, 9.4], [13, 7.4], [11.4, 4.4], [10.4, 3.4]], 26, { crease: 1.5 });
    for (let k = 0; k < 15; k++) { const a = (k * TAU) / 15 + r() * 0.4, d = 17 + r() * 9; m.u('rock', { col: ['#463a31', '#3a302a', '#54453a'][k % 3] }).boulder((r() * 6) | 0, Math.cos(a) * d, 5.4 - (d - 17) * 0.5, Math.sin(a) * d, 3 + r() * 3.4, 2.6 + r() * 3, 3 + r() * 3, r() * 6); }
    m.u('hot', { col: '#ff8a35', emis: 0.88 }).lathe(0, 0.6, 0, [[11.6, 0], [6, 0.5], [0, 0.7]], 18); m.u('rock', { col: '#1c1613' }); for (let k = 0; k < 8; k++) { const a = r() * TAU, d = 2 + r() * 7.4; m.boulder(k % 3, Math.cos(a) * d, 1, Math.sin(a) * d, 1.4 + r() * 2, 0.5, 1.2 + r() * 1.8, r() * 6); }
    return { pulse: 0.3, dust: -99 };
  },
  cube(m) {          // 파편: 찢어진 판금 조각. 인스턴스 색을 그대로 쓴다
    m.part(2); m.u('team', { tx: 2, metal: 0.6, rough: 0.6 }).solid([[-0.6, -0.25, -0.5], [0.5, -0.2, -0.6], [0.7, -0.25, 0.3], [-0.5, -0.2, 0.6], [-0.4, 0.2, -0.3], [0.45, 0.35, -0.35], [0.4, 0.2, 0.35], [-0.45, 0.3, 0.3]], [[0, 1, 2, 3], [7, 6, 5, 4], [3, 2, 6, 7], [1, 0, 4, 5], [2, 1, 5, 6], [0, 3, 7, 4]], 0.06);
    return { spin: [0, 0, 0, 0], spinAxis: [0.55, 0.62, 0.56], dust: -99 };
  },
};

/* ---------- 정점마다 주변광이 얼마나 가려지는지 GPU로 구워 둔다 ---------- */
const AO_DIRS = 40, AO_W = 256;
const AO_SH = {
  dV: `layout(location=0) in vec3 aPos; uniform mat4 uVP; void main() { gl_Position = uVP * vec4(aPos, 1.0); }`, dF: `void main() {}`,
  pV: `
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNormal;
uniform mat4 uVP; uniform vec3 uDir; uniform vec2 uDim; uniform float uBias; uniform sampler2D uD; out vec2 vR;
void main() {
  vec3 p = (uVP * vec4(aPos + aNormal * uBias + uDir * uBias * 0.6, 1.0)).xyz * 0.5 + 0.5; float w = max(dot(normalize(aNormal), uDir), 0.0), s = 0.0;
  for (int i = 0; i < 4; i++) s += step(p.z - 0.0012, textureLod(uD, p.xy + (vec2(float(i & 1), float(i >> 1)) - 0.5) / 256.0, 0.0).r);
  vR = vec2(s * 0.25 * w, w);
  gl_Position = vec4((vec2(float(gl_VertexID % ${AO_W}), float(gl_VertexID / ${AO_W})) + 0.5) / uDim * 2.0 - 1.0, 0.0, 1.0); gl_PointSize = 1.0;
}`,
  pF: `in vec2 vR; out vec4 o; void main() { o = vec4(vR, 0.0, 1.0); }`,
};
const Models = {};
// 하나 만들 때마다 멈춰 준비 화면이 움직일 틈을 준다
function* buildModels() {
  const pD = mkProgram(AO_SH.dV, AO_SH.dF, 'aoDepth'), pP = mkProgram(AO_SH.pV, AO_SH.pF, 'aoPoint'), dt = mkDepthTex(256, 256, false), df = mkDepthFBO(dt);
  const lv = M4.create(), lp = M4.create(), vp = M4.create();
  for (const key in MODEL_DEFS) {
    const bld = !!BUILDINGS[key], m = new MeshB(bld ? 11 : key === 'vent' ? 9 : 5.5), p = MODEL_DEFS[key](m) || {}, g = m.finish(), t32 = g.verts > 65535;
    const vao = gl.createVertexArray(), vbo = gl.createBuffer(), ibo = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo); gl.bufferData(gl.ARRAY_BUFFER, g.buf, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.BYTE, true, 28, 12);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, g.idx, gl.STATIC_DRAW);
    // 그늘 굽기: 여러 방향에서 깊이를 그리고, 정점마다 그 방향이 트였는지 더한다
    if (key !== 'cube') {
      const H = Math.ceil(g.verts / AO_W), acc = mkFBO(mkTex(AO_W, H, { ...HDR_TEX(), filter: gl.NEAREST }), false), rad = Math.max(g.maxR, g.maxY * 0.75) * 1.05, cy = g.maxY * 0.42, px = new Float32Array(AO_W * H * 4);
      gl.bindFramebuffer(gl.FRAMEBUFFER, acc.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.disable(gl.CULL_FACE); gl.depthMask(true);
      for (let k = 0; k < AO_DIRS; k++) {
        const y = 1 - ((k + 0.5) / AO_DIRS) * 1.22, r = Math.sqrt(Math.max(0, 1 - y * y)), a = k * 2.399963, d = [Math.cos(a) * r, y, Math.sin(a) * r], D = rad * 2.2;
        M4.lookAt(lv, d[0] * D, cy + d[1] * D, d[2] * D, 0, cy, 0, 0, Math.abs(y) > 0.98 ? 0 : 1, Math.abs(y) > 0.98 ? 1 : 0); M4.ortho(lp, -rad, rad, -rad, rad, D - rad * 1.6, D + rad * 1.6); M4.mul(vp, lp, lv);
        gl.bindFramebuffer(gl.FRAMEBUFFER, df); gl.viewport(0, 0, 256, 256); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.useProgram(pD.p); gl.uniformMatrix4fv(U(pD, 'uVP'), false, vp); gl.drawElements(gl.TRIANGLES, g.idx.length, t32 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, 0);
        gl.bindFramebuffer(gl.FRAMEBUFFER, acc.f); gl.viewport(0, 0, AO_W, H); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
        gl.useProgram(pP.p); gl.uniformMatrix4fv(U(pP, 'uVP'), false, vp); gl.uniform3fv(U(pP, 'uDir'), d); gl.uniform2f(U(pP, 'uDim'), AO_W, H); gl.uniform1f(U(pP, 'uBias'), rad * 0.007); bindTex(0, dt); gl.uniform1i(U(pP, 'uD'), 0);
        gl.drawArrays(gl.POINTS, 0, g.verts);
      }
      gl.readPixels(0, 0, AO_W, H, gl.RGBA, gl.FLOAT, px); gl.disable(gl.BLEND);
      const u8 = new Uint8Array(g.buf);
      for (let k = 0; k < g.verts; k++) { const w = px[k * 4 + 1], v = w > 0.6 ? px[k * 4] / w : 0.45; u8[k * 28 + 23] = Math.round(clamp(0.14 + 0.86 * Math.pow(v, 0.85), 0, 1) * 255); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); freeFBO(acc);
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo); gl.bufferData(gl.ARRAY_BUFFER, g.buf, gl.STATIC_DRAW);
    }
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, 28, 16);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, true, 28, 20);
    gl.enableVertexAttribArray(8); gl.vertexAttribPointer(8, 4, gl.UNSIGNED_BYTE, true, 28, 24);
    for (const l of [4, 5, 6, 7, 9]) { gl.enableVertexAttribArray(l); gl.vertexAttribDivisor(l, 1); }
    gl.bindVertexArray(null);
    Models[key] = {
      key, vao, count: g.idx.length, itype: t32 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, tris: g.tris, height: g.maxY, radius: g.maxR,
      turret: p.turret || [0, 0, 0], spin: p.spin || [0, 0, 0, 0], spinAxis: p.spinAxis || [0, 1, 0],
      leg: p.leg || [0, 0, 0], joint: p.joint || [0, 0, 0, 0], carry: p.carry || [0, 0, 0], track: m.trk || [0, 1, 1], pulse: p.pulse || 0, dust: p.dust === undefined ? 10 : p.dust, texS: bld ? 1 / 58 : key === 'vent' || key === 'ore' ? 1 / 30 : key === 'titan' ? 1 / 34 : key === 'cube' ? 0.6 : 1 / 26,
    };
    yield key;
  }
  gl.deleteFramebuffer(df); gl.deleteTexture(dt.t); gl.deleteProgram(pD.p); gl.deleteProgram(pP.p);
}

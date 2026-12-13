'use strict';
/* world.js — 카메라, 인스턴스 풀(상자·글자·선), 즉시 그리기, 웨이퍼, 배경.
   모든 장면은 같은 풀을 다시 배열해 만든다. 장면이 바뀌면 인스턴스가 다음 자리로 날아간다. */

/* ---------- 수학 ---------- */
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeO = (t) => 1 - Math.pow(1 - t, 3);
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const M4 = {
  persp(o, fovy, aspect, n, f) {
    const t = 1 / Math.tan(fovy / 2), nf = 1 / (n - f);
    o.fill(0); o[0] = t / aspect; o[5] = t; o[10] = (f + n) * nf; o[11] = -1; o[14] = 2 * f * n * nf; return o;
  },
  lookAt(o, e, c, up) {
    let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2];
    let l = 1 / (Math.hypot(zx, zy, zz) || 1); zx *= l; zy *= l; zz *= l;
    let xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
    l = 1 / (Math.hypot(xx, xy, xz) || 1); xx *= l; xy *= l; xz *= l;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    o[0] = xx; o[1] = yx; o[2] = zx; o[3] = 0; o[4] = xy; o[5] = yy; o[6] = zy; o[7] = 0;
    o[8] = xz; o[9] = yz; o[10] = zz; o[11] = 0;
    o[12] = -(xx * e[0] + xy * e[1] + xz * e[2]); o[13] = -(yx * e[0] + yy * e[1] + yz * e[2]); o[14] = -(zx * e[0] + zy * e[1] + zz * e[2]); o[15] = 1;
    return o;
  },
  mul(o, a, b) {
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++)
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    return o;
  },
};

/* ---------- 색 ---------- */
const C = {
  model: [0.30, 0.90, 1.00],   // 모델(가상) — 청록
  si: [1.00, 0.66, 0.26],      // 실리콘(실물) — 호박색
  sw: [0.93, 0.96, 1.00],      // 소프트웨어 — 흰색
  sec: [0.70, 0.52, 1.00],     // secure world — 보라
  bad: [1.00, 0.25, 0.30],
  ok: [0.40, 1.00, 0.62],
  dim: [0.34, 0.42, 0.52],
  ink: [0.16, 0.21, 0.28],
};
const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const mulc = (a, k) => [a[0] * k, a[1] * k, a[2] * k];

/* ---------- 카메라 ---------- */
const Cam = {
  p: [0, 0, 14], t: [0, 0, 0], fov: 38, roll: 0,
  vp: [0, 0, 0], vt: [0, 0, 0], vfov: 0,
  gp: [0, 0, 14], gt: [0, 0, 0], gfov: 38,
  omega: 3.0, sway: 1, px: 0, py: 0, spx: 0, spy: 0,
  view: new Float32Array(16), proj: new Float32Array(16), VP: new Float32Array(16),
  right: [1, 0, 0], up: [0, 1, 0], fwd: [0, 0, -1], eye: [0, 0, 14], aspect: 16 / 9, tanY: 0.3,
  set(pose, snap) {
    this.gp = pose.p.slice(); this.gt = pose.t.slice(); this.gfov = pose.fov || 38;
    if (pose.omega) this.omega = pose.omega; else this.omega = 3.0;
    if (snap) { this.p = this.gp.slice(); this.t = this.gt.slice(); this.fov = this.gfov; this.vp = [0, 0, 0]; this.vt = [0, 0, 0]; this.vfov = 0; }
  },
  _spr(x, v, g, w, dt) { const f = 1 + 2 * dt * w, hoo = dt * w * w, hhoo = dt * hoo, di = 1 / (f + hhoo); return [(f * x + dt * v + hhoo * g) * di, (v + hoo * (g - x)) * di]; },
  update(dt, time, aspect) {
    const w = this.omega;
    for (let i = 0; i < 3; i++) {
      let r = this._spr(this.p[i], this.vp[i], this.gp[i], w, dt); this.p[i] = r[0]; this.vp[i] = r[1];
      r = this._spr(this.t[i], this.vt[i], this.gt[i], w, dt); this.t[i] = r[0]; this.vt[i] = r[1];
    }
    const r = this._spr(this.fov, this.vfov, this.gfov, w, dt); this.fov = r[0]; this.vfov = r[1];
    this.spx += (this.px - this.spx) * Math.min(1, dt * 3); this.spy += (this.py - this.spy) * Math.min(1, dt * 3);
    // 손으로 든 듯한 아주 작은 흔들림 + 포인터 시차
    const d = Math.hypot(this.p[0] - this.t[0], this.p[1] - this.t[1], this.p[2] - this.t[2]);
    const s = this.sway * d * 0.012;
    const e = this.eye;
    e[0] = this.p[0] + Math.sin(time * 0.23) * s + this.spx * d * 0.03;
    e[1] = this.p[1] + Math.sin(time * 0.31 + 1.3) * s * 0.7 - this.spy * d * 0.02;
    e[2] = this.p[2] + Math.cos(time * 0.19) * s * 0.5;
    this.aspect = aspect;
    let fy = this.fov * Math.PI / 180;
    if (aspect < 16 / 9) fy = 2 * Math.atan(Math.tan(fy / 2) * (16 / 9) / aspect);   // 좁은 화면: 가로 화각 유지
    this.tanY = Math.tan(fy / 2);
    M4.persp(this.proj, fy, aspect, 0.1, 900);
    M4.lookAt(this.view, e, this.t, [0, 1, 0]);
    M4.mul(this.VP, this.proj, this.view);
    const m = this.view;
    this.right = [m[0], m[4], m[8]]; this.up = [m[1], m[5], m[9]]; this.fwd = [-m[2], -m[6], -m[10]];
  },
  /* 세계 좌표 → 화면 비율(0..1). 뒤에 있으면 null */
  project(x, y, z) {
    const m = this.VP;
    const w = m[3] * x + m[7] * y + m[11] * z + m[15];
    if (w < 0.05) return null;
    return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w * 0.5 + 0.5, 0.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w * 0.5, w];
  },
};

/* ---------- 글자 아틀라스 ---------- */
const Atlas = {
  cols: 16, rows: 8, cw: 64, ch: 128, map: {}, tex: null, adv: 0.469,
  extra: '→←↑↓▶■□·─│█▌✓✗…×●○▲▼',
  build(gl) {
    const cv = document.createElement('canvas'); cv.width = this.cols * this.cw; cv.height = this.rows * this.ch;
    const x = cv.getContext('2d');
    x.clearRect(0, 0, cv.width, cv.height);
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.font = '500 100px "JetBrains Mono", "IBM Plex Mono", ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", monospace';
    const chars = []; for (let c = 32; c < 127; c++) chars.push(String.fromCharCode(c));
    for (const c of this.extra) chars.push(c);
    this.map = {};
    chars.forEach((c, i) => {
      this.map[c] = i;
      const cx = (i % this.cols) * this.cw, cy = ((i / this.cols) | 0) * this.ch;
      x.save(); x.beginPath(); x.rect(cx, cy, this.cw, this.ch); x.clip();
      if (c === '█') x.fillRect(cx + 4, cy + 14, this.cw - 8, this.ch - 28);
      else if (c === '▌') x.fillRect(cx + 6, cy + 14, 26, this.ch - 28);
      else if (c === '─') x.fillRect(cx, cy + 60, this.cw, 8);
      else if (c === '│') x.fillRect(cx + 28, cy, 8, this.ch);
      else if (c === '■') x.fillRect(cx + 10, cy + 42, 44, 44);
      else if (c === '□') { x.lineWidth = 7; x.strokeStyle = '#fff'; x.strokeRect(cx + 13, cy + 45, 38, 38); }
      else if (c === '●') { x.beginPath(); x.arc(cx + 32, cy + 64, 20, 0, 7); x.fill(); }
      else if (c === '○') { x.lineWidth = 7; x.strokeStyle = '#fff'; x.beginPath(); x.arc(cx + 32, cy + 64, 18, 0, 7); x.stroke(); }
      else x.fillText(c, cx + this.cw / 2, cy + 96, 62);
      x.restore();
    });
    if (!this.tex) this.tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  },
  idx(c) { const i = this.map[c]; return i === undefined ? -1 : i; },
};

/* ---------- 인스턴스 풀 ---------- */
const BOX = 14, GLY = 12, LIN = 14;   // 인스턴스당 실수 개수
class Pool {
  constructor(n, st, kind) {
    this.n = n; this.st = st; this.kind = kind;
    this.cur = new Float32Array(n * st); this.from = new Float32Array(n * st); this.to = new Float32Array(n * st);
    this.delay = new Float32Array(n); this.arcv = new Float32Array(n * 3);
    const r = rng(n * 7 + st);
    for (let i = 0; i < n; i++) {
      this.cur[i * st + st - 1] = this.to[i * st + st - 1] = this.from[i * st + st - 1] = r();
      this.arcv[i * 3] = r() - 0.5; this.arcv[i * 3 + 1] = r() - 0.5; this.arcv[i * 3 + 2] = r() - 0.5;
    }
    this.k = 0; this.used = 0; this.hi = 0; this.t0 = -1e9; this.dur = 1; this.arc = 0; this.active = false; this.dirty = true;
    this.buf = null; this.vao = null;
  }
  begin() { this.k = 0; }
  /* 다음 인스턴스의 목표 자리를 가리키는 오프셋을 돌려준다 */
  next(delay) { if (this.k >= this.n) return -1; const i = this.k++; this.delay[i] = delay; return i * this.st; }
  commit(now, dur, arc, spawn) {
    const st = this.st, A = this.kind === 'line' ? 9 : this.kind === 'box' ? 9 : 7;
    const hi = Math.max(this.k, this.used);
    this.from.set(this.cur.subarray(0, hi * st));
    const r = rng((now * 1000) | 0);
    for (let i = this.k; i < this.used; i++) {          // 이번 장면에서 안 쓰는 것은 사라진다
      const o = i * st;
      for (let j = 0; j < st; j++) this.to[o + j] = this.cur[o + j];
      this.to[o + A] = 0;
      if (this.kind === 'glyph') { this.to[o + 1] += (r() - 0.5) * 0.6; }
      this.delay[i] = r() * 0.25;
    }
    for (let i = 0; i < this.k; i++) {                   // 새로 나타나는 것은 목표 근처에서 생긴다
      const o = i * st;
      if (this.from[o + A] < 0.004) {
        for (let j = 0; j < st - 1; j++) this.from[o + j] = this.to[o + j];
        this.from[o + A] = 0;
        if (spawn) {
          const j = 0.35;
          this.from[o] = spawn[0] + (r() - 0.5) * j; this.from[o + 1] = spawn[1] + (r() - 0.5) * j; this.from[o + 2] = spawn[2] + (r() - 0.5) * j;
          if (this.kind === 'line') { this.from[o + 3] = this.from[o]; this.from[o + 4] = this.from[o + 1]; this.from[o + 5] = this.from[o + 2]; }
        } else if (this.kind === 'glyph') { this.from[o + 1] -= 0.18 * this.to[o + 3] * 4; }
        else if (this.kind === 'box') { this.from[o + 3] *= 0.6; this.from[o + 4] *= 0.05; this.from[o + 5] *= 0.6; }
        else if (this.kind === 'line') { this.from[o + 11] = 0; this.from[o + 9] = this.to[o + 9]; }
      }
    }
    this.used = this.k; this.hi = hi; this.t0 = now; this.dur = dur; this.arc = arc || 0; this.active = true;
  }
  update(now) {
    if (!this.active) return;
    const st = this.st, cur = this.cur, from = this.from, to = this.to, kind = this.kind, arc = this.arc, av = this.arcv;
    let any = false;
    const inv = 1 / this.dur;
    for (let i = 0; i < this.hi; i++) {
      const o = i * st;
      let t = (now - this.t0 - this.delay[i]) * inv;
      if (t >= 1) { for (let j = 0; j < st - 1; j++) cur[o + j] = to[o + j]; if (kind === 'glyph') cur[o + 10] = 0; continue; }
      any = true;
      if (t <= 0) { for (let j = 0; j < st - 1; j++) cur[o + j] = from[o + j]; if (kind === 'glyph') cur[o + 10] = 0; continue; }
      const e = easeIO(t);
      if (kind === 'glyph') {
        for (let j = 0; j < 8; j++) cur[o + j] = from[o + j] + (to[o + j] - from[o + j]) * e;
        const changed = from[o + 8] !== to[o + 8] && from[o + 7] > 0.02 && to[o + 7] > 0.02;
        cur[o + 8] = e < 0.5 ? from[o + 8] : to[o + 8];
        cur[o + 9] = e < 0.5 ? from[o + 9] : to[o + 9];
        cur[o + 10] = changed && e > 0.04 && e < 0.9 ? 1 : 0;
        if (arc) { const s = Math.sin(Math.PI * e) * arc; cur[o] += av[i * 3] * s; cur[o + 1] += av[i * 3 + 1] * s; cur[o + 2] += av[i * 3 + 2] * s; }
      } else {
        for (let j = 0; j < st - 1; j++) cur[o + j] = from[o + j] + (to[o + j] - from[o + j]) * e;
        if (kind === 'line') cur[o + 12] = to[o + 12];
        else if (arc) { const s = Math.sin(Math.PI * e) * arc; cur[o] += av[i * 3] * s; cur[o + 1] += av[i * 3 + 1] * s; cur[o + 2] += av[i * 3 + 2] * s; }
      }
    }
    if (!any) { this.active = false; this.hi = this.used; }
    this.dirty = true;
  }
}
/* 매 프레임 새로 채우는 즉시 그리기 묶음 */
class Batch {
  constructor(n, st) { this.n = n; this.st = st; this.data = new Float32Array(n * st); this.k = 0; this.buf = null; this.vao = null; }
  begin() { this.k = 0; }
  next() { if (this.k >= this.n) return -1; return (this.k++) * this.st; }
}

const World = (() => {
  let gl, pBox, pGly, pLin, pDust, pBg, pWafer;
  let cubeBuf;
  const boxes = new Pool(12000, BOX, 'box'), glyphs = new Pool(26000, GLY, 'glyph'), lines = new Pool(3600, LIN, 'line');
  const imBox = new Batch(1600, BOX), imGly = new Batch(7000, GLY), imLin = new Batch(1200, LIN);
  const env = { wafer: 0, wc: [60, 4, -80], wr: 30, wtilt: 1.0, wspin: 0, wboot: 0, wirid: 0.55, wfog: 0.0022, wgain: 1, grid: 0.5, floor: -3.2, dust: 1, bgTint: [0.30, 0.90, 1.0], bgK: 1 };
  const genv = { wafer: 0, wc: [60, 4, -80], wr: 30, wtilt: 1.0, wspin: 0, wboot: 0, wirid: 0.55, wfog: 0.0022, wgain: 1, grid: 0.5, floor: -3.2, dust: 1, bgK: 1 };

  function instAttribs(st, spec) {   // spec: [[loc, size, offset], ...]
    for (const [loc, size, off] of spec) {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, st * 4, off * 4);
      gl.vertexAttribDivisor(loc, 1);
    }
  }
  function mkBoxVao(holder, bytes) {
    holder.buf = gl.createBuffer(); holder.vao = gl.createVertexArray();
    gl.bindVertexArray(holder.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, cubeBuf);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 32, 24);
    gl.bindBuffer(gl.ARRAY_BUFFER, holder.buf); gl.bufferData(gl.ARRAY_BUFFER, bytes, gl.DYNAMIC_DRAW);
    instAttribs(BOX, [[3, 3, 0], [4, 3, 3], [5, 4, 6], [6, 4, 10]]);
    gl.bindVertexArray(null);
  }
  function mkVao(holder, bytes, st, spec) {
    holder.buf = gl.createBuffer(); holder.vao = gl.createVertexArray();
    gl.bindVertexArray(holder.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, holder.buf); gl.bufferData(gl.ARRAY_BUFFER, bytes, gl.DYNAMIC_DRAW);
    instAttribs(st, spec);
    gl.bindVertexArray(null);
  }

  function build(g) {
    gl = g;
    // 단위 정육면체 (면마다 법선과 UV)
    const f = [], face = (n, u, v) => {
      const c = (a, b) => [n[0] * 0.5 + u[0] * a + v[0] * b, n[1] * 0.5 + u[1] * a + v[1] * b, n[2] * 0.5 + u[2] * a + v[2] * b];
      const q = [[-0.5, -0.5, 0, 0], [0.5, -0.5, 1, 0], [0.5, 0.5, 1, 1], [-0.5, -0.5, 0, 0], [0.5, 0.5, 1, 1], [-0.5, 0.5, 0, 1]];
      for (const [a, b, s, t] of q) f.push(...c(a, b), ...n, s, t);
    };
    face([0, 0, 1], [1, 0, 0], [0, 1, 0]); face([0, 0, -1], [-1, 0, 0], [0, 1, 0]);
    face([1, 0, 0], [0, 0, -1], [0, 1, 0]); face([-1, 0, 0], [0, 0, 1], [0, 1, 0]);
    face([0, 1, 0], [1, 0, 0], [0, 0, -1]); face([0, -1, 0], [1, 0, 0], [0, 0, 1]);
    cubeBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, cubeBuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(f), gl.STATIC_DRAW);
    mkBoxVao(boxes, boxes.cur.byteLength); mkBoxVao(imBox, imBox.data.byteLength);
    const gs = [[0, 4, 0], [1, 4, 4], [2, 4, 8]];
    mkVao(glyphs, glyphs.cur.byteLength, GLY, gs); mkVao(imGly, imGly.data.byteLength, GLY, gs);
    const ls = [[0, 3, 0], [1, 3, 3], [2, 4, 6], [3, 4, 10]];
    mkVao(lines, lines.cur.byteLength, LIN, ls); mkVao(imLin, imLin.data.byteLength, LIN, ls);

    pBox = GLX.program(`#version 300 es
    layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNrm; layout(location=2) in vec2 aUv;
    layout(location=3) in vec3 iPos; layout(location=4) in vec3 iScl; layout(location=5) in vec4 iCol; layout(location=6) in vec4 iMisc;
    uniform mat4 uVP; uniform float uPass;
    out vec3 vN; out vec2 vUv; out vec4 vCol; out vec4 vMisc; out vec3 vW;
    void main(){
      float c = cos(iMisc.z), s = sin(iMisc.z);
      vec3 p = aPos * iScl; p.xz = vec2(c*p.x + s*p.z, -s*p.x + c*p.z);
      vec3 n = aNrm; n.xz = vec2(c*n.x + s*n.z, -s*n.x + c*n.z);
      vec3 w = p + iPos;
      vN = n; vUv = aUv; vCol = iCol; vMisc = iMisc; vW = w;
      gl_Position = uVP * vec4(w, 1.);
      bool solid = iMisc.y >= .5;
      if ((uPass < .5) != solid || iCol.a < .004) gl_Position = vec4(2., 2., 2., 1.);
    }`, `#version 300 es
    precision highp float;
    in vec3 vN; in vec2 vUv; in vec4 vCol; in vec4 vMisc; in vec3 vW;
    uniform vec3 uCam; uniform float uPass;
    out vec4 o;
    void main(){
      vec2 fw = max(fwidth(vUv), vec2(1e-5));
      vec2 d = min(vUv, 1. - vUv) / fw;
      float edge = 1. - smoothstep(.5, 1.7, min(d.x, d.y));
      vec3 N = normalize(vN);
      vec3 V = normalize(uCam - vW);
      float fres = pow(1. - abs(dot(N, V)), 2.);
      float glow = vMisc.x;
      if (uPass < .5) {
        float real = smoothstep(.55, 1., vMisc.y);
        vec3 L = normalize(vec3(.35, .8, .5));
        float dif = max(dot(N, L), 0.) * .75 + .2;
        float top = smoothstep(.4, .9, N.y);
        /* 모델(청사진): 검은 몸에 빛나는 모서리. 실물: 어두운 금속 몸에 켜진 윗면 */
        vec3 bp = vCol.rgb * (edge * (.55 + glow * 1.2) + .018 + top * (.03 + glow * .55));
        vec3 base = mix(vec3(.02, .028, .04), vCol.rgb * .11, .55) * dif;
        vec3 rl = base + vCol.rgb * glow * (top * 1.25 + (1. - top) * .3) + edge * vCol.rgb * (.10 + glow * .5);
        vec3 col = mix(bp, rl, real);
        float dist = length(uCam - vW);
        col = mix(col, vec3(.012, .017, .026), 1. - exp(-dist * .006));
        o = vec4(col * vCol.a, 1.);
      } else {
        vec3 col = vCol.rgb * (edge * (.85 + glow * 1.4) + .035 + fres * .10 + glow * .22);
        o = vec4(col * vCol.a, 0.);
      }
    }`, 'box');

    pGly = GLX.program(`#version 300 es
    layout(location=0) in vec4 iPS; layout(location=1) in vec4 iCol; layout(location=2) in vec4 iMisc;
    uniform mat4 uVP; uniform vec3 uRight, uUp; uniform float uTime;
    out vec2 vUv; out vec4 vCol;
    void main(){
      vec2 q = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
      float ch = iMisc.x;
      if (iMisc.z > .5) { float r = fract(sin(iMisc.w * 91.7 + floor(uTime * 22.) * 17.31) * 43758.5453); ch = floor(1. + r * 93.); }
      vec2 cell = vec2(mod(ch, 16.), floor(ch / 16.));
      vec2 ins = vec2(.035, .012);
      vUv = (cell + mix(ins, 1. - ins, vec2(q.x, 1. - q.y))) / vec2(16., 8.);
      vec3 R = vec3(1., 0., 0.), U = vec3(0., 1., 0.);
      if (iMisc.y > 2.5) { R = vec3(0., 0., -1.); }
      else if (iMisc.y > 1.5) { R = uRight; U = uUp; }
      else if (iMisc.y > .5) { U = vec3(0., 0., -1.); }
      vec3 w = iPS.xyz + R * (q.x - .5) * iPS.w * .5 + U * (q.y - .5) * iPS.w;
      vCol = iCol;
      gl_Position = uVP * vec4(w, 1.);
      if (iCol.a < .004 || ch < 0.) gl_Position = vec4(2., 2., 2., 1.);
    }`, `#version 300 es
    precision highp float; in vec2 vUv; in vec4 vCol; uniform sampler2D uAtlas; out vec4 o;
    void main(){ float a = texture(uAtlas, vUv).a; a = smoothstep(.06, .75, a) * vCol.a; o = vec4(vCol.rgb * a * 1.25, a); }`, 'glyph');

    pLin = GLX.program(`#version 300 es
    layout(location=0) in vec3 iA; layout(location=1) in vec3 iB; layout(location=2) in vec4 iCol; layout(location=3) in vec4 iMisc;
    uniform mat4 uVP; uniform vec2 uRes;
    out vec2 vQ; out vec4 vCol; out vec4 vMisc; out float vLen;
    void main(){
      vec2 q = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
      vec3 b = mix(iA, iB, clamp(iMisc.y, 0., 1.));
      vec4 ca = uVP * vec4(iA, 1.), cb = uVP * vec4(b, 1.);
      vec2 sa = ca.xy / ca.w * uRes * .5, sb = cb.xy / cb.w * uRes * .5;
      vec2 dd = sb - sa; float len = length(dd); vec2 dir = len > 1e-3 ? dd / len : vec2(1., 0.);
      vec2 nrm = vec2(-dir.y, dir.x);
      float w = iMisc.x + 2.;
      vec4 c = mix(ca, cb, q.x);
      c.xy += nrm * (q.y - .5) * w / (uRes * .5) * c.w;
      gl_Position = c; vQ = vec2(q.x * len, (q.y - .5) * w); vLen = len; vCol = iCol; vMisc = iMisc;
      if (iCol.a < .004 || ca.w < .1 || cb.w < .1 || iMisc.y < .001) gl_Position = vec4(2., 2., 2., 1.);
    }`, `#version 300 es
    precision highp float; in vec2 vQ; in vec4 vCol; in vec4 vMisc; in float vLen; uniform float uTime; out vec4 o;
    void main(){
      float hw = vMisc.x * .5;
      float e = 1. - smoothstep(hw - .6, hw + .9, abs(vQ.y));
      float k = 1.;
      if (vMisc.z != 0.) {
        float ph = fract(vQ.x / 170. - uTime * vMisc.z + vMisc.w);
        float pk = exp(-pow((ph - .5) * 9., 2.));
        k = .45 + pk * 3.2;
      }
      vec3 col = vCol.rgb * e * k * vCol.a;
      o = vec4(col, 0.);
    }`, 'line');

    pDust = GLX.program(`#version 300 es
    uniform mat4 uVP; uniform float uTime; uniform vec3 uCam; uniform float uPx;
    out float vA;
    float h(float n){ return fract(sin(n) * 43758.5453); }
    void main(){
      float i = float(gl_VertexID);
      vec3 p = vec3(h(i * 1.31) - .5, h(i * 2.77 + 3.) - .5, h(i * 4.13 + 7.) - .5) * vec3(90., 36., 90.);
      p.y += 5.; p.x += sin(uTime * .05 + i) * .8; p.y += sin(uTime * .07 + i * 1.7) * .5;
      gl_Position = uVP * vec4(p, 1.);
      float d = max(gl_Position.w, .1);
      gl_PointSize = clamp(uPx * (1.6 + 3. * h(i * 9.1)) / d, 1., 9.);
      vA = (.25 + .75 * h(i * 5.3)) * smoothstep(1.5, 6., d) * (1. - smoothstep(50., 90., d)) * (.6 + .4 * sin(uTime * (.4 + h(i) * 1.3) + i));
    }`, `#version 300 es
    precision highp float; in float vA; uniform vec3 uTint; out vec4 o;
    void main(){ vec2 c = gl_PointCoord - .5; float a = smoothstep(.5, .05, length(c)) * vA; o = vec4(uTint * a * .5, 0.); }`, 'dust');

    pBg = GLX.program(GLX.FS_VS, `#version 300 es
    precision highp float; in vec2 vUv; out vec4 o;
    uniform vec3 uCam, uR, uU, uF, uTint; uniform float uTan, uAspect, uFloor, uGrid, uTime, uK;
    ${GLX.HASH}
    float grid(vec2 p, float s){ vec2 g = abs(fract(p / s - .5) - .5) / fwidth(p / s); return 1. - min(min(g.x, g.y), 1.); }
    void main(){
      vec2 s = (vUv * 2. - 1.) * vec2(uAspect * uTan, uTan);
      vec3 rd = normalize(uF + uR * s.x + uU * s.y);
      float up = rd.y;
      vec3 col = mix(vec3(.010, .016, .026), vec3(.004, .006, .011), smoothstep(-.1, .6, up));
      col += uTint * .030 * exp(-abs(up) * 7.) * uK;
      col += uTint * .012 * exp(-abs(up + .12) * 22.) * uK;
      if (rd.y < -1e-3 && uGrid > .001) {
        float t = (uFloor - uCam.y) / rd.y;
        vec3 p = uCam + rd * t;
        float g = grid(p.xz, 1.) * .5 + grid(p.xz, 5.) * .9;
        float fade = exp(-t * .028) * smoothstep(0., .18, -rd.y);
        col += uTint * g * fade * .085 * uGrid;
      }
      o = vec4(col, 1.);
    }`, 'bg');

    pWafer = GLX.program(`#version 300 es
    uniform mat4 uVP; uniform vec3 uC, uX, uZ; uniform float uRad;
    out vec2 vP; out vec3 vW;
    void main(){
      vec2 q = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2. - 1.;
      vP = q; vW = uC + (uX * q.x + uZ * q.y) * uRad;
      gl_Position = uVP * vec4(vW, 1.);
    }`, `#version 300 es
    precision highp float; in vec2 vP; in vec3 vW; out vec4 o;
    uniform vec3 uCam, uN, uX, uZ; uniform float uTime, uVis, uBoot, uDie, uIrid, uFog, uGain;
    float h11(float n){ return fract(sin(n * 127.1) * 43758.5453); }
    float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    /* 다이 하나의 플로어플랜: 모든 다이가 같은 설계이므로 다이 번호와 무관 */
    vec2 plan(vec2 u){
      float k = 1.; vec2 q = u; float sz = 1.;
      for (int i = 0; i < 4; i++) {
        float s = mix(.32, .68, h11(k * 1.7 + float(i) * 3.1));
        if ((i & 1) == 0) { if (q.x < s) { q.x /= s; k = k * 2.; sz *= s; } else { q.x = (q.x - s) / (1. - s); k = k * 2. + 1.; sz *= 1. - s; } }
        else { if (q.y < s) { q.y /= s; k = k * 2.; sz *= s; } else { q.y = (q.y - s) / (1. - s); k = k * 2. + 1.; sz *= 1. - s; } }
      }
      float bd = min(min(q.x, 1. - q.x), min(q.y, 1. - q.y));
      return vec2(h11(k * .731 + .17), bd);
    }
        vec3 envmap(vec3 R){
      float y = R.y;
      vec3 c = mix(vec3(.045, .06, .09), vec3(.20, .26, .34), smoothstep(-.3, .9, y));
      c += vec3(1.5, 1.35, 1.1) * smoothstep(.93, .995, dot(R, normalize(vec3(.35, .75, .55))));
      c += vec3(.5, .7, 1.) * .8 * smoothstep(.75, .98, dot(R, normalize(vec3(-.7, .5, -.2))));
      c += vec3(1., .8, .55) * .5 * smoothstep(.2, .0, abs(R.x * .8 + R.z * .6 - .15)) * smoothstep(.2, .8, y);
      return c;
    }
    void main(){
      float r = length(vP);
      float aa = fwidth(r) * 1.5;
      float notch = length(vP - vec2(0., -1.01)) - .03;
      float mask = (1. - smoothstep(1. - aa, 1., r)) * smoothstep(0., aa, notch);
      if (mask < .01) discard;
      vec3 V = normalize(uCam - vW);
      vec2 g = vP / uDie + .5; vec2 id = floor(g); vec2 f = fract(g);
      vec2 c0 = (id - .5) * uDie, c1 = (id + .5) * uDie;
      float far = max(max(length(c0), length(c1)), max(length(vec2(c0.x, c1.y)), length(vec2(c1.x, c0.y))));
      float inside = step(far, .955);
      vec2 fwg = fwidth(g);
      float st = .035;
      float body = smoothstep(st, st + fwg.x * 1.5, min(f.x, 1. - f.x)) * smoothstep(st, st + fwg.y * 1.5, min(f.y, 1. - f.y)) * inside;
      vec2 u = clamp((f - st) / (1. - 2. * st), 0., 1.);
      vec2 pl = plan(u);
      float lod = clamp(1. - max(fwg.x, fwg.y) * 6., 0., 1.);
      float blk = mix(.5, pl.x, lod);
      float seam = mix(1., smoothstep(0., .03, pl.y), lod * .55);
      /* 미세 구조: 가까이 가면 셀 하나하나가 보인다 */
      vec2 mu = u * 52.; vec2 fwm = fwidth(mu);
      float lodm = clamp(1. - max(fwm.x, fwm.y) * 1.6, 0., 1.) * body;
      vec2 mc = floor(mu), mf = fract(mu);
      float cv = h21(mc + floor(blk * 64.));
      float wire = smoothstep(0., .14, min(mf.x, mf.y));
      float micro = mix(1., (.5 + .6 * cv) * mix(.5, 1., wire), lodm);
      vec3 N = normalize(uN + (uX * (blk - .5) + uZ * (h11(blk * 9.) - .5)) * .045 * body * lod + (uX * (cv - .5) + uZ * (h11(cv * 7.) - .5)) * .04 * lodm);
      float nv = clamp(dot(N, V), 0., 1.);
      vec3 R = reflect(-V, N);
      vec3 e = envmap(R);
      float ang = dot(R, uX) * 1.7 + dot(R, uZ) * 1.15 + .15;
      vec3 irid = .5 + .5 * cos(6.28318 * (ang + (blk - .5) * .42 * lod + vec3(0., .33, .67)));
      vec3 sil = vec3(.50, .54, .60);
      vec3 tint = mix(sil, mix(sil, irid, uIrid), body);
      float fres = .25 + .75 * pow(1. - nv, 3.);
      vec3 col = e * tint * (.6 + fres) * micro + irid * body * .03 * uIrid;
      col *= mix(.6, 1., seam);
      col = mix(col, e * sil * .7, (1. - body) * inside * .7);
      col += vec3(.9, .95, 1.) * smoothstep(.975, .995, r) * (.25 + fres);
      col *= uGain;
      /* 부팅: 가운데부터 다이가 켜진다 */
      float dd = length(id * uDie);
      float lit = (1. - smoothstep(uBoot * 1.3 - .1, uBoot * 1.3, dd)) * step(.001, uBoot) * body;
      float win = step(.84, cv) * wire;
      col += vec3(1., .62, .22) * lit * mix(.2, win * 1.15 + .02, lodm);
      float dist = length(uCam - vW);
      col = mix(col, vec3(.012, .017, .026), 1. - exp(-dist * uFog));
      o = vec4(col, uVis * mask);
    }`, 'wafer');
  }

  function upload(h, data, count, st) {
    gl.bindBuffer(gl.ARRAY_BUFFER, h.buf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, count * st);
  }

  function step(dt) {
    // 환경값을 목표로 부드럽게
    const k = Math.min(1, dt * 2.2);
    for (const key of ['wafer', 'wr', 'wtilt', 'wspin', 'wboot', 'wirid', 'wfog', 'wgain', 'grid', 'floor', 'dust', 'bgK']) env[key] += (genv[key] - env[key]) * k;
    for (let i = 0; i < 3; i++) env.wc[i] += (genv.wc[i] - env.wc[i]) * Math.min(1, dt * 1.6);
  }
  function render(time, dt, resW, resH) {
    boxes.update(time); glyphs.update(time); lines.update(time);
    if (boxes.dirty) { upload(boxes, boxes.cur, Math.max(boxes.hi, boxes.used), BOX); boxes.dirty = false; }
    if (glyphs.dirty) { upload(glyphs, glyphs.cur, Math.max(glyphs.hi, glyphs.used), GLY); glyphs.dirty = false; }
    if (lines.dirty) { upload(lines, lines.cur, Math.max(lines.hi, lines.used), LIN); lines.dirty = false; }
    if (imBox.k) upload(imBox, imBox.data, imBox.k, BOX);
    if (imGly.k) upload(imGly, imGly.data, imGly.k, GLY);
    if (imLin.k) upload(imLin, imLin.data, imLin.k, LIN);

    const nb = Math.max(boxes.hi, boxes.used), ng = Math.max(glyphs.hi, glyphs.used), nl = Math.max(lines.hi, lines.used);

    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.depthMask(false);
    pBg.use().v3('uCam', Cam.eye).v3('uR', Cam.right).v3('uU', Cam.up).v3('uF', Cam.fwd).v3('uTint', env.bgTint)
      .f('uTan', Cam.tanY).f('uAspect', Cam.aspect).f('uFloor', env.floor).f('uGrid', env.grid).f('uTime', time).f('uK', env.bgK);
    GLX.fsTri();

    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true);
    if (env.wafer > 0.003) {
      const ct = Math.cos(env.wtilt), stl = Math.sin(env.wtilt), cs = Math.cos(env.wspin), ss = Math.sin(env.wspin);
      // 기본: XZ 평면(법선 +Y). tilt 만큼 X축으로 세우고, 법선 둘레로 spin
      const X0 = [cs, 0, ss], Z0 = [-ss, 0, cs];
      const rot = (v) => [v[0], v[1] * ct - v[2] * stl, v[1] * stl + v[2] * ct];
      const X = rot(X0), Z = rot(Z0), N = rot([0, 1, 0]);
      pWafer.use().m4('uVP', Cam.VP).v3('uC', env.wc).v3('uX', X).v3('uZ', Z).v3('uN', N).v3('uCam', Cam.eye)
        .f('uRad', env.wr).f('uTime', time).f('uVis', env.wafer).f('uBoot', env.wboot).f('uDie', 0.118).f('uIrid', env.wirid).f('uFog', env.wfog).f('uGain', env.wgain);
      const v = World._wv || (World._wv = gl.createVertexArray());
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindVertexArray(v); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.disable(gl.BLEND);
    }
    // 불투명 상자
    pBox.use().m4('uVP', Cam.VP).v3('uCam', Cam.eye).f('uPass', 0);
    if (nb) { gl.bindVertexArray(boxes.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, nb); }
    if (imBox.k) { gl.bindVertexArray(imBox.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, imBox.k); }
    // 빛으로 그리는 것들: 깊이는 읽기만
    gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    pBox.f('uPass', 1);
    if (nb) { gl.bindVertexArray(boxes.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, nb); }
    if (imBox.k) { gl.bindVertexArray(imBox.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, imBox.k); }
    pLin.use().m4('uVP', Cam.VP).f('uRes', resW, resH).f('uTime', time);
    if (nl) { gl.bindVertexArray(lines.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, nl); }
    if (imLin.k) { gl.bindVertexArray(imLin.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, imLin.k); }
    if (env.dust > 0.01) {
      pDust.use().m4('uVP', Cam.VP).f('uTime', time).f('uPx', resH * 0.035).v3('uTint', mulc(env.bgTint, env.dust));
      const v = World._dv || (World._dv = gl.createVertexArray());
      gl.bindVertexArray(v); gl.drawArrays(gl.POINTS, 0, 900);
    }
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    pGly.use().m4('uVP', Cam.VP).v3('uRight', Cam.right).v3('uUp', Cam.up).f('uTime', time).tex('uAtlas', 0, Atlas.tex);
    if (ng) { gl.bindVertexArray(glyphs.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, ng); }
    if (imGly.k) { gl.bindVertexArray(imGly.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, imGly.k); }
    gl.bindVertexArray(null);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
  }

  return { build, step, render, boxes, glyphs, lines, imBox, imGly, imLin, env, genv };
})();

/* ---------- 배열을 적는 도구 ---------- */
function mkWriter(pb, pg, pl, live) {
  const W = {
    d: 0,   // 다음에 적는 인스턴스의 출발 지연(초)
    box(x, y, z, sx, sy, sz, c, a = 1, glow = 0, style = 0, rot = 0) {
      const o = live ? pb.next() : pb.next(W.d); if (o < 0) return;
      const t = live ? pb.data : pb.to;
      t[o] = x; t[o + 1] = y; t[o + 2] = z; t[o + 3] = sx; t[o + 4] = sy; t[o + 5] = sz;
      t[o + 6] = c[0]; t[o + 7] = c[1]; t[o + 8] = c[2]; t[o + 9] = a; t[o + 10] = glow; t[o + 11] = style; t[o + 12] = rot;
      if (live) t[o + 13] = 0.5;
    },
    /* 글자 한 줄. size = 줄 높이(세계 단위). o: {al:'l'|'c'|'r', or:0 XY|1 바닥|2 빌보드|3 YZ, tr:자간, dd:글자마다 지연, max} */
    text(s, x, y, z, size, c, a = 1, o) {
      const al = (o && o.al) || 'l', or = (o && o.or) || 0, tr = (o && o.tr) || 1, dd = (o && o.dd) || 0;
      const adv = Atlas.adv * size * tr;
      const n = s.length;
      let x0 = 0;
      if (al === 'c') x0 = -(n - 1) * adv / 2; else if (al === 'r') x0 = -(n - 1) * adv; else x0 = adv * 0.5;
      const t = live ? pg.data : pg.to;
      for (let i = 0; i < n; i++) {
        const ch = s[i];
        if (ch === ' ') continue;
        const id = Atlas.idx(ch); if (id < 0) continue;
        const p = live ? pg.next() : pg.next(W.d + dd * i); if (p < 0) return n * adv;
        let px = x, py = y, pz = z;
        if (or === 3) pz = z - (x0 + i * adv); else px = x + x0 + i * adv;
        t[p] = px; t[p + 1] = py; t[p + 2] = pz; t[p + 3] = size;
        t[p + 4] = c[0]; t[p + 5] = c[1]; t[p + 6] = c[2]; t[p + 7] = a; t[p + 8] = id; t[p + 9] = or; t[p + 10] = 0;
        if (live) t[p + 11] = (i * 0.137 + x * 0.31) % 1;
      }
      return n * adv;
    },
    line(ax, ay, az, bx, by, bz, c, a = 1, w = 1.5, prog = 1, pulse = 0) {
      const o = live ? pl.next() : pl.next(W.d); if (o < 0) return;
      const t = live ? pl.data : pl.to;
      t[o] = ax; t[o + 1] = ay; t[o + 2] = az; t[o + 3] = bx; t[o + 4] = by; t[o + 5] = bz;
      t[o + 6] = c[0]; t[o + 7] = c[1]; t[o + 8] = c[2]; t[o + 9] = a; t[o + 10] = w; t[o + 11] = prog; t[o + 12] = pulse;
      if (live) t[o + 13] = (ax * 0.37 + ay * 0.11 + 0.5) % 1;
    },
    /* 사각 테두리 (XY 평면) */
    rect(x0, y0, x1, y1, z, c, a = 1, w = 1.2) {
      W.line(x0, y0, z, x1, y0, z, c, a, w); W.line(x1, y0, z, x1, y1, z, c, a, w);
      W.line(x1, y1, z, x0, y1, z, c, a, w); W.line(x0, y1, z, x0, y0, z, c, a, w);
    },
  };
  return W;
}
const F = mkWriter(World.boxes, World.glyphs, World.lines, false);    // 장면 배열(날아가서 자리 잡음)
const IM = mkWriter(World.imBox, World.imGly, World.imLin, true);     // 매 프레임 즉시 그리기

/* ---------- 다이(칩) 플로어플랜: 모든 장면이 같은 배치를 쓴다 ---------- */
const Die = (() => {
  const blocks = [];
  const add = (id, name, x, z, w, d, pitch, h, kind) => blocks.push({ id, name, x, z, w, d, pitch, h, kind });
  // 0..1 정사각형 위의 예시 SoC 배치 (특정 제품의 배치가 아님)
  add('cpu0', 'CPU big', 0.00, 0.00, 0.30, 0.33, 0.0150, 1.00, 'cpu');
  add('cpu1', 'CPU mid', 0.31, 0.00, 0.36, 0.33, 0.0150, 0.85, 'cpu');
  add('npu', 'NPU', 0.68, 0.00, 0.32, 0.33, 0.0190, 0.60, 'acc');
  add('cpu2', 'CPU little', 0.00, 0.34, 0.36, 0.27, 0.0150, 0.70, 'cpu');
  add('gpu', 'GPU', 0.37, 0.34, 0.63, 0.27, 0.0200, 0.55, 'acc');
  add('modem', 'MODEM', 0.00, 0.62, 0.34, 0.21, 0.0210, 0.50, 'acc');
  add('isp', 'ISP', 0.35, 0.62, 0.27, 0.21, 0.0190, 0.45, 'acc');
  add('sec', 'SECURE', 0.63, 0.62, 0.37, 0.21, 0.0140, 0.80, 'sec');
  add('ufs', 'UFS', 0.00, 0.84, 0.17, 0.16, 0.0170, 0.40, 'io');
  add('ddr', 'DRAM ctl', 0.18, 0.84, 0.20, 0.16, 0.0150, 0.42, 'mem');
  add('gic', 'GIC', 0.39, 0.84, 0.13, 0.16, 0.0150, 0.55, 'io');
  add('uart', 'UART', 0.53, 0.84, 0.11, 0.16, 0.0160, 0.50, 'io');
  add('tmr', 'TIMER', 0.65, 0.84, 0.11, 0.16, 0.0160, 0.45, 'io');
  add('pmu', 'PMU · PLL · PHY', 0.77, 0.84, 0.23, 0.16, 0.0200, 0.35, 'ana');
  const cells = [];
  const r = rng(20261212);
  blocks.forEach((b, bi) => {
    const m = 0.008;
    const nx = Math.max(1, Math.floor((b.w - 2 * m) / b.pitch)), nz = Math.max(1, Math.floor((b.d - 2 * m) / b.pitch));
    const px = (b.w - 2 * m) / nx, pz = (b.d - 2 * m) / nz;
    b.first = cells.length;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      // 메모리 블록 느낌: 일정한 줄 / 로직 느낌: 들쭉날쭉
      const reg = b.kind === 'mem' || (b.kind === 'cpu' && (i < nx * 0.3)) || (b.kind === 'sec' && j < nz * 0.4);
      const h = b.h * (reg ? 0.55 + 0.1 * ((i + j) & 1) : 0.25 + 0.95 * r() * r());
      cells.push({ b: bi, x: b.x + m + (i + 0.5) * px, z: b.z + m + (j + 0.5) * pz, w: px * 0.8, d: pz * 0.8, h, s: r(), i, j, nx, nz });
    }
    b.count = cells.length - b.first;
    b.cx = b.x + b.w / 2; b.cz = b.z + b.d / 2;
  });
  const byId = {}; blocks.forEach((b, i) => { byId[b.id] = i; });
  /* 다이를 적는다. o: {c:[x,y,z] 중심, S 한 변, hs 높이 배율, style, a, col(b,cell)→rgb, glow(b,cell), delay(b,cell), skip(b)} */
  function write(o) {
    const S = o.S, cx = o.c[0] - S / 2, cz = o.c[2] - S / 2, y0 = o.c[1], hs = (o.hs === undefined ? 1 : o.hs) * S * 0.05;
    const base = F.d;
    for (let k = 0; k < cells.length; k++) {
      const c = cells[k], b = blocks[c.b];
      const col = o.col ? o.col(b, c) : C.model;
      const a = o.alpha ? o.alpha(b, c) : (o.a === undefined ? 1 : o.a);
      const gl = o.glow ? o.glow(b, c) : 0;
      const h = Math.max(0.004, c.h * hs);
      F.d = base + (o.delay ? o.delay(b, c) : 0);
      F.box(cx + c.x * S, y0 + h / 2, cz + c.z * S, c.w * S, h, c.d * S, col, a, gl, o.style || 0, 0);
    }
    F.d = base;
  }
  /* 다이 자리를 비워 둔다(다른 장면에서 다이가 안 보일 때): 인스턴스 번호를 유지하려고 */
  function hide(at) {
    const base = F.d;
    for (let k = 0; k < cells.length; k++) { F.d = base + cells[k].s * 0.3; F.box(at[0], at[1], at[2], 0.01, 0.01, 0.01, C.model, 0, 0, 0, 0); }
    F.d = base;
  }
  function pos(o, id) { const b = blocks[byId[id]]; return [o.c[0] - o.S / 2 + b.cx * o.S, o.c[1], o.c[2] - o.S / 2 + b.cz * o.S]; }
  return { blocks, cells, byId, write, hide, pos, get n() { return cells.length; } };
})();

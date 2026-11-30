// Formations: every scene is one arrangement of the same 131,072 particles.
// A formation stores, per particle: start point, end point, size, colours, a motion mode and its timing.
// The engine uploads each formation as one layer of three float textures and flies particles between layers.
(function (root) {
  'use strict';
  var N = 131072, TW = 512, TH = 256;
  var FOV = 40 * Math.PI / 180, TANH = Math.tan(FOV / 2), ASPECT = 16 / 9;
  var TAU = Math.PI * 2;

  // palette slots (linear light), mirrored in the vertex shader
  var C = { none: 0, white: 1, dim: 2, blue: 3, hot: 4, red: 5, amber: 6, deep: 7 };

  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function gauss(r) { return Math.sqrt(-2 * Math.log(1 - r() * .999999)) * Math.cos(TAU * r()); }

  function Form() {
    this.a = new Float32Array(N * 4); this.b = new Float32Array(N * 4); this.c = new Float32Array(N * 4);
    for (var i = 0; i < N; i++) this.b[i * 4 + 3] = -9;
  }
  // o: { p:[x,y,z], q:[x,y,z], s:size, c0, c1, mode, a, b, birth, death, view }
  // mode 0 still · 1 loop p→q (a phase, b cycles/s) · 2 one move p→q (a start, b duration) · 3 petal loop through the origin (p = loop centre, a phase, b cycles/s)
  Form.prototype.put = function (i, o) {
    if (i < 0 || i >= N) return;
    var k = i * 4, p = o.p, q = o.q || p, c0 = o.c0 === undefined ? 1 : o.c0, c1 = o.c1 === undefined ? c0 : o.c1;
    this.a[k] = p[0]; this.a[k + 1] = p[1]; this.a[k + 2] = p[2]; this.a[k + 3] = o.s === undefined ? .03 : o.s;
    this.b[k] = q[0]; this.b[k + 1] = q[1]; this.b[k + 2] = q[2]; this.b[k + 3] = o.birth === undefined ? -9 : o.birth;
    this.c[k] = o.a || 0; this.c[k + 1] = o.b || 0; this.c[k + 2] = c0 + c1 * 8 + (o.mode || 0) * 64 + (o.view ? 256 : 0); this.c[k + 3] = o.death || 0;
  };

  // ---- screen-locked placement: UI pixels (1920×1080) → view space at a given depth ----
  function ui(x, y, depth) { var d = depth || 6, sc = 2 * d * TANH / 1080; return [(x - 960) * sc, (540 - y) * sc, -d]; }

  // ---- text → points (browser only; returns [] where there is no canvas) ----
  var cv = null;
  function textPts(str, font, n, seed) {
    if (typeof document === 'undefined') return [];
    cv = cv || document.createElement('canvas');
    var fs = 240, ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.font = font.replace('$', fs + 'px');
    var w = Math.ceil(ctx.measureText(str).width) + 40, h = Math.ceil(fs * 1.5);
    cv.width = w; cv.height = h; ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.font = font.replace('$', fs + 'px'); ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#fff'; ctx.fillText(str, 20, fs * 1.1);
    var d = ctx.getImageData(0, 0, w, h).data, pix = [], x, y, x0 = w, x1 = 0, y0 = h, y1 = 0;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 110) { pix.push(x, y); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    var out = [], r = rng(seed || 7), m = pix.length / 2, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hh = Math.max(1, y1 - y0);
    if (!m) return out;
    for (var i = 0; i < n; i++) { var j = Math.floor(r() * m) * 2; out.push([(pix[j] + r() - .5 - cx) / hh, (pix[j + 1] + r() - .5 - cy) / hh]); }
    out.aspect = (x1 - x0) / hh;
    return out;                       // unit = glyph height
  }
  // lay text points on screen: centre (x, y) in UI px, glyph height h px
  function textAt(pts, i, x, y, h, depth) { var p = pts[i % Math.max(1, pts.length)] || [0, 0]; return ui(x + p[0] * h, y + p[1] * h, depth); }

  // ---- the world of acts 2–4: core, five shields, the stream, the field we defend ----
  var RING = [2.2, 3.2, 4.2, 5.2, 6.2], BREACH = .55;            // breach angle on every ring (radians from +z toward +x)
  var IDX = { core: 0, coreN: 12000, ring: 12000, ringN: 6000, stream: 42000, streamN: 30000, field: 72000, fieldN: 50000, spare: 122000, spareN: 9072 };
  var FIELD_IN = 7.6, FIELD_OUT = 13.4;
  function ringPt(k, j, r) { var th = (j / IDX.ringN) * TAU + r() * .002, R = RING[k] + gauss(r) * .022; return { th: th, p: [R * Math.sin(th), gauss(r) * .022, R * Math.cos(th)] }; }
  function angDist(a, b) { var d = Math.abs(a - b) % TAU; return d > Math.PI ? TAU - d : d; }
  function debris(k, th, p, r) { var o = (r() - .35) * r() * 1.5, t = (r() - .5) * .9; return [p[0] + Math.sin(th) * o + Math.cos(th) * t, (r() - .5) * .5 * (.2 + Math.abs(o)), p[2] + Math.cos(th) * o - Math.sin(th) * t]; }

  // o: { broken: n rings already down, breaking: index or -1, at: time, crack: ring 4 only cracks (true in its scene), cracked: ring 4 shown cracked,
  //      frontier: radius the stream reaches before `at`, frontier2: after `at`, infect: time the field starts to fall (or 0), fallen: field already red,
  //      rebuild: time the shields are rebuilt (or 0), heal: time the field recovers (or 0), streamDim: scale }
  function core(F, birth) {
    var r = rng(11);
    for (var i = 0; i < IDX.coreN; i++) {
      var u = r() * 2 - 1, ph = r() * TAU, rr = .40 * (.55 + .5 * Math.pow(r(), .5)), s = Math.sqrt(1 - u * u);
      F.put(IDX.core + i, { p: [rr * s * Math.cos(ph), rr * u, rr * s * Math.sin(ph)], s: .010 + r() * .012, c0: r() < .35 ? C.hot : C.blue, birth: birth === undefined ? -9 : birth });
    }
  }
  function world(F, o) {
    var i, j, k, p, th;
    core(F);
    // shields
    for (k = 0; k < 5; k++) {
      var rk = rng(100 + k);
      for (j = 0; j < IDX.ringN; j++) {
        var q = ringPt(k, j, rk), deb = debris(k, q.th, q.p, rk), near = angDist(q.th, BREACH), id = IDX.ring + k * IDX.ringN + j;
        var partial = (k === 4), inArc = near < 1.15, keep = partial && !inArc;       // the fifth shield only cracks
        if (o.rebuild) {
          var from = (k < o.broken && !keep) ? deb : q.p;
          F.put(id, { p: from, q: q.p, s: .026, c0: keep ? C.amber : (k < o.broken ? C.red : C.white), c1: k % 2 ? C.hot : C.blue, mode: 2, a: o.rebuild + k * 1.5 + near / Math.PI * 1.0, b: 1.5 });
        } else if (k < o.broken) {
          if (keep) F.put(id, { p: q.p, s: .024, c0: C.amber });
          else F.put(id, { p: deb, s: .017, c0: C.red });
        } else if (k === o.breaking) {
          if (keep) F.put(id, { p: q.p, s: .024, c0: C.white, c1: C.amber, mode: 2, a: o.at + .4 + near / Math.PI * 1.6, b: 1.2 });
          else F.put(id, { p: q.p, q: deb, s: .024, c0: C.white, c1: C.red, mode: 2, a: o.at + near / Math.PI * (partial ? 1.2 : 2.6), b: 1.5 });
        } else F.put(id, { p: q.p, s: .024, c0: C.white, birth: o.ringBirth ? o.ringBirth[k] : -9 });
      }
    }
    // stream: what the core radiates. It stops at the first shield still standing.
    var rs = rng(21), f1 = o.frontier, f2 = o.frontier2 || 0; o.jetW = o.jetW || .42;
    var bx = RING[4] * Math.sin(BREACH), bz = RING[4] * Math.cos(BREACH);
    for (i = 0; i < IDX.streamN; i++) {
      th = rs() * TAU; var y = gauss(rs) * .05, d = [Math.sin(th), 0, Math.cos(th)], ph0 = rs(), sp = .9 + rs() * .5, odd = (i % 2 === 1), jet = angDist(th, BREACH) < o.jetW;
      var second = !!f2 && odd && (!o.jetOnly || jet), R = second ? f2 : f1, birth = second ? o.at + .2 : (o.streamBirth === undefined ? -9 : o.streamBirth), death = (f2 && odd === false && (!o.jetOnly || jet)) ? o.at + .5 : (o.streamDeath || 0);
      if (o.jet && jet) { R = o.jet; birth = -9; death = o.streamDeath || 0; }
      F.put(IDX.stream + i, { p: [d[0] * .42, y * .3, d[2] * .42], q: [d[0] * R, y * Math.min(R, 7) * .35, d[2] * R], s: .013, c0: C.blue, c1: (o.jet && jet) || (second && o.jetOnly) ? C.blue : C.deep, mode: 1, a: ph0, b: sp / R, birth: birth, death: death });
    }
    // field: the systems we defend, as small blocks on the plain outside the shields
    var rf = rng(31), per = 100, clusters = IDX.fieldN / per;
    for (k = 0; k < clusters; k++) {
      var R0 = FIELD_IN + .3 + Math.pow(rf(), .8) * (FIELD_OUT - FIELD_IN - .6), t0 = rf() * TAU, rot = rf() * TAU, cr = Math.cos(rot), sr = Math.sin(rot), cx = R0 * Math.sin(t0), cz = R0 * Math.cos(t0), jit = rf();
      for (j = 0; j < per; j++) {
        var gx = ((j % 10) - 4.5) * .05, gz = (Math.floor(j / 10) - 4.5) * .05;
        p = [cx + gx * cr - gz * sr, 0, cz + gx * sr + gz * cr];
        var id2 = IDX.field + k * per + j, wave = (R0 - FIELD_IN) / (FIELD_OUT - FIELD_IN), far = Math.min(1, Math.hypot(cx - bx, cz - bz) / 19);
        if (o.heal) F.put(id2, { p: p, s: .013, c0: C.red, c1: C.white, mode: 2, a: o.heal + wave * 5 + jit * .8, b: .8 });
        else if (o.fallen) F.put(id2, { p: p, s: .013, c0: C.red });
        else if (o.infect) F.put(id2, { p: p, q: [p[0], .04, p[2]], s: .013, c0: C.white, c1: C.red, mode: 2, a: o.infect + far * 6.2 + jit * .5, b: .5 });
        else F.put(id2, { p: p, s: .013, c0: C.white, birth: o.fieldBirth === undefined ? -9 : o.fieldBirth + wave * 1.5 });
      }
    }
  }

  root.FORMS = { N: N, TW: TW, TH: TH, FOV: FOV, TANH: TANH, ASPECT: ASPECT, TAU: TAU, C: C, rng: rng, gauss: gauss, Form: Form, ui: ui, textPts: textPts, textAt: textAt, core: core, world: world, RING: RING, BREACH: BREACH, IDX: IDX, FIELD_IN: FIELD_IN, FIELD_OUT: FIELD_OUT };
})(typeof window !== 'undefined' ? window : globalThis);

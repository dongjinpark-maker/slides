// Player: one WebGL2 canvas, one shader world per scene, DOM text on top.
// One click = one scene. Everything inside a scene plays on its own timeline.
(function () {
  'use strict';
  var Q = new URLSearchParams(location.search);
  var STILL = Q.has('t');            // ?scene=4&t=6.5 renders one frozen frame (for capture)
  var CHECK = Q.has('check');        // ?check compiles every shader and prints the result
  var DEFS = window.SCENES;
  var N = DEFS.length;
  var frame = document.getElementById('frame');
  var ui = document.getElementById('ui');
  var canvas = document.getElementById('gl');
  var errBox = document.getElementById('err');
  var hudNo = document.getElementById('hud-no');
  var hudBar = document.getElementById('hud-bar');
  var hint = document.getElementById('hint');
  var startBox = document.getElementById('start');
  function report(msg) { errBox.textContent += msg + '\n'; errBox.style.display = 'block'; }
  window.addEventListener('error', function (e) { report('JS: ' + e.message + ' @' + e.lineno); });

  var gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: STILL });
  if (!gl) { report('이 브라우저는 WebGL2를 지원하지 않습니다.'); return; }
  var HALF = !!gl.getExtension('EXT_color_buffer_float');
  gl.getExtension('OES_texture_float_linear');

  // ---------- GL helpers ----------
  var VS = '#version 300 es\nvoid main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }';
  var HEAD = '#version 300 es\nprecision highp float;\nprecision highp int;\nout vec4 o;\n';
  function shader(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { var log = gl.getShaderInfoLog(s); gl.deleteShader(s); throw new Error(log); }
    return s;
  }
  function program(fs, name) {
    try {
      var p = gl.createProgram();
      gl.attachShader(p, shader(gl.VERTEX_SHADER, VS));
      gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      p.u = {};
      var n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (var i = 0; i < n; i++) { var info = gl.getActiveUniform(p, i); p.u[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(p, info.name); }
      return p;
    } catch (e) { report('[' + name + '] ' + e.message); return null; }
  }
  function target(w, h) {
    var t = { w: w, h: h, tex: gl.createTexture(), fb: gl.createFramebuffer() };
    gl.bindTexture(gl.TEXTURE_2D, t.tex);
    if (HALF) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.tex, 0);
    return t;
  }
  function freeTarget(t) { if (t) { gl.deleteTexture(t.tex); gl.deleteFramebuffer(t.fb); } }
  function pass(p, dst, set) {
    if (!p) return;
    gl.bindFramebuffer(gl.FRAMEBUFFER, dst ? dst.fb : null);
    gl.viewport(0, 0, dst ? dst.w : W, dst ? dst.h : H);
    gl.useProgram(p);
    set(p.u);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function bind(unit, t, loc) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t.tex); gl.uniform1i(loc, unit); }

  // ---------- post shaders ----------
  var C = window.GLSL_COMMON;
  var P_COMP = program(HEAD + C + [
    'uniform sampler2D tA, tB; uniform vec2 uRes; uniform float uProg, uG; uniform int uKind; uniform vec2 uCenter;',
    'vec3 A(vec2 uv){ return texture(tA, uv).rgb; } vec3 B(vec2 uv){ return texture(tB, uv).rgb; }',
    'void main(){',
    '  vec2 uv = gl_FragCoord.xy / uRes; vec2 p = (2. * gl_FragCoord.xy - uRes) / uRes.y; float t = uProg; vec3 c;',
    '  vec2 asp = vec2(uRes.y / uRes.x, 1.) * .5;',
    '  if (uKind == 0) { float e = ease(t); c = mix(B(uv), A(uv), e); c *= 1. - .45 * sin(e * PI); }',
    '  else if (uKind == 1) {',                                   // shockwave iris
    '    vec2 q = p - uCenter; float R = t * 4.2; float d = length(q) - R; float edge = gauss(d, .12);',
    '    vec2 off = normalize(q + 1e-4) * edge * .07 * (1. - t) * asp;',
    '    c = mix(B(uv + off), A(uv - off), smoothstep(.02, -.02, d)); c += FIRE * edge * 2.2 * (1. - t); }',
    '  else if (uKind == 2) {',                                   // burn through
    '    float n = fbm(p * 2.2) + .25 * fbm(p * 7.); float th = mix(-.15, 1.35, t);',
    '    c = mix(A(uv), B(uv), smoothstep(th - .02, th + .02, n));',
    '    c += FIRE * gauss(n - th, .035) * 1.6 + HOT * gauss(n - th, .01) * 1.8; }',
    '  else if (uKind == 3) {',                                   // blast: fire floods out of one point
    '    vec2 q = p - uCenter; float R = pow(t, 1.5) * 5.; float d = length(q) - R;',
    '    c = mix(B(uv), FIRE * 1.5, smoothstep(.0, -.3, d)); c += HOT * gauss(d, .08) * 3. * (1. - t);',
    '    c = mix(c, A(uv), smoothstep(.6, 1., t)); }',
    '  else if (uKind == 4) {',                                   // slices
    '    float row = floor(uv.y * 16.); float h = h11(row + 3.7); float k = sin(t * PI);',
    '    vec2 u2 = uv + vec2((h - .5) * .35 * k, 0.); float m = step(h * .7 + .15, t); vec2 ca = vec2(.006 * k, 0.);',
    '    vec3 a2 = vec3(A(u2 + ca).r, A(u2).g, A(u2 - ca).b); vec3 b2 = vec3(B(u2 + ca).r, B(u2).g, B(u2 - ca).b);',
    '    c = mix(b2, a2, m); }',
    '  else if (uKind == 5) {',                                   // fly through
    '    float e = ease(t); vec3 acc = vec3(0.);',
    '    for (int i = 0; i < 8; i++) { float s = float(i) / 8.;',
    '      vec3 b = B((uv - .5) / (1. + e * (1.6 + s * .5)) + .5); vec3 a = A((uv - .5) * (1. - (1. - e) * (.5 - s * .12)) + .5);',
    '      acc += mix(b, a, smoothstep(.3, .8, e)); }',
    '    c = acc / 8.; c += HOT * .25 * sin(e * PI) * exp(-dot(p, p) * 1.5); }',
    '  else if (uKind == 6) {',                                   // rising tide
    '    float y = uv.y - (t * 1.3 - .15) - .025 * sin(uv.x * 14. + uG * 3.) - .02 * sin(uv.x * 31. - uG * 2.);',
    '    c = mix(B(uv), A(uv), smoothstep(.0, -.01, y)); c += FIRE * gauss(y, .02) * 3.; }',
    '  else if (uKind == 7) {',                                   // scan line
    '    float x = uv.x - (t * 1.2 - .1); c = mix(B(uv), A(uv), smoothstep(.0, -.004, x));',
    '    c += ICE * (gauss(x, .004) * 3. + step(x, 0.) * exp(x * 18.) * .6); }',
    '  else c = A(uv);',
    '  o = vec4(c, 1.); }'
  ].join('\n'), 'composite');
  var P_BRIGHT = program(HEAD + [
    'uniform sampler2D tC; uniform vec2 uRes;',
    'void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec2 px = .5 / uRes; vec3 c = vec3(0.);',
    '  c += texture(tC, uv + px * vec2(1., 1.)).rgb + texture(tC, uv + px * vec2(-1., 1.)).rgb + texture(tC, uv + px * vec2(1., -1.)).rgb + texture(tC, uv + px * vec2(-1., -1.)).rgb; c *= .25;',
    '  float l = max(c.r, max(c.g, c.b)); o = vec4(c * smoothstep(.55, 1.6, l), 1.); }'
  ].join('\n'), 'bright');
  var P_BLUR = program(HEAD + [
    'uniform sampler2D tC; uniform vec2 uRes; uniform vec2 uDir;',
    'void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec2 d = uDir / uRes; vec3 c = texture(tC, uv).rgb * .227;',
    '  c += (texture(tC, uv + d * 1.385).rgb + texture(tC, uv - d * 1.385).rgb) * .316;',
    '  c += (texture(tC, uv + d * 3.231).rgb + texture(tC, uv - d * 3.231).rgb) * .0703; o = vec4(c, 1.); }'
  ].join('\n'), 'blur');
  var P_FINAL = program(HEAD + C + [
    'uniform sampler2D tC, tBl, tBl2; uniform vec2 uRes; uniform float uG, uGrain;',
    'void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec2 p = uv - .5; float r2 = dot(p, p); vec2 ca = p * r2 * .014;',
    '  vec3 c = vec3(texture(tC, uv + ca).r, texture(tC, uv).g, texture(tC, uv - ca).b);',
    '  c += texture(tBl, uv).rgb * .55 + texture(tBl2, uv).rgb * .7;',
    '  c *= 1. - r2 * .85;',
    '  c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14);',
    '  c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));',
    '  c *= .9 + .1 * step(1., mod(gl_FragCoord.y, 3.));',
    '  c += (h21(gl_FragCoord.xy + fract(uG) * 917.) - .5) * uGrain;',
    '  o = vec4(c, 1.); }'
  ].join('\n'), 'final');
  var KIND = { fade: 0, iris: 1, burn: 2, blast: 3, slice: 4, zoom: 5, rise: 6, scan: 7 };

  // ---------- scenes ----------
  var S = DEFS.map(function (def, i) {
    var el = document.createElement('section');
    el.className = 's s-' + def.id + (def.cls ? ' ' + def.cls : '');
    el.innerHTML = def.html || '';
    ui.appendChild(el);
    var ats = Array.prototype.slice.call(el.querySelectorAll('[data-at]')).map(function (n) { return { el: n, at: +n.getAttribute('data-at') }; });
    var counts = Array.prototype.slice.call(el.querySelectorAll('[data-count]')).map(function (n) {
      var a = n.getAttribute('data-count').split(',');
      return { el: n, from: +a[0], to: +a[1], dur: +(a[2] || 1.2), dec: +(a[3] || 0), exp: a[4] === 'exp', at: +(n.getAttribute('data-at') || n.closest('[data-at]').getAttribute('data-at')), pre: n.getAttribute('data-pre') || '', suf: n.getAttribute('data-suf') || '' };
    });
    var types = Array.prototype.slice.call(el.querySelectorAll('[data-type]')).map(function (n) { var full = n.textContent; n.textContent = ''; return { el: n, full: full, cps: +n.getAttribute('data-type') || 40, at: +n.getAttribute('data-at') }; });
    return { def: def, i: i, el: el, ats: ats, counts: counts, types: types, t: 0, K: new Float32Array(8), d: def.drag === undefined ? .5 : def.drag, prog: undefined, cue: 0 };
  });
  function compile(s) {
    if (s.prog !== undefined) return s.prog;
    s.prog = program(HEAD + 'uniform vec2 uRes; uniform float uT, uG, uD; uniform vec2 uP; uniform float uK[8];\n' + C + s.def.frag +
      '\nvoid main(){ vec2 uv = (2. * gl_FragCoord.xy - uRes) / uRes.y; o = vec4(max(scene(uv), 0.), 1.); }', s.def.id);
    return s.prog;
  }
  if (CHECK) {
    var bad = 0;
    S.forEach(function (s) { if (!compile(s)) bad++; });
    var msg = bad ? 'CHECK_FAIL ' + bad : 'CHECK_OK ' + N + ' scenes';
    document.title = msg; errBox.textContent = msg + '\n' + errBox.textContent; errBox.style.display = 'block';
    return;
  }

  // ---------- sizing ----------
  var W = 0, H = 0, quality = +(Q.get('q') || 1), fbA, fbB, fbC, fbQ1, fbQ2, fbE1, fbE2;
  function resize() {
    var fw = Math.min(window.innerWidth, window.innerHeight * 16 / 9), fh = fw * 9 / 16;
    frame.style.width = fw + 'px'; frame.style.height = fh + 'px';
    ui.style.transform = 'scale(' + (fw / 1920) + ')';
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(320, Math.round(Math.min(fw * dpr, 1920) * quality)), h = Math.round(w * 9 / 16);
    if (w === W && h === H) return;
    W = w; H = h; canvas.width = w; canvas.height = h;
    [fbA, fbB, fbC, fbQ1, fbQ2, fbE1, fbE2].forEach(freeTarget);
    fbA = target(w, h); fbB = target(w, h); fbC = target(w, h);
    fbQ1 = target(w >> 2, h >> 2); fbQ2 = target(w >> 2, h >> 2);
    fbE1 = target(w >> 3, h >> 3); fbE2 = target(w >> 3, h >> 3);
  }
  window.addEventListener('resize', resize);

  // ---------- audio (generated, no files) ----------
  var AU = { ctx: null, on: !Q.has('mute'), master: null, wet: null, cur: null };
  function auInit() {
    if (AU.ctx || STILL) return;
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    var ctx = AU.ctx = new AC();
    AU.master = ctx.createGain(); AU.master.gain.value = AU.on ? .5 : 0;
    var comp = ctx.createDynamicsCompressor(); AU.master.connect(comp); comp.connect(ctx.destination);
    var len = ctx.sampleRate * 3.2, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var ch = 0; ch < 2; ch++) { var d = buf.getChannelData(ch); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    var conv = ctx.createConvolver(); conv.buffer = buf;
    AU.wet = ctx.createGain(); AU.wet.gain.value = .55; AU.wet.connect(conv); conv.connect(AU.master);
    var nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), nd = nb.getChannelData(0);
    for (var j = 0; j < nd.length; j++) nd[j] = Math.random() * 2 - 1;
    AU.noise = nb;
  }
  function auOut(node, dry, wet) { var g = AU.ctx.createGain(); g.gain.value = dry; node.connect(g); g.connect(AU.master); var w = AU.ctx.createGain(); w.gain.value = wet; node.connect(w); w.connect(AU.wet); }
  function auPad(notes, bright) {
    if (!AU.ctx) return;
    var ctx = AU.ctx, now = ctx.currentTime, grp = ctx.createGain();
    grp.gain.setValueAtTime(0, now); grp.gain.linearRampToValueAtTime(.16, now + 2.5);
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = bright || 700; lp.Q.value = .4; lp.connect(grp);
    var oscs = [];
    notes.forEach(function (f, i) {
      [-4, 5].forEach(function (det) { var o = ctx.createOscillator(); o.type = i === 0 ? 'sine' : 'sawtooth'; o.frequency.value = f; o.detune.value = det + i * 1.5; var g = ctx.createGain(); g.gain.value = i === 0 ? .5 : .12; o.connect(g); g.connect(lp); o.start(); oscs.push(o); });
    });
    auOut(grp, .7, .8);
    var old = AU.cur; AU.cur = { grp: grp, oscs: oscs };
    if (old) { old.grp.gain.cancelScheduledValues(now); old.grp.gain.setValueAtTime(old.grp.gain.value, now); old.grp.gain.linearRampToValueAtTime(0, now + 2.2); old.oscs.forEach(function (o) { o.stop(now + 2.4); }); }
  }
  function auWhoosh(dur) {
    if (!AU.ctx) return; var ctx = AU.ctx, now = ctx.currentTime, src = ctx.createBufferSource(); src.buffer = AU.noise; src.loop = true;
    var bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2; bp.frequency.setValueAtTime(180, now); bp.frequency.exponentialRampToValueAtTime(2600, now + dur * .55); bp.frequency.exponentialRampToValueAtTime(300, now + dur);
    var g = ctx.createGain(); g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(.11, now + dur * .5); g.gain.linearRampToValueAtTime(0, now + dur);
    src.connect(bp); bp.connect(g); auOut(g, .8, .6); src.start(now); src.stop(now + dur + .1);
  }
  function auHit(strength) {
    if (!AU.ctx) return; var ctx = AU.ctx, now = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); var v = .3 * (strength || 1);
    o.type = 'sine'; o.frequency.setValueAtTime(110, now); o.frequency.exponentialRampToValueAtTime(34, now + .7);
    g.gain.setValueAtTime(v, now); g.gain.exponentialRampToValueAtTime(.001, now + 1.3); o.connect(g); auOut(g, .9, .7); o.start(now); o.stop(now + 1.4);
  }
  function auTick(freq) {
    if (!AU.ctx) return; var ctx = AU.ctx, now = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = freq || 880; g.gain.setValueAtTime(.07, now); g.gain.exponentialRampToValueAtTime(.001, now + .35); o.connect(g); auOut(g, .6, .9); o.start(now); o.stop(now + .4);
  }
  function auRise(dur) {
    if (!AU.ctx) return; var ctx = AU.ctx, now = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(55, now); o.frequency.exponentialRampToValueAtTime(440, now + dur); lp.type = 'lowpass'; lp.frequency.setValueAtTime(200, now); lp.frequency.exponentialRampToValueAtTime(2400, now + dur);
    g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(.06, now + dur * .9); g.gain.linearRampToValueAtTime(0, now + dur); o.connect(lp); lp.connect(g); auOut(g, .6, .8); o.start(now); o.stop(now + dur + .1);
  }
  var CUE = { hit: function () { auHit(1); }, boom: function () { auHit(1.6); }, tick: function () { auTick(880); }, tock: function () { auTick(587); }, rise: function () { auRise(2.6); }, long: function () { auRise(5); } };
  function toast(text) { hint.textContent = text; hint.style.opacity = '1'; clearTimeout(toast.t); toast.t = setTimeout(function () { hint.style.opacity = '0'; }, 1800); }
  function auToggle() { AU.on = !AU.on; if (AU.master) AU.master.gain.linearRampToValueAtTime(AU.on ? .5 : 0, AU.ctx.currentTime + .3); toast(AU.on ? '소리 켬' : '소리 끔'); }

  // ---------- timeline ----------
  var cur = -1, trans = null, G = 0, px = 0, py = 0, tx = 0, ty = 0;
  function updK(s) {
    var k = s.def.k || [];
    for (var i = 0; i < 8; i++) { var r = k[i]; s.K[i] = r ? Math.max(0, Math.min(1, (s.t - r[0]) / (r[1] - r[0]))) : 0; }
  }
  function fmt(v, dec) { return dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US'); }
  function updDom(s) {
    for (var i = 0; i < s.ats.length; i++) { var a = s.ats[i]; a.el.classList.toggle('show', s.t >= a.at); }
    for (var j = 0; j < s.counts.length; j++) {
      var c = s.counts[j], u = Math.max(0, Math.min(1, (s.t - c.at) / c.dur)), e = 1 - Math.pow(1 - u, 3);
      var val = c.exp ? c.from * Math.pow(c.to / c.from, u) : c.from + (c.to - c.from) * e;
      var txt = c.pre + fmt(val, c.dec) + c.suf;
      if (c.el.textContent !== txt) c.el.textContent = txt;
    }
    for (var q = 0; q < s.types.length; q++) {
      var ty = s.types[q], nch = Math.max(0, Math.min(ty.full.length, Math.floor((s.t - ty.at) * ty.cps)));
      var tt = ty.full.slice(0, nch) + (nch > 0 && nch < ty.full.length ? '▌' : '');
      if (ty.el.textContent !== tt) ty.el.textContent = tt;
    }
    if (s.def.onFrame) s.def.onFrame(s);
  }
  function fire(s) {
    var cues = s.def.cues || [];
    while (s.cue < cues.length && s.t >= cues[s.cue][0]) { var f = CUE[cues[s.cue][1]]; if (f) f(); s.cue++; }
  }
  function go(i, instant) {
    if (i < 0 || i >= N || i === cur) return;
    var prev = cur, s = S[i];
    cur = i; s.t = 0; s.cue = 0; updK(s); updDom(s);
    for (var j = 0; j < N; j++) S[j].el.classList.toggle('on', j === i);
    frame.classList.toggle('cine', !!s.def.cine);
    frame.classList.toggle('light', !!s.def.light);
    hudNo.textContent = (i + 1 < 10 ? '0' : '') + (i + 1) + ' / ' + N;
    hudBar.style.width = ((i + 1) / N * 100) + '%';
    if (!STILL) history.replaceState(null, '', '#' + (i + 1));
    if (prev >= 0 && !instant && !STILL) {
      var back = i < prev;
      trans = { from: prev, kind: back ? 0 : KIND[s.def.enter || 'fade'], p: 0, dur: back ? .8 : (s.def.enterDur || 1.5), center: s.def.center || [0, 0] };
      auWhoosh(trans.dur + .4);
      if (!back) { s.t = -.65 * trans.dur; updK(s); updDom(s); }
    } else trans = null;
    if (s.def.pad) auPad(s.def.pad, s.def.bright);
    compile(s);
  }
  function renderScene(s, dst) {
    var p = compile(s);
    if (!p) { gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); return; }
    pass(p, dst, function (u) {
      gl.uniform2f(u.uRes, W, H); gl.uniform1f(u.uT, s.t); gl.uniform1f(u.uG, G); gl.uniform1f(u.uD, s.d);
      gl.uniform2f(u.uP, px, py); gl.uniform1fv(u.uK, s.K);
    });
  }
  function render() {
    var s = S[cur], kind = 99, prog = 1, center = [0, 0];
    renderScene(s, fbA);
    if (trans) { renderScene(S[trans.from], fbB); kind = trans.kind; prog = Math.min(1, trans.p); center = trans.center; }
    pass(P_COMP, fbC, function (u) { bind(0, fbA, u.tA); bind(1, trans ? fbB : fbA, u.tB); gl.uniform2f(u.uRes, W, H); gl.uniform1f(u.uProg, prog); gl.uniform1f(u.uG, G); gl.uniform1i(u.uKind, kind); gl.uniform2f(u.uCenter, center[0], center[1]); });
    pass(P_BRIGHT, fbQ1, function (u) { bind(0, fbC, u.tC); gl.uniform2f(u.uRes, fbQ1.w, fbQ1.h); });
    pass(P_BLUR, fbQ2, function (u) { bind(0, fbQ1, u.tC); gl.uniform2f(u.uRes, fbQ2.w, fbQ2.h); gl.uniform2f(u.uDir, 1, 0); });
    pass(P_BLUR, fbQ1, function (u) { bind(0, fbQ2, u.tC); gl.uniform2f(u.uRes, fbQ1.w, fbQ1.h); gl.uniform2f(u.uDir, 0, 1); });
    pass(P_BLUR, fbE1, function (u) { bind(0, fbQ1, u.tC); gl.uniform2f(u.uRes, fbE1.w, fbE1.h); gl.uniform2f(u.uDir, 2, 0); });
    pass(P_BLUR, fbE2, function (u) { bind(0, fbE1, u.tC); gl.uniform2f(u.uRes, fbE2.w, fbE2.h); gl.uniform2f(u.uDir, 0, 2); });
    pass(P_FINAL, null, function (u) { bind(0, fbC, u.tC); bind(1, fbQ1, u.tBl); bind(2, fbE2, u.tBl2); gl.uniform2f(u.uRes, W, H); gl.uniform1f(u.uG, G); gl.uniform1f(u.uGrain, s.def.light ? .02 : .045); });
  }
  var last = 0, slow = 0, frames = 0;
  function tick(now) {
    var dt = Math.min(.05, (now - last) / 1000 || 0); last = now; G += dt;
    px += (tx - px) * Math.min(1, dt * 3); py += (ty - py) * Math.min(1, dt * 3);
    var s = S[cur]; s.t += dt; updK(s);
    if (trans) { var f = S[trans.from]; f.t += dt; updK(f); trans.p += dt / trans.dur; }
    render();
    if (trans && trans.p >= 1) trans = null;
    updDom(s); fire(s);
    // warm up the next shader while the current scene is settled
    if (s.t > 1.2 && cur + 1 < N && S[cur + 1].prog === undefined) compile(S[cur + 1]);
    // drop internal resolution once if the machine cannot keep up
    frames++; if (dt > .03) slow++;
    if (frames === 120) { if (slow > 70 && quality > .5) { quality = Math.max(.5, quality - .25); resize(); } frames = 0; slow = 0; }
    requestAnimationFrame(tick);
  }

  // ---------- input ----------
  function next() { go(cur + 1); }
  function prev() { go(cur - 1); }
  var started = STILL;
  function begin() {
    if (started) return false;
    started = true; startBox.classList.add('gone'); auInit(); S[cur].t = 0; S[cur].cue = 0;
    if (S[cur].def.pad) auPad(S[cur].def.pad, S[cur].def.bright);
    setTimeout(function () { toast('→ 다음 · ← 이전 · F 전체 화면 · M 소리 · R 다시'); }, 600);
    return true;
  }
  window.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key;
    if (begin()) { e.preventDefault(); return; }
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter' || k === 'ArrowDown') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace' || k === 'ArrowUp') { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0); else if (k === 'End') go(N - 1);
    else if (k === 'f' || k === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }
    else if (k === 'm' || k === 'M') auToggle();
    else if (k === 'r' || k === 'R') { S[cur].t = 0; S[cur].cue = 0; }
  });
  var down = null, dragged = false, idle;
  window.addEventListener('pointerdown', function (e) { down = { x: e.clientX, d: S[cur].d }; dragged = false; });
  window.addEventListener('pointermove', function (e) {
    tx = (e.clientX / window.innerWidth) * 2 - 1; ty = 1 - (e.clientY / window.innerHeight) * 2;
    document.body.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(function () { document.body.classList.add('idle'); }, 2500);
    if (down && Math.abs(e.clientX - down.x) > 6) {
      dragged = true;
      if (S[cur].def.drag !== undefined) S[cur].d = Math.max(0, Math.min(1, down.d + (e.clientX - down.x) / (window.innerWidth * .5)));
    }
  });
  window.addEventListener('pointerup', function (e) {
    var wasDrag = dragged; down = null; dragged = false;
    if (begin()) return;
    if (wasDrag) return;
    if (e.clientX < window.innerWidth * .3) prev(); else next();
  });
  window.addEventListener('hashchange', function () { var m = location.hash.match(/^#(\d+)$/); if (m && +m[1] - 1 !== cur) go(+m[1] - 1, true); });

  // ---------- start ----------
  resize();
  var first = Q.has('scene') ? +Q.get('scene') - 1 : ((location.hash.match(/^#(\d+)$/) || [])[1] || 1) - 1;
  go(Math.max(0, Math.min(N - 1, first)), true);
  if (STILL) {
    document.body.classList.add('still');
    var s0 = S[cur]; s0.t = +Q.get('t'); if (Q.has('d')) s0.d = +Q.get('d'); G = s0.t; updK(s0); updDom(s0);
    if (Q.has('p') && cur > 0) { var f0 = S[cur - 1]; f0.t = 9; updK(f0); trans = { from: cur - 1, kind: KIND[s0.def.enter || 'fade'], p: +Q.get('p'), center: s0.def.center || [0, 0] }; }
    var shots = 0;
    (function again() { render(); if (++shots < 3) requestAnimationFrame(again); else document.title = 'READY'; })();
  } else requestAnimationFrame(tick);
  if (Q.has('fps')) {
    // measures real frame pacing on a few heavy scenes (run without virtual time)
    begin(); var list = [1, 8, 11, 13, 15, 16], li = 0, out = [];
    (function step() {
      if (li >= list.length) { report('FPS ' + out.join(' ') + ' res=' + W + 'x' + H); document.title = 'FPS_DONE'; return; }
      go(list[li] - 1, true); var f0 = 0, t0 = performance.now();
      (function count() { gl.finish(); f0++; if (performance.now() - t0 < 1500) requestAnimationFrame(count); else { out.push('s' + list[li] + '=' + Math.round(f0 / ((performance.now() - t0) / 1000))); li++; step(); } })();
    })();
  }
  if (Q.has('selftest')) {
    begin(); var n = 0;
    var iv = setInterval(function () { if (n === 3) auToggle(); if (cur < N - 1) next(); else if (n < N + 2) prev(); else { clearInterval(iv); report('SELFTEST_DONE scenes=' + N + ' cur=' + cur + ' audio=' + (AU.ctx ? AU.ctx.state : 'none') + ' res=' + W + 'x' + H); } n++; }, 250);
  }
})();

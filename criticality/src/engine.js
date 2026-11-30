// Player. One particle system, one camera, no cuts: a scene change is every particle flying to its next place.
// One click = one scene; everything inside a scene runs on its own timeline.
(function () {
  'use strict';
  var Q = new URLSearchParams(location.search);
  var STILL = Q.has('t'), CHECK = Q.has('check');
  var K = window.FORMS, DEFS = window.SCENES, N = DEFS.length, NP = K.N, AU = window.AU;
  var $ = function (id) { return document.getElementById(id); };
  var frame = $('frame'), ui = $('ui'), canvas = $('gl'), errBox = $('err'), hint = $('hint'), startBox = $('start');
  var hudNo = $('hud-no'), hudBar = $('hud-bar'), hudChap = $('hud-chap'), hudEpi = $('hud-epi'), hudLive = $('hud-live'), hudMeter = $('hud-meter'), hudAuto = $('hud-auto'), hudAutoBar = $('hud-auto-bar');
  function report(msg) { errBox.textContent += msg + '\n'; errBox.style.display = 'block'; }
  window.addEventListener('error', function (e) { report('JS: ' + e.message + ' @' + e.lineno); });

  var gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: STILL });
  if (!gl) { report('이 브라우저는 WebGL2를 지원하지 않습니다.'); return; }
  var HALF = !!gl.getExtension('EXT_color_buffer_float');
  gl.getExtension('OES_texture_float_linear');

  // ---------- GL helpers ----------
  var VS_TRI = '#version 300 es\nvoid main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }';
  var HEAD = '#version 300 es\nprecision highp float;\nprecision highp int;\nout vec4 o;\n';
  var GL_COMMON = 'float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }\nfloat gauss(float d, float w){ return exp(-d * d / (w * w)); }\n';
  function shader(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { var log = gl.getShaderInfoLog(s); gl.deleteShader(s); throw new Error(log); }
    return s;
  }
  var progErrors = 0;
  function program(vs, fs, name) {
    try {
      var p = gl.createProgram(); gl.attachShader(p, shader(gl.VERTEX_SHADER, vs)); gl.attachShader(p, shader(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      p.u = {}; var n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (var i = 0; i < n; i++) { var info = gl.getActiveUniform(p, i); p.u[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(p, info.name); }
      return p;
    } catch (e) { progErrors++; report('[' + name + '] ' + e.message); return null; }
  }
  function target(w, h) {
    var t = { w: w, h: h, tex: gl.createTexture(), fb: gl.createFramebuffer() };
    gl.bindTexture(gl.TEXTURE_2D, t.tex);
    if (HALF) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, t.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.tex, 0);
    return t;
  }
  function freeTarget(t) { if (t) { gl.deleteTexture(t.tex); gl.deleteFramebuffer(t.fb); } }
  function pass(p, dst, set) {
    if (!p) return;
    gl.bindFramebuffer(gl.FRAMEBUFFER, dst ? dst.fb : null); gl.viewport(0, 0, dst ? dst.w : W, dst ? dst.h : H);
    gl.useProgram(p); set(p.u); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function bind(unit, t, loc) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t.tex); gl.uniform1i(loc, unit); }

  // ---------- shaders ----------
  // background: the glow of the core, wherever the camera sees it
  var P_BG = program(VS_TRI, HEAD + GL_COMMON + [
    'uniform vec2 uRes; uniform vec3 uCore; uniform float uCoreI, uG, uScrim;',
    'void main(){ vec2 d = (gl_FragCoord.xy - uCore.xy) / uRes.y; float r = length(d), s = max(uCore.z / uRes.y, .0005);',
    '  vec3 c = vec3(.0012, .0016, .0032);',
    '  float g = s * s / (r * r + s * s * .4);',
    '  c += vec3(.03, .22, .9) * g * .4 * uCoreI + vec3(.5, .8, 1.) * g * g * .3 * uCoreI;',
    '  float a = atan(d.y, d.x); float ray = .5 + .5 * sin(a * 7. + uG * .15 + 2. * sin(a * 3. - uG * .1));',
    '  c += vec3(.02, .12, .55) * (.35 + .65 * ray) * exp(-r / (s * 4. + .02)) * .09 * uCoreI;',
    '  c *= mix(1., mix(.2, 1., smoothstep(.2, .62, gl_FragCoord.x / uRes.x)), uScrim);',
    '  o = vec4(c, 1.); }'
  ].join('\n'), 'bg');
  // particles
  var VS_PT = [
    '#version 300 es', 'precision highp float; precision highp int; precision highp sampler2DArray;',
    'uniform sampler2DArray uT0, uT1, uT2; uniform int uLA, uLB, uStyle; uniform float uTA, uTB, uMix, uG, uPx, uScrim; uniform mat4 uView, uProj; uniform vec3 uPal[8];',
    'out vec3 vCol;',
    'const float TAU = 6.2831853;',
    'float hi(uint x){ x ^= x >> 16; x *= 0x7feb352dU; x ^= x >> 15; x *= 0x846ca68bU; x ^= x >> 16; return float(x) / 4294967296.0; }',
    'float ease(float x){ x = clamp(x, 0., 1.); return x * x * (3. - 2. * x); }',
    'void ev(int layer, float t, ivec2 tc, out vec3 p, out vec3 col, out float size, out float wld){',
    '  vec4 a = texelFetch(uT0, ivec3(tc, layer), 0), b = texelFetch(uT1, ivec3(tc, layer), 0), c = texelFetch(uT2, ivec3(tc, layer), 0);',
    '  int pk = int(c.z + .5); int c0 = pk & 7, c1 = (pk >> 3) & 7, mode = (pk >> 6) & 3, vs = (pk >> 8) & 1;',
    '  float vis = smoothstep(b.w, b.w + .35, t); if (c.w > 0.) vis *= 1. - smoothstep(c.w, c.w + .4, t);',
    '  p = a.xyz; col = uPal[c0]; size = a.w;',
    '  if (mode == 1) { float f = fract(c.x + t * c.y); p = mix(a.xyz, b.xyz, f); col = mix(uPal[c0], uPal[c1], f); vis *= smoothstep(0., .06, f) * smoothstep(1., .88, f); }',
    '  else if (mode == 2) { float f = ease((t - c.x) / max(c.y, .001)); p = mix(a.xyz, b.xyz, f); col = mix(uPal[c0], uPal[c1], f); }',
    '  else if (mode == 3) { float R = length(a.xyz); vec3 d = a.xyz / max(R, .001); float ph = TAU * (c.x + t * c.y); p = a.xyz + R * (-d * cos(ph) + vec3(0., 1., 0.) * sin(ph)) + b.xyz; col = mix(uPal[c0], uPal[c1], .5 - .5 * cos(ph)); }',
    '  wld = 1. - float(vs); if (vs == 0) p = (uView * vec4(p, 1.)).xyz;',
    '  col *= vis; if (c0 == 0 && c1 == 0) size = 0.;',
    '}',
    'void main(){',
    '  int id = gl_VertexID; ivec2 tc = ivec2(id & 511, id >> 9); float h = hi(uint(id)), h2 = hi(uint(id) + 77777u);',
    '  vec3 p, col; float size, wld;',
    '  if (uMix <= 0.) ev(uLA, uTA, tc, p, col, size, wld);',
    '  else if (uMix >= 1.) ev(uLB, uTB, tc, p, col, size, wld);',
    '  else {',
    '    vec3 pa, pb, ca, cb; float sa, sb, wa, wb; ev(uLA, uTA, tc, pa, ca, sa, wa); ev(uLB, uTB, tc, pb, cb, sb, wb);',
    '    vec3 org = uView[3].xyz; float delay = h;',
    '    if (uStyle == 1) delay = clamp(length(pa - org) / 12., 0., 1.) * .8 + h * .2;',
    '    else if (uStyle == 2) delay = 1. - (clamp(length(pa - org) / 12., 0., 1.) * .8 + h * .2);',
    '    else if (uStyle == 3) delay = clamp(pb.x / 10. + .5, 0., 1.) * .8 + h * .2;',
    '    float w = .55, m = ease((uMix - delay * (1. - w)) / w), d = length(pb - pa), arc = sin(m * 3.14159265);',
    '    if (uStyle == 4) { vec3 j = vec3(h - .5, h2 - .5, hi(uint(id) + 999u) - .5) * .35; p = m < .5 ? mix(pa, org + j, ease(m * 2.)) : mix(org + j, pb, ease(m * 2. - 1.)); }',
    '    else { p = mix(pa, pb, m); p += vec3(sin(h * 40. + uG * 1.3), cos(h2 * 40. + uG * 1.1), sin(h2 * 17. - uG)) * arc * min(d, 5.) * .15; if (uStyle == 5) p.y -= arc * min(d, 4.) * .35; }',
    '    col = mix(ca, cb, m); size = mix(sa, sb, m); wld = mix(wa, wb, m); if (sa == 0.) size = sb; if (sb == 0.) size = sa;',
    '    col *= 1. + arc * step(.4, d) * .8;',
    '  }',
    '  if (size <= 0. || dot(col, col) < 1e-7) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 1.; vCol = vec3(0.); return; }',
    '  col *= .78 + .22 * sin(uG * (1.5 + 3. * h) + TAU * h2);',
    '  float ps = size * uPx / max(-p.z, .15), fade = 1.;',
    '  if (ps < 1.5) { fade = ps / 1.5; fade *= fade; ps = 1.5; }',
    '  if (ps > 6.) fade *= pow(6. / ps, 1.7);',
    '  gl_Position = uProj * vec4(p, 1.); gl_PointSize = min(ps, 60.) * 2.2;',
    '  fade *= mix(1., mix(.045, 1., smoothstep(-.6, .22, gl_Position.x / gl_Position.w)), uScrim * wld);',
    '  vCol = col * fade;',
    '}'
  ].join('\n');
  var P_PT = program(VS_PT, HEAD + 'in vec3 vCol;\nvoid main(){ vec2 q = gl_PointCoord * 2. - 1.; float r2 = dot(q, q); if (r2 > 1.) discard; o = vec4(vCol * exp(-r2 * 4.5), 1.); }', 'points');
  var P_BRIGHT = program(VS_TRI, HEAD + [
    'uniform sampler2D tC; uniform vec2 uRes;',
    'void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec2 px = .5 / uRes; vec3 c = vec3(0.);',
    '  c += texture(tC, uv + px * vec2(1., 1.)).rgb + texture(tC, uv + px * vec2(-1., 1.)).rgb + texture(tC, uv + px * vec2(1., -1.)).rgb + texture(tC, uv + px * vec2(-1., -1.)).rgb; c *= .25;',
    '  float l = max(c.r, max(c.g, c.b)); o = vec4(c * smoothstep(.45, 1.6, l), 1.); }'
  ].join('\n'), 'bright');
  var P_BLUR = program(VS_TRI, HEAD + [
    'uniform sampler2D tC; uniform vec2 uRes; uniform vec2 uDir;',
    'void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec2 d = uDir / uRes; vec3 c = texture(tC, uv).rgb * .227;',
    '  c += (texture(tC, uv + d * 1.385).rgb + texture(tC, uv - d * 1.385).rgb) * .316;',
    '  c += (texture(tC, uv + d * 3.231).rgb + texture(tC, uv - d * 3.231).rgb) * .0703; o = vec4(c, 1.); }'
  ].join('\n'), 'blur');
  var P_FINAL = program(VS_TRI, HEAD + GL_COMMON + [
    'uniform sampler2D tC, tBl, tBl2; uniform vec2 uRes, uShockC, uShake; uniform float uG, uShockP, uFlash, uAlarm;',
    'void main(){ vec2 uv = gl_FragCoord.xy / uRes + uShake; vec2 p = uv - .5; float r2 = dot(p, p);',
    '  vec2 q = (gl_FragCoord.xy - uShockC) / uRes.y; float e = gauss(length(q) - uShockP * 1.5, .06) * (1. - uShockP) * (1. - uShockP) * step(.0001, uShockP);',
    '  uv -= normalize(q + 1e-5) * e * .03 * vec2(uRes.y / uRes.x, 1.);',
    '  vec2 ca = p * (r2 * .012 + e * .02 + uAlarm * .004);',
    '  vec3 c = vec3(texture(tC, uv + ca).r, texture(tC, uv).g, texture(tC, uv - ca).b);',
    '  c += texture(tBl, uv).rgb * .42 + texture(tBl2, uv).rgb * .5;',
    '  c += vec3(.35, .6, 1.) * e * .14 + uFlash;',
    '  c += vec3(1., .035, .02) * uAlarm * smoothstep(.16, .62, r2) * (.5 + .5 * sin(uG * 9.4)) * .7;',
    '  c *= 1. - r2 * .9;',
    '  c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14);',
    '  c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));',
    '  c += (h21(gl_FragCoord.xy + fract(uG) * 917.) - .5) * .04;',
    '  o = vec4(c, 1.); }'
  ].join('\n'), 'final');

  // palette, linear light: none, white, dim, blue, hot, red, amber, deep
  var PAL = new Float32Array([0, 0, 0, .62, .68, .76, .12, .135, .17, .04, .30, .85, .50, .78, 1.15, 1.05, .06, .03, 1.0, .46, .04, .01, .055, .24]);

  // ---------- formations as texture layers ----------
  var T = [0, 1, 2].map(function (u) {
    var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + 4 + u); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t);
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.RGBA16F, K.TW, K.TH, N);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  });
  var built = [];
  function ensure(i) {
    if (i < 0 || i >= N || built[i]) return;
    var F = new K.Form();
    try { DEFS[i].build(F, K); } catch (e) { report('[build ' + DEFS[i].id + '] ' + e.message); }
    [F.a, F.b, F.c].forEach(function (arr, u) { gl.activeTexture(gl.TEXTURE0 + 4 + u); gl.bindTexture(gl.TEXTURE_2D_ARRAY, T[u]); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, K.TW, K.TH, 1, gl.RGBA, gl.FLOAT, arr); });
    built[i] = true;
  }

  // ---------- scenes ----------
  function kf(v, t) {
    if (v === undefined) return 0; if (typeof v === 'number') return v;
    if (t <= v[0][0]) return v[0][1];
    for (var i = 1; i < v.length; i++) if (t < v[i][0]) { var a = v[i - 1], b = v[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); }
    return v[v.length - 1][1];
  }
  function num(n, attr, dflt) { var v = n.getAttribute(attr); return v === null ? dflt : +v; }
  var S = DEFS.map(function (def, i) {
    var el = document.createElement('section');
    el.className = 's s-' + def.id + (def.cls ? ' ' + def.cls : '');
    el.innerHTML = def.html || '';
    ui.appendChild(el);
    var q = function (sel) { return Array.prototype.slice.call(el.querySelectorAll(sel)); };
    var ats = q('[data-at]').map(function (n) { return { el: n, at: +n.getAttribute('data-at'), out: num(n, 'data-out', 1e9) }; });
    var counts = q('[data-count]').map(function (n) {
      var a = n.getAttribute('data-count').split(',');
      return { el: n, from: +a[0], to: +a[1], dur: +(a[2] || 1.2), dec: +(a[3] || 0), exp: a[4] === 'exp', at: num(n, 'data-cat', +(n.getAttribute('data-at') || (n.closest('[data-at]') || n).getAttribute('data-at') || 0)), pre: n.getAttribute('data-pre') || '', suf: n.getAttribute('data-suf') || '' };
    });
    var anchors = q('[data-anchor]').map(function (n) { var a = n.getAttribute('data-anchor').split(',').map(Number); return { el: n, p: a, dx: num(n, 'data-dx', 0), dy: num(n, 'data-dy', 0) }; });
    var flips = q('[data-flip]').map(function (n) { return { el: n, at: +n.getAttribute('data-flip') }; });
    // how long the scene needs in auto mode: every line gets time to be read after it appears
    var need = def.end || 0;
    q('[data-at]').forEach(function (n) { if (/\b(src|lab|tk|mk|tag|m|k)\b/.test(n.className)) return; var len = n.textContent.replace(/\s+/g, '').length; need = Math.max(need, +n.getAttribute('data-at') + 1.8 + len / 7); });
    return { def: def, i: i, el: el, ats: ats, counts: counts, anchors: anchors, flips: flips, t: 0, cue: 0, need: need + 1 };
  });

  // ---------- sizing ----------
  var W = 0, H = 0, quality = +(Q.get('q') || 1), fbC, fbQ1, fbQ2, fbE1, fbE2;
  function resize() {
    var fw = Math.min(window.innerWidth, window.innerHeight * 16 / 9), fh = fw * 9 / 16;
    frame.style.width = fw + 'px'; frame.style.height = fh + 'px';
    ui.style.transform = 'scale(' + (fw / 1920) + ')';
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(320, Math.round(Math.min(fw * dpr, 1920) * quality)), h = Math.round(w * 9 / 16);
    if (w === W && h === H) return;
    W = w; H = h; canvas.width = w; canvas.height = h;
    [fbC, fbQ1, fbQ2, fbE1, fbE2].forEach(freeTarget);
    fbC = target(w, h); fbQ1 = target(w >> 2, h >> 2); fbQ2 = target(w >> 2, h >> 2); fbE1 = target(w >> 3, h >> 3); fbE2 = target(w >> 3, h >> 3);
  }
  window.addEventListener('resize', function () { resize(); if (STILL && cur >= 0) { render(); updDom(S[cur]); } });

  // ---------- camera ----------
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function lerp3(a, b, e) { return [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e]; }
  function lookAt(p, t) {
    var f = norm(sub(t, p)), up = Math.abs(f[1]) > .999 ? [0, 0, -1] : [0, 1, 0], r = norm(cross(f, up)), u = cross(r, f);
    return new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, p), -dot(u, p), dot(f, p), 1]);
  }
  var PROJ = (function () { var f = 1 / K.TANH, n = .05, fa = 300; return new Float32Array([f / K.ASPECT, 0, 0, 0, 0, f, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, 2 * fa * n / (n - fa), 0]); })();
  var VIEW = lookAt([0, 0, 5], [0, 0, 0]);
  function project(p) {          // world → UI pixels (1920×1080); null when behind the camera
    var v = VIEW, x = v[0] * p[0] + v[4] * p[1] + v[8] * p[2] + v[12], y = v[1] * p[0] + v[5] * p[1] + v[9] * p[2] + v[13], z = v[2] * p[0] + v[6] * p[1] + v[10] * p[2] + v[14];
    if (z > -.05) return null;
    return [960 + (x / -z) / (K.TANH * K.ASPECT) * 960, 540 - (y / -z) / K.TANH * 540, -z];
  }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }

  // ---------- timeline ----------
  var cur = -1, trans = null, G = 0, px = 0, py = 0, tx = 0, ty = 0, t0wall = 0, liveN = -1;
  var FLY = { hash: 0, inner: 1, outer: 2, sweep: 3, core: 4, fall: 5 };
  function fmt(v, dec) { return dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US'); }
  function updDom(s) {
    var i, t = s.t;
    for (i = 0; i < s.ats.length; i++) { var a = s.ats[i]; a.el.classList.toggle('show', t >= a.at && t < a.out); }
    for (i = 0; i < s.flips.length; i++) s.flips[i].el.classList.toggle('flip', t >= s.flips[i].at);
    for (i = 0; i < s.counts.length; i++) {
      var c = s.counts[i], u = Math.max(0, Math.min(1, (t - c.at) / c.dur)), e = 1 - Math.pow(1 - u, 3);
      var val = c.exp ? c.from * Math.pow(c.to / c.from, u) : c.from + (c.to - c.from) * e, txt = c.pre + fmt(val, c.dec) + c.suf;
      if (c.el.textContent !== txt) c.el.textContent = txt;
    }
    for (i = 0; i < s.anchors.length; i++) { var an = s.anchors[i], sp = project(an.p); if (sp) { an.el.style.left = (sp[0] + an.dx) + 'px'; an.el.style.top = (sp[1] + an.dy) + 'px'; an.el.style.visibility = ''; } else an.el.style.visibility = 'hidden'; }
    var ep = s.def.epi || [[0, '']], lab = ep[0][1]; for (i = 0; i < ep.length; i++) if (t >= ep[i][0]) lab = ep[i][1];
    if (hudEpi.textContent !== lab) { hudEpi.textContent = lab; hudEpi.className = lab === '사실' ? 'fact' : (lab === '계산' ? 'calc' : (lab ? 'view' : 'off')); }
    if (s.def.onFrame) s.def.onFrame(s, t);
  }
  function fire(s) {
    var cues = s.def.cues || [];
    while (s.cue < cues.length && s.t >= cues[s.cue][0]) { AU.cue(cues[s.cue][1], cues[s.cue][2]); s.cue++; }
  }
  function go(i, instant) {
    if (i < 0 || i >= N || i === cur) return;
    var prev = cur, s = S[i];
    ensure(i);
    cur = i; s.t = 0; s.cue = 0;
    for (var j = 0; j < N; j++) S[j].el.classList.toggle('on', j === i);
    hudNo.textContent = (i + 1 < 10 ? '0' : '') + (i + 1) + ' / ' + N;
    hudBar.style.width = ((i + 1) / N * 100) + '%';
    hudChap.textContent = s.def.chap || '';
    if (!STILL) history.replaceState(null, '', '#' + (i + 1));
    if (prev >= 0 && !instant && !STILL) {
      var back = i < prev, fly = s.def.fly || {};
      trans = { from: prev, p: 0, dur: back ? 1.2 : (fly.dur || 2.2), style: back ? 0 : (FLY[fly.style] || 0) };
      AU.cue('whoosh', trans.dur + .3);
      if (!back) s.t = -.6 * trans.dur;
    } else trans = null;
    if (AU.ctx) AU.key(s.def.au && s.def.au.key);
    updDom(s);
  }
  function fx(s) {            // screen effects, derived from cue times so that a still frame shows them too
    var cues = s.def.cues || [], o = { shockP: 0, flash: 0, shake: 0 };
    for (var i = 0; i < cues.length; i++) { var n = cues[i][1], age = s.t - cues[i][0]; if (age < 0 || age > 1.6) continue;
      if (n === 'crack' || n === 'boom') { o.shockP = Math.min(.999, age / 1.4); o.flash += (n === 'boom' ? .5 : .28) * Math.exp(-age * 6); o.shake += Math.exp(-age * 4) * (n === 'boom' ? .006 : .0035); }
      else if (n === 'thud') { o.flash += .08 * Math.exp(-age * 6); o.shake += Math.exp(-age * 5) * .002; } }
    return o;
  }
  function render() {
    var s = S[cur], cb = s.def.cam(Math.max(0, s.t)), cam = cb, la = cur, lb = cur, ta = s.t, tb = s.t, mix = 1, style = 0, e = 1, f = null;
    if (trans) { f = S[trans.from]; var ca = f.def.cam(Math.max(0, f.t)); e = ease(trans.p); cam = { p: lerp3(ca.p, cb.p, e), t: lerp3(ca.t, cb.t, e) }; la = trans.from; ta = f.t; mix = Math.max(.0001, Math.min(.9999, trans.p)); style = trans.style; }
    var fw = norm(sub(cam.t, cam.p)), rt = norm(cross(fw, [0, 1, 0])), dist = Math.hypot(cam.p[0] - cam.t[0], cam.p[1] - cam.t[1], cam.p[2] - cam.t[2]);
    var cp = [cam.p[0] + rt[0] * px * dist * .012, cam.p[1] + py * dist * .008, cam.p[2] + rt[2] * px * dist * .012];
    VIEW = lookAt(cp, cam.t);
    var coreI = kf(s.def.core, s.t), alarm = kf(s.def.alarm, s.t), scrim = s.def.scrim || 0;
    if (f) { coreI = kf(f.def.core, f.t) * (1 - e) + coreI * e; alarm = kf(f.def.alarm, f.t) * (1 - e) + alarm * e; scrim = (f.def.scrim || 0) * (1 - e) + scrim * e; }
    var c0 = project([0, 0, 0]), corePx = c0 ? [c0[0] / 1920 * W, (1 - c0[1] / 1080) * H, .42 * (H / (2 * K.TANH)) / c0[2]] : [0, 0, 1];
    if (!c0) coreI = 0;
    var F = fx(s), sc = project(s.def.fxAt || [0, 0, 0]) || [960, 540, 1];
    // 1. background + particles into the HDR buffer
    pass(P_BG, fbC, function (u) { gl.uniform2f(u.uRes, W, H); gl.uniform3f(u.uCore, corePx[0], corePx[1], corePx[2]); gl.uniform1f(u.uCoreI, coreI); gl.uniform1f(u.uG, G); gl.uniform1f(u.uScrim, scrim); });
    if (P_PT) {
      gl.useProgram(P_PT); var u = P_PT.u;
      gl.uniform1i(u.uT0, 4); gl.uniform1i(u.uT1, 5); gl.uniform1i(u.uT2, 6);
      gl.uniform1i(u.uLA, la); gl.uniform1i(u.uLB, lb); gl.uniform1i(u.uStyle, style);
      gl.uniform1f(u.uTA, ta); gl.uniform1f(u.uTB, tb); gl.uniform1f(u.uMix, trans ? mix : 1); gl.uniform1f(u.uG, G); gl.uniform1f(u.uPx, H / (2 * K.TANH)); gl.uniform1f(u.uScrim, scrim);
      gl.uniformMatrix4fv(u.uView, false, VIEW); gl.uniformMatrix4fv(u.uProj, false, PROJ); gl.uniform3fv(u.uPal, PAL);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.drawArrays(gl.POINTS, 0, NP); gl.disable(gl.BLEND);
    }
    // 2. bloom + grade
    pass(P_BRIGHT, fbQ1, function (u) { bind(0, fbC, u.tC); gl.uniform2f(u.uRes, fbQ1.w, fbQ1.h); });
    pass(P_BLUR, fbQ2, function (u) { bind(0, fbQ1, u.tC); gl.uniform2f(u.uRes, fbQ2.w, fbQ2.h); gl.uniform2f(u.uDir, 1, 0); });
    pass(P_BLUR, fbQ1, function (u) { bind(0, fbQ2, u.tC); gl.uniform2f(u.uRes, fbQ1.w, fbQ1.h); gl.uniform2f(u.uDir, 0, 1); });
    pass(P_BLUR, fbE1, function (u) { bind(0, fbQ1, u.tC); gl.uniform2f(u.uRes, fbE1.w, fbE1.h); gl.uniform2f(u.uDir, 2, 0); });
    pass(P_BLUR, fbE2, function (u) { bind(0, fbE1, u.tC); gl.uniform2f(u.uRes, fbE2.w, fbE2.h); gl.uniform2f(u.uDir, 0, 2); });
    pass(P_FINAL, null, function (u) {
      bind(0, fbC, u.tC); bind(1, fbQ1, u.tBl); bind(2, fbE2, u.tBl2); gl.uniform2f(u.uRes, W, H); gl.uniform1f(u.uG, G);
      gl.uniform2f(u.uShockC, sc[0] / 1920 * W, (1 - sc[1] / 1080) * H); gl.uniform1f(u.uShockP, F.shockP); gl.uniform1f(u.uFlash, F.flash); gl.uniform1f(u.uAlarm, alarm);
      gl.uniform2f(u.uShake, Math.sin(G * 91.) * F.shake, Math.cos(G * 77.) * F.shake);
    });
  }
  function audioFrame(s) {
    var a = s.def.au || {}, t = s.t, r = kf(a.g, t), h = kf(a.hum, t), sh = kf(a.shep, t);
    if (trans) { var f = S[trans.from].def.au || {}, ft = S[trans.from].t, e = ease(trans.p); r = kf(f.g, ft) * (1 - e) + r * e; h = kf(f.hum, ft) * (1 - e) + h * e; sh = kf(f.shep, ft) * (1 - e) + sh * e; }
    AU.set(r, h, sh);
    hudMeter.style.width = Math.max(0, Math.min(100, Math.log(1 + r * 3) / Math.log(400) * 100)) + '%';
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function countdown() {       // time left until the earliest forecast shown in the last scene
    var ms = Math.max(0, window.T_TARGET - Date.now()), d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, sec = Math.floor(ms / 1e3) % 60;
    return d.toLocaleString('en-US') + '일 ' + pad2(h) + ':' + pad2(m) + ':' + pad2(sec);
  }
  window.COUNTDOWN = countdown;
  function live() { var txt = 'T − ' + countdown(); if (hudLive.firstChild.textContent !== txt) hudLive.firstChild.textContent = txt; }
  var auto = Q.has('auto');
  function autoStep(s) {
    hudAuto.style.opacity = auto ? '1' : '0';
    if (!auto) return;
    hudAutoBar.style.width = Math.max(0, Math.min(100, s.t / s.need * 100)) + '%';
    if (!trans && s.t >= s.need) { if (cur < N - 1) next(); else { auto = false; toast('자동 진행 끝'); if (Q.has('autotest')) report('AUTOTEST_DONE cur=' + cur + ' G=' + Math.round(G) + 's glerr=' + gl.getError()); } }
  }
  var last = 0, slow = 0, frames = 0, bg = 0, SPEED = +(Q.get('speed') || 1);
  // headless browsers throttle animation frames, so the auto-mode test drives the loop with a timer instead
  var raf = Q.has('autotest') ? function (f) { setTimeout(function () { f(performance.now()); }, 16); } : function (f) { requestAnimationFrame(f); };
  function tick(now) {
    var dt = Math.min(.05, (now - last) / 1000 || 0) * SPEED; last = now; G += dt;
    px += (tx - px) * Math.min(1, dt * 3); py += (ty - py) * Math.min(1, dt * 3);
    var s = S[cur]; if (started) s.t += dt;
    if (trans) { S[trans.from].t += dt; trans.p += dt / trans.dur; }
    render();
    if (trans && trans.p >= 1) trans = null;
    updDom(s); if (started) { fire(s); audioFrame(s); live(); autoStep(s); }
    // build the remaining formations in the background, one per quiet frame
    if (!trans && bg < N) { if (built[bg]) bg++; else if (frames % 6 === 0) { ensure(bg); bg++; } }
    frames++; if (dt > .034 * SPEED) slow++;
    if (frames % 150 === 0) { if (slow > 90 && quality > .5) { quality = Math.max(.5, quality - .25); resize(); } slow = 0; }
    raf(tick);
  }

  // ---------- input ----------
  function toast(text) { hint.textContent = text; hint.style.opacity = '1'; clearTimeout(toast.t); toast.t = setTimeout(function () { hint.style.opacity = '0'; }, 2200); }
  function next() { go(cur + 1); }
  function prev() { go(cur - 1); }
  var started = STILL, ready = false;
  function begin() {
    if (started || !ready) return !started;
    started = true; startBox.classList.add('gone'); AU.init(Q.has('mute')); t0wall = performance.now();
    S[cur].t = 0; S[cur].cue = 0; AU.key(S[cur].def.au && S[cur].def.au.key);
    setTimeout(function () { toast('→ 다음 · ← 이전 · A 자동 진행 · F 전체 화면 · M 소리 · R 다시'); }, 800);
    return true;
  }
  window.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key, c = e.code;      // e.code is the physical key, so letters work with Caps Lock or a Korean input method on
    if (begin()) { e.preventDefault(); return; }
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter' || k === 'ArrowDown') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace' || k === 'ArrowUp') { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0); else if (k === 'End') go(N - 1);
    else if (k === 'f' || k === 'F' || c === 'KeyF') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }
    else if (k === 'm' || k === 'M' || c === 'KeyM') toast(AU.toggle() ? '소리 켬' : '소리 끔');
    else if (k === 'r' || k === 'R' || c === 'KeyR') { S[cur].t = 0; S[cur].cue = 0; }
    else if (k === 'a' || k === 'A' || c === 'KeyA') { auto = !auto; toast(auto ? '자동 진행 켬 · 장면마다 읽을 시간이 지나면 넘어갑니다' : '자동 진행 끔'); }
  });
  var idle;
  window.addEventListener('pointermove', function (e) {
    tx = (e.clientX / window.innerWidth) * 2 - 1; ty = 1 - (e.clientY / window.innerHeight) * 2;
    document.body.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(function () { document.body.classList.add('idle'); }, 2500);
  });
  window.addEventListener('pointerup', function (e) { if (begin()) return; if (e.clientX < window.innerWidth * .3) prev(); else next(); });
  window.addEventListener('hashchange', function () { var m = location.hash.match(/^#(\d+)$/); if (m && +m[1] - 1 !== cur) go(+m[1] - 1, true); });

  // ---------- start ----------
  function boot() {
    resize();
    if (CHECK) {
      var t0 = performance.now(); for (var i = 0; i < N; i++) ensure(i);
      var bad = progErrors + (errBox.textContent.indexOf('[build') >= 0 ? 1 : 0) + (gl.getError() ? 1 : 0);
      var msg = (bad ? 'CHECK_FAIL ' : 'CHECK_OK ') + N + ' scenes, ' + NP + ' particles, built in ' + Math.round(performance.now() - t0) + ' ms';
      document.title = msg; errBox.textContent = msg + '\n' + errBox.textContent; errBox.style.display = 'block'; return;
    }
    var first = Q.has('scene') ? +Q.get('scene') - 1 : ((location.hash.match(/^#(\d+)$/) || [])[1] || 1) - 1;
    first = Math.max(0, Math.min(N - 1, first));
    go(first, true);
    ready = true; startBox.classList.add('ready');
    if (STILL) {
      document.body.classList.add('still');
      var s0 = S[cur]; s0.t = +Q.get('t'); G = s0.t + 3;
      if (Q.has('p') && cur > 0) { ensure(cur - 1); var f0 = S[cur - 1]; f0.t = +(Q.get('ft') || 14); var fl = s0.def.fly || {}; trans = { from: cur - 1, p: +Q.get('p'), dur: fl.dur || 2.2, style: FLY[fl.style] || 0 }; }
      var shots = 0;
      (function again() { render(); updDom(s0); if (++shots < 3) requestAnimationFrame(again); else document.title = 'READY ' + W + 'x' + H + ' err=' + gl.getError() + ' fb=' + (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE); })();
    } else raf(tick);
    if (Q.has('autotest')) { for (var bi = 0; bi < N; bi++) ensure(bi); begin(); auto = true; }
    if (Q.has('selftest')) {
      begin(); var n = 0; ['click', 'thud', 'boom', 'crack', 'warn', 'alarm', 'bell', 'tick', 'gen', 'whoosh'].forEach(function (c) { AU.cue(c); });
      var iv = setInterval(function () { if (n === 3) AU.toggle(); if (cur < N - 1) next(); else if (n < N + 2) prev(); else { clearInterval(iv); var keys = [['a', 'KeyA'], ['A', 'KeyA'], ['ㅁ', 'KeyA'], ['Process', 'KeyA']].map(function (kc) { var b0 = auto; window.dispatchEvent(new KeyboardEvent('keydown', { key: kc[0], code: kc[1] })); return kc[0] + (auto !== b0 ? ':ok' : ':FAIL'); }).join(' '); report('SELFTEST_DONE keys[' + keys + '] scenes=' + N + ' need=' + S.map(function (x) { return Math.round(x.need); }).join(',') + ' cur=' + cur + ' audio=' + (AU.ctx ? AU.ctx.state : 'none') + ' res=' + W + 'x' + H + ' glerr=' + gl.getError()); } n++; }, 300);
    }
  }
  // particle numerals are sampled from the web font, so wait for it (briefly) before building anything
  var fontsReady = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('800 240px "Barlow Condensed"', '0123456789−+×.,%'), document.fonts.load('700 240px "IBM Plex Sans KR"', '임계')]) : Promise.resolve();
  Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 3500); })]).then(boot, boot);
})();

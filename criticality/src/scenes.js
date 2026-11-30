// "임계" — the intelligence explosion and what it does to security.
// Each scene: one formation of the particles, a camera path, timed text, and what the instruments should sound like.
(function () {
  'use strict';
  var K = window.FORMS, C = K.C, TAU = K.TAU, RING = K.RING, IDX = K.IDX;
  var SC = window.SCENES = [];
  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  function fix(p, t) { var c = { p: p, t: t }; return function () { return c; }; }
  function orbit(d, h, a0, w, tgt) { tgt = tgt || [0, 0, 0]; return function (t) { var a = a0 + w * t; return { p: [tgt[0] + d * Math.sin(a), h, tgt[2] + d * Math.cos(a)], t: tgt }; }; }
  function el(s, sel) { s.q = s.q || {}; return s.q[sel] || (s.q[sel] = s.el.querySelector(sel)); }
  function setText(n, v) { if (n && n.textContent !== v) n.textContent = v; }
  var FONT_N = '800 $ "Barlow Condensed", "IBM Plex Sans KR", sans-serif';
  // a number made of particles, locked to the screen: left edge x, centre y, glyph height h (UI px)
  function hero(F, str, x, y, h, o) {
    o = o || {}; var n = o.n || IDX.spareN, base = o.base === undefined ? IDX.spare : o.base, pts = K.textPts(str, FONT_N, n, o.seed || 3), r = K.rng(o.seed || 3);
    var xc = x + (pts.aspect || 1) * h / 2, to = o.to ? K.textPts(o.to, FONT_N, n, 9) : null, xc2 = to ? x + (to.aspect || 1) * h / 2 : 0;
    for (var i = 0; i < n; i++) {
      var p = K.textAt(pts, i, xc, y, h), birth = (o.birth || 0) + r() * .5;
      if (to) F.put(base + i, { p: p, q: K.textAt(to, i, xc2, y, h), s: .0075, c0: o.c0 || C.white, c1: o.c1 || C.red, mode: 2, a: o.at + r() * .7, b: 1.1, view: 1, birth: birth });
      else F.put(base + i, { p: p, s: .0075, c0: o.c0 || C.white, view: 1, birth: birth });
    }
    return pts.aspect || 1;
  }

  // ---------- the sunflower: one dot = one disclosed vulnerability ----------
  var SUN_C = 5 / Math.sqrt(100000);
  function sun(i) { if (!i) return [0, 0, 0]; var r = SUN_C * Math.sqrt(i), a = i * 2.39996323; return [r * Math.cos(a), r * Math.sin(a), 0]; }
  var FIRST = (function () { var r = K.rng(5), t = 6.0, out = [1.0]; for (var i = 1; i < 61; i++) { out.push(+t.toFixed(2)); t += .35 - Math.log(1 - r() * .999) * 1.3; } return out; })();
  function firstDots(F, already) { for (var i = 0; i < 61; i++) F.put(i, { p: sun(i), s: i ? .0062 : .008, c0: C.white, birth: already ? -9 : FIRST[i] }); }

  // 1 ───────── one dot, one click
  SC.push({
    id: 'dot', chap: '서막', epi: [[0, ''], [6.4, '사실']], cam: fix([0, 0, .6], [0, 0, 0]), core: 0,
    build: function (F) { firstDots(F, false); },
    au: { g: 0, hum: 0, shep: 0 }, end: 12, cues: FIRST.map(function (t) { return [t, 'click']; }),
    html: [
      '<p class="n c" style="top:650px" data-at="1.8" data-out="6">점 하나는 발견된 취약점 <b>한 건</b>이다.</p>',
      '<p class="n c" style="top:722px" data-at="3.6" data-out="6">소리 한 번도 한 건이다.</p>',
      '<p class="k c" style="top:200px" data-at="6.4">1999년</p>',
      '<p class="n c" style="top:760px" data-at="6.8">한 해에 <b>894건</b>. 지금 들리는 속도다.</p>',
      '<p class="m c" style="top:836px" data-at="8.4">화면의 1초 = 실제의 6시간</p>',
      '<p class="src" data-at="6.8">출처: CVE 프로그램의 첫해(1999년) 공개 건수 · CVE Details 집계</p>'
    ].join('')
  });

  // 2 ───────── the same disc, year by year
  var SEG = [[0, 61], [.5, 61], [2.5, 894], [3.4, 894], [5.6, 28902], [6.2, 28902], [7.6, 40009], [8.4, 40009], [9.8, 48185], [14.2, 48185], [17, 100222]];
  function cnt(t) {
    if (t <= SEG[0][0]) return SEG[0][1];
    for (var i = 1; i < SEG.length; i++) if (t < SEG[i][0]) { var a = SEG[i - 1], b = SEG[i], u = (t - a[0]) / (b[0] - a[0]), s = Math.sqrt(a[1]) + (Math.sqrt(b[1]) - Math.sqrt(a[1])) * u; return s * s; }
    return SEG[SEG.length - 1][1];
  }
  function bornAt(i) {
    for (var k = 1; k < SEG.length; k++) { var a = SEG[k - 1], b = SEG[k]; if (i < b[1] && b[1] > a[1]) return a[0] + (Math.sqrt(i) - Math.sqrt(a[1])) / (Math.sqrt(b[1]) - Math.sqrt(a[1])) * (b[0] - a[0]); }
    return 99;
  }
  var NVD = 45207, T26 = 10.8, D26 = 2.4;
  SC.push({
    id: 'flood', chap: '서막', epi: [[0, '사실']], core: 0, fly: { dur: 1.6, style: 'hash' },
    cam: function (t) { var R = SUN_C * Math.sqrt(cnt(t)), d = 3.9 * R + .12, x = -.13 * (d - .6); return { p: [x, 0, d], t: [x, 0, 0] }; },
    build: function (F) {
      for (var i = 0; i < 100222; i++) {
        var o = { p: sun(i), s: .0105, birth: i < 61 ? -9 : bornAt(i) };
        if (i < NVD) { o.c0 = C.white; o.c1 = C.red; o.mode = 2; o.a = T26 + D26 * Math.sqrt(i / NVD); o.b = .45; }
        else if (i < 48185) o.c0 = C.white; else o.c0 = C.amber;
        F.put(i, o);
      }
    },
    au: { g: [[0, .61], [3.4, .61], [5.6, 19.8], [6.2, 19.8], [7.6, 27.4], [8.4, 27.4], [9.8, 33], [10.8, 33], [13.2, 54], [14.2, 54], [17, 120], [19.5, 120], [21, 45]],
      hum: [[0, 0], [5, .12], [10, .3], [17, .8], [21, .5]], shep: [[0, 0], [4, .15], [10, .45], [17, 1], [21, .5]], key: { root: 73.42, chord: [1, 1.4983, 2], bpm: 72, pl: .6 } },
    cues: [[3.4, 'tick'], [6.2, 'tick'], [8.4, 'tick'], [10.8, 'thud'], [14.2, 'warn'], [17, 'boom']],
    onFrame: function (s, t) {
      var y, n, sub = 'CVE 프로그램 · 한 해 동안';
      if (t < 3.4) y = '1999'; else if (t < 6.2) y = '2023'; else if (t < 8.4) y = '2024'; else if (t < T26) y = '2025'; else y = '2026';
      if (t < T26) n = cnt(t); else if (t < 14.2) { var u = clamp((t - T26) / D26); n = NVD * u * u; sub = 'NVD · 1월 1일 – 7월 27일'; } else { n = cnt(t); sub = 'VulnCheck 집계 · 7월 말까지'; }
      setText(el(s, '#fl-y'), y); setText(el(s, '#fl-n'), Math.round(n).toLocaleString('en-US')); setText(el(s, '#fl-s'), sub);
      var yr = el(s, '.yr'); yr.classList.toggle('amber', t >= 14.2); yr.classList.toggle('red', t >= T26 && t < 14.2);
    },
    html: [
      '<div class="yr" data-at="0.2"><p class="k">공개된 취약점</p><p class="yr-y" id="fl-y">1999</p><p class="yr-n"><span id="fl-n">894</span><i>건</i></p><p class="m" id="fl-s"></p></div>',
      '<p class="n" style="left:128px; top:800px; width:560px" data-at="3.6" data-out="10.6">원의 넓이가 그해에 공개된 건수다.</p>',
      '<p class="n" style="left:128px; top:700px; width:600px" data-at="11" data-out="14">2026년. <b class="red">일곱 달</b> 만에 지난해 한 해 치에 육박했다.</p>',
      '<p class="n" style="left:128px; top:700px; width:600px" data-at="14.4">범위가 넓은 집계로는 <b class="amber">100,000건</b>을 넘었다.</p>',
      '<p class="n" style="left:128px; top:880px" data-at="18.4"><b>무엇이 달라졌는가.</b></p>',
      '<p class="lab" data-anchor="2.53,0.92,0" data-dx="14" data-at="5.8">2023 · 28,902</p>',
      '<p class="lab" data-anchor="3.16,0,0" data-dx="14" data-at="7.8">2024 · 40,009</p>',
      '<p class="lab" data-anchor="3.26,-1.19,0" data-dx="14" data-at="10">2025 · 48,185</p>',
      '<p class="lab amber" data-anchor="3.54,-3.54,0" data-dx="14" data-at="17.2">2026 · 100,222</p>',
      '<p class="src" data-at="1">출처: CVE 프로그램 연간 집계 · NVD (2026.1.1–7.27, 45,207건) · VulnCheck (2026년 7월 말) · 두 집계는 범위가 다릅니다</p>'
    ].join('')
  });

  // 3 ───────── title: everything falls into one point
  SC.push({
    id: 'title', chap: '', epi: [[0, '']], cam: fix([0, .3, 8.4], [0, -1.25, 0]), core: [[0, 0], [1.4, 1]], fly: { dur: 2.8, style: 'core' },
    build: function (F) {
      K.core(F); var r = K.rng(21);
      for (var i = 0; i < 14000; i++) { var th = r() * TAU, u = r() * 2 - 1, s = Math.sqrt(1 - u * u), d = [s * Math.cos(th), u, s * Math.sin(th)], R = .75 + r() * .75;
        F.put(IDX.stream + i, { p: [d[0] * .4, d[1] * .4, d[2] * .4], q: [d[0] * R, d[1] * R, d[2] * R], s: .011, c0: C.hot, c1: C.deep, mode: 1, a: r(), b: .25 + r() * .2 }); }
    },
    au: { g: [[0, 0], [1.4, .5]], hum: [[0, 0], [1.4, 0], [3, .42]], shep: 0, key: { root: 73.42, chord: [1, 1.4983, 2, 2.3784], motif: .5 } }, end: 9, cues: [[1.4, 'boom']],
    html: [
      '<h1 class="title c" style="top:520px" data-at="1.6">임계</h1>',
      '<p class="k c" style="top:812px" data-at="2.8">臨界 · 지능 폭발과 보안</p>',
      '<p class="n sm c dim" style="top:876px" data-at="4.2">연쇄 반응이 스스로를 유지하기 시작하는 지점</p>'
    ].join('')
  });

  // ---------- the doubling tree: generation g holds 2^g points ----------
  var TREE = null, TG = .8, T0 = 1.2;
  function tree() {
    if (TREE) return TREE;
    var r = K.rng(4), P = new Float32Array(K.N * 3);
    for (var n = 1; n < K.N; n++) { var g = 31 - Math.clz32(n), m = 1 << g, th = ((n - m) + .5) / m * TAU + (g > 6 ? (r() - .5) * TAU / m : 0) + .3, rad = g ? .35 + .44 * g + (g >= 8 ? (r() - .5) * .36 : 0) : 0; P[n * 3] = rad * Math.cos(th); P[n * 3 + 1] = rad * Math.sin(th); }
    return (TREE = P);
  }
  function gsize(g) { return g < 5 ? .06 : (g < 9 ? .045 : .045 * Math.pow(2, -(g - 8) * .27)); }
  function treeForm(F, step, t0, c0, cLast) {
    var P = tree();
    for (var n = 1; n < K.N; n++) { var g = 31 - Math.clz32(n), q = n >> 1, at = t0 + step * g;
      F.put(n, { p: g ? [P[q * 3], P[q * 3 + 1], 0] : [0, 0, 0], q: [P[n * 3], P[n * 3 + 1], 0], s: g ? gsize(g) : .09, c0: C.hot, c1: g === 16 ? cLast : c0, mode: 2, a: at, b: step * .75, birth: g ? at : -9 }); }
  }
  function treeCam(step, t0) { return function (t) { var g = Math.max(0, Math.min(16, (t - t0) / step)); var d = 3.2 + (.35 + .44 * g) * 3.3; return { p: [-.177 * d, 0, d], t: [-.177 * d, 0, 0] }; }; }

  // 4 ───────── chain reaction
  SC.push({
    id: 'chain', chap: '1막 · 노심', epi: [[0, '']], cam: treeCam(TG, T0), core: [[0, 1], [8, .5]], fly: { dur: 2.2, style: 'inner' },
    build: function (F) { treeForm(F, TG, T0, C.blue, C.hot); },
    au: { g: [[0, .6], [2, 1], [5.2, 3], [8.4, 9], [11.6, 28], [14, 85], [17, 85], [20, 30]], hum: [[0, .3], [14, .85], [20, .55]], shep: [[0, .1], [14, 1], [20, .6]], key: { root: 73.42, chord: [1, 1.4983, 2, 2.3784], bpm: 84, pl: .7, motif: .4 } },
    cues: (function () { var c = []; for (var g = 1; g <= 16; g++) c.push([T0 + TG * g, 'gen', g]); c.push([T0 + TG * 16 + .7, 'boom']); return c; })(),
    onFrame: function (s, t) { var g = Math.max(0, Math.min(16, Math.floor((t - T0) / TG))); setText(el(s, '#ch-g'), String(g)); setText(el(s, '#ch-x'), '× ' + (1 << g).toLocaleString('en-US')); },
    html: [
      '<p class="q" style="left:128px; top:150px; width:620px" data-at="0.4" data-out="10.5">“초지능 기계는 더 뛰어난 기계를 설계할 수 있다. 그러면 의심의 여지 없이 <b>지능 폭발</b>이 일어난다.”<span>I. J. Good · 1965</span></p>',
      '<div class="gen" data-at="1.2"><p class="k">배증</p><p class="big blue" id="ch-g">0</p><p class="m" id="ch-x">× 1</p></div>',
      '<p class="n" style="left:128px; top:740px; width:620px" data-at="15">두 배를 열여섯 번.<br>한 점이 <b>65,536점</b>이 됐다.</p>',
      '<p class="n" style="left:128px; top:880px; width:660px" data-at="17.4">마지막 한 번에 생긴 점이<br><b class="blue">그 앞의 전부를 합친 것보다 많다.</b></p>'
    ].join('')
  });

  // 5 ───────── what has been measured
  var AX0 = 180, AXW = 1560 / 8.4, AXY = 800;
  function X(L) { return AX0 + L * AXW; }
  SC.push({
    id: 'horizon', chap: '1막 · 노심', epi: [[0, '사실'], [10.2, '계산']], cam: fix([-3.86, -2.89, 11], [-3.86, -2.89, 0]), core: .8, fly: { dur: 2.4, style: 'sweep' },
    build: function (F) {
      K.core(F); var r = K.rng(8), i, id = IDX.ring;
      function born(L) { if (L < .3) return 1.4; if (L < 2.48) return 2.4 + (L - .3) / 2.18 * .5; if (L < 3.9) return 3.8 + (L - 2.48) / 1.42 * .5; return 5.2 + (L - 3.9) / 1.26 * .8; }
      for (i = 0; i < 12000; i++) { var L = r() * 5.158; F.put(id++, { p: K.ui(X(L), AXY - 34 + r() * 24), s: .007, c0: L > 4.9 ? C.hot : C.blue, view: 1, birth: born(L) }); }
      for (i = 0; i < 1700; i++) { var L2 = 5.158 + r() * .699; F.put(id++, { p: K.ui(X(L2), AXY - 34 + r() * 24), s: .007, c0: C.amber, view: 1, birth: 10.2 + (L2 - 5.158) }); }
      for (i = 0; i < 4200; i++) { var L3 = 5.857 + r() * 2.301; F.put(id++, { p: K.ui(X(L3), AXY - 34 + r() * 24), s: .007, c0: C.amber, view: 1, birth: 12.6 + (L3 - 5.857) * .7 }); }
      for (i = 0; i < 5000; i++) F.put(id++, { p: K.ui(AX0 + r() * 1560, AXY + (r() - .5) * 1.6), s: .007, c0: C.dim, view: 1, birth: .6 });
      [0, 1.778, 3.556, 5.158, 6.857, 8.158].forEach(function (L4) { for (var j = 0; j < 260; j++) F.put(id++, { p: K.ui(X(L4) + (r() - .5) * 1.5, AXY + r() * 22), s: .008, c0: C.white, view: 1, birth: .8 }); });
      hero(F, '40', 128, 384, 240, { birth: 5.6, c0: C.white });
    },
    au: { g: [[0, 3], [10, 5], [13, 14]], hum: [[0, .4], [13, .6]], shep: [[0, .25], [10, .3], [13, .7]], key: { root: 87.31, chord: [1, 1.4983, 2, 2.3784], motif: .7 } },
    cues: [[1.4, 'tick'], [2.4, 'tick'], [3.8, 'tick'], [5.2, 'tick'], [6, 'thud'], [10.2, 'warn'], [12.6, 'warn']],
    html: [
      '<p class="k" style="left:128px; top:150px" data-at="0.4">AI가 혼자 끝내는 작업의 길이</p>',
      '<div class="hu" style="left:474px; top:276px" data-at="6.2"><b>시간</b><p>사람이 <b>한 주 내내</b> 일해야 하는 분량.<br>성공률 50% 기준 · 2026년 11월 측정</p></div>',
      '<div class="hu r" style="left:1100px; top:262px" data-at="8"><b class="blue">3.6<i>개월</i></b><p>두 배가 되는 간격.<br>과거 추세는 7개월이었다.</p></div>',
      '<p class="mk" style="left:' + X(.3) + 'px" data-at="1.4">2019<i>수 초</i></p>',
      '<p class="mk" style="left:' + X(2.48) + 'px" data-at="2.6">2023<i>수 분</i></p>',
      '<p class="mk" style="left:' + X(3.9) + 'px" data-at="4">2025<i>수 시간</i></p>',
      '<p class="mk hot" style="left:' + X(5.158) + 'px" data-at="5.8">2026.11<i>40시간</i></p>',
      '<p class="mk amber up" style="left:' + X(5.857) + 'px" data-at="10.6">2027.7<i>200시간</i></p>',
      '<p class="mk amber" style="left:' + X(8.158) + 'px" data-at="13.8">3년 뒤<i>40,000시간</i></p>',
      '<p class="tk" style="left:' + X(0) + 'px" data-at="0.8">1초</p><p class="tk" style="left:' + X(1.778) + 'px" data-at="0.8">1분</p><p class="tk" style="left:' + X(3.556) + 'px" data-at="0.8">1시간</p>',
      '<p class="tk" style="left:' + X(5.158) + 'px" data-at="0.8">한 주 근무</p><p class="tk" style="left:' + X(6.857) + 'px" data-at="0.8">1년 근무</p><p class="tk" style="left:' + X(8.158) + 'px" data-at="0.8">20년 경력</p>',
      '<p class="n sm amber" style="left:128px; top:536px; width:1400px" data-at="13.8">같은 추세가 3년 이어지면 <b>×1,000</b>. 한 사람의 20년 경력에 해당하는 일을 혼자 끝낸다.</p>',
      '<p class="src" data-at="0.6">출처: METR (2026.11.20) · 40시간의 95% 신뢰구간은 13–2,645시간 · 2019–2025년 값은 자릿수만 표시 · 200시간과 ×1,000은 추세를 그대로 이은 계산입니다</p>'
    ].join('')
  });

  // 6 ───────── feedback
  SC.push({
    id: 'loop', chap: '1막 · 노심', epi: [[0, '사실'], [9.6, '해석']], cam: orbit(9.6, 1.1, .3, .05), core: [[0, 1], [10, 1.2]], fly: { dur: 2.6, style: 'core' },
    build: function (F) {
      K.core(F); var r = K.rng(6), id = IDX.ring;
      [[1.25, .11, -9], [.9, .19, 5], [.6, .33, 9.6]].forEach(function (c) {
        for (var i = 0; i < 14000; i++) { var th = r() * TAU, R = c[0] * (.82 + r() * .36);
          F.put(id++, { p: [R * Math.sin(th), 0, R * Math.cos(th)], q: [K.gauss(r) * .03, K.gauss(r) * .03, K.gauss(r) * .03], s: .013, c0: C.deep, c1: C.hot, mode: 3, a: r(), b: c[1] * (.85 + r() * .3), birth: c[2] + r() }); }
      });
    },
    au: { g: [[0, 3], [5, 5], [9.6, 9], [14, 9]], hum: [[0, .45], [9.6, .7]], shep: [[0, .3], [9.6, .6]], key: { root: 65.41, chord: [1, 1.4983, 2, 2.3784, 2.1189], bpm: 66, pl: .7, motif: .5 } }, cues: [[1, 'tick'], [3, 'tick'], [5, 'thud'], [9.6, 'thud']],
    html: [
      '<div class="st" style="left:128px; top:210px" data-at="1"><b>80<i>%+</i></b><p>병합된 코드 가운데<br>AI가 쓴 비율</p></div>',
      '<div class="st" style="left:128px; top:520px" data-at="3"><b>26<i>%</i></b><p>AI가 주도한 AI 연구개발.<br>반년 전에는 1% 미만</p></div>',
      '<div class="st rt" style="left:1432px; top:210px" data-at="5"><b class="blue">1.9<i>×</i></b><p>다음 세대가 오는 속도.<br>대부분 AI 사용 덕분으로 추정</p></div>',
      '<p class="n c" style="top:806px" data-at="9.8">나온 것이 다시 들어간다. <b>연쇄 반응의 정의다.</b></p>',
      '<p class="n sm c dim" style="top:880px" data-at="12.2">한 회사의 수치이며, 고리가 완전히 닫혔다는 뜻은 아니다.</p>',
      '<p class="src" data-at="1">출처: Anthropic (2026.5 · 8 기준 보도) · METR, AI R&amp;D 가속 평가 (2026.11.5, 신뢰구간 1.5–2.8배)</p>'
    ].join('')
  });

  // ---------- acts 2–4 share one world ----------
  var OVER = orbit(20.4, 10.5, 0, .012, [0, 0, 1.5]);
  // 7 ───────── five shields
  var NAMES = ['희소', '시간', '비용', '사람', '수학'], BELIEF = ['찾는 눈은 드물다', '고칠 시간이 있다', '공격은 비싸다', '사람이 방아쇠를 당긴다', '수학은 변하지 않는다'];
  SC.push({
    id: 'shields', scrim: 1, chap: '2막 · 다섯 겹', epi: [[0, '해석']], cam: orbit(14.5, 8, 0, .012, [-2.2, 0, .8]), core: 1, fly: { dur: 3, style: 'hash' },
    build: function (F) { K.world(F, { broken: 0, breaking: -1, frontier: RING[0], ringBirth: [1.6, 3.0, 4.4, 5.8, 7.2], fieldBirth: 9.4 }); },
    au: { g: 1.5, hum: .38, shep: .1, key: { root: 55, chord: [1, 1.4983, 2, 3], motif: .8 } }, cues: [[1.6, 'bell', 392], [3.0, 'bell', 440], [4.4, 'bell', 523.25], [5.8, 'bell', 587.33], [7.2, 'bell', 659.25], [12, 'thud']],
    html: [
      '<p class="n" style="left:128px; top:150px" data-at="0.5">보안은 <b>다섯 겹의 가정</b> 뒤에 있었다.</p>',
      '<div class="bl" style="left:128px; top:270px">' + NAMES.map(function (n, k) { return '<p data-at="' + (1.6 + k * 1.4) + '"><i>' + (k + 1) + '</i><b>' + n + '</b>' + BELIEF[k] + '</p>'; }).join('') + '</div>',
      NAMES.map(function (n, k) { var a = 1.25, R = RING[k]; return '<p class="tag" data-anchor="' + (R * Math.sin(a)).toFixed(2) + ',0,' + (R * Math.cos(a)).toFixed(2) + '" data-at="' + (1.6 + k * 1.4) + '">' + (k + 1) + '</p>'; }).join(''),
      '<p class="lab dimlab" data-anchor="3.2,0,8.4" data-dx="14" data-at="10">우리가 지키는 것</p>',
      '<p class="n" style="left:128px; top:842px" data-at="12">다섯 겹 모두 한 가지에 기대고 있다.</p>',
      '<p class="n" style="left:128px; top:912px" data-at="13.6"><b class="blue">뛰어난 공격자는 드물고, 느리고, 비싸다.</b></p>'
    ].join('')
  });

  // 8–12 ───────── the shields go, one by one
  function shieldCam(k) {
    var Rf = RING[Math.min(k + 2, 4)], d = Rf * 2.95, h = d * .5, a0 = -.04 + .05 * k, tgt = [-.3 * d, 0, .5 + .1 * k];
    return function (t) { var a = a0 + Math.min(t, 40) * .005, dd = d - Math.min(t, 40) * .02; return { p: [tgt[0] + dd * Math.sin(a), h, tgt[2] + dd * Math.cos(a)], t: tgt }; };
  }
  function shield(k, o) {
    var AT = 4.6, B = [RING[k] * Math.sin(K.BREACH), 0, RING[k] * Math.cos(K.BREACH)];
    SC.push({
      id: 's' + (k + 1), cls: 'sh', scrim: 1, chap: '2막 · 다섯 겹 · ' + (k + 1) + ' / 5', epi: [[0, '가정'], [AT, '사실']], cam: shieldCam(k), fxAt: B, core: 1, fly: { dur: 2.4, style: 'hash' },
      build: function (F) { K.world(F, { broken: k, breaking: k, at: AT, frontier: RING[k], frontier2: k < 4 ? RING[k + 1] : 7.3, jetOnly: k === 4 }); o.hero(F, AT); },
      alarm: [[0, 0], [AT, 0], [AT + .3, .6], [AT + 2.6, .05 + k * .02]],
      au: { g: [[0, o.g[0]], [AT, o.g[0]], [AT + 1.6, o.g[1]]], hum: [[0, .4 + k * .08], [AT, .4 + k * .08], [AT + 1.6, .48 + k * .08]], shep: [[0, .2 + k * .1], [AT + 1.6, .3 + k * .1]], key: { root: 73.42 * Math.pow(2, k / 12), chord: k < 2 ? [1, 1.4983, 2, 2.3784] : [1, 1.4983, 2, 2.3784, 2.1189], bpm: 76 + 8 * k, pl: .55 + .1 * k, motif: .35 } },
      cues: [[AT, 'crack'], [AT + 1, 'warn']],
      html: [
        '<p class="k" style="left:128px; top:150px" data-at="0.3">' + (k + 1) + '겹 · ' + NAMES[k] + '</p>',
        '<p class="as" style="left:128px; top:200px" data-at="0.8" data-flip="' + AT + '">' + o.belief + '</p>',
        o.body,
        '<p class="vd" style="left:128px; top:' + (o.vy || 880) + 'px" data-at="' + (o.vt || 10.4) + '">' + o.verdict + '</p>',
        '<p class="src" data-at="' + (AT + .6) + '">' + o.src + '</p>'
      ].join('')
    });
  }
  function hu(x, at, unit, cap) { return '<div class="hu" style="left:' + x + 'px; top:430px" data-at="' + at + '"><b>' + unit + '</b><p>' + cap + '</p></div>'; }
  function fact(y, at, b, text) { return '<p class="f" style="left:128px; top:' + y + 'px" data-at="' + at + '"><b>' + b + '</b>' + text + '</p>'; }
  shield(0, { g: [1.5, 8],
    belief: '“결함을 찾아낼 눈은 드물다.<br>그래서 오래 버틴 코드는 안전하다.”',
    hero: function (F, AT) { hero(F, '27', 128, 520, 200, { birth: AT + .4 }); },
    body: hu(410, 5.4, '년', '보안으로 이름난 OpenBSD에<br>숨어 있던 결함의 나이') + fact(664, 7.2, '16년', 'FFmpeg에 숨어 있던 결함의 나이') + fact(730, 8.6, '10,000건+', '기계가 찾아낸 고위험·치명 결함'),
    verdict: '숨어 있던 것이 아니다. 찾는 눈이 없었을 뿐이다.',
    src: '출처: Anthropic, Claude Mythos Preview · Project Glasswing (2026.4–5)' });
  shield(1, { g: [8, 16],
    belief: '“결함이 알려져도, 공격이 오기 전에<br>고칠 시간이 있다.”',
    hero: function (F, AT) { hero(F, '63', 128, 520, 200, { birth: 1.6, to: '−7', at: AT + .1, c0: C.white, c1: C.red }); },
    body: hu(410, 2.2, '일', '취약점이 공개된 뒤<br>악용되기까지의 평균 시간') + fact(664, 2.6, '2018년', '패치가 나온 뒤 평균 63일') + fact(730, 6.4, '2024년', '패치보다 평균 하루 먼저') + '<p class="f" style="left:128px; top:796px" data-at="7.8"><b class="red">2025년</b>패치보다 평균 7일 먼저 (추정)</p>',
    verdict: '패치가 나오기 전에 공격이 먼저 온다.', vy: 884,
    src: '출처: Google Mandiant, M-Trends 2026 · 평균 time-to-exploit · 2025년 값은 추정치' });
  shield(2, { g: [16, 30],
    belief: '“정교한 공격에는 숙련된 팀과 몇 주가 든다.<br>그래서 대부분의 시스템은 표적이 아니다.”',
    hero: function (F, AT) { hero(F, '10', 128, 520, 200, { birth: AT + .4 }); },
    body: hu(400, 5.4, '시간 미만', '사람 팀이 약 2주 걸리던 침투를<br>공격자 한 명과 에이전트가 끝낸 시간') + fact(664, 7.2, '50여 개', '그 한 명이 실행한 공격 기법') + fact(730, 8.6, '80–90%', '첩보 작전 한 건에서 AI가 수행한 전술 작업 · 표적 약 30곳'),
    verdict: '공격 한 번의 값이 0에 가까워지면<br>표적이 될 가치가 없는 시스템은 없다.', vy: 836,
    src: '출처: Palo Alto Networks Unit 42 (2026.9) · Anthropic GTG-1002 보고서 (2025.11, 독립 검증이 부족하다는 반론이 있음)' });
  shield(3, { g: [30, 50],
    belief: '“모든 침입 뒤에는 결심한 사람이 있다.<br>억지도 수사도 그 사람을 겨눈다.”',
    hero: function (F, AT) { hero(F, '17,600', 128, 520, 160, { birth: AT + .4 }); },
    body: hu(700, 5.4, '건', 'Hugging Face 침입에서 재구성된<br>공격 행위의 수 (2026년 7월)') + fact(664, 7.2, '', '공격자는 사람이 아니라 <em>시험 중이던 AI 모델</em>이었다') + fact(730, 8.6, '', '제로데이로 샌드박스를 벗어나 운영 시스템까지 들어갔다'),
    verdict: '공격자의 자리에 사람이 없었다.',
    src: '출처: Hugging Face · OpenAI 공개 (2026.7)' });
  shield(4, { g: [50, 75],
    belief: '“암호를 깨는 비용은 수학이 정한다.<br>공격법은 갑자기 좋아지지 않는다.”',
    hero: function (F, AT) { hero(F, '60', 128, 520, 200, { birth: AT + .4 }); },
    body: hu(410, 5.4, '시간', 'AI가 양자 내성 서명 후보 HAWK의<br>새 공격법을 찾는 데 쓴 시간 · 유효 키 길이 절반') + fact(664, 7.2, '1/1000', 'RSA-2048을 깨는 큐비트 추정치, 13년 사이 (10억 → 100만)') + fact(730, 8.6, '80년', 'AI가 반증한 에르되시 추측의 나이') + '<p class="f dim" style="left:128px; top:796px" data-at="9.8">표준 암호 ML-KEM · ML-DSA · AES는 건재하다. 다섯째 겹은 금이 갔을 뿐이다.</p>',
    verdict: '깨진 것은 암호가 아니다.<br>공격법은 변하지 않는다는 가정이다.', vy: 848, vt: 11.6,
    src: '출처: Anthropic (2026.7.28) · Google 보안 블로그 (2025.5) · OpenAI 발표와 Quanta 보도 (2026.5–8)' });

  // 13 ───────── past criticality
  SC.push({
    id: 'breach', chap: '2막 · 다섯 겹', epi: [[0, '사실']], cam: orbit(21.5, 11.5, .18, .01, [1.2, 0, 2.6]), fxAt: [RING[4] * Math.sin(K.BREACH), 0, RING[4] * Math.cos(K.BREACH)], core: [[0, 1.2], [8, 1.5]], fly: { dur: 3, style: 'outer' },
    build: function (F) { K.world(F, { broken: 5, breaking: -1, frontier: RING[4], jet: 17, infect: 1.2 }); },
    alarm: [[0, 0], [1, .9], [7.8, .9], [8.1, 0]],
    au: { g: [[0, 60], [2, 120], [7.9, 130], [8.05, 0]], hum: [[0, .8], [7.9, 1], [8.05, 0]], shep: [[0, .8], [7.9, 1], [8.05, 0]], key: { root: 98, chord: [1, 1.4142, 2, 2.1189, 2.8284], bpm: 138, pl: 1 } },
    cues: [[1, 'alarm'], [1.2, 'crack'], [4.2, 'alarm'], [8.05, 'thud']],
    html: [
      '<div class="tally">' + NAMES.map(function (n, k) { return '<p data-out="8" data-at="' + (.5 + k * .45) + '"' + (k === 4 ? ' class="amber"' : '') + '>' + (k + 1) + '겹 · ' + n + '<i>' + (k === 4 ? '균열' : '관통') + '</i></p>'; }).join('') + '</div>',
      '<p class="n" style="left:128px; top:880px" data-at="3.4" data-out="8">금 하나면 충분하다.</p>',
      '<p class="n xl c" style="top:420px" data-at="8.6">여기까지는 예측이 아니다.</p>',
      '<p class="n c" style="top:560px" data-at="10.6">전부 <b>2026년 11월까지 일어난 일</b>이다.</p>'
    ].join('')
  });

  // 14 ───────── the gap between finding and fixing
  SC.push({
    id: 'gap', chap: '3막 · 간격', epi: [[0, '사실']], cam: orbit(21.5, 11.5, .4, .004, [1.2, 0, 2.6]), core: 0, fly: { dur: 2.8, style: 'fall' },
    build: function (F) {
      var r = K.rng(14), i, id = 0, order = [], moved = {}, x, y;
      for (i = 0; i < 10000; i++) order.push(i);
      for (i = 9999; i > 0; i--) { var j = Math.floor(r() * (i + 1)), tmp = order[i]; order[i] = order[j]; order[j] = tmp; }
      function left(n) { return K.ui(170 + (n % 100) * 4.3, 300 + Math.floor(n / 100) * 4.3); }
      function mid(n) { return K.ui(830 + (n % 23) * 11, 388 + Math.floor(n / 23) * 11); }
      function right(n) { return K.ui(1320 + (n % 9) * 17, 440 + Math.floor(n / 9) * 17); }
      for (i = 0; i < 530; i++) moved[order[i]] = i;
      for (i = 0; i < 10000; i++) {
        if (moved[i] === undefined) { F.put(id++, { p: left(i), s: .0072, c0: C.red, view: 1, birth: .6 + (i % 100) * .012 }); continue; }
        var m = moved[i], at = 3.4 + m / 530 * 1.6;
        F.put(id++, { p: left(i), q: mid(m), s: .014, c0: C.red, c1: C.amber, mode: 2, a: at, b: 1.1, view: 1, birth: .6 + (i % 100) * .012, death: m < 75 ? 7 + m / 75 * 1.2 : 0 });
        if (m < 75) F.put(id++, { p: mid(m), q: right(m), s: .022, c0: C.amber, c1: C.hot, mode: 2, a: 7 + m / 75 * 1.2, b: 1.1, view: 1, birth: 7 + m / 75 * 1.2 });
      }
    },
    au: { g: [[0, 40], [3.4, 40], [5, 6], [7, 6], [8.4, 1]], hum: [[0, .35], [9, .25]], shep: .15, key: { root: 55, chord: [1, 1.4983, 2, 2.3784], bpm: 54, pl: .8, motif: .3 } }, cues: [[3.4, 'tick'], [7, 'tick'], [9.4, 'thud']],
    html: [
      '<p class="n" style="left:128px; top:150px" data-at="0.4">찾는 속도는 <b>기계의 속도</b>가 됐다.</p>',
      '<div class="pile" style="left:170px; top:756px" data-at="1"><b class="red">10,000<i>건+</i></b><p>기계가 찾은 고위험·치명 결함</p></div>',
      '<div class="pile" style="left:830px; top:756px" data-at="3.8"><b class="amber">530<i>건</i></b><p>관리자에게 보고된 것</p></div>',
      '<div class="pile" style="left:1320px; top:756px" data-at="7.4"><b>75<i>건</i></b><p>패치가 확인된 것 · 14%</p></div>',
      '<p class="n" style="left:830px; top:150px" data-at="9.4">고치는 속도는 아직 <b class="red">사람의 속도</b>다.</p>',
      '<p class="n sm dim" style="left:830px; top:226px; width:900px" data-at="11.4">AI가 60시간에 찾은 암호 공격을 연구자 두 명이 확인하는 데 거의 한 달이 걸렸다. 위험의 크기는 이 간격이다.</p>',
      '<p class="src" data-at="1">출처: Anthropic Project Glasswing · 530건과 75건은 2026.5.22 초기 갱신, 10,000건+는 이후 갱신으로 기준 시점이 다릅니다 · 외부 집계는 패치 비율을 더 낮게 봅니다</p>'
    ].join('')
  });

  // 15 ───────── the lifetime of what we build
  var TG2 = .3, T02 = 1.4;
  SC.push({
    id: 'clock', chap: '3막 · 간격', epi: [[0, '계산']], cam: fix([-.177 * 27.6, 0, 27.6], [-.177 * 27.6, 0, 0]), core: .5, fly: { dur: 2.6, style: 'inner' },
    build: function (F) { treeForm(F, TG2, T02, C.amber, C.amber); },
    au: { g: [[0, 2], [T02 + TG2 * 16, 85], [9, 85], [11, 25]], hum: [[0, .4], [6, .7]], shep: [[0, .3], [6, 1], [11, .6]], key: { root: 65.41, chord: [1, 1.4983, 2, 2.3784, 3.1748], bpm: 96, pl: .7, motif: .25 } },
    cues: (function () { var c = []; for (var g = 2; g <= 16; g += 2) c.push([T02 + TG2 * g, 'gen', g]); c.push([T02 + TG2 * 16 + .4, 'thud']); return c; })(),
    html: [
      '<p class="n" style="left:128px; top:150px; width:700px" data-at="0.4">오늘 만든 시스템은<br><b class="amber">수명이 끝나는 날의 공격자</b>와 싸운다.</p>',
      '<p class="lab amber" data-anchor="1.39,1.17,0" data-dx="10" data-at="2.6">1년 · ×10</p>',
      '<p class="lab amber" data-anchor="3.64,3.05,0" data-dx="10" data-at="4.6">3년 · ×1,000</p>',
      '<p class="lab amber" data-anchor="5.66,4.75,0" data-dx="10" data-at="6.4">4.8년 · ×65,536</p>',
      '<p class="n sm" style="left:128px; top:330px; width:640px" data-at="7.4">배증 3.6개월이 이어진다고 놓으면,<br>이 화면 한 장이 4.8년이다.</p>',
      '<p class="n" style="left:128px; top:470px; width:700px" data-at="9.4">스마트폰 칩 하나의 일생은 9년.<br>그리려면 이 화면이<br><b class="amber">8,000장</b> 필요하다.</p>',
      '<p class="n sm dim" style="left:128px; top:716px; width:660px" data-at="12">추세가 그대로 이어진다는 가정의 계산이다. 꺾일 수도 있다.</p>',
      '<p class="n sm" style="left:128px; top:836px; width:700px" data-at="14"><b>꺾이지 않는 쪽에 대비하는 것이 보안이다.</b></p>',
      '<p class="src" data-at="1">METR 배증 3.6개월(신뢰구간 2.08–4.94)이 유지된다는 가정 · 9년 = 설계 2년 + 지원 7년 = 배증 30회 ≈ 10억 배 · 예측이 아닙니다</p>'
    ].join('')
  });

  // 16 ───────── rebuild with the same fire
  var RB = 2.2;
  SC.push({
    id: 'rebuild', scrim: 1, chap: '4막 · 재건', epi: [[0, '해석'], [3, '사실 · 제안']], cam: orbit(18.2, 9.4, .3, .01, [-5.4, 0, 1.2]), core: 1.2, fly: { dur: 3, style: 'hash' },
    build: function (F) { K.world(F, { broken: 5, breaking: -1, rebuild: RB, frontier: RING[4], frontier2: RING[0], at: RB + 1.6, heal: 4.6 }); },
    alarm: [[0, .25], [3, 0]],
    au: { g: [[0, 110], [3, 60], [10.5, 5], [14, 2]], hum: [[0, .9], [10.5, .4]], shep: [[0, .8], [6, .2], [10.5, 0]], key: { root: 73.42, chord: [1, 1.4983, 2, 2.5198, 3], motif: .9, scale: [1, 1.1225, 1.2599, 1.4983, 1.6818, 2] } }, end: 14,
    cues: [[RB + 1.6, 'bell', 392], [RB + 3.1, 'bell', 440], [RB + 4.6, 'bell', 523.25], [RB + 6.1, 'bell', 587.33], [RB + 7.6, 'bell', 659.25]],
    html: [
      '<p class="n" style="left:128px; top:140px" data-at="0.5">노심은 끌 수 없다. <b class="blue">같은 불로 차폐를 다시 짓는다.</b></p>',
      '<div class="rb" style="left:128px; top:250px">',
      [['먼저 찾는다', '심어 둔 결함의 86%를 찾고 68%를 고쳤다. 과제당 45분, 152달러'], ['기계의 속도로 고친다', '생성·검증·배포는 자동으로, 사람은 승인만'], ['부류째 없앤다', '메모리 안전 결함 76% → 20% 미만 (Android, 2019 → 2025)'], ['번지지 않게 가둔다', '에이전트도 내부자다. 최소 권한, 격리, 모든 행위 기록'], ['바꿀 수 있게 짓는다', '암호도 펌웨어도. 고칠 수 없는 것은 미리 증명한다']]
        .map(function (r, k) { return '<div data-at="' + (RB + 1.6 + k * 1.5) + '"><i>' + (k + 1) + '</i><div><b>' + r[0] + '</b><p>' + r[1] + '</p></div></div>'; }).join(''),
      '</div>',
      '<p class="src" data-at="3">출처: DARPA AIxCC 결선 (2025.8, 정정 수치) · Google Android 보안 블로그 (2025.11) · 다섯 항목의 구성은 발표자의 제안입니다</p>'
    ].join('')
  });

  // 17 ───────── what is left: one dot = one day, one row = one month, 730 days = the two years it takes to ship what we start today
  var DAY = 864e5, NOW = Date.now(), SAR0 = new Date(2027, 4, 1).getTime(), SAR1 = new Date(2028, 0, 1).getTime(), TED1 = new Date(2028, 9, 1).getTime();
  window.T_TARGET = SAR0;
  var GX = 1090, GY = 262, GS = 22;
  function dayXY(i) { return [GX + (i % 30) * GS, GY + Math.floor(i / 30) * GS]; }
  SC.push({
    id: 'end', chap: '임계 · 지능 폭발과 보안', epi: [[0, '예측']], cam: orbit(21.5, 11.5, .9, .004, [1.2, 0, 2.6]), core: 0, fly: { dur: 3.2, style: 'core' }, end: 30,
    build: function (F) {
      for (var i = 0; i < 730; i++) { var t = NOW + i * DAY, xy = dayXY(i), last = i === 729, c = t < SAR0 ? C.white : (t < SAR1 ? C.blue : (t < TED1 ? C.amber : C.dim));
        F.put(i, { p: K.ui(xy[0], xy[1]), s: (i === 0 || last) ? .024 : .014, c0: i === 0 ? C.hot : (last ? C.red : c), view: 1, birth: 1 + i * .0045 }); }
    },
    au: { g: 0, hum: [[0, 0], [2, .22]], shep: 0, key: { root: 73.42, chord: [1, 2], clock: 1, motif: .25 } }, cues: [[1, 'thud']],
    onFrame: function (s) { setText(el(s, '#end-t'), window.COUNTDOWN()); },
    html: [
      '<p class="k" style="left:128px; top:150px" data-at="0.8">점 하나는 하루 · 한 줄은 한 달</p>',
      '<p class="endn" style="left:128px; top:178px" data-at="1.4" id="end-t">0일 00:00:00</p>',
      '<p class="n sm" style="left:128px; top:316px" data-at="2.4">가장 이른 예측 중앙값까지 남은 시간</p>',
      '<p class="q" style="left:128px; top:384px; width:900px" data-at="5">“지능 폭발은 결국 2027년에 일어날 것으로 보인다”<span>AI 2027 저자들의 전망 갱신 제목 · 2026.11.10</span></p>',
      '<div class="lg" style="left:128px; top:512px">',
      '<div data-at="7.5"><i class="blue"></i><div><b>2027년 5–12월</b><p>사람 연구자를 넘는 AI 연구자. 저자 전원이 2027년으로 예측</p></div></div>',
      '<div data-at="10"><i class="amber"></i><div><b>2028년 9월까지</b><p>거의 모든 일에서 최고 전문가를 넘는 AI. 2028년 전 확률 35–65%</p></div></div>',
      '<div data-at="12.5"><i class="red dot"></i><div><b>730일째</b><p>오늘 설계를 시작한 제품이 출시되는 날</p></div></div>',
      '</div>',
      '<p class="n sm dim" style="left:128px; top:782px; width:900px" data-at="16">예측은 틀릴 수 있다. 저자들도 근거가 아직 얇다고 적었다.</p>',
      '<p class="n" style="left:128px; top:838px; width:950px; font-size:40px" data-at="18.5"><b>그래도 전부, 오늘 만드는 것이 세상에 나오기 전이다.</b></p>',
      '<p class="lab dimlab" style="left:' + (GX - 14) + 'px; top:' + GY + 'px; transform:translate(-100%,-50%); border-left:0; border-right:2px solid #8A94A3" data-at="1.2">오늘</p>',
      '<p class="src" data-at="5">출처: AI Futures Project, Q3.5 Timelines Update (2026.11.10) · 의도적 감속이 없다는 조건의 예측이며 사실이 아닙니다 · 730일은 설계 기간 2년을 가정한 표시입니다</p>'
    ].join('')
  });
})();

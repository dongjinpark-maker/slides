// Prologue, Act I, first half of Act II.
// Each scene: a fragment shader `vec3 scene(vec2 uv)` (uv.y in -1..1, x in -1.78..1.78),
// timeline tracks k (seconds -> uK[i] 0..1), DOM text with data-at seconds, and sound cues.
window.SCENES = [];
var A_MIN = [55, 110, 164.81, 220], D_MIN = [73.42, 146.83, 220, 293.66], F_MAJ = [43.65, 130.81, 174.61, 220],
  E_MIN = [41.2, 123.47, 164.81, 246.94], C_MAJ = [65.41, 130.81, 196, 261.63], A_MAJ = [55, 110, 138.59, 164.81];

// ---------- 1. cover ----------
SCENES.push({
  id: 'cover', cine: true, cls: 'cinema center', pad: A_MIN, bright: 600,
  k: [[0.4, 2.6], [1.9, 6.5]], cues: [[0.3, 'long'], [1.9, 'boom']],
  frag: `
vec3 scene(vec2 uv){
  uv += uP * .02;
  vec3 c = INK;
  c += STAR * stars(uv + vec2(uT * .004, 0.), 36.) * .5;
  vec2 p = uv * vec2(1., 1.75); float r = length(p); float a = atan(p.y, p.x);
  float ig = ease(uK[0]);
  float sp = 2.2 / (r + .08) + uT * .35;
  vec2 dn = rot(sp / 3.) * (p / (r + 1e-4));
  float st = fbm(dn * 3.6 + vec2(log(r + .02) * 5. - uT * .25, 3.1));
  float band = smoothstep(1.7, .15, r) * smoothstep(.02, .18, r);
  c += mix(ICE * .5, FIRE, smoothstep(.9, .15, r)) * pow(st, 2.2) * band * (.25 + 2.2 * ig);
  c += FIRE * (.010 / (r * r + .004)) * (.1 + ig * .55);
  c += HOT * exp(-r * r / .003) * ig * .9;
  float s = uK[1]; float rr = s * 2.6;
  float ring = gauss(length(uv * vec2(1., 1.5)) - rr, .03 + .05 * s) * (1. - s) * step(.001, s);
  c += HOT * ring * 3.;
  return c;
}`,
  html: `
<p class="slate tl">보안 브리핑</p><p class="slate tr">2026 · 11</p><p class="slate bl">프롤로그</p>
<p class="eyebrow paper" data-at="2.0">보안의 미래</p>
<h1 class="hero" data-at="2.4">지능 폭발</h1>
<p class="lead" data-at="3.8">공격과 방어가 기계의 속도로 옮겨 가는 시대</p>`
});

// ---------- 2. cold open ----------
var EMBER = `
vec3 embers(vec2 uv, float amt){
  vec3 c = vec3(0.);
  for (int i = 0; i < 3; i++) { float fi = float(i); vec2 q = uv * (6. + fi * 4.); q.y -= uT * (.15 + fi * .07); q.x += sin(q.y * .7 + fi) * .4;
    vec2 g = floor(q), f = fract(q) - .5; vec2 rnd = h22(g + fi * 13.);
    c += FIRE * step(1. - amt, rnd.x) * smoothstep(.07, .0, length(f - (rnd - .5) * .6)) * .5 * smoothstep(.9, -.7, uv.y); }
  return c;
}`;
SCENES.push({
  id: 'coldopen', cine: true, cls: 'cinema center', enter: 'fade', enterDur: 1.8, pad: A_MIN, bright: 380,
  cues: [[1.0, 'tock'], [1.9, 'tock'], [2.8, 'tick']],
  frag: EMBER + `
vec3 scene(vec2 uv){
  vec3 c = INK * .6;
  vec2 e = uv - vec2(0., -.62) + uP * .01; float d = length(e);
  float fl = .8 + .2 * sin(uT * 2.3) + .1 * sin(uT * 5.1);
  c += HOT * (.0022 / (d * d + .0006)) * fl;
  c += FIRE * .22 * exp(-d * 1.7);
  c += embers(uv, .12);
  return c;
}`,
  html: `
<p class="slate tl">프롤로그</p><p class="slate tr">1965</p>
<p class="eyebrow" data-at="0.6">I. J. Good · 1965년</p>
<div>
<p class="quote" data-at="1.0">최초의 초지능 기계는</p>
<p class="quote" data-at="1.9">인류가 만들어야 할</p>
<p class="quote fire" data-at="2.8">마지막 발명품이다</p>
</div>
<p class="lead" data-at="4.4"><i>“…the first ultraintelligent machine is the last invention that man need ever make…”</i></p>`
});

// ---------- 3. act I ----------
SCENES.push({
  id: 'act1', cine: true, cls: 'cinema', enter: 'burn', enterDur: 1.8, pad: D_MIN, bright: 700,
  k: [[0.6, 4.6]], cues: [[0.6, 'rise'], [4.4, 'hit']],
  frag: EMBER + `
float curve(float x){ return -.78 + 1.6 * pow(2., (x - 1.5) * 2.2); }
vec3 scene(vec2 uv){
  uv += uP * .015; vec3 c = INK;
  c += STAR * stars(uv, 30.) * .35;
  float sl = 1.6 * 2.2 * .693 * pow(2., (uv.x - 1.5) * 2.2);
  float dy = abs(uv.y - curve(uv.x)) / sqrt(1. + sl * sl);
  float head = mix(-1.9, 1.62, ease(uK[0]));
  float drawn = smoothstep(head + .02, head - .02, uv.x);
  c += HOT * gauss(dy, .005) * drawn * 1.8 + FIRE * gauss(dy, .05) * drawn * .35;
  vec2 hp = vec2(head, curve(head)); float hd = length(uv - hp);
  c += HOT * (.0016 / (hd * hd + .0003)) * step(.01, uK[0]);
  c += FIRE * .25 * exp(-length(uv - vec2(1.5, -1.)) * 1.3);
  c += embers(uv, .2) * smoothstep(-.4, 1.2, uv.x);
  return c;
}`,
  html: `
<p class="slate tl">보안의 미래 · 지능 폭발</p><p class="slate tr">1막 / 3막</p>
<p class="eyebrow" data-at="1.0">1막</p>
<h1 class="hero" data-at="1.5">점화</h1>
<p class="lead paper" data-at="2.8">AI 능력의 곡선, 그리고 그 곡선을 스스로 꺾는 고리</p>`
});

// ---------- 4. task horizon ----------
SCENES.push({
  id: 'horizon', enter: 'zoom', pad: D_MIN, bright: 900,
  k: [[1.2, 12.]], cues: [[1.6, 'tick'], [3.6, 'tick'], [5.6, 'hit'], [7.6, 'tock']],
  frag: `
vec3 scene(vec2 uv){
  uv += uP * .02; vec3 c = INK; float hy = .0;
  if (uv.y > hy) c += STAR * stars(uv, 34.) * .4 * smoothstep(hy, hy + .3, uv.y);
  c += FIRE * .5 * exp(-abs(uv.y - hy) * 9.) * exp(-uv.x * uv.x * .5);
  if (uv.y < hy) {
    float z = 1. / (hy - uv.y); float x = uv.x * z;
    vec2 g = vec2(x, z + uT * .5); vec2 a = abs(fract(g - .5) - .5) / fwidth(g);
    float line = 1. - min(min(a.x, a.y), 1.); float fog = exp(-z * .07);
    c += ICE * .22 * line * fog;
    float d = 1.3 * pow(2., 5.4 * uK[0] * uK[0]);            // the frontier accelerates away
    c += FIRE * .07 * step(z, d) * fog * (1. + line * 2.);    // ground already covered
    c += HOT * gauss(z - d, .06 * d + .02) * 2.2 * exp(-z * .02);
    for (int i = 0; i < 6; i++) { float m = 1.3 * pow(2., float(i)); c += PAPER * gauss(z - m, .012 * m) * .25 * fog * step(m, d + .01); }
  }
  return c;
}`,
  html: `
<div class="head">
<p class="eyebrow" data-at="0.5">1막 · 장면 1 — 작업 지평선</p>
<h2 class="title" data-at="0.7">AI가 혼자 끝내는 작업의 길이</h2>
<p class="lead" data-at="1.0">AI가 50% 확률로 끝내는 작업의 길이(사람 소요 시간 기준) · METR 2026년 11월 측정</p>
</div>
<div class="stats">
<div class="stat" data-at="1.6"><div class="stat-n"><p class="num-m" data-count="0,40,1.4">40</p><p class="unit">시간</p></div><p class="cap">GPT-6 Astra · 95% 신뢰구간 13–2,645시간</p></div>
<div class="stat" data-at="3.6"><div class="stat-n"><p class="num-m fire" data-count="0,3.6,1.2,1">3.6</p><p class="unit fire">개월</p></div><p class="cap">두 배가 되는 간격 (과거 추세는 7개월)</p></div>
<div class="stat" data-at="5.6"><div class="stat-n"><p class="num-m fire" data-count="1,1000,2.4" data-pre="×">×1,000</p></div><p class="cap">같은 속도가 3년 이어질 때의 배수</p></div>
</div>
<p class="strong abs" style="left:128px; top:640px" data-at="7.6">200시간 <span class="mute">· 2027년 7월 · 추세를 그대로 이은 계산</span></p>
<p class="source" data-at="1.0">출처: METR (2026.11.20, TH1.1+TH2 통합) · 200시간과 배수는 단순 계산이며 측정값이 아닙니다</p>`
});

// ---------- 5. the loop ----------
SCENES.push({
  id: 'loop', enter: 'fade', pad: F_MAJ, bright: 800,
  k: [[1.0, 10.]], cues: [[1.4, 'tick'], [3.2, 'tick'], [5.0, 'hit']],
  frag: `
float ring(vec2 p, float r, float w){ return gauss(length(p) - r, w); }
vec3 scene(vec2 uv){
  vec3 c = INK; c += STAR * stars(uv, 30.) * .3;
  vec2 q = uv - vec2(-.82, -.06) + uP * .02; q = rot(.22) * q; q.y *= 1.5;
  float acc = uK[0] * uK[0];
  for (int i = 0; i < 3; i++) { float fi = float(i); float r = .8 - .26 * fi;
    vec3 col = i == 0 ? vec3(.36, .44, .49) : (i == 1 ? ICE : FIRE);
    c += col * ring(q, r, .005) * (.35 + .3 * fi);
    float w = .45 + fi * fi * .8; float a = w * (uT + 14. * acc * (.4 + fi * .6)) + fi * 2.1;
    float da = mod(a - atan(q.y, q.x), TAU);
    c += col * exp(-da * (2.4 - .6 * fi)) * ring(q, r, .012) * 1.6;
    vec2 b = r * vec2(cos(a), sin(a)); c += (col + .3) * (.0007 / (dot(q - b, q - b) + .0002));
  }
  float core = length(q); c += HOT * (.003 / (core * core + .002)) * (.6 + .4 * sin(uT * (2. + 6. * acc)));
  return c;
}`,
  html: `
<div class="head">
<p class="eyebrow" data-at="0.5">1막 · 장면 2 — 되먹임</p>
<h2 class="title" data-at="0.7">지능이 지능을 개선하는 고리</h2>
</div>
<div class="right">
<div class="step" data-at="1.4"><p class="num-m fire" data-count="0,80,1.2" data-suf="%+">80%+</p><div class="stat"><p class="strong">AI가 코드를 쓴다</p><p class="cap">Anthropic에 병합된 코드 가운데 Claude가 쓴 비율 (2026년 5월)</p></div></div>
<div class="step" data-at="3.2"><p class="num-m fire" data-count="0,26,1.2" data-suf="%">26%</p><div class="stat"><p class="strong">AI가 연구를 이끈다</p><p class="cap">AI 연구개발 중 Claude가 주도한 비율. 2월 1% 미만에서 8월 26%로</p></div></div>
<div class="step" data-at="5.0"><p class="num-m fire" data-count="1,1.9,1.2,1" data-suf="×">1.9×</p><div class="stat"><p class="strong">다음 세대가 빨리 온다</p><p class="cap">METR이 평가한 Anthropic의 능력 향상 속도. 대부분 AI 사용 덕분으로 추정</p></div></div>
<p class="cap" data-at="7.0">1965년 I. J. Good이 ‘지능 폭발’이라 부른 고리입니다. 한 회사의 수치이며, 고리가 완전히 닫혔다는 뜻은 아닙니다.</p>
</div>
<p class="source" data-at="1.0">출처: Anthropic (2026.6·9 보도) · METR, AI R&amp;D 가속 평가 (2026.11.5, 신뢰구간 1.5–2.8배)</p>`
});

// ---------- 6. act II ----------
SCENES.push({
  id: 'act2', cine: true, cls: 'cinema', enter: 'iris', center: [.7, .1], pad: E_MIN, bright: 650,
  cues: [[0.2, 'boom']],
  frag: `
vec3 scene(vec2 uv){
  uv += uP * .02; vec3 c = INK; float hy = .34;
  if (uv.y > hy) c += STAR * stars(uv, 32.) * .3;
  c += FIRE * .2 * exp(-abs(uv.y - hy) * 10.) * exp(-pow(uv.x - .5, 2.) * .8);
  if (uv.y < hy) {
    float z = 1. / (hy - uv.y); vec2 w = vec2(uv.x * z, z);
    float r = length(w - vec2(1.4, 4.5)); float front = mod(uT * 2.6 + 2., 20.);
    float amp = gauss(r - front, 1.1) + .3 * sin(r * 2.2 - uT * 3.) * smoothstep(front, front - 3., r) * exp(-r * .1);
    vec2 cell = fract(w * 2.) - .5; float dotm = smoothstep(.13 + .12 * amp, .0, length(cell));
    c += mix(ICE * .6, HOT, sat(amp)) * dotm * (.22 + 2.4 * max(amp, 0.)) * exp(-z * .06);
    c += FIRE * gauss(r - front, .3) * .7 * exp(-z * .05);
  }
  return c;
}`,
  html: `
<p class="slate tl">보안의 미래 · 지능 폭발</p><p class="slate tr">2막 / 3막</p>
<p class="eyebrow" data-at="0.9">2막</p>
<h1 class="hero" data-at="1.3">충격파</h1>
<p class="lead paper" data-at="2.5">보안에서 이미 측정된 변화</p>`
});

// ---------- 7. time to exploit ----------
SCENES.push({
  id: 'tte', enter: 'slice', enterDur: 1.1, pad: E_MIN, bright: 800,
  k: [[1.2, 2.8], [3.8, 5.4], [6.4, 8.0]], cues: [[2.7, 'tock'], [5.3, 'hit'], [7.9, 'boom']],
  frag: `
vec3 lane(vec2 uv, float y, float xl, float k, vec3 col){
  float e = ease(k); float x = mix(2.3, xl, e); vec2 p = uv - vec2(x, y); float d = abs(p.y);
  float tr = step(0., p.x) * exp(-p.x * (1.2 + 7. * e)) * gauss(d, .010) * (1. - e * .9);
  float head = .0009 / (dot(p, p) + .00025);
  float x0 = -.95; float lo = min(x0, xl), hi = max(x0, xl);
  float bar = step(lo, uv.x) * step(uv.x, hi) * gauss(d, .009) * smoothstep(.9, 1., e);
  return col * (tr * 1.8 + bar * 1.1) + (col + .4) * head * step(.001, k);
}
vec3 scene(vec2 uv){
  vec3 c = INK; c += STAR * stars(uv, 30.) * .2; uv += uP * .008;
  float x0 = -.95; float inl = step(-.82, uv.y) * step(uv.y, -.08);
  c += PAPER * gauss(uv.x - x0, .003) * inl * .9 + ICE * gauss(uv.x - x0, .03) * inl * .12;
  for (int i = 0; i < 3; i++) c += PAPER * gauss(uv.y - (-.25 - .2 * float(i)), .0015) * .05 * step(-1.3, uv.x);
  c += lane(uv, -.25, x0 + 63. * .038, uK[0], ICE);
  c += lane(uv, -.45, x0 - 1. * .038, uK[1], FIRE);
  c += lane(uv, -.65, x0 - 7. * .038, uK[2], FIRE);
  c += FIRE * .16 * exp(-(x0 - uv.x) * 2.2) * step(uv.x, x0) * gauss(uv.y + .45, .34) * ease(uK[1]) * (.5 + .5 * ease(uK[2]));
  return c;
}`,
  html: `
<div class="head">
<p class="eyebrow" data-at="0.4">2막 · 장면 1 — 악용까지 걸리는 시간</p>
<h2 class="title" data-at="0.6">취약점 공개에서 악용까지 걸리는 시간</h2>
</div>
<div class="nums">
<div class="stat" data-at="2.7"><p class="mono">2018년</p><div class="stat-n"><p class="num ice">63</p><p class="unit-l ice">일</p></div><p class="cap">패치가 나온 뒤 평균 63일</p></div>
<div class="stat" data-at="5.3"><p class="mono">2024년</p><div class="stat-n"><p class="num fire">−1</p><p class="unit-l fire">일</p></div><p class="cap">패치보다 평균 하루 먼저</p></div>
<div class="stat" data-at="7.9"><p class="mono">2025년 · 추정</p><div class="stat-n"><p class="num fire">−7</p><p class="unit-l fire">일</p></div><p class="cap">패치보다 평균 7일 먼저</p></div>
</div>
<p class="mono lane" style="top:659px" data-at="1.0">2018</p>
<p class="mono lane" style="top:767px" data-at="1.0">2024</p>
<p class="mono lane" style="top:875px" data-at="1.0">2025</p>
<p class="cap abs" style="left:462px; top:560px" data-at="1.0">패치 공개 = 0일</p>
<p class="source" data-at="1.0">출처: Google Mandiant, M-Trends 2026 (평균 time-to-exploit · 2025년 값은 추정치)</p>`
});

// ---------- 8. the flood ----------
SCENES.push({
  id: 'flood', enter: 'fade', pad: F_MAJ, bright: 520,
  k: [[1.0, 2.4], [3.4, 4.6], [5.6, 6.8], [8.2, 11.4]], cues: [[2.3, 'tock'], [4.5, 'tock'], [6.7, 'tick'], [8.2, 'long'], [11.2, 'boom']],
  frag: `
vec3 scene(vec2 uv){
  float lv = -1.3 + 1.126 * ease(uK[0]) + .317 * ease(uK[1]) + .234 * ease(uK[2]) + 1.9 * uK[3] * uK[3];
  float wave = .022 * sin(uv.x * 5. + uT * 1.3) + .012 * sin(uv.x * 11. - uT * 1.9) + .03 * (fbm(vec2(uv.x * 2., uT * .3)) - .5);
  float s = uv.y - (lv + wave);
  vec3 c = INK; c += STAR * stars(uv, 30.) * .25;
  if (s < 0.) { float depth = -s; vec2 q = uv * vec2(1.6, 2.4) + vec2(uT * .05, -uT * .12);
    float n = fbm(q + fbm(q * 1.7 + uT * .1));
    vec3 lava = mix(vec3(.05, .004, .0), FIRE * .9, pow(n, 2.2)) + HOT * pow(n, 7.) * 2.;
    c = lava * (.3 + .7 * exp(-depth * 1.4)) + HOT * exp(-depth * 34.) * 1.6; }
  else c += FIRE * .5 * exp(-s * 8.);
  return c;
}`,
  html: `
<div class="head">
<p class="eyebrow" data-at="0.4">2막 · 장면 2 — 공개 건수</p>
<h2 class="title" data-at="0.6">한 해에 공개되는 취약점의 수</h2>
</div>
<div class="mark" style="top:634px" data-at="2.3"><p class="num-s">28,902</p><p class="cap paper">2023년 · CVE 프로그램</p></div>
<div class="mark" style="top:463px" data-at="4.5"><p class="num-s">40,009</p><p class="cap paper">2024년 · CVE 프로그램</p></div>
<div class="mark" style="top:336px" data-at="6.7"><p class="num-s">48,185</p><p class="cap paper">2025년 · CVE 프로그램</p></div>
<div class="final" style="left:700px; width:1092px; top:400px" data-at="10.6"><p class="num">100,000+</p><p class="lead paper">2026년 7월 말까지 · VulnCheck 집계 · 이 눈금에는 담기지 않습니다</p></div>
<p class="source paper" data-at="1.0">출처: CVE 프로그램 연간 집계 · VulnCheck (2026.7) · NVD 기준으로는 7월 27일까지 45,207건</p>`
});

// ---------- 9. the finder ----------
SCENES.push({
  id: 'finder', enter: 'scan', enterDur: 1.3, pad: C_MAJ, bright: 900,
  k: [[1.0, 5.2], [6.6, 9.2]], cues: [[2.6, 'tick'], [4.2, 'tick'], [6.6, 'rise'], [8.6, 'hit']],
  frag: `
vec3 scene(vec2 uv){
  uv += uP * .02; vec3 c = INK; float hy = .34;
  if (uv.y > hy) c += STAR * stars(uv, 32.) * .25;
  c += ICE * .12 * exp(-abs(uv.y - hy) * 12.);
  if (uv.y < hy) {
    float z = 1. / (hy - uv.y); vec2 w = vec2(uv.x * z, z + uT * .12);
    vec2 g = w * vec2(2.4, 6.); vec2 id = floor(g); vec2 f = fract(g);
    float len = .3 + .6 * h21(id); float on = step(.22, h21(id + 3.1));
    float m = on * step(f.x, len) * step(.3, f.y) * step(f.y, .62);
    float fog = exp(-z * .08) * smoothstep(.8, 2.4, z);
    float zs = mix(.4, 24., uK[0] * uK[0]); float zs2 = mix(.4, 24., uK[1] * uK[1]);
    float beam = gauss(z - zs, .04 * zs + .05) * step(.001, uK[0]) * step(uK[0], .999) + gauss(z - zs2, .04 * zs2 + .05) * step(.001, uK[1]) * step(uK[1], .999);
    float lit = step(.975, h21(id + 9.7)) * step(z, zs) * step(.001, uK[0]) + step(.72, h21(id + 5.3)) * step(z, zs2) * step(.001, uK[1]);
    c += vec3(.30, .37, .42) * m * .22 * fog;
    c += ICE * beam * (.3 + m * 1.2) * fog;
    c += HOT * m * sat(lit) * 1.5 * fog * (.8 + .2 * sin(uT * 3. + id.x));
  }
  return c;
}`,
  html: `
<div class="head">
<p class="eyebrow" data-at="0.4">2막 · 장면 3 — 기계가 찾는 결함</p>
<h2 class="title" data-at="0.6">기계가 찾아낸 오래된 결함</h2>
<p class="lead" data-at="0.9">2026년 4월 Anthropic 발표 — 주요 운영체제와 브라우저 전부에서 제로데이 수천 건</p>
</div>
<div class="tiles">
<div class="stat rule" data-at="2.6"><div class="stat-n"><p class="num ice" data-count="0,27,1.2">27</p><p class="unit-l ice">년</p></div><p class="cap">보안으로 이름난 OpenBSD에서 찾은 결함의 나이</p></div>
<div class="stat rule" data-at="4.2"><div class="stat-n"><p class="num ice" data-count="0,16,1.2">16</p><p class="unit-l ice">년</p></div><p class="cap">FFmpeg에서 찾은 결함의 나이</p></div>
<div class="stat rule" data-at="8.6"><div class="stat-n"><p class="num ice" data-count="0,10000,1.6" data-suf="+">10,000+</p></div><p class="cap">약 50개 파트너와 함께 찾은 고위험·치명 등급 취약점</p></div>
</div>
<p class="source" data-at="1.0">출처: Anthropic, Claude Mythos Preview · Project Glasswing 발표와 후속 갱신 (2026.4–5)</p>`
});

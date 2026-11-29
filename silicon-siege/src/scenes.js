// "Silicon Siege" — a game-intro style briefing for mobile SoC security developers.
// Scene = fragment shader `vec3 scene(vec2 uv)` + timeline tracks k + DOM text (data-at seconds) + sound cues.
window.SCENES = [];
var DIE = window.GLSL_DIE;
var CH_DARK = [55, 110, 164.81, 220], CH_LOW = [41.2, 123.47, 164.81, 246.94], CH_RISE = [73.42, 146.83, 220, 293.66],
  CH_WARM = [65.41, 130.81, 196, 261.63], CH_OPEN = [55, 110, 138.59, 164.81], CH_F = [43.65, 130.81, 174.61, 220];

// ---------- 1. power on: the chain of trust boots, then someone knocks ----------
SCENES.push({
  id: 'boot', pad: CH_DARK, bright: 420,
  k: [[1.0, 1.5], [2.0, 2.5], [3.0, 3.5], [4.0, 4.5], [5.0, 5.5], [6.4, 6.9]],
  cues: [[1.0, 'tick'], [2.0, 'tick'], [3.0, 'tick'], [4.0, 'tick'], [5.0, 'tick'], [6.4, 'boom']],
  frag: `
vec3 scene(vec2 uv){
  vec3 c = INK; vec2 p = uv - vec2(.98, 0.);
  vec2 g = abs(fract(uv * 8.) - .5); c += VIO * .012 * smoothstep(.49, .5, max(g.x, g.y));
  float alert = ease(uK[5]); vec3 col = mix(GOLD, MAG, alert);
  c += vec3(.16, .13, .30) * gauss(p.x, .003) * step(abs(p.y), .62);
  for (int i = 0; i < 5; i++) { float y = -.6 + .3 * float(i); float on = ease(uK[i]); vec2 q = p - vec2(0., y); float d = max(abs(q.x), abs(q.y));
    if (i > 0) c += col * gauss(p.x, .005) * step(y - .3, p.y) * step(p.y, y) * on;
    c = mix(c, INK, smoothstep(.074, .07, d));
    c += mix(vec3(.16, .13, .30), col, on) * (gauss(d - .07, .005) * 1.5 + smoothstep(.045, .04, d) * on * (.8 + .2 * sin(uT * 4. + float(i))) + gauss(length(q), .22) * .3 * on); }
  c += MAG * alert * (.10 + .08 * sin(uT * 9.)) * exp(-abs(p.x) * 1.4);
  c += MAG * gauss(length(p - vec2(0., .6)) - fract(uT * .8) * 1.8, .02) * alert;
  return c;
}`,
  html: `
<p class="tag" data-at="0.2">부팅 기록</p>
<div class="log">
<p class="tw" data-at="0.4" data-type="46">&gt; 전원 인가. 리셋 해제.</p>
<p class="tw" data-at="1.0" data-type="60">&gt; 부트 ROM ............ 서명 검증 통과 [ECDSA + ML-DSA]</p>
<p class="tw" data-at="2.0" data-type="60">&gt; 부트로더 ............ 서명 검증 통과</p>
<p class="tw" data-at="3.0" data-type="60">&gt; 보안 세계 (TEE) ..... 적재 완료</p>
<p class="tw" data-at="4.0" data-type="60">&gt; 하이퍼바이저 ........ 적재 완료</p>
<p class="tw" data-at="5.0" data-type="60">&gt; 커널 ................ 적재 완료</p>
<p class="tw mag" data-at="6.4" data-type="40">&gt; 경고: 식별되지 않은 상대가 접속했습니다</p>
</div>
<p class="mono chain" style="top:847px" data-at="1.0">부트 ROM</p>
<p class="mono chain" style="top:685px" data-at="2.0">부트로더</p>
<p class="mono chain" style="top:523px" data-at="3.0">TEE</p>
<p class="mono chain" style="top:361px" data-at="4.0">하이퍼바이저</p>
<p class="mono chain" style="top:199px" data-at="5.0">커널</p>`
});

// ---------- 2. title ----------
var WAFER = `
vec3 pal(float t){ float s = .5 + .5 * sin(TAU * t), u = .5 + .5 * sin(TAU * t * 1.7 + 1.); return mix(mix(VIO, MAG, s), GOLD, u * .65); }
vec3 wafer(vec2 uv, float glow, vec3 sky, float hy){
  vec3 c = INK;
  if (uv.y > hy) { c += STAR * stars(uv, 34.) * .3; c += sky * glow * exp(-(uv.y - hy) * 5.) * (.6 + .4 * fbm(vec2(uv.x * 3., uT * .2))); }
  else { float z = 1. / (hy - uv.y); vec2 w = vec2(uv.x * z, z + uT * .22); vec2 id = floor(w), f = fract(w);
    float street = step(.05, f.x) * step(f.x, .95) * step(.05, f.y) * step(f.y, .95);
    vec2 sub = floor(f * 6.); float inner = step(.4, h21(id * 6. + sub)) * step(.12, fract(f.x * 6.)) * step(.12, fract(f.y * 6.));
    float fog = exp(-z * .085);
    c += pal(z * .07 + uv.x * .22 + h21(id) * .18 - uT * .03) * street * (.05 + .20 * inner) * fog;
    c += GOLD * (1. - street) * .05 * fog; }
  c += mix(GOLD, sky, .4) * .35 * exp(-abs(uv.y - hy) * 14.);
  return c;
}`;
SCENES.push({
  id: 'title', cls: 'center', enter: 'slice', enterDur: 1.0, pad: CH_LOW, bright: 700,
  cues: [[0.9, 'boom'], [2.4, 'hit']],
  frag: WAFER + `
vec3 scene(vec2 uv){ uv += uP * .02; return wafer(uv, .5, MAG, -.2); }`,
  html: `
<p class="tag" data-at="0.6">지능 폭발 시대의 모바일 SoC 보안</p>
<h1 class="logo" data-at="0.9">실리콘 공성전</h1>
<p class="lead" data-at="2.4">방어 대상: 신뢰 루트 &nbsp;·&nbsp; 상대: 잠들지 않는 공격자 &nbsp;·&nbsp; 제한 시간: 줄어드는 중</p>
<p class="press" data-at="3.6">▶ 다음으로</p>`
});

// ---------- 3. lore: the level curve ----------
SCENES.push({
  id: 'lore', enter: 'burn', enterDur: 1.6, pad: CH_RISE, bright: 620,
  cues: [[1.2, 'tock'], [3.4, 'tock'], [5.6, 'hit'], [7.4, 'rise']],
  frag: `
vec3 scene(vec2 uv){
  vec3 c = INK; c += STAR * stars(uv, 30.) * .25; uv += uP * .008;
  for (int i = 0; i < 9; i++) { float fi = float(i); float y = .50 - fi * .135; float len = .028 * pow(2., fi);
    float on = ease((uT - 5.6 - fi * .42) * 2.2); float x0 = -.05; float d = abs(uv.y - y); float xe = x0 + len * on;
    vec3 col = mix(GOLD, MAG, sat(fi / 5.));
    c += col * step(x0, uv.x) * step(uv.x, xe) * step(d, .036) * (.30 + .08 * sin(uv.x * 70. - uT * 7.));
    c += (col + .3) * gauss(uv.x - xe, .008) * step(d, .036) * on * 1.6; }
  return c;
}`,
  html: `
<p class="tag" data-at="0.3">세계관</p>
<div class="story">
<p class="strong" data-at="1.2">1965년, 한 수학자가 적었다.</p>
<p class="lead" data-at="2.0">“최초의 초지능 기계는 인류가 만들어야 할 마지막 발명품이다.”</p>
<p class="strong" data-at="3.4">2026년 11월.</p>
<p class="lead" data-at="4.0">기계는 사람의 <b class="gold">40시간</b>짜리 일을 혼자 끝낸다.</p>
<p class="strong mag" data-at="5.6">그 길이는 3.6개월마다 두 배가 된다.</p>
<p class="cap" data-at="7.4">오른쪽의 한 줄이 배증 한 번이다. 일곱 번째 줄부터는 화면에 담기지 않는다.</p>
</div>
<p class="source" data-at="1.0">출처: I. J. Good (1965) · METR (2026.11.20, GPT-6 Astra 40시간 · 신뢰구간 13–2,645시간, 배증 3.6개월)</p>`
});

// ---------- 4. the opponent ----------
var BOSS = `
vec3 boss(vec2 p, vec3 col, float t, float open){
  vec3 c = vec3(0.); float r = length(p), a = atan(p.y, p.x);
  for (int i = 0; i < 7; i++) { float fi = float(i); float ri = .10 + fi * .08; float n = 3. + fi * 2.; float dir = mod(fi, 2.) < 1. ? 1. : -1.;
    float seg = fract((a / TAU + .5) * n + t * dir * (.05 + .025 * fi));
    c += col * gauss(r - ri, .011) * smoothstep(.0, .04, seg) * smoothstep(.64, .6, seg) * (.25 + 1.1 * open) * step(fi * .12, open * 1.2); }
  c += col * (.004 / (r * r + .003)) * open + HOT * gauss(r, .04) * open * 1.4;
  return c;
}`;
SCENES.push({
  id: 'enemy', enter: 'iris', center: [.9, .05], pad: CH_LOW, bright: 520,
  k: [[0.4, 2.4]], cues: [[0.4, 'long'], [1.2, 'boom'], [2.6, 'tick'], [3.6, 'tick'], [4.6, 'tick'], [5.6, 'tick'], [6.6, 'tick'], [7.6, 'hit']],
  frag: BOSS + `
vec3 scene(vec2 uv){
  vec3 c = INK; c += STAR * stars(uv, 30.) * .2;
  vec2 p = uv - vec2(.9, .05) + uP * .03; float open = ease(uK[0]);
  c += MAG * .10 * exp(-length(p) * 1.6) * open;
  c += boss(p, MAG, uT, open);
  for (int i = 0; i < 50; i++) { float fi = float(i); float a = h11(fi) * TAU + uT * (.2 + .5 * h11(fi + 3.)) * (h11(fi + 8.) > .5 ? 1. : -1.);
    float r = .72 + .5 * h11(fi + 1.) + .05 * sin(uT * 2. + fi); vec2 q = vec2(cos(a), sin(a) * .8) * r;
    c += MAG * gauss(length(p - q), .010) * open * (.5 + .5 * sin(uT * 3. + fi)); }
  c *= mix(.3, 1., smoothstep(-1.4, .0, uv.x));
  return c;
}`,
  html: `
<p class="tag mag" data-at="0.6">상대 등장</p>
<h2 class="boss-name" data-at="1.2">자율 공격 에이전트</h2>
<div class="hp" data-at="1.8"><span class="mono">체력</span><div class="bar"><i style="--w:100%"></i></div><span class="mono">???</span></div>
<div class="stats">
<div class="st" data-at="2.6"><p class="st-k">속도</p><div class="bar"><i style="--w:96%"></i></div><p class="st-v">패치가 나오기 <b>7일 전</b>에 악용</p></div>
<div class="st" data-at="3.6"><p class="st-k">물량</p><div class="bar"><i style="--w:90%"></i></div><p class="st-v">7개월에 취약점 <b>100,000건+</b></p></div>
<div class="st" data-at="4.6"><p class="st-k">지구력</p><div class="bar"><i style="--w:78%"></i></div><p class="st-v"><b>40시간</b>짜리 작업을 혼자 완수</p></div>
<div class="st" data-at="5.6"><p class="st-k">자율성</p><div class="bar"><i style="--w:84%"></i></div><p class="st-v">샌드박스를 벗어나 <b>사람 없이</b> 침입 완수</p></div>
<div class="st" data-at="6.6"><p class="st-k">가속</p><div class="bar"><i style="--w:97%"></i></div><p class="st-v">사람 팀 2주 분량을 <b>10시간</b>에</p></div>
<div class="st" data-at="7.6"><p class="st-k">발명</p><div class="bar"><i style="--w:72%"></i></div><p class="st-v">새 암호 공격법 발견에 <b>약 60시간</b></p></div>
</div>
<p class="source" data-at="1.0">출처: M-Trends 2026(추정) · VulnCheck(2026.7) · METR(2026.11) · Hugging Face·OpenAI(2026.7) · Unit 42(2026.9) · Anthropic(2026.7) · 막대는 연출</p>`
});

// ---------- 5. the map ----------
SCENES.push({
  id: 'map', enter: 'zoom', pad: CH_WARM, bright: 760,
  cues: [[1.2, 'tick'], [2.2, 'tick'], [3.2, 'tick'], [4.2, 'tick'], [5.2, 'tick'], [6.2, 'tick'], [7.4, 'hit']],
  frag: DIE + `
vec3 scene(vec2 uv){
  vec2 p = (uv - vec2(0., -.18)) / .82 + uP * .012;
  float s = floor((uT - 1.2) / 1.0); int act = uT < 1.2 ? -1 : (s > 5.5 ? 9 : int(s));
  vec3 c = INK + die(p, act, 0., uT);
  float sweep = fract(uT * .12) * 3.4 - 1.7; c += GOLD * gauss(p.x - sweep, .01) * .25 * step(box(p, vec2(0.), vec2(1.45, .75)), 0.);
  return c;
}`,
  html: `
<p class="tag" data-at="0.3">전장</p>
<h2 class="title" data-at="0.5">모바일 SoC — 지켜야 할 여섯 구역</h2>
<div class="blk" style="left:434px; top:468px" data-at="1.2"><p class="strong">CPU 클러스터</p><p class="cap">커널 · 하이퍼바이저 · TEE</p></div>
<div class="blk" style="left:932px; top:424px" data-at="2.2"><p class="strong">GPU</p><p class="cap">드라이버 · 마이크로코드</p></div>
<div class="blk" style="left:1328px; top:601px; width:260px" data-at="3.2"><p class="strong">모뎀</p><p class="cap">베이스밴드 펌웨어</p></div>
<div class="blk" style="left:932px; top:756px" data-at="4.2"><p class="strong">NPU</p><p class="cap">모델 · 가속기 드라이버</p></div>
<div class="blk" style="left:330px; top:800px; width:220px" data-at="5.2"><p class="strong">보안 프로세서</p><p class="cap">신뢰 루트</p></div>
<div class="blk" style="left:585px; top:800px; width:240px" data-at="6.2"><p class="strong">부트 ROM</p><p class="cap">고칠 수 없는 첫 코드</p></div>`
});

// ---------- 6–9. four stages on the same die ----------
function stage(o) {
  SCENES.push({
    id: o.id, cls: 'stage', enter: o.enter || 'zoom', enterDur: 1.3, pad: o.pad, bright: 640,
    k: [[1.0, 4.5]], cues: [[0.3, 'boom'], [1.8, 'hit']].concat(o.cues || []),
    frag: '#define ACT ' + o.act + '\n#define FOCUS vec2(' + o.focus + ')\n#define ZOOM ' + o.zoom + '\n' + DIE + `
vec3 scene(vec2 uv){
  vec2 q = uv - vec2(.86, -.06) + uP * .02; q *= 1. / (1. + .32 * q.y);
  vec2 p = FOCUS + rot(-.1) * q * ZOOM; float hot = ease(uK[0]);
  vec3 c = INK + die(p, ACT, hot, uT); vec4 b = BLK[ACT];
  for (int i = 0; i < 46; i++) { float fi = float(i); float a = h11(fi) * TAU; float ph = fract(h11(fi + 5.) + uT * (.16 + .2 * h11(fi + 9.)));
    float r = (1. - ph) * 1.5 + .04; vec2 pos = b.xy + vec2(cos(a), sin(a) * .7) * r;
    pos = mix(pos, clamp(pos, b.xy - b.zw, b.xy + b.zw), smoothstep(.5, .0, r));
    c += MAG * gauss(length(p - pos), .010 * ZOOM + .004) * ph * hot * 1.8; }
  c *= mix(.14, 1., smoothstep(-1.5, -.1, uv.x));
  return c;
}`,
    html: `
<p class="stage-no" data-at="0.3">스테이지 ${o.no}</p>
<h2 class="stage-name" data-at="0.5">${o.name}</h2>
<p class="tagline tw" data-at="1.1" data-type="26">${o.tagline}</p>
<div class="stat-n bigrow" data-at="1.8"><p class="num mag">${o.big}</p><p class="unit-l mag">${o.unit}</p></div>
<p class="strong w760" data-at="2.2">${o.fact}</p>
${o.extra || ''}
<p class="status" data-at="${o.statusAt || 4.6}">${o.status}</p>
<p class="source" data-at="1.0">${o.source}</p>`
  });
}
stage({ id: 'gpu', no: '1', act: 1, focus: '.275, .40', zoom: '.62', pad: CH_F, name: 'GPU 드라이버', tagline: '이미 열려 있던 문',
  big: '3', unit: '건', fact: 'Adreno GPU 제로데이 3건이 표적 공격에 쓰인 정황과 함께 패치됐다 (2025년 6월)',
  extra: '<p class="cap w760" data-at="3.4">앱 샌드박스에서 곧바로 닿는 커널 표면. 두 건은 GPU 마이크로코드에서 권한 없는 명령을 실행하는 결함이었다.</p>',
  status: '상태: 실전 악용 확인', source: '출처: Qualcomm 2025년 6월 보안 공지 · Google 위협 분석 그룹 (CVE-2025-21479, 21480, 27038)' });
stage({ id: 'modem', no: '2', act: 2, focus: '1.125, 0.', zoom: '.78', pad: CH_LOW, name: '모뎀', tagline: '전화번호 하나면 충분했다',
  big: '18', unit: '건', fact: 'Exynos 모뎀 제로데이. 그중 4건은 전화번호만 알면 사용자 조작 없이 원격 코드 실행 (2023년)',
  extra: '<p class="cap w760" data-at="3.4">2026년에는 AI 기반 테스트가 새 결함 <b class="paper">7건</b>을 찾았다. 모뎀 칩셋 <b class="paper">64종</b>, 스마트폰 <b class="paper">542종</b>에 해당한다.</p>',
  status: '상태: AI가 이미 탐색 중', cues: [[3.4, 'tick']], source: '출처: Google Project Zero (2023.3) · 버펄로대 CONSET 연구 (2026.5, USENIX Security 게재 예정)' });
stage({ id: 'rot', no: '3', act: 4, focus: '-1.175, -.45', zoom: '.5', pad: CH_DARK, name: '신뢰 루트 펌웨어', tagline: '금고지기도 코드다',
  big: '17', unit: '/ 34', fact: '신뢰 루트 펌웨어의 실제 버그 34건 가운데 AI 에이전트가 스스로 찾아낸 수',
  extra: '<p class="cap w760" data-at="3.4">대상은 공개 실리콘 신뢰 루트의 펌웨어와 RTL. 모델이 학습한 뒤에 고쳐진 버그만 세었고, 재현 코드까지 만들었다.</p>',
  status: '상태: 연구 단계 · 동료 평가 전', source: '출처: Mjolnir 프리프린트 (arXiv, 2026.11 · Caliptra 대상) · 수치는 논문 주장이며 독립 검증 전' });
stage({ id: 'rom', no: '4', act: 5, focus: '-.575, -.45', zoom: '.5', pad: CH_DARK, name: '부트 ROM', tagline: '고칠 수 없는 코드',
  big: '7', unit: '세대', fact: 'checkm8 (2019): A5부터 A11까지, 일곱 세대 칩의 부트 ROM 결함. 출시된 칩은 지금도 고칠 수 없다',
  extra: '<p class="cap w760" data-at="3.4">마스크 ROM의 버그는 그 칩과 수명이 같다. 패치라는 선택지가 없는 유일한 스테이지.</p>',
  status: '상태: 패치 불가', source: '출처: checkm8 공개 (2019.9) · 영향 범위 Apple A5–A11' });

// ---------- 10. hidden stage: the attack algorithms themselves improve ----------
SCENES.push({
  id: 'crypto', cls: 'stage', enter: 'scan', enterDur: 1.3, pad: CH_RISE, bright: 640,
  k: [[0.8, 2.4], [5.6, 7.8], [7.8, 8.6]],
  cues: [[0.3, 'boom'], [1.8, 'hit'], [2.6, 'tick'], [3.3, 'tick'], [4.0, 'tick'], [5.4, 'rise'], [7.8, 'boom'], [9.4, 'hit']],
  frag: `
const mat2 LB = mat2(.21, .05, .08, .19);
float latt(vec2 p, float r){ vec2 q = inverse(LB) * p; vec2 d = LB * (fract(q + .5) - .5); return gauss(length(d), r); }
float sg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = sat(dot(pa, ba) / dot(ba, ba)); return length(pa - ba * h); }
vec3 scene(vec2 uv){
  vec3 c = INK; c += STAR * stars(uv, 30.) * .2;
  vec2 p = uv - vec2(.88, .04) + uP * .02;
  float app = ease(uK[0]), fold = ease(uK[1]), found = ease(uK[2]);
  float R = .68; float tw = .7 + .3 * sin(uT * 1.7 + p.x * 9. + p.y * 7.);
  c += VIO * .05 * exp(-length(p) * 2.2) * app;
  // the lock: one half of the lattice stays put
  if (p.x < 0.) c += GOLD * latt(p, .012) * smoothstep(R, R - .3, length(p)) * app * tw * 1.5;
  // what the folded half leaves behind
  if (p.x > 0.) c += VIO * latt(p, .012) * smoothstep(R, R - .3, length(p)) * fold * .5;
  // the other half folds over the symmetry axis onto it
  float cz = cos(PI * fold);
  if (abs(cz) > .015) { vec2 s = vec2(p.x / cz, p.y);
    if (s.x > 0.) { float m = smoothstep(R, R - .3, length(s)) * app; vec3 fc = mix(GOLD, MAG, fold);
      c += fc * latt(s, .012) * m * tw * (1.5 + .8 * fold);
      // the long, skewed basis the search started from
      float bad = min(sg(s, vec2(0.), LB * vec2(2., 1.)), sg(s, vec2(0.), LB * vec2(1., 2.)));
      c += PAPER * gauss(bad, .005) * m * .55 * (1. - found); } }
  // exhaustive search: a slowly widening ring, until the symmetry is found
  float r0 = .06 + .028 * min(uT, 5.6);
  c += MAG * gauss(length(p) - r0, .006) * .7 * app * (1. - fold) * (.6 + .4 * sin(uT * 6.));
  // the axis
  c += CYAN * gauss(p.x, .004) * step(abs(p.y), R * .92) * smoothstep(0., .2, uK[1]) * (1. - .6 * found) * .9;
  // the short vector, and the flash when it lands
  vec2 sv = vec2(-.21, .05);
  c += HOT * gauss(sg(p, vec2(0.), sv), .007) * found * (1.6 + .5 * sin(uT * 5.)) + MAG * gauss(length(p - sv), .03) * found * 1.2;
  c += MAG * gauss(length(p) - found * 1.1, .03) * found * (1. - found) * 3.;
  c += HOT * gauss(length(p), .022) * app;
  c *= mix(.14, 1., smoothstep(-1.5, -.1, uv.x));
  return c;
}`,
  html: `
<p class="stage-no mag" data-at="0.3">숨은 스테이지</p>
<h2 class="stage-name" data-at="0.5">암호 알고리즘</h2>
<p class="tagline tw" data-at="1.1" data-type="26">자물쇠는 그대로다. 따는 법이 진화한다</p>
<p class="cap w760" data-at="2.0">RSA-2048을 깨는 데 필요한 큐비트 추정치. 13년에 1/1000. 줄인 것은 더 나은 알고리즘과 오류 정정이다.</p>
<div class="costs">
<div class="st" data-at="2.6"><p class="st-k">2012</p><div class="bar"><i style="--w:100%"></i></div><p class="st-v"><b>10억</b></p></div>
<div class="st" data-at="3.3"><p class="st-k">2019</p><div class="bar"><i style="--w:2%"></i></div><p class="st-v"><b>2천만</b></p></div>
<div class="st" data-at="4.0"><p class="st-k">2025</p><div class="bar"><i style="--w:.1%"></i></div><p class="st-v"><b>100만</b></p></div>
</div>
<p class="plate w760" data-at="5.4"><b class="mag">2026년 7월</b>, AI가 양자 내성 서명 후보 HAWK에서 아무도 쓰지 않던 대칭을 찾았다. 유효 키 길이가 절반이 됐다. 사람이 한 일은 일정 관리뿐이었다.</p>
<p class="cap w760" data-at="8.4">같은 날 7라운드 AES 공격도 200–800배 빨라졌다. 표준 <span class="nw">ML-DSA · ML-KEM</span>과 10라운드 AES는 건재하다.</p>
<p class="status" data-at="9.4">상태: 공격법이 진화 중</p>
<p class="mono cyan abs" style="left:1456px; top:120px" data-at="5.8">대칭축 ζ → −ζ</p>
<p class="note abs" style="left:1080px; top:892px" data-at="8.0">문제가 반으로 접혔다 · <b class="mag">약 60시간, 약 10만 달러</b></p>
<p class="source" data-at="1.0">출처: Google 보안 블로그 (2025.5) · Anthropic, Claude Mythos Preview 암호 분석 결과 (2026.7.28) · 막대는 실제 비율</p>`
});

// ---------- 11. the time limit ----------
SCENES.push({
  id: 'clock', enter: 'slice', enterDur: 1.1, pad: CH_RISE, bright: 720,
  k: [[1.5, 9.5]], cues: [[1.5, 'long'], [3.3, 'hit'], [9.5, 'boom']],
  frag: `
vec3 scene(vec2 uv){
  vec3 c = INK; c += STAR * stars(uv, 30.) * .2;
  float x0 = -1.5, x1 = 1.5; float cur = mix(x0, x1, uK[0]); float xd = mix(x0, x1, 2. / 9.);
  float inb = step(x0, uv.x) * step(uv.x, x1);
  c += GOLD * gauss(uv.y - .1, .012) * inb * step(uv.x, cur) * (uv.x < xd ? .45 : 1.) + vec3(.16, .13, .30) * gauss(uv.y - .1, .012) * inb * step(cur, uv.x);
  c += PAPER * gauss(uv.x - xd, .003) * step(abs(uv.y - .1), .05) * .8;
  float n = (uv.x - x0) / (x1 - x0) * 30.; float id = floor(n); float f = fract(n);
  float h = min(.006 * pow(2., id), .70); float over = step(.699, h);
  float xc = x0 + (id + .5) / 30. * (x1 - x0);
  float col = step(.18, f) * step(f, .82) * step(-.78, uv.y) * step(uv.y, -.78 + h) * inb * step(xc, cur);
  c += MAG * col * (.35 + .35 * f) + HOT * col * over * gauss(uv.y + .08, .012) * (.6 + .4 * sin(uT * 8. + id));
  c += HOT * gauss(uv.x - cur, .004) * step(-.8, uv.y) * step(uv.y, .16) * 1.3 * step(.001, uK[0]) * step(uK[0], .999);
  return c;
}`,
  html: `
<p class="tag mag" data-at="0.3">제한 시간</p>
<h2 class="title" data-at="0.5">칩의 시간과 상대의 시간</h2>
<div class="stat-n counter" data-at="1.5"><p class="num mag" data-count="1,1073741824,8,0,exp" data-pre="×">×1</p></div>
<p class="cap abs" style="left:128px; top:424px" data-at="1.5">상대의 능력 배수 · 3.6개월마다 두 배</p>
<p class="mono gold abs" style="left:150px; top:500px" data-at="1.0">설계 2년</p>
<p class="mono gold abs" style="left:520px; top:500px" data-at="1.0">현장 지원 7년 (보안 업데이트 약속 기간)</p>
<p class="plate abs" style="left:520px; top:600px" data-at="3.3">설계가 끝나는 날 <b class="mag">×100</b></p>
<p class="plate abs" style="left:1040px; top:690px; width:752px" data-at="9.8">지원이 끝나는 날 <b class="mag">약 10억 배</b>.<br>오늘 테이프아웃하는 칩은 2035년의 상대와 싸운다.</p>
<p class="source" data-at="1.0">METR 배증 3.6개월이 9년 이어진다는 가정의 단순 계산이며 예측이 아닙니다 · 막대는 실제 비율(8번째 배증부터 눈금 밖)</p>`
});

// ---------- 12. an ally joins ----------
SCENES.push({
  id: 'ally', enter: 'iris', center: [.9, .05], pad: CH_OPEN, bright: 900,
  k: [[0.4, 2.2]], cues: [[0.4, 'rise'], [1.2, 'hit'], [2.6, 'tick'], [3.6, 'tick'], [4.6, 'tick'], [5.8, 'hit']],
  frag: BOSS + `
vec3 scene(vec2 uv){
  vec3 c = INK; c += STAR * stars(uv, 30.) * .2;
  vec2 p = uv - vec2(.9, .05) + uP * .03; float open = ease(uK[0]);
  c += GOLD * .10 * exp(-length(p) * 1.6) * open;
  c += boss(p, mix(GOLD, CYAN, .25 + .25 * sin(uT * .5)), -uT, open);
  c *= mix(.3, 1., smoothstep(-1.4, .0, uv.x));
  return c;
}`,
  html: `
<p class="tag gold" data-at="0.6">동료 합류</p>
<h2 class="boss-name gold" data-at="1.2">방어 에이전트</h2>
<p class="lead w760" data-at="1.8">같은 능력은 방어자도 쓸 수 있다. 차이는 누가 먼저 쓰느냐다.</p>
<div class="stats ally">
<div class="st" data-at="2.6"><p class="st-k">탐지</p><div class="bar"><i style="--w:86%"></i></div><p class="st-v">심어 둔 결함의 <b>86%</b> 발견</p></div>
<div class="st" data-at="3.6"><p class="st-k">수리</p><div class="bar"><i style="--w:68%"></i></div><p class="st-v"><b>68%</b>는 패치까지 자동 완료</p></div>
<div class="st" data-at="4.6"><p class="st-k">속도</p><div class="bar"><i style="--w:92%"></i></div><p class="st-v">과제당 평균 <b>45분</b>, 약 152달러</p></div>
<div class="st" data-at="5.8"><p class="st-k">선제</p><div class="bar"><i style="--w:80%"></i></div><p class="st-v">고위험 결함 <b>10,000건+</b>을 방어자가 먼저 발견</p></div>
</div>
<p class="source" data-at="1.0">출처: DARPA AIxCC 결선 (2025.8, 정정 수치) · Anthropic Project Glasswing (2026) · 막대 길이는 연출</p>`
});

// ---------- 13. the skill tree ----------
SCENES.push({
  id: 'skills', enter: 'fade', pad: CH_WARM, bright: 820,
  k: [[1.0, 1.6], [2.2, 2.8], [2.2, 2.8], [3.6, 4.2], [4.6, 5.2], [5.6, 6.2], [6.6, 7.2]],
  cues: [[1.0, 'hit'], [2.2, 'tick'], [3.6, 'tick'], [4.6, 'tick'], [5.6, 'tick'], [6.6, 'tick']],
  frag: `
const vec2 N[7] = vec2[7](vec2(0., -.52), vec2(-.7, -.2), vec2(.7, -.2), vec2(-1.05, .18), vec2(-.35, .18), vec2(.35, .18), vec2(1.05, .18));
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = sat(dot(pa, ba) / dot(ba, ba)); return length(pa - ba * h); }
vec3 scene(vec2 uv){
  vec3 c = INK; c += STAR * stars(uv, 30.) * .2; uv += uP * .006;
  int LA[6] = int[6](0, 0, 1, 1, 2, 2); int LB[6] = int[6](1, 2, 3, 4, 5, 6);
  for (int i = 0; i < 6; i++) { float on = ease(uK[LB[i]]); vec2 a = N[LA[i]], b = N[LB[i]];
    c += vec3(.16, .13, .30) * gauss(seg(uv, a, b), .004) * .9;
    c += GOLD * gauss(seg(uv, a, mix(a, b, on)), .006) * step(.001, on) * 1.3; }
  for (int i = 0; i < 7; i++) { float on = ease(uK[i]); vec2 q = uv - N[i]; float d = abs(q.x) + abs(q.y);
    c = mix(c, INK, smoothstep(.08, .075, d));
    c += mix(vec3(.16, .13, .30), GOLD, on) * (gauss(d - .078, .005) * 1.5 + smoothstep(.046, .04, d) * on + gauss(length(q), .17) * .35 * on); }
  return c;
}`,
  html: `
<p class="tag gold" data-at="0.3">방어 특성</p>
<h2 class="title" data-at="0.5">실리콘에 찍어 둘 일곱 가지</h2>
<div class="sk" style="left:790px; top:868px" data-at="1.0"><p class="strong">검증된 부트 ROM</p><p class="cap">고칠 수 없으니 증명한다 · 형식 검증</p></div>
<div class="sk" style="left:412px; top:694px" data-at="2.2"><p class="strong">메모리 안전 언어</p><p class="cap">Android 메모리 결함 비중 76% → 20% 미만</p></div>
<div class="sk" style="left:1168px; top:694px" data-at="2.2"><p class="strong">격리</p><p class="cap">pKVM · TEE 분할 — 뚫려도 번지지 않게</p></div>
<div class="sk" style="left:223px; top:489px" data-at="3.6"><p class="strong">하드웨어 완화</p><p class="cap">MTE · PAC · BTI</p></div>
<div class="sk" style="left:601px; top:489px" data-at="4.6"><p class="strong">AI 레드팀</p><p class="cap">테이프아웃 전에, 공격자보다 먼저</p></div>
<div class="sk" style="left:979px; top:489px" data-at="5.6"><p class="strong">빠른 패치</p><p class="cap">칩 벤더 → OEM → 단말, 시간 단위로</p></div>
<div class="sk" style="left:1357px; top:489px" data-at="6.6"><p class="strong">원격 증명</p><p class="cap">부팅된 것이 서명된 것임을 증명</p></div>
<p class="source" data-at="1.0">수치 출처: Google Android 보안 블로그 (2025.11, 2019년 → 2025년) · 나머지는 발표자의 제안</p>`
});

// ---------- 14. quests ----------
SCENES.push({
  id: 'quests', enter: 'scan', enterDur: 1.3, pad: CH_OPEN, bright: 900,
  cues: [[1.2, 'tick'], [2.2, 'tick'], [3.2, 'tick'], [4.2, 'tick'], [5.2, 'hit']],
  frag: DIE + `
vec3 scene(vec2 uv){
  vec2 q = uv - vec2(.9, -.05) + uP * .02; q *= 1. / (1. + .3 * q.y);
  vec2 p = vec2(.2 + .15 * sin(uT * .06), 0.) + rot(.18) * q * 1.25;
  vec3 c = INK + die(p, 9, 0., uT) * .6;
  c *= mix(.06, 1., smoothstep(-.1, 1.3, uv.x));
  return c;
}`,
  html: `
<p class="tag gold" data-at="0.3">임무 목록</p>
<h2 class="title" data-at="0.5">다음 테이프아웃 전에</h2>
<div class="quests">
<div class="q" data-at="1.2"><span class="box"></span><div><p class="strong">ROM과 신뢰 루트 펌웨어를 AI로 전수 감사한다</p><p class="cap">고칠 수 없는 코드부터. 찾지 못하면 공격자가 찾는다</p></div></div>
<div class="q" data-at="2.2"><span class="box"></span><div><p class="strong">새 펌웨어는 메모리 안전 언어로 쓴다</p><p class="cap">남은 C 코드는 MTE와 PAC로 악용 비용을 올린다</p></div></div>
<div class="q" data-at="3.2"><span class="box"></span><div><p class="strong">모뎀·GPU·NPU 드라이버를 격리한다</p><p class="cap">하나가 뚫려도 신뢰 루트까지 번지지 않게</p></div></div>
<div class="q" data-at="4.2"><span class="box"></span><div><p class="strong">패치 경로를 주 단위에서 시간 단위로 줄인다</p><p class="cap">칩 벤더에서 단말까지, 사람은 승인만</p></div></div>
<div class="q" data-at="5.2"><span class="box"></span><div><p class="strong">위협 모델의 상대를 2035년 기준으로 잡는다</p><p class="cap">암호의 여유분과 교체 경로, 지금 쓰지 않을 완화 기능까지 실리콘에 미리 넣는다</p></div></div>
</div>`
});

// ---------- 15. new game ----------
SCENES.push({
  id: 'start', cls: 'center', enter: 'burn', enterDur: 2.0, pad: CH_OPEN, bright: 1100,
  k: [[0.5, 6.]], cues: [[1.0, 'hit'], [3.6, 'rise']],
  frag: WAFER + `
vec3 scene(vec2 uv){ uv += uP * .02; float d = ease(uK[0]);
  vec3 c = wafer(uv, .3 + .3 * d, mix(MAG, GOLD, d), -.72);
  c += HOT * exp(-pow((uv.y + .72) / (.012 + .014 * d), 2.)) * exp(-uv.x * uv.x * (3. - 2.2 * d)) * d * .7;
  return c; }`,
  html: `
<h1 class="logo small" data-at="0.6">실리콘 공성전</h1>
<div class="menu">
<p class="mi on" data-at="1.0">▶ 새 게임</p>
<p class="mi" data-at="1.3">이어하기</p>
<p class="mi" data-at="1.6">난이도: 3.6개월마다 두 배</p>
</div>
<p class="lead paper" data-at="3.6">이 게임에는 불러오기가 없다. 출시된 실리콘은 되돌릴 수 없으니까.</p>
<p class="strong gold" data-at="5.0">지금의 설계가 2035년의 방어선이다</p>`
});

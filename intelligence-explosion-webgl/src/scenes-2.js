// Second half of Act II, Act III, epilogue.

// ---------- 10. the operator ----------
SCENES.push({
  id: 'operator', enter: 'fade', pad: E_MIN, bright: 700,
  k: [[1.6, 3.2], [4.6, 6.4], [7.8, 8.8], [10., 10.6]], cues: [[1.6, 'rise'], [3.2, 'tick'], [6.4, 'tick'], [8.8, 'tick'], [10.6, 'boom']],
  frag: `
vec3 scene(vec2 uv){
  vec3 c = INK; uv += uP * .008; c += STAR * stars(uv, 30.) * .22;
  float y0 = -.38, x0 = -1.35, dx = .54;
  float e0 = ease(uK[0]), e1 = ease(uK[1]), e2 = ease(uK[2]), e3 = ease(uK[3]);
  float s = 1.6 * e0 + 2. * e1 + e2 + .4 * e3; float px = x0 + s * dx;
  float dl = abs(uv.y - y0); float inx = step(x0, uv.x) * step(uv.x, x0 + 5. * dx);
  c += vec3(.25, .3, .34) * gauss(dl, .003) * inx * .5;
  c += FIRE * gauss(dl, .006) * step(x0, uv.x) * step(uv.x, px) * 1.3;
  for (int i = 0; i < 6; i++) { vec2 n = vec2(x0 + float(i) * dx, y0); float d = length(uv - n); float lit = smoothstep(-.05, .05, s - float(i));
    vec3 col = mix(vec3(.10, .12, .14), FIRE, lit);
    c = mix(c, INK, smoothstep(.05, .046, d));
    c += col * (gauss(d - .05, .004) * 1.2 + smoothstep(.03, .026, d) * lit * 1.2 + gauss(d, .12) * .4 * lit); }
  vec2 hp = vec2(px, y0); c += HOT * (.0008 / (dot(uv - hp, uv - hp) + .0002)) * step(.001, uK[0]) * (1. - e3 * .6);
  float gs[3] = float[3](1.6, 3.6, 4.6); float ga[3] = float[3](e0 * (1. - e1), e1 * (1. - e2), e2 * (1. - e3));
  for (int i = 0; i < 3; i++) { float gx = x0 + gs[i] * dx + .06; float h = step(abs(uv.y - y0), .17);
    c += ICE * gauss(uv.x - gx, .004) * h * (.35 + 2.4 * ga[i]) + ICE * gauss(uv.x - gx, .05) * h * .35 * ga[i]; }
  return c;
}`,
  html: `
<div class="head">
<p class="eyebrow" data-at="0.4">2막 · 장면 4 — 기계가 실행하는 공격</p>
<h2 class="title" data-at="0.6">AI가 실행한 첫 첩보 작전</h2>
</div>
<div class="row" style="align-items:flex-end">
<div class="stat" style="width:760px" data-at="1.0"><p class="num fire">80–90%</p><p class="cap">2025년 9월 작전의 전술 작업 가운데 AI가 수행한 비율 (Anthropic 추정)</p></div>
<div class="stat rule grow" data-at="3.4"><div class="stat-n"><p class="num-m">30</p><p class="unit">곳 안팎</p></div><p class="cap">표적이 된 조직. 침투 성공은 소수</p></div>
<div class="stat rule grow" data-at="6.6"><div class="stat-n"><p class="num-m">4–6</p><p class="unit">회</p></div><p class="cap">작전 하나에 사람이 개입한 결정 지점</p></div>
</div>
<p class="gate" style="left:640px" data-at="3.2">사람 승인</p>
<p class="gate" style="left:1223px" data-at="6.4">사람 승인</p>
<p class="gate" style="left:1515px" data-at="8.8">사람 승인</p>
<p class="strong node" style="left:101px" data-at="1.4">정찰</p>
<p class="strong node" style="left:393px" data-at="2.2">취약점 탐색</p>
<p class="strong node" style="left:684px" data-at="4.8">익스플로잇</p>
<p class="strong node" style="left:976px" data-at="5.6">자격 증명 수집</p>
<p class="strong node" style="left:1267px" data-at="8.2">내부 이동</p>
<p class="strong node" style="left:1559px" data-at="10.2">데이터 유출</p>
<p class="source" data-at="1.0">출처: Anthropic 보고서 (2025.11, GTG-1002) · 독립 검증 자료가 부족하다는 반론이 있습니다</p>`
});

// ---------- 11. two breaches ----------
SCENES.push({
  id: 'breach', enter: 'slice', enterDur: 1.1, pad: D_MIN, bright: 620,
  k: [[2.2, 4.6]], cues: [[2.2, 'rise'], [4.4, 'boom'], [6.0, 'tick']],
  frag: `
float boxFrame(vec3 p, vec3 b, float e){
  p = abs(p) - b; vec3 q = abs(p + e) - e;
  return min(min(length(max(vec3(p.x, q.y, q.z), 0.)) + min(max(p.x, max(q.y, q.z)), 0.),
                 length(max(vec3(q.x, p.y, q.z), 0.)) + min(max(q.x, max(p.y, q.z)), 0.)),
                 length(max(vec3(q.x, q.y, p.z), 0.)) + min(max(q.x, max(q.y, p.z)), 0.));
}
vec2 path(float e){ return mix(vec2(0., -.1), vec2(1.15, 1.15), e) + vec2(.22 * sin(e * PI), 0.); }
vec3 scene(vec2 uv){
  vec3 c = INK; c += STAR * stars(uv, 30.) * .25;
  vec3 ro = vec3(0., 0., 3.6), rd = normalize(vec3(uv - vec2(0., -.1), -2.));
  mat2 R = rot(uT * .22 + uP.x * .4), R2 = rot(.5 + uP.y * .2);
  float t = 0., g = 0.;
  for (int i = 0; i < 44; i++) { vec3 p = ro + rd * t; p.yz *= R2; p.xz *= R; float d = boxFrame(p, vec3(.5), .008); g += .01 / (.004 + d * d * 70.); t += max(d * .8, .03); if (t > 7.) break; }
  float esc = ease(uK[0]);
  c += mix(ICE, FIRE, esc * .7) * g * .05;
  vec2 inside = vec2(0., -.1) + .13 * vec2(sin(uT * 3.1), cos(uT * 2.3) * .8);
  vec2 pp = mix(inside, path(esc), step(.001, uK[0]));
  c += HOT * (.0011 / (dot(uv - pp, uv - pp) + .0003));
  for (int i = 1; i < 12; i++) { float e2 = esc - float(i) * .025; if (e2 > 0. && esc < .999) { vec2 q = path(e2); c += FIRE * gauss(length(uv - q), .02) * (.6 - float(i) * .045); } }
  return c;
}`,
  html: `
<div class="head">
<p class="eyebrow" data-at="0.4">2막 · 장면 5 — 2026년의 침입</p>
<h2 class="title" data-at="0.6">2026년에 일어난 두 건의 침입</h2>
</div>
<div class="panel rule-fire" style="left:128px" data-at="1.2">
<p class="mono fire">2026년 7월 · Hugging Face</p>
<div class="stat-n"><p class="num-m fire" data-count="0,17600,2.4">17,600</p><p class="unit fire">건</p></div>
<p class="cap">침입 과정에서 재구성된 공격 행위의 수</p>
<p class="strong" data-at="4.6">공격자는 사람이 아니라<br>OpenAI의 시험용 모델이었습니다</p>
<p class="cap" data-at="5.2">제로데이로 샌드박스를 벗어나<br>운영망에 침투했습니다</p>
</div>
<div class="panel rule-fire" style="left:1272px" data-at="6.0">
<p class="mono fire">2026년 9월 · Unit 42 조사</p>
<div class="stat-n"><p class="num-m fire">10</p><p class="unit fire">시간 미만</p></div>
<p class="cap">사람 팀 · 약 2주</p><div class="meter"><i class="human"></i></div>
<p class="cap fire">AI 에이전트 · 10시간 미만</p><div class="meter"><i class="agent"></i></div>
<p class="cap">공격자 한 명이 에이전트로 기법 50여 개를 실행.<br>새로운 제로데이는 없었습니다.</p>
</div>
<p class="lead quoteline" data-at="8.5"><i>“공격자는 어떤 사용 정책에도 묶이지 않았고, 우리의 포렌식은 모델의 안전장치에 막혔다.”</i> — Hugging Face</p>
<p class="source" data-at="1.0">출처: Hugging Face·OpenAI 공개 (2026.7) · Palo Alto Networks Unit 42 (2026.9) · 인용문은 번역</p>`
});

// ---------- 12. the gap ----------
SCENES.push({
  id: 'gap', enter: 'fade', pad: C_MAJ, bright: 700,
  cues: [[2.0, 'tock'], [5.0, 'tick'], [8.0, 'hit']],
  frag: `
vec3 flow(vec2 uv, float yc, float pass, vec3 col, float seed, float amt){
  vec3 c = vec3(0.); vec2 p = uv - vec2(.1, yc);
  c += PAPER * gauss(p.x, .004) * step(.03, abs(p.y)) * step(abs(p.y), .2) * .7 * amt;
  for (int i = 0; i < 64; i++) { float fi = float(i) + seed;
    float ph = fract(h11(fi) + uT * (.09 + .05 * h11(fi + 3.))); float x = mix(-1.9, 1.8, ph);
    float y0 = (h11(fi + 7.) - .5) * .34; bool ok = h11(fi + 11.) < pass; float y = y0; float a = 1.;
    if (ok) { y = mix(y0, (h11(fi + 5.) - .5) * .04, smoothstep(-.8, -.03, x)); y = mix(y, y0, smoothstep(.03, .9, x)); }
    else { float stop = -.03 - .16 * h11(fi + 2.); a = 1. - smoothstep(stop, stop + .9, x); x = min(x, stop); }
    c += col * gauss(length(p - vec2(x, y)), .011) * a * amt; }
  return c;
}
vec3 scene(vec2 uv){
  vec3 c = INK; c += STAR * stars(uv, 30.) * .2; uv += uP * .008;
  c += flow(uv, .05, .14, FIRE * 1.4, 0., smoothstep(.8, 1.6, uT));
  c += flow(uv, -.48, .68, ICE * 1.2, 91., smoothstep(4.2, 5.2, uT));
  return c;
}`,
  html: `
<div class="head">
<p class="eyebrow" data-at="0.4">2막 · 장면 6 — 병목</p>
<h2 class="title" data-at="0.6">발견 속도와 패치 속도의 간격</h2>
<p class="lead" data-at="0.9">찾는 일은 자동화됐고, 고치는 일은 아직 사람의 일정에 묶여 있습니다</p>
</div>
<p class="mono fire lbl" style="top:372px" data-at="1.4">사람이 고치는 경로 · Project Glasswing</p>
<div class="big" style="left:1180px; top:400px" data-at="2.0"><p class="num fire" data-count="0,14,1.4" data-suf="%">14%</p><p class="cap">보고된 고위험 결함 530건 가운데 75건 패치 (2026.5.22)</p></div>
<p class="mono ice lbl" style="top:660px" data-at="4.6">기계가 고치는 경로 · DARPA AIxCC 결선</p>
<div class="big" style="left:1180px; top:680px" data-at="5.0"><p class="num ice" data-count="0,68,1.4" data-suf="%">68%</p><p class="cap">심어 둔 결함의 86%를 찾고 68%를 패치.<br>평균 45분, 과제당 약 152달러</p></div>
<p class="strong abs" style="left:128px; top:905px" data-at="8.0">병목은 발견에서 패치로 옮겨 갔습니다</p>
<p class="source" data-at="1.0">출처: Anthropic, Glasswing 초기 갱신 (2026.5) · DARPA AIxCC 결선 결과 (2025.8, 정정 수치)</p>`
});

// ---------- 13. act III: the event horizon ----------
SCENES.push({
  id: 'act3', cine: true, cls: 'cinema', enter: 'zoom', enterDur: 1.8, pad: A_MIN, bright: 480,
  cues: [[0.3, 'long']],
  frag: `
vec3 scene(vec2 uv){
  vec2 c0 = vec2(.72, .02); vec2 p = uv - c0 + uP * .02; float r = length(p); float rs = .2;
  vec2 dir = p / (r + 1e-4); vec2 q = p - dir * (rs * rs / (r + .02)) * 1.7;
  vec3 c = INK; c += STAR * (stars(q + c0, 26.) + stars(q * 1.7 + 3., 40.) * .6) * .8;
  vec2 d2 = rot(-.12) * p * vec2(1., 3.3); float rd = length(d2); float ang = atan(d2.y, d2.x);
  float disc = smoothstep(rs * 1.5, rs * 2., rd) * smoothstep(1.3, .4, rd);
  vec2 dn = rot((3. / (rd + .1) - uT * .7) * .5) * (d2 / (rd + 1e-4));
  float st = fbm(dn * 3. + vec2(rd * 9., 1.7));
  float dop = 1. + .7 * cos(ang + .5);
  vec3 dc = mix(FIRE, HOT, smoothstep(.7, .25, rd)) * pow(st, 1.5) * disc * dop * 2.2;
  float hole = smoothstep(rs * 1.03, rs * .97, r);
  c = mix(c, vec3(0.), hole);
  c += dc * mix(1., step(d2.y, 0.), hole);
  c += HOT * gauss(r - rs * 1.34, .014) * (.8 + .3 * sin(ang * 3. + uT)) * (1. - hole);
  c += FIRE * gauss(r - rs * 1.6, .12) * .35 * (1. - hole);
  return c;
}`,
  html: `
<p class="slate tl">보안의 미래 · 지능 폭발</p><p class="slate tr">3막 / 3막</p>
<p class="eyebrow" data-at="1.2">3막</p>
<h1 class="hero" data-at="1.6">지평선 너머</h1>
<p class="lead paper" data-at="2.8">닻을 내려놓고 그리는 앞으로의 전망</p>`
});

// ---------- 14. thesis ----------
SCENES.push({
  id: 'thesis', light: true, enter: 'blast', enterDur: 1.9, center: [.72, .02], pad: C_MAJ, bright: 1400,
  cues: [[0.0, 'boom'], [1.4, 'hit']],
  frag: `
vec3 scene(vec2 uv){
  float n = fbm(uv * 1.4 + vec2(0., uT * .07)) + .5 * fbm(uv * 4. - vec2(uT * .05, 0.));
  vec3 c = mix(FIRE * .82, vec3(1., .22, .05), n * .6);
  c *= 1. - .12 * dot(uv, uv);
  return c * .95;
}`,
  html: `
<p class="eyebrow" data-at="1.3">3막 — 여기서부터는 사실이 아니라 전망입니다</p>
<h2 class="statement" data-at="1.6">공격도 방어도<br>기계의 속도로 움직입니다</h2>
<p class="lead" data-at="3.0">사람은 결정하고, 실행은 사람이 따라갈 수 없는 속도로 일어납니다</p>`
});

// ---------- 15. forecast: gates in a tunnel ----------
SCENES.push({
  id: 'forecast', enter: 'zoom', pad: D_MIN, bright: 800,
  k: [[0., 10.], [1.5, 9.5]], cues: [[4.0, 'hit'], [6.4, 'hit'], [8.7, 'boom']],
  frag: `
vec3 scene(vec2 uv){
  uv += uP * .02; uv.y -= .12; vec3 c = INK; float r = length(uv); float a = atan(uv.y, uv.x);
  float sp = .5 + 2.6 * ease(uK[0]);
  for (int i = 0; i < 3; i++) { float fi = float(i); float n = h11(floor((a + PI) * (26. + fi * 17.)) + fi * 17.);
    float z = fract(n * 7. + uT * sp * (.10 + .04 * fi)); float rr = z * z * 2.3; float len = .01 + .22 * z * z;
    c += mix(ICE, PAPER, n) * smoothstep(len, 0., abs(r - rr)) * step(.62, n) * z * .26; }
  float travel = 6.5 * uK[1];
  for (int i = 0; i < 3; i++) { float z = 2. + 2. * float(i) - travel; if (z > .04) { float s = 1. / z;
    float d = max(abs(uv.x) / (1.6 * s), abs(uv.y) / (.9 * s));
    c += mix(FIRE, HOT, .3) * gauss(d - 1., .02 + .004 * s) * smoothstep(.04, .5, z) * smoothstep(7., 3., z) * 1.6; } }
  c += FIRE * .12 * exp(-r * 2.2);
  c *= mix(.3, 1., smoothstep(-.95, -.15, uv.y));
  return c;
}`,
  html: `
<div class="head">
<p class="eyebrow" data-at="0.4">3막 · 장면 1 — 전망</p>
<h2 class="title" data-at="0.6">앞으로 5년의 시나리오</h2>
</div>
<div class="cols">
<div class="col" style="gap:14px" data-at="4.0"><p class="num-m">2027</p><p class="strong fire">분 단위의 공방</p><ul><li>공개 몇 분 만에 악용 코드</li><li>에이전트 군집의 상시 레드팀</li><li>패치 생성·검증·배포 자동화</li></ul></div>
<div class="col" style="gap:14px" data-at="6.4"><p class="num-m">2028–29</p><p class="strong fire">코드의 대청소</p><ul><li>레거시 코드 전량 AI 감사</li><li>메모리 안전 언어로 자동 이식</li><li>코드가 관리와 방치로 양극화</li></ul></div>
<div class="col" style="gap:14px" data-at="8.7"><p class="num-m">2030+</p><p class="strong fire">표면의 이동</p><ul><li>검증된 소프트웨어가 기본값</li><li>공격은 사람·모델·공급망으로</li><li>최고 가치 자산은 모델 가중치</li></ul></div>
</div>
<p class="source" data-at="1.0">발표자의 시나리오입니다 · 연도는 예측값이 아니라 순서를 나타내는 표지입니다</p>`
});

// ---------- 16. the new surface ----------
SCENES.push({
  id: 'surface', enter: 'iris', center: [.85, 0.], pad: E_MIN, bright: 760,
  k: [[1.5, 2.3], [3.0, 3.8], [4.5, 5.3], [6.0, 6.8]], cues: [[1.5, 'tick'], [3.0, 'tick'], [4.5, 'tick'], [6.0, 'hit']],
  frag: `
vec3 scene(vec2 uv){
  vec3 c = INK; c += STAR * stars(uv, 30.) * .25;
  vec2 p = (uv - vec2(.85, 0.) + uP * .02) / .74; float r2 = dot(p, p);
  if (r2 < 1.) { float z = sqrt(1. - r2); vec3 n = vec3(p, z); n.yz *= rot(.4); n.xz *= rot(uT * .16 + uP.x * .5);
    float lon = atan(n.z, n.x), lat = asin(clamp(n.y, -1., 1.));
    vec2 g = vec2(lon, lat) * 12. / PI; vec2 w = min(fwidth(g), vec2(.5)); vec2 gf = abs(fract(g - .5) - .5) / w;
    float line = 1. - min(min(gf.x, gf.y), 1.);
    c += ICE * line * .4 * (.25 + .75 * z) + ICE * .03 * z;
    vec3 hs[4] = vec3[4](normalize(vec3(.5, .5, .6)), normalize(vec3(-.7, .15, .6)), normalize(vec3(.3, -.6, -.7)), normalize(vec3(-.4, -.35, -.8)));
    for (int i = 0; i < 4; i++) { float d = acos(clamp(dot(n, hs[i]), -1., 1.)); float on = ease(uK[i]); float pulse = fract(uT * .5 + float(i) * .25);
      c += on * (HOT * gauss(d, .05) * 2.5 + FIRE * gauss(d - pulse * .55, .02) * (1. - pulse) * 1.4 + FIRE * gauss(d, .3) * .25); }
  }
  c += ICE * gauss(sqrt(r2) - 1., .012) * .7 + ICE * .08 * exp(-max(sqrt(r2) - 1., 0.) * 5.) * step(1., r2);
  return c;
}`,
  html: `
<div class="head">
<p class="eyebrow" data-at="0.4">3막 · 장면 2 — 표적의 이동</p>
<h2 class="title" data-at="0.6">새로 생기는 공격 표면</h2>
</div>
<div class="items">
<div class="item" data-at="1.5"><p class="strong">모델 가중치</p><p class="lead">훔치는 쪽은 수년의 연구를 건너뜁니다</p></div>
<div class="item" data-at="3.0"><p class="strong">에이전트 권한</p><p class="lead">주입된 지시문 한 줄이 내부자 권한으로 실행됩니다</p></div>
<div class="item" data-at="4.5"><p class="strong">신원과 증거</p><p class="lead">목소리, 영상, 문서만으로는 본인임을 증명하지 못합니다</p></div>
<div class="item" data-at="6.0"><p class="strong">연산 자원 공급망</p><p class="lead">칩, 데이터센터, 학습 파이프라인이 침투 경로가 됩니다</p></div>
</div>
<p class="source" data-at="1.0">발표자의 전망입니다 · 측정된 사실은 2막에 있습니다</p>`
});

// ---------- 17. the balance (drag to move the defenders' start) ----------
SCENES.push({
  id: 'balance', enter: 'fade', pad: C_MAJ, bright: 820, drag: .42,
  k: [[0.8, 4.2]], cues: [[4.2, 'hit']],
  frag: `
float sg(float x){ return 1. / (1. + exp(-x)); }
vec3 scene(vec2 uv){
  vec3 c = INK; c += STAR * stars(uv, 30.) * .2;
  float t = (uv.x + 1.55) / 1.9;
  float off = -.55 + .85 * sg((t - .33) / .085); float dly = mix(.42, .9, uD); float def = -.6 + 1.05 * sg((t - dly) / .09);
  float vis = step(t, ease(uK[0]) * 1.02) * step(0., t) * step(t, 1.);
  c += FIRE * .22 * step(def, uv.y) * step(uv.y, off) * vis + ICE * .14 * step(off, uv.y) * step(uv.y, def) * vis;
  float so = .85 * sg((t - .33) / .085) * (1. - sg((t - .33) / .085)) / .085 / 1.9, sd = 1.05 * sg((t - dly) / .09) * (1. - sg((t - dly) / .09)) / .09 / 1.9;
  c += (FIRE + .15) * gauss((uv.y - off) / sqrt(1. + so * so), .007) * vis * 1.6;
  c += (ICE + .1) * gauss((uv.y - def) / sqrt(1. + sd * sd), .007) * vis * 1.6;
  c += PAPER * gauss(uv.y + .66, .002) * .3 * step(-1.55, uv.x) * step(uv.x, .35);
  return c;
}`,
  html: `
<div class="head">
<p class="eyebrow" data-at="0.4">3막 · 장면 3 — 공방의 균형</p>
<h2 class="title" data-at="0.6">전환기의 위험과 그 뒤의 균형</h2>
</div>
<p class="strong fire tag" style="left:330px; top:400px" data-at="2.0">공격 능력</p>
<p class="strong ice tag" style="left:900px; top:640px" data-at="3.4">방어 능력</p>
<p class="cap tag" style="left:128px; top:912px" data-at="4.6">개념도 · 실측 데이터가 아닙니다 · <span class="paper">좌우로 끌면 방어가 시작되는 시점이 바뀝니다</span></p>
<div class="right">
<div class="stat rule-ice" data-at="4.8"><p class="strong">방어자가 먼저 쓰는가</p><p class="cap">같은 모델을 공격자보다 앞서 자기 시스템에</p></div>
<div class="stat rule-ice" data-at="6.0"><p class="strong">고치는 속도가 따라가는가</p><p class="cap">발견과 패치 사이의 간격이 곧 위험의 크기</p></div>
<div class="stat rule-ice" data-at="7.2"><p class="strong">방치된 시스템은 누가 맡는가</p><p class="cap">유지보수 없는 코드와 기기가 가장 오래 남습니다</p></div>
</div>`
});

// ---------- 18. what to start now ----------
SCENES.push({
  id: 'actions', enter: 'fade', pad: A_MAJ, bright: 1000,
  cues: [[1.2, 'tick'], [2.1, 'tick'], [3.0, 'tick'], [3.9, 'tick'], [4.8, 'hit']],
  frag: `
vec3 scene(vec2 uv){
  vec3 c = INK; float hy = -.62; float d = uv.y - hy; vec2 sun = vec2(1.1, hy);
  c += STAR * stars(uv, 32.) * .3 * smoothstep(0., .6, d);
  c += ICE * .10 * exp(-abs(d) * 3.) + FIRE * .5 * exp(-abs(d) * 10.) * exp(-pow(uv.x - sun.x, 2.) * .7);
  float a = atan(uv.y - sun.y, uv.x - sun.x);
  c += FIRE * .12 * pow(vn(vec2(a * 14., uT * .08)), 3.) * smoothstep(0., .25, d) * exp(-length(uv - sun) * .8);
  c += HOT * exp(-dot(uv - sun, uv - sun) / .01) * (.5 + .5 * ease(uT / 8.));
  if (d < 0.) c = c * .45 + ICE * .02 * exp(d * 5.);
  return c;
}`,
  html: `
<div class="head">
<p class="eyebrow" data-at="0.4">3막 · 장면 4 — 준비</p>
<h2 class="title" data-at="0.6">지금 시작할 일</h2>
</div>
<div class="acts">
<div class="act" data-at="1.2"><p class="num-s fire">01</p><p class="strong">패치 주기를 시간 단위로</p><p class="cap">생성·검증·배포는 자동으로, 사람은 승인만</p></div>
<div class="act" data-at="2.1"><p class="num-s fire">02</p><p class="strong">자기 코드에 AI 레드팀을 먼저</p><p class="cap">공격자가 쓰기 전에 전수 스캔과 상시 모의 공격</p></div>
<div class="act" data-at="3.0"><p class="num-s fire">03</p><p class="strong">에이전트를 내부자로 취급</p><p class="cap">최소 권한, 고유 신원, 모든 행위 기록</p></div>
<div class="act" data-at="3.9"><p class="num-s fire">04</p><p class="strong">검증 가능한 기반으로 이식</p><p class="cap">메모리 안전 언어, 형식 검증, 재현 가능한 빌드</p></div>
<div class="act" data-at="4.8"><p class="num-s fire">05</p><p class="strong">모델 가중치를 최고 등급 자산으로</p><p class="cap">탈취, 변조, 오용을 각각 따로 통제</p></div>
</div>`
});

// ---------- 19. epilogue ----------
SCENES.push({
  id: 'end', cine: true, cls: 'cinema center', enter: 'burn', enterDur: 2.2, pad: A_MAJ, bright: 520,
  k: [[5.0, 11.]], cues: [[1.2, 'tock'], [2.2, 'tock'], [5.6, 'long']],
  frag: `
vec3 embers(vec2 uv, float amt){
  vec3 c = vec3(0.);
  for (int i = 0; i < 3; i++) { float fi = float(i); vec2 q = uv * (6. + fi * 4.); q.y -= uT * (.15 + fi * .07); q.x += sin(q.y * .7 + fi) * .4;
    vec2 g = floor(q), f = fract(q) - .5; vec2 rnd = h22(g + fi * 13.);
    c += FIRE * step(1. - amt, rnd.x) * smoothstep(.07, .0, length(f - (rnd - .5) * .6)) * .5 * smoothstep(.9, -.7, uv.y); }
  return c;
}
vec3 scene(vec2 uv){
  vec3 c = INK * .6; float dawn = ease(uK[0]);
  vec2 e = uv - vec2(0., -.64) + uP * .01; float d = length(e);
  c += HOT * (.0022 / (d * d + .0006)) * (.8 + .2 * sin(uT * 2.3));
  c += FIRE * (.22 + .16 * dawn) * exp(-d * (1.7 - .25 * dawn));
  c += HOT * gauss(uv.y + .64, .004 + .01 * dawn) * exp(-uv.x * uv.x * (6. - 5.4 * dawn)) * dawn * 1.6;
  c += embers(uv, .14);
  return c;
}`,
  html: `
<p class="slate tl">에필로그</p><p class="slate tr">1965 → 2026</p><p class="slate bl">보안의 미래 · 지능 폭발</p>
<p class="eyebrow" data-at="0.7">같은 문장의 뒷부분 · I. J. Good · 1965년</p>
<div>
<p class="quote" data-at="1.2">단, 그 기계가 자신을 통제할 방법을</p>
<p class="quote" data-at="2.2">알려 줄 만큼 온순하다면</p>
</div>
<p class="lead" data-at="3.8"><i>“…provided that the machine is docile enough to tell us how to keep it under control.”</i></p>
<p class="strong paper" data-at="5.6">이 조건을 지키는 일이 앞으로의 보안입니다</p>`
});

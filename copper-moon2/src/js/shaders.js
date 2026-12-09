'use strict';
/* ============ shaders.js — GLSL 소스 ============ */

// 장면 셰이더가 함께 쓰는 유니폼과 함수
const SH_COMMON = `
uniform mat4 uVP;
uniform vec3 uCamPos;
uniform float uTime;
uniform vec3 uSunDir;                 // 해를 향하는 방향
uniform vec3 uSunCol, uSkyCol, uGndCol, uFogCol;
uniform vec2 uFogP;                   // 안개 시작 거리, 밀도
uniform float uEnc;                   // HDR 버퍼가 없을 때의 부호화 배율
uniform mat4 uShadowVP;
uniform vec2 uShadowP;                // 켜짐, 텍셀 크기
uniform sampler2DShadow uShadow;
uniform sampler2D uFow;
uniform vec3 uFowP;                   // 1/가로, 1/세로, 켜짐
uniform sampler2D uNoise;

vec3 toLin(vec3 c) { return c * c; }
float shadowAt(vec3 wp, vec3 n) {
  if (uShadowP.x < 0.5) return 1.0;
  vec4 sp = uShadowVP * vec4(wp + n * 1.6, 1.0);
  vec3 s = sp.xyz * 0.5 + 0.5;
  if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0 || s.z > 1.0) return 1.0;
  float t = uShadowP.y * 1.3, z = s.z - 0.00035;
  float r = texture(uShadow, vec3(s.xy + vec2(-t, -t), z)) + texture(uShadow, vec3(s.xy + vec2(t, -t), z))
          + texture(uShadow, vec3(s.xy + vec2(-t, t), z)) + texture(uShadow, vec3(s.xy + vec2(t, t), z))
          + texture(uShadow, vec3(s.xy, z)) * 2.0;
  return r / 6.0;
}
float fowAt(vec2 xz) { return uFowP.z < 0.5 ? 0.0 : texture(uFow, xz * uFowP.xy).r; }
// 전장의 안개: 탐험했지만 지금은 안 보이는 곳은 어둡고 푸르게, 미탐험 지역은 거의 검게
vec3 fowMix(vec3 c, float f) {
  float g = dot(c, vec3(0.3, 0.5, 0.2));
  c = mix(c, vec3(g) * vec3(0.5, 0.6, 0.78) * 0.4, smoothstep(0.03, 0.5, f));
  return c * (1.0 - smoothstep(0.5, 0.97, f) * 0.985);
}
vec3 atmos(vec3 c, vec3 wp) {
  float d = length(wp - uCamPos);
  return mix(c, uFogCol, 1.0 - exp(-max(d - uFogP.x, 0.0) * uFogP.y));
}
`;

const SH = {};

/* ---------- 지형 ---------- */
SH.terrainV = SH_COMMON + `
layout(location=0) in vec3 aPos;
layout(location=1) in vec4 aNA;
out vec3 vWP; out vec3 vN; out float vAO;
void main() { vWP = aPos; vN = aNA.xyz; vAO = aNA.w; gl_Position = uVP * vec4(aPos, 1.0); }`;

SH.terrainF = SH_COMMON + `
in vec3 vWP; in vec3 vN; in float vAO;
uniform vec2 uWorld;
out vec4 o;
void main() {
  vec3 N = normalize(vN);
  vec2 rq = vec2(vWP.x * 0.8 - vWP.z * 0.6, vWP.x * 0.6 + vWP.z * 0.8);            // 37도 돌린 좌표
  vec4 nL = texture(uNoise, vWP.xz / 940.0), nM = texture(uNoise, vWP.xz / 230.0), nS = texture(uNoise, rq / 97.0);
  float slope = 1.0 - N.y, hgt = vWP.y;
  // 평지: 따뜻한 회갈색 표토에 구리빛 먼지 줄기
  vec3 ground = mix(vec3(0.40, 0.345, 0.29), vec3(0.535, 0.47, 0.385), smoothstep(0.3, 0.72, nL.r));
  ground = mix(ground, vec3(0.31, 0.27, 0.245), smoothstep(0.56, 0.84, nM.a) * 0.42);
  ground = mix(ground, vec3(0.62, 0.40, 0.25), smoothstep(0.66, 0.92, nL.a) * 0.42);
  ground *= 0.8 + 0.4 * nS.r;
  vec4 nC = texture(uNoise, vWP.xz / 150.0 + 0.37), nP = texture(uNoise, vWP.zx / 61.0 + 0.13);
  float crack = 1.0 - smoothstep(0.004, 0.03, abs(nC.r - 0.5) + abs(nM.a - 0.52) * 0.22);
  ground *= 1.0 - crack * 0.42;
  float pebz = smoothstep(0.35, 0.65, nM.r);                                         // 자갈밭은 군데군데만
  ground = mix(ground, ground * 0.66, smoothstep(0.64, 0.74, nP.a) * 0.5 * pebz);
  ground = mix(ground, ground * 1.2, smoothstep(0.7, 0.8, nP.r) * 0.4 * (1.0 - pebz));
  // 절벽 벽면: 지층 띠와 녹청 광맥
  float strata = sin(hgt * 0.46 + nM.r * 5.5) * 0.5 + 0.5;
  vec3 rock = mix(vec3(0.19, 0.185, 0.205), vec3(0.37, 0.34, 0.335), strata) * (0.78 + 0.44 * nS.a);
  rock = mix(rock, vec3(0.20, 0.56, 0.46), smoothstep(0.80, 0.9, nM.a + strata * 0.12) * 0.6);
  // 고원 윗면: 어두운 청회색 암반
  vec3 top = mix(vec3(0.27, 0.28, 0.315), vec3(0.385, 0.385, 0.41), nM.r) * (0.82 + 0.36 * nS.r);
  float wTop = smoothstep(16.0, 34.0, hgt) * (1.0 - smoothstep(0.1, 0.36, slope));
  vec3 alb = mix(ground, top, wTop);
  alb = mix(alb, rock, smoothstep(0.08, 0.34, slope));
  alb = mix(alb, vec3(0.17, 0.19, 0.17), smoothstep(-0.6, -7.0, hgt));       // 호수 바닥
  alb = toLin(alb);
  // 잔주름 법선
  vec2 bs = (nS.gb - 0.5) * 1.1;                                                     // 돌린 좌표의 기울기를 되돌린다
  N = normalize(N + vec3(bs.x * 0.8 + bs.y * 0.6, 0.0, -bs.x * 0.6 + bs.y * 0.8) + vec3(nM.g - 0.5, 0.0, nM.b - 0.5) * 0.6 + vec3(nP.b - 0.5, 0.0, nP.g - 0.5) * 0.5 * (1.0 - wTop));
  float ndl = max(dot(N, uSunDir), 0.0), sh = shadowAt(vWP, normalize(vN));
  vec3 hemi = mix(uGndCol, uSkyCol, N.y * 0.5 + 0.5);
  float ao = vAO * vAO;
  vec3 V = normalize(uCamPos - vWP), H = normalize(V + uSunDir);
  float spec = pow(max(dot(N, H), 0.0), 24.0) * 0.07 * (0.4 + slope * 2.0);
  vec3 c = alb * (hemi * ao + uSunCol * ndl * sh * mix(0.75, 1.0, ao)) + uSunCol * spec * sh;
  // 지도 밖은 어둡게
  vec2 q = max(-vWP.xz, vWP.xz - uWorld);
  c *= 1.0 - 0.5 * smoothstep(0.0, 140.0, max(q.x, q.y));
  c = fowMix(c, fowAt(vWP.xz));
  o = vec4(atmos(c, vWP) * uEnc, 1.0);
}`;

SH.depthF = `void main() {}`;

/* ---------- 하늘 ---------- */
SH.skyV = `
out vec2 vUV;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUV = p * 2.0 - 1.0;
  gl_Position = vec4(vUV, 1.0, 1.0);
}`;
SH.skyF = SH_COMMON + `
in vec2 vUV;
uniform mat4 uInvVP;
out vec4 o;
float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
void main() {
  vec4 p = uInvVP * vec4(vUV, 1.0, 1.0);
  vec3 d = normalize(p.xyz / p.w - uCamPos);
  float up = clamp(d.y * 1.5 + 0.03, 0.0, 1.0);
  vec3 c = mix(uFogCol, vec3(0.006, 0.011, 0.028), pow(up, 0.5));
  // 별
  vec3 q = d * 230.0, id = floor(q), f = fract(q) - 0.5;
  float st = step(0.9962, h3(id)) * smoothstep(0.34, 0.0, length(f));
  c += vec3(0.9, 0.95, 1.0) * st * (0.6 + 0.4 * sin(uTime * 2.0 + id.x * 3.1)) * smoothstep(0.02, 0.3, d.y) * 1.8;
  // 모행성: 구리빛과 청록 띠를 두른 가스 행성
  vec3 pc = normalize(vec3(-0.34, 0.2, -0.9));
  vec3 pu = normalize(cross(vec3(0.0, 1.0, 0.0), pc)), pv = cross(pc, pu);
  float k = dot(d, pc);
  if (k > 0.0) {
    vec2 s = vec2(dot(d, pu), dot(d, pv)) / k / 0.165;
    float r2 = dot(s, s);
    // 고리 (기울어진 타원)
    vec2 e = vec2(s.x * 0.52 + s.y * 0.12, (s.y - s.x * 0.2) * 2.6);
    float er = length(e), ring = smoothstep(0.72, 0.78, er) * smoothstep(1.12, 1.04, er) * (0.55 + 0.45 * sin(er * 60.0));
    bool front = (s.y - s.x * 0.2) < 0.0;
    if (r2 < 1.0) {
      float z = sqrt(1.0 - r2);
      vec3 n = normalize(s.x * pu + s.y * pv - z * pc);
      float lat = s.y + texture(uNoise, vec2(s.x * 0.15 + uTime * 0.0015, s.y * 0.9)).r * 0.16;
      float band = sin(lat * 15.0) * 0.5 + 0.5;
      vec3 pcol = mix(vec3(0.72, 0.40, 0.22), vec3(0.93, 0.78, 0.6), band);
      pcol = mix(pcol, vec3(0.2, 0.47, 0.45), smoothstep(0.55, 0.95, sin(lat * 6.3 + 1.0) * 0.5 + 0.5) * 0.55);
      float lit = smoothstep(-0.2, 0.75, dot(n, normalize(pu * 0.66 - pv * 0.3 - pc * 0.62)));
      vec3 pl = toLin(pcol) * (0.02 + lit * 1.5) + vec3(0.3, 0.5, 0.75) * pow(1.0 - z, 3.0) * 0.7 * lit;
      c = mix(c, pl, smoothstep(1.0, 0.985, r2));
      if (front) c = mix(c, vec3(0.75, 0.6, 0.48) * 0.9, ring * 0.75);
    } else {
      c += vec3(0.5, 0.36, 0.3) * exp(-(sqrt(r2) - 1.0) * 9.0) * 0.28;
      c = mix(c, vec3(0.75, 0.6, 0.48) * 0.9, ring * 0.7);
    }
  }
  o = vec4(c * uEnc, 1.0);
}`;

/* ---------- 모델 (인스턴싱) ---------- */
SH.modelV = SH_COMMON + `
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec4 aColor;      // rgb, 팀색 비율
layout(location=3) in vec4 aMat;        // 발광, 광택, 부품 번호/255, 차폐
layout(location=4) in vec4 iPosYaw;     // x, y, z, 방향
layout(location=5) in vec4 iAnim;       // 조준 방향, 위상, 움직임, 발사 반동
layout(location=6) in vec4 iTeam;       // 팀색 rgb, 건설 진행도
layout(location=7) in vec4 iMisc;       // 크기, 피격 섬광, 광석 운반, 체력 비율
uniform vec3 uTurret;                   // 포탑 회전축 위치
uniform vec4 uSpin;                     // 회전 부품 중심 xyz, 속도
uniform vec3 uSpinAxis;
uniform vec3 uLeg;                      // 보폭, 발 들기, 반동 거리
uniform vec3 uCarry;
out vec3 vWP; out vec3 vN; out vec4 vCol; out vec4 vMat; out vec4 vTeam; out vec4 vMisc; out float vLY; out float vBusy;
vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z); }
vec3 rotAx(vec3 p, vec3 k, float a) { float c = cos(a), s = sin(a); return p * c + cross(k, p) * s + k * dot(k, p) * (1.0 - c); }
void main() {
  vec3 p = aPos, n = aNormal;
  int part = int(aMat.z * 255.0 + 0.5);
  if (part == 1 || part == 5) {                       // 포탑 (5는 포신: 반동 포함)
    if (part == 5) p.x -= iAnim.w * uLeg.z;
    float a = iAnim.x - iPosYaw.w;
    p = rotY(p - uTurret, a) + uTurret; n = rotY(n, a);
  } else if (part == 2) {                             // 계속 도는 부품
    float a = uTime * uSpin.w + iAnim.y;
    p = rotAx(p - uSpin.xyz, uSpinAxis, a) + uSpin.xyz; n = rotAx(n, uSpinAxis, a);
  } else if (part == 3 || part == 4) {                // 다리
    float ph = iAnim.y + (part == 4 ? 3.14159 : 0.0);
    p.x += sin(ph) * iAnim.z * uLeg.x;
    p.y += max(0.0, cos(ph)) * iAnim.z * uLeg.y;
  } else if (part == 6) {                             // 운반 중인 광석
    p = (p - uCarry) * iMisc.z + uCarry;
  } else if (part == 7) {                             // 몸통에 달린 포신
    p.x -= iAnim.w * uLeg.z;
  }
  vLY = p.y;
  p *= iMisc.x;
  vWP = rotY(p, iPosYaw.w) + iPosYaw.xyz;
  vN = rotY(n, iPosYaw.w);
  vCol = aColor; vMat = aMat; vTeam = iTeam; vMisc = iMisc; vBusy = iAnim.z;
  gl_Position = uVP * vec4(vWP, 1.0);
}`;

SH.modelF = SH_COMMON + `
in vec3 vWP; in vec3 vN; in vec4 vCol; in vec4 vMat; in vec4 vTeam; in vec4 vMisc; in float vLY; in float vBusy;
uniform float uHeight, uPulse, uDirect;
out vec4 o;
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main() {
  vec3 team = toLin(vTeam.rgb);
  vec3 c;
  float cut = vTeam.a * uHeight;
  if (vTeam.a < 0.999 && vLY > cut) {
    // 아직 짓지 않은 부분: 팀색 홀로그램
    float edge = smoothstep(cut + 4.0, cut, vLY);
    float line = step(0.6, fract(vWP.y * 0.3 - uTime * 0.9));
    vec2 fc = floor(gl_FragCoord.xy);
    float dth = fract(52.9829189 * fract(dot(fc, vec2(0.06711056, 0.00583715))));
    if (line + edge < 0.5 && dth > 0.14) discard;
    c = team * (1.3 + 6.0 * edge) + vec3(0.05, 0.16, 0.22);
  } else {
    vec3 N = normalize(vN), V = normalize(uCamPos - vWP);
    vec3 alb = toLin(mix(vCol.rgb, vTeam.rgb, vCol.a));
    float gloss = vMat.y, ao = vMat.w;
    float ndl = max(dot(N, uSunDir), 0.0), sh = shadowAt(vWP, N);
    vec3 hemi = mix(uGndCol, uSkyCol, N.y * 0.5 + 0.5);
    vec3 H = normalize(V + uSunDir);
    float spec = pow(max(dot(N, H), 0.0), mix(10.0, 140.0, gloss)) * (0.1 + gloss * 1.1);
    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    c = alb * (hemi * ao + uSunCol * ndl * sh) + uSunCol * spec * sh;
    c += rim * (team * 0.55 + uSkyCol * 0.5) * (0.3 + 0.7 * ao);
    c *= mix(0.5, 1.0, smoothstep(0.0, 0.55, vMisc.w));                    // 손상되면 그을린다
    float pulse = mix(1.0, 0.45 + 0.55 * sin(uTime * 6.0 + vWP.x * 0.05), uPulse * vBusy);
    c += alb * vMat.x * 3.4 * pulse;
    c += (vec3(1.0, 0.85, 0.7) + team) * 0.5 * vMisc.y;
  }
  if (uDirect > 0.5) { o = vec4(pow(aces(c * 1.15), vec3(1.0 / 2.2)), 1.0); return; }
  c = fowMix(c, fowAt(vWP.xz));
  o = vec4(atmos(c, vWP) * uEnc, 1.0);
}`;

SH.modelShadowF = `
in vec4 vTeam; in float vLY;
uniform float uHeight;
void main() { if (vTeam.a < 0.999 && vLY > vTeam.a * uHeight) discard; }`;

/* ---------- 물 ---------- */
SH.waterV = SH_COMMON + `
uniform vec4 uRect; uniform float uY;
out vec3 vWP;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  vWP = vec3(mix(uRect.x, uRect.z, c.x), uY, mix(uRect.y, uRect.w, c.y));
  gl_Position = uVP * vec4(vWP, 1.0);
}`;
SH.waterF = SH_COMMON + `
in vec3 vWP;
uniform sampler2D uDepth; uniform vec4 uDepthP;      // 원점 x, z, 1/가로, 1/세로
out vec4 o;
void main() {
  float depth = texture(uDepth, (vWP.xz - uDepthP.xy) * uDepthP.zw).r * 20.0 + vWP.y;
  if (depth <= 0.02) discard;
  vec4 a = texture(uNoise, vWP.xz / 96.0 + uTime * vec2(0.011, 0.007)), b = texture(uNoise, vWP.xz / 43.0 - uTime * vec2(0.009, 0.013));
  vec3 N = normalize(vec3((a.g + b.g - 1.0) * 1.1, 1.0, (a.b + b.b - 1.0) * 1.1));
  vec3 V = normalize(uCamPos - vWP);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);
  vec3 c = mix(vec3(0.025, 0.21, 0.2), vec3(0.004, 0.045, 0.06), smoothstep(0.0, 9.0, depth));
  vec3 R = reflect(-V, N);
  vec3 sky = mix(uFogCol, uSkyCol * 0.6, clamp(R.y * 1.4, 0.0, 1.0));
  c = mix(c, sky, 0.12 + fres * 0.75);
  c += uSunCol * pow(max(dot(R, uSunDir), 0.0), 220.0) * 2.4;
  c += vec3(0.1, 0.5, 0.42) * smoothstep(0.62, 0.9, a.r * b.a + 0.35) * 0.1;          // 은은한 발광 무늬
  float foam = smoothstep(2.6, 0.2, depth) * smoothstep(0.38, 0.62, a.r + 0.22 * sin(uTime * 1.3 + vWP.x * 0.09 + vWP.z * 0.07));
  c = mix(c, vec3(0.6, 0.78, 0.72), foam * 0.5);
  float al = smoothstep(0.0, 1.6, depth) * 0.93;
  c = fowMix(c, fowAt(vWP.xz));
  o = vec4(atmos(c, vWP) * al * uEnc, al);
}`;

/* ---------- 바닥 데칼 (선택 고리, 그을음, 빛 번짐, 배치 칸) ---------- */
SH.decalV = SH_COMMON + `
layout(location=0) in vec4 iA;      // x, z, 반폭 x, 반폭 z
layout(location=1) in vec4 iB;      // 색, 불투명도
layout(location=2) in vec4 iC;      // 종류, 회전, 매개변수 2개
out vec2 vUV; out vec4 vB; out vec4 vC; out vec3 vWP;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  float cr = cos(iC.y), sr = sin(iC.y);
  vec2 q = vec2(c.x * iA.z, c.y * iA.w);
  q = vec2(q.x * cr - q.y * sr, q.x * sr + q.y * cr);
  vWP = vec3(iA.x + q.x, 0.7, iA.y + q.y);
  vUV = c; vB = iB; vC = iC;
  gl_Position = uVP * vec4(vWP, 1.0);
}`;
SH.decalF = SH_COMMON + `
in vec2 vUV; in vec4 vB; in vec4 vC; in vec3 vWP;
out vec4 o;
void main() {
  float r = length(vUV), a = 0.0, add = 0.0;
  vec3 col = vB.rgb;
  int t = int(vC.x + 0.5);
  if (t == 0) { a = smoothstep(1.0, 0.2, r); }                                   // 부드러운 원 (접지 그림자)
  else if (t == 1) {                                                              // 선택 고리
    float w = vC.z;
    a = smoothstep(w, w * 0.35, abs(r - (1.0 - w * 1.2)));
    if (vC.w > 0.5) { float g = atan(vUV.y, vUV.x) / 6.2831853; a *= smoothstep(0.08, 0.2, abs(fract(g * vC.w + uTime * 0.18) - 0.5)); }
    a += smoothstep(1.0, 0.0, r) * 0.12; add = 0.75;
  } else if (t == 2) {                                                            // 그을음
    vec4 n = texture(uNoise, vWP.xz / 71.0);
    float ray = 0.5 + 0.5 * sin(atan(vUV.y, vUV.x) * 9.0 + n.a * 9.0);                 // 방사형으로 튄 자국
    a = smoothstep(1.0, 0.2, r + (n.r - 0.5) * 0.7 + ray * 0.22 * r) * 0.62; col = vec3(0.022, 0.017, 0.014);
  } else if (t == 3) { a = pow(max(1.0 - r, 0.0), 2.2); add = 1.0; }              // 빛 번짐
  else if (t == 4) {                                                              // 건물 선택 모서리 표시
    vec2 q = abs(vUV); float m = max(q.x, q.y);
    float frame = smoothstep(vC.z * 2.2, vC.z, abs(m - (1.0 - vC.z * 1.4)));
    a = frame * step(0.52, min(q.x, q.y)); add = 0.75;
  } else if (t == 5) {                                                            // 배치 칸
    vec2 q = abs(vUV); float m = max(q.x, q.y);
    a = step(m, 0.94) * (0.3 + 0.5 * smoothstep(0.78, 0.92, m)); add = 0.6;
  } else if (t == 6) { a = smoothstep(0.1, 0.0, abs(r - vC.z)) * (1.0 - vC.z) * step(r, 1.0); add = 1.0; }   // 충격파
  else if (t == 7) {                                                              // 사거리 점선
    float g = atan(vUV.y, vUV.x) / 6.2831853;
    a = smoothstep(vC.z, vC.z * 0.3, abs(r - (1.0 - vC.z))) * step(0.5, fract(g * vC.w + uTime * 0.03)); add = 0.7;
  } else if (t == 8) {                                                            // 지시 표식: 안으로 좁혀드는 고리
    float rr = 1.0 - vC.z * 0.75;
    a = smoothstep(0.1, 0.03, abs(r - rr)) * (1.0 - vC.z) + smoothstep(0.26, 0.0, r) * (1.0 - vC.z) * 0.8; add = 0.8;
  }
  a *= vB.a;
  if (a < 0.003) discard;
  vec3 c = col;
  if (add < 0.5) c = fowMix(c, fowAt(vWP.xz));
  o = vec4(atmos(c, vWP) * a * uEnc, a * (1.0 - add));
}`;

/* ---------- 파티클 (빌보드 / 방향 줄기) ---------- */
SH.partV = SH_COMMON + `
layout(location=0) in vec4 iA;      // 위치, 크기
layout(location=1) in vec4 iB;      // 색 (HDR), 불투명도
layout(location=2) in vec4 iC;      // 방향 xyz, 길이 (0이면 빌보드)
layout(location=3) in vec4 iD;      // 회전, 스프라이트 번호, 가산 비율
uniform vec3 uCamR, uCamU;
out vec2 vUV; out vec4 vB; out float vAdd; out vec3 vWP;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  vec3 wp;
  if (iC.w > 0.0) {
    vec3 side = normalize(cross(iC.xyz, normalize(uCamPos - iA.xyz)));
    wp = iA.xyz + iC.xyz * (c.x * iC.w * 0.5) + side * (c.y * iA.w);
  } else {
    float cr = cos(iD.x), sr = sin(iD.x);
    vec2 q = vec2(c.x * cr - c.y * sr, c.x * sr + c.y * cr);
    wp = iA.xyz + (uCamR * q.x + uCamU * q.y) * iA.w;
  }
  vec2 cell = vec2(mod(iD.y, 4.0), floor(iD.y / 4.0));
  vUV = (cell + clamp(c * 0.5 + 0.5, 0.012, 0.988)) * 0.25;
  vB = iB; vAdd = iD.z; vWP = wp;
  gl_Position = uVP * vec4(wp, 1.0);
}`;
SH.partF = SH_COMMON + `
in vec2 vUV; in vec4 vB; in float vAdd; in vec3 vWP;
uniform sampler2D uAtlas;
out vec4 o;
void main() {
  float a = texture(uAtlas, vUV).r * vB.a;
  if (a < 0.004) discard;
  vec3 c = vB.rgb;
  if (vAdd < 0.5) c = fowMix(c, fowAt(vWP.xz));
  float vis = 1.0 - smoothstep(0.55, 0.95, fowAt(vWP.xz));
  o = vec4(c * a * uEnc * vis, a * (1.0 - vAdd) * vis);
}`;

/* ---------- 후처리 ---------- */
SH.bloomPre = `
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uPx; uniform float uDec;
out vec4 o;
void main() {
  vec3 c = (texture(uTex, vUV + uPx * vec2(-0.5, -0.5)).rgb + texture(uTex, vUV + uPx * vec2(0.5, -0.5)).rgb
          + texture(uTex, vUV + uPx * vec2(-0.5, 0.5)).rgb + texture(uTex, vUV + uPx * vec2(0.5, 0.5)).rgb) * 0.25 * uDec;
  float br = max(c.r, max(c.g, c.b));
  float k = max(br - 1.15, 0.0) / max(br, 1e-4);
  o = vec4(min(c * k, vec3(24.0)) / uDec, 1.0);
}`;
SH.bloomDown = `
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uPx;
out vec4 o;
void main() {
  vec3 c = texture(uTex, vUV).rgb * 4.0;
  c += texture(uTex, vUV + uPx * vec2(-1.0, -1.0)).rgb + texture(uTex, vUV + uPx * vec2(1.0, -1.0)).rgb;
  c += texture(uTex, vUV + uPx * vec2(-1.0, 1.0)).rgb + texture(uTex, vUV + uPx * vec2(1.0, 1.0)).rgb;
  o = vec4(c / 8.0, 1.0);
}`;
SH.bloomUp = `
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uPx;
out vec4 o;
void main() {
  vec3 c = texture(uTex, vUV + uPx * vec2(-2.0, 0.0)).rgb + texture(uTex, vUV + uPx * vec2(2.0, 0.0)).rgb
         + texture(uTex, vUV + uPx * vec2(0.0, -2.0)).rgb + texture(uTex, vUV + uPx * vec2(0.0, 2.0)).rgb;
  c += (texture(uTex, vUV + uPx * vec2(-1.0, -1.0)).rgb + texture(uTex, vUV + uPx * vec2(1.0, -1.0)).rgb
      + texture(uTex, vUV + uPx * vec2(-1.0, 1.0)).rgb + texture(uTex, vUV + uPx * vec2(1.0, 1.0)).rgb) * 2.0;
  o = vec4(c / 12.0, 1.0);
}`;
SH.composite = `
in vec2 vUV; uniform sampler2D uScene, uBloom; uniform vec4 uP;      // 블룸 세기, 노출, 복호화 배율, 블룸 켜짐
out vec4 o;
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main() {
  vec3 c = texture(uScene, vUV).rgb * uP.z;
  if (uP.w > 0.5) c += texture(uBloom, vUV).rgb * uP.z * uP.x;
  c = aces(c * uP.y);
  c = pow(c, vec3(1.0 / 2.2));
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, c * vec3(0.93, 1.0, 1.08), (1.0 - l) * 0.55);                 // 그림자는 청록으로
  c = mix(c, c * vec3(1.06, 1.0, 0.93), l * 0.55);                         // 밝은 곳은 따뜻하게
  c = mix(vec3(l), c, 1.1);
  o = vec4(clamp(c, 0.0, 1.0), dot(c, vec3(0.299, 0.587, 0.114)));
}`;
SH.final = `
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uPx; uniform vec3 uP;      // FXAA 켜짐, 시간, 비네트
out vec4 o;
void main() {
  vec3 c;
  if (uP.x > 0.5) {
    float lNW = texture(uTex, vUV + uPx * vec2(-1.0, -1.0)).a, lNE = texture(uTex, vUV + uPx * vec2(1.0, -1.0)).a;
    float lSW = texture(uTex, vUV + uPx * vec2(-1.0, 1.0)).a, lSE = texture(uTex, vUV + uPx * vec2(1.0, 1.0)).a;
    vec4 m = texture(uTex, vUV);
    float lMin = min(m.a, min(min(lNW, lNE), min(lSW, lSE))), lMax = max(m.a, max(max(lNW, lNE), max(lSW, lSE)));
    vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
    float red = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
    dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + red), -8.0, 8.0) * uPx;
    vec4 a = 0.5 * (texture(uTex, vUV + dir * (1.0 / 3.0 - 0.5)) + texture(uTex, vUV + dir * (2.0 / 3.0 - 0.5)));
    vec4 b = a * 0.5 + 0.25 * (texture(uTex, vUV - dir * 0.5) + texture(uTex, vUV + dir * 0.5));
    c = (b.a < lMin || b.a > lMax) ? a.rgb : b.rgb;
  } else c = texture(uTex, vUV).rgb;
  vec2 q = vUV - 0.5;
  c *= 1.0 - dot(q, q) * uP.z;
  float n = fract(sin(dot(gl_FragCoord.xy + uP.y * 61.0, vec2(12.9898, 78.233))) * 43758.5453);
  c += (n - 0.5) * 0.012;
  o = vec4(c, 1.0);
}`;

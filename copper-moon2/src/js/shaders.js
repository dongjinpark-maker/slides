'use strict';
/* ============ shaders.js — GLSL 소스 ============ */

const MAX_LIGHTS = 12;
// 텍스처 자리는 모든 셰이더가 같이 쓴다. 한 프레임에 한 번만 묶으면 된다
const UNITS_TX = { uGA: 0, uGB: 1, uMA: 2, uMB: 3, uEnv: 4, uShadow: 5, uFow: 6, uNoise: 7, uTN: 8, uTM: 9, uWear: 10, uAO: 11, uDepth: 12, uScene: 13, uHT: 14, uAtlas: 15 };

// 장면 셰이더가 함께 쓰는 유니폼과 함수. 빛의 세기는 'π로 나눈 조도'라서 흰 면이 정면으로 받으면 그 값이 그대로 나온다
const SH_COMMON = GLSL_SKY + `
uniform mat4 uVP;
uniform vec3 uCamPos;
uniform float uTime;
uniform vec3 uSunDir;                 // 해를 향하는 방향
uniform vec3 uSunCol, uSkyCol, uGndCol;
uniform vec2 uFogP;                   // 안개 시작 거리, 밀도
uniform mat4 uShadowVP;
uniform vec4 uShadowP;                // 켜짐, 텍셀 크기(uv), 텍셀 크기(월드), 번짐 반지름(텍셀)
uniform sampler2DShadow uShadow;
uniform sampler2D uFow;
uniform vec3 uFowP;                   // 1/가로, 1/세로, 켜짐
uniform sampler2D uNoise;
uniform samplerCube uEnv;
uniform sampler2D uAO;
uniform vec3 uAOP;                    // 켜짐, 1/가로, 1/세로
uniform int uLN;
uniform vec4 uLP[${MAX_LIGHTS}];      // 점광원: 위치, 반지름
uniform vec3 uLC[${MAX_LIGHTS}];

vec3 toLin(vec3 c) { return c * c; }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float shadowAt(vec3 wp, vec3 n) {
  if (uShadowP.x < 0.5) return 1.0;
  float nl = clamp(dot(n, uSunDir), 0.0, 1.0);
  vec3 s = (uShadowVP * vec4(wp + n * uShadowP.z * (1.1 + 2.6 * (1.0 - nl)), 1.0)).xyz * 0.5 + 0.5;
  vec2 e = abs(s.xy - 0.5);
  if (max(e.x, e.y) > 0.498 || s.z > 1.0) return 1.0;
  float a = ign(gl_FragCoord.xy) * 6.2831853, ca = cos(a), sa = sin(a), r = 0.0, k = uShadowP.y * uShadowP.w;
  for (int i = 0; i < 9; i++) {
    float t = float(i) * 2.39996, q = sqrt((float(i) + 0.5) / 9.0) * k; vec2 o = vec2(cos(t), sin(t)) * q;
    r += textureLod(uShadow, vec3(s.xy + vec2(ca * o.x - sa * o.y, sa * o.x + ca * o.y), s.z - 0.0002), 0.0);
  }
  return mix(r / 9.0, 1.0, smoothstep(0.47, 0.498, max(e.x, e.y)));
}
// 얇은 먼지구름이 지나가며 드리우는 그늘
float cloudAt(vec2 xz) {
  vec2 p = xz / 2900.0 + uTime * vec2(0.0021, 0.0011);
  float n = texture(uNoise, p).r * 0.65 + texture(uNoise, p * 2.7 + 0.31).a * 0.35;
  return mix(0.52, 1.0, smoothstep(0.62, 0.42, n));
}
float fowAt(vec2 xz) {                 // 칸 경계가 드러나지 않게 흩뜨려 읽는다
  if (uFowP.z < 0.5) return 0.0;
  vec2 p = xz + (texture(uNoise, xz / 260.0 + uTime * vec2(0.0035, 0.0025)).gb - 0.5) * 30.0; const float r = 21.0;
  return (texture(uFow, (p + vec2(r, r * 0.4)) * uFowP.xy).r + texture(uFow, (p + vec2(-r * 0.4, r)) * uFowP.xy).r + texture(uFow, (p - vec2(r, r * 0.4)) * uFowP.xy).r + texture(uFow, (p - vec2(-r * 0.4, r)) * uFowP.xy).r) * 0.25;
}
// 전장의 안개: 탐험했지만 지금은 안 보이는 곳은 어둡고 흐리게, 미탐험 지역은 거의 검게
vec3 fowMix(vec3 c, float f) {
  float g = dot(c, vec3(0.3, 0.5, 0.2));
  c = mix(c, vec3(g) * vec3(0.72, 0.76, 0.84) * 0.36, smoothstep(0.03, 0.5, f));
  return c * (1.0 - smoothstep(0.5, 0.97, f) * 0.985);
}
vec3 fogCol(vec3 dir) { return skyBase(normalize(vec3(dir.x, max(dir.y, 0.0) + 0.03, dir.z)), uSunDir) * 0.92; }
float fogAmt(vec3 wp) {
  float d = max(length(wp - uCamPos) - uFogP.x, 0.0);
  return 1.0 - exp(-d * uFogP.y * mix(1.0, 0.35, smoothstep(0.0, 320.0, wp.y)));
}
vec3 atmos(vec3 c, vec3 wp) { return mix(c, fogCol(normalize(wp - uCamPos)), fogAmt(wp)); }
vec2 aoAt() { return uAOP.x < 0.5 ? vec2(1.0) : textureLod(uAO, gl_FragCoord.xy * uAOP.yz, 0.0).rg; }

/* 물리 기반 음영. ao = x 주변광, y 해가 닿는 정도 */
struct Surf { vec3 alb; float metal; float rough; vec3 N; vec3 V; vec3 wp; float ao; float sun; };
float specD(float nh, float a2) { float d = (nh * a2 - nh) * nh + 1.0; return a2 / (d * d); }      // π를 곱해 둔 값
float visG(float nl, float nv, float a2) { return 0.5 / (nl * sqrt(nv * nv * (1.0 - a2) + a2) + nv * sqrt(nl * nl * (1.0 - a2) + a2) + 1e-5); }
vec3 fres(vec3 f0, float u) { float p = pow(1.0 - u, 5.0); return f0 + (1.0 - f0) * p; }
vec3 shadeL(Surf s, vec3 f0, float a2, float nv, vec3 L, vec3 col) {
  float nl = dot(s.N, L); if (nl <= 0.0) return vec3(0.0);
  vec3 H = normalize(L + s.V); float nh = max(dot(s.N, H), 0.0), vh = max(dot(s.V, H), 0.0);
  vec3 F = fres(f0, vh);
  return (s.alb * (1.0 - s.metal) * (1.0 - F) + F * specD(nh, a2) * visG(nl, nv, a2)) * col * nl;
}
vec3 shade(Surf s) {
  // 화소보다 잘게 휘는 면은 거칠게 봐서 반짝이는 깜빡임을 줄인다
  vec3 dx = dFdx(s.N), dy = dFdy(s.N); float kv = min(0.28, (dot(dx, dx) + dot(dy, dy)) * 0.35);
  float a = s.rough * s.rough, a2 = clamp(a * a + kv, 0.0009, 1.0), nv = max(dot(s.N, s.V), 1e-3);
  vec3 f0 = mix(vec3(0.04), s.alb, s.metal);
  vec3 c = shadeL(s, f0, a2, nv, uSunDir, uSunCol * s.sun);
  // 하늘과 땅에서 오는 빛. 해가 비치는 땅이 되쏘는 따뜻한 빛이 옆면과 아랫면을 밝힌다
  float up = s.N.y * 0.5 + 0.5; vec3 sh = normalize(vec3(uSunDir.x, 0.0, uSunDir.z));
  vec3 irr = mix(uGndCol, uSkyCol, smoothstep(0.0, 1.0, up)) + vec3(0.14, 0.085, 0.05) * max(dot(s.N, sh), 0.0);
  vec3 ab = vec3(s.ao); ab = max(ab, ((ab * 0.6 - 0.35) * ab + 0.75) * ab * mix(vec3(1.0), 1.0 + s.alb, 0.5) );
  c += s.alb * (1.0 - s.metal) * irr * min(ab, vec3(1.0));
  vec3 R = reflect(-s.V, s.N); float ra = sqrt(sqrt(a2));
  vec4 r4 = ra * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04);
  float a004 = min(r4.x * r4.x, exp2(-9.28 * nv)) * r4.x + r4.y; vec2 eb = vec2(-1.04, 1.04) * a004 + r4.zw;
  float so = clamp(pow(nv + s.ao, exp2(-16.0 * ra - 1.0)) - 1.0 + s.ao, 0.0, 1.0);
  c += textureLod(uEnv, R, ra * ${(Tex.envMips - 1).toFixed(1)}).rgb * (f0 * eb.x + eb.y) * so * 0.92;
  for (int i = 0; i < ${MAX_LIGHTS}; i++) {
    if (i >= uLN) break;
    vec3 d = uLP[i].xyz - s.wp; float q = dot(d, d), k = q / (uLP[i].w * uLP[i].w);
    if (k < 1.0) { float w = 1.0 - k * k; c += shadeL(s, f0, max(a2, 0.02), nv, d * inversesqrt(q + 1e-4), uLC[i] * (w * w / (1.0 + k * 14.0))) * mix(0.5, 1.0, s.ao); }
  }
  return c;
}
`;

// 정점 셰이더가 쓰는 유니폼
const SH_VS = `
uniform mat4 uVP; uniform vec3 uCamPos; uniform float uTime;
`;
const SH = {};

/* ---------- 지형 ---------- */
SH.terrainV = SH_VS + `
invariant gl_Position;
layout(location=0) in vec3 aGrid;      // 청크 안의 자리 0..1, 치마
layout(location=1) in vec2 iOrg;
uniform sampler2D uHT;
out vec3 vWP;
void main() {
  vec2 xz = iOrg + aGrid.xy * ${CH_SIZE.toFixed(1)};
  ivec2 t = clamp(ivec2((xz - (${T_ORG.toFixed(1)})) / ${HT_STEP.toFixed(4)} + 0.5), ivec2(0), ivec2(${HT - 1}));
  vWP = vec3(xz.x, texelFetch(uHT, t, 0).r - aGrid.z * 14.0, xz.y);
  gl_Position = uVP * vec4(vWP, 1.0);
}`;

SH.depthF = `void main() {}`;

// 지면 질감 한 겹: 색·높이와 법선·거칠기·그늘
const SH_GROUND = `
uniform sampler2DArray uGA, uGB;
void layer(vec2 uv, float l, vec2 gx, vec2 gy, out vec4 A, out vec4 B) { A = textureGrad(uGA, vec3(uv, l), gx, gy); B = textureGrad(uGB, vec3(uv, l), gx, gy); }
// 세 방향에서 비춘 절벽 질감. 수직 방향은 늘 y라서 지층이 가로로 눕는다
void rockTri(vec3 p, vec3 n, float l, float sc, vec3 gx, vec3 gy, out vec4 A, out vec4 B, out vec3 Nw) {
  vec3 w = pow(abs(n), vec3(5.0)); w /= w.x + w.y + w.z;
  A = vec4(0.0); B = vec4(0.0); Nw = vec3(0.0); vec4 a, b;
  if (w.x > 0.02) { layer(p.zy * sc, l, gx.zy * sc, gy.zy * sc, a, b); A += a * w.x; B += b * w.x; vec2 t = b.xy * 2.0 - 1.0; Nw += normalize(vec3(n.x, n.y + t.y * 1.0, n.z + t.x)) * w.x; }
  if (w.z > 0.02) { layer(p.xy * sc + 0.37, l, gx.xy * sc, gy.xy * sc, a, b); A += a * w.z; B += b * w.z; vec2 t = b.xy * 2.0 - 1.0; Nw += normalize(vec3(n.x + t.x, n.y + t.y, n.z)) * w.z; }
  if (w.y > 0.02) { layer(p.xz * sc + 0.71, 4.0, gx.xz * sc, gy.xz * sc, a, b); A += a * w.y; B += b * w.y; vec2 t = b.xy * 2.0 - 1.0; Nw += normalize(vec3(n.x + t.x, n.y, n.z + t.y)) * w.y; }
  Nw = normalize(Nw);
}
`;
SH.terrainF = SH_COMMON + SH_GROUND + `
in vec3 vWP;
uniform vec2 uWorld;
uniform sampler2D uTN, uTM, uWear;
out vec4 o;
void main() {
  vec2 xz = vWP.xz, muv = (xz - (${T_ORG.toFixed(1)})) / ${T_SPAN.toFixed(1)};
  vec4 tn = texture(uTN, muv + ${(0.5 / HT).toFixed(8)}), ms = texture(uTM, muv);
  vec3 Ng; Ng.xz = tn.xy * 2.0 - 1.0; Ng.y = sqrt(max(0.02, 1.0 - dot(Ng.xz, Ng.xz)));
  vec4 wr = texture(uWear, xz / uWorld);
  vec2 wz = xz + (texture(uNoise, xz / 173.0).gb - 0.5) * 64.0;              // 얼룩의 경계가 격자를 따라 곧게 끊기지 않게 비튼다
  vec4 nL = texture(uNoise, wz / 1700.0), nM = texture(uNoise, wz.yx / 430.0 + 0.2);
  float slope = 1.0 - Ng.y, hgt = vWP.y;
  vec3 gx = dFdx(vWP), gy = dFdy(vWP);
  float wCl = smoothstep(0.10, 0.30, slope + (nM.r - 0.5) * 0.10);
  // 고원 위: 먼지와 자갈이 덮고, 비탈지거나 솟은 곳에만 바위가 드러난다
  float hi = smoothstep(17.0, 33.0, hgt), wTop = hi * (1.0 - wCl) * smoothstep(0.035, 0.13, slope + (tn.w - 0.5) * 0.35 + (nM.a - 0.5) * 0.12), g = 1.0 - wCl - wTop;
  float wGr = g * smoothstep(0.52, 0.76, nM.a * 0.55 + nL.r * 0.40 + ms.r * ms.r * 0.55 * (1.0 - hi * 0.6) + ms.g * 0.22 + slope * 1.4);
  float wHd = (g - wGr) * smoothstep(0.60, 0.80, nL.a * 0.6 + nM.r * 0.4) * (1.0 - ms.g) * (1.0 - hi) * 0.85;
  float wRg = max(0.0, g - wGr - wHd);
  const float SC = 1.0 / 256.0;
  vec2 uv = xz * SC, rq = vec2(xz.x * 0.8 - xz.y * 0.6, xz.x * 0.6 + xz.y * 0.8) * SC * 0.43;
  vec2 ux = gx.xz * SC, uy = gy.xz * SC, rx = vec2(gx.x * 0.8 - gx.z * 0.6, gx.x * 0.6 + gx.z * 0.8) * SC * 0.43, ry = vec2(gy.x * 0.8 - gy.z * 0.6, gy.x * 0.6 + gy.z * 0.8) * SC * 0.43;
  vec4 A, B; vec3 alb = vec3(0.0); vec2 nt = vec2(0.0); float rough = 0.0, cav = 0.0, wt = 0.0;
  // 질감의 높이로 섞는다: 자갈 틈에 모래가 차고, 굳은 땅의 금에 흙이 고인다
  if (wRg > 0.004) {
    vec4 A2, B2; layer(uv, 0.0, ux, uy, A, B); layer(rq, 0.0, rx, ry, A2, B2);
    float w = wRg * pow(0.25 + A.a, 3.0); vec2 t2 = B2.xy * 2.0 - 1.0; t2 = vec2(t2.x * 0.8 + t2.y * 0.6, -t2.x * 0.6 + t2.y * 0.8);
    alb += toLin(A.rgb) * (0.35 + 0.65 * toLin(A2.rgb) / vec3(0.276, 0.166, 0.101)) * w; nt += (B.xy * 2.0 - 1.0 + t2 * 0.9) * w; rough += B.z * w; cav += B.w * mix(1.0, B2.w, 0.6) * w; wt += w;
  }
  if (wGr > 0.004) { layer(uv * 1.55 + 0.3, 1.0, ux * 1.55, uy * 1.55, A, B); float w = wGr * pow(0.25 + A.a, 3.0); alb += toLin(A.rgb) * w; nt += (B.xy * 2.0 - 1.0) * 1.15 * w; rough += B.z * w; cav += B.w * w; wt += w; }
  if (wHd > 0.004) { layer(uv * 1.9 + 0.6, 2.0, ux * 1.9, uy * 1.9, A, B); float w = wHd * pow(0.25 + A.a, 3.0); alb += toLin(A.rgb) * w; nt += (B.xy * 2.0 - 1.0) * 0.75 * w; rough += B.z * w; cav += B.w * w; wt += w; }
  if (wTop > 0.004) {
    layer(uv * 1.05 + 0.1, 4.0, ux * 1.05, uy * 1.05, A, B); float w = wTop * pow(0.25 + A.a, 3.0); alb += toLin(A.rgb) * w; nt += (B.xy * 2.0 - 1.0) * w; rough += B.z * w; cav += B.w * w; wt += w;
  }
  float iw = 1.0 / max(wt, 1e-4); alb *= iw; nt *= iw; rough *= iw; cav *= iw;
  // 바퀴와 발자국이 다져 놓은 자리
  float tr = wr.r * (1.0 - wCl); nt *= 1.0 - tr * 0.6; alb *= 1.0 - tr * 0.34;
  vec3 N = wt > 0.001 ? normalize(Ng + vec3(nt.x, 0.0, nt.y) * 0.95) : Ng;
  // 큰 규모의 색 변화: 산화된 붉은 띠, 밝은 먼지
  alb *= mix(vec3(0.80, 0.79, 0.80), vec3(1.20, 1.17, 1.12), smoothstep(0.28, 0.74, nL.r));
  alb = mix(alb, alb * vec3(1.20, 0.88, 0.70), smoothstep(0.50, 0.82, nL.a) * 0.8) * 0.78;
  if (wCl > 0.004) {
    vec4 Ac, Bc; vec3 Nc; rockTri(vWP + vec3(0.0, nM.r * 9.0, 0.0), Ng, 3.0, 1.0 / 168.0, gx, gy, Ac, Bc, Nc);
    vec3 rk = toLin(Ac.rgb) * 0.92; float band = texture(uNoise, vec2(0.13, hgt / 260.0 + nL.r * 0.06)).r;
    rk *= mix(0.72, 1.22, smoothstep(0.3, 0.7, band)); rk = mix(rk, rk * vec3(1.18, 0.86, 0.68), smoothstep(0.52, 0.72, nM.a) * 0.6);
    rk = mix(rk, vec3(0.075, 0.150, 0.115), smoothstep(0.70, 0.95, nM.a * 0.7 + nL.g * 0.35) * 0.34);           // 녹청이 스며 나온 자리
    rk = mix(rk, vec3(0.115, 0.058, 0.032), smoothstep(0.72, 0.95, Nc.y) * 0.55);                               // 선반에 앉은 먼지
    float w = smoothstep(0.0, 1.0, wCl); alb = mix(alb, rk, w); N = normalize(mix(N, Nc, w)); rough = mix(rough, Bc.z, w); cav = mix(cav, Bc.w, w);
  }
  // 물가: 젖어서 어둡고 매끈하며, 물이 마른 자리에는 광물 띠가 남는다
  float wl = hgt - (${WATER_Y.toFixed(1)}) + (nM.r - 0.5) * 2.4, shore = smoothstep(0.02, 0.45, ms.g), wet = smoothstep(3.4, 0.0, wl) * shore;
  alb = mix(alb, alb * 1.25 + vec3(0.055, 0.075, 0.058), smoothstep(1.8, 3.0, wl) * smoothstep(5.2, 3.4, wl) * shore * 0.42 * (0.5 + cav * 0.5));
  alb *= mix(1.0, 0.42, wet); rough = mix(rough, 0.34, wet * 0.8);
  alb = mix(alb, vec3(0.040, 0.046, 0.034), smoothstep(-6.0, -15.0, hgt) * 0.7 * shore);
  // 분출구 둘레의 재, 광맥 둘레의 녹청 가루, 폭발 그을음
  alb = mix(alb, vec3(0.034, 0.028, 0.026), ms.b * (0.62 + 0.3 * nM.a)); alb = mix(alb, vec3(0.052, 0.120, 0.090) * (0.7 + 0.6 * nM.a), ms.a * smoothstep(0.35, 0.75, nM.r + ms.a * 0.4) * 0.5);
  alb = mix(alb, vec3(0.016, 0.014, 0.013), wr.g * 0.82); rough = mix(rough, 0.95, wr.g);
  vec2 ao2 = aoAt(); float sh = shadowAt(vWP, Ng) * cloudAt(xz);
  Surf s; s.alb = alb; s.metal = 0.0; s.rough = clamp(rough, 0.2, 1.0); s.N = N; s.V = normalize(uCamPos - vWP); s.wp = vWP;
  s.ao = tn.z * mix(1.0, cav, 0.85) * ao2.x; s.sun = sh * mix(1.0, cav, 0.45) * ao2.y;
  vec3 c = shade(s);
  vec2 q = max(-xz, xz - uWorld); c *= 1.0 - 0.34 * smoothstep(0.0, 200.0, max(q.x, q.y));
  c = fowMix(c, fowAt(xz));
  o = vec4(atmos(c, vWP), 1.0);
}`;

/* ---------- 바위 (인스턴싱) ---------- */
SH.rockV = SH_VS + `
invariant gl_Position;
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
layout(location=4) in vec4 iA;         // 위치, 방향
layout(location=5) in vec4 iB;         // 크기 xyz, 난수
out vec3 vWP, vN, vL; out float vR;
void main() {
  float c = cos(iA.w), s = sin(iA.w); vec3 p = aPos * iB.xyz, n = normalize(aNormal / iB.xyz);
  vWP = vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z) + iA.xyz; vN = vec3(c * n.x - s * n.z, n.y, s * n.x + c * n.z); vL = vec3(p.xz, vWP.y - iA.y) ; vR = iB.w;
  gl_Position = uVP * vec4(vWP, 1.0);
}`;
SH.rockF = SH_COMMON + SH_GROUND + `
in vec3 vWP, vN, vL; in float vR; out vec4 o;
void main() {
  vec3 N = normalize(vN), Nw, gx = dFdx(vWP), gy = dFdy(vWP); vec4 A, B;
  rockTri(vWP + vR * 170.0, N, vR > 0.5 ? 4.0 : 3.0, 1.0 / 90.0, gx, gy, A, B, Nw);
  vec3 alb = toLin(A.rgb) * mix(vec3(0.75, 0.72, 0.70), vec3(1.25, 1.12, 1.0), fract(vR * 7.3));
  float up = smoothstep(0.45, 0.95, Nw.y); alb = mix(alb, vec3(0.105, 0.053, 0.029), up * 0.5 * (0.4 + 0.6 * fract(vR * 13.7)));
  alb = mix(vec3(0.080, 0.040, 0.022), alb, smoothstep(-0.2, 1.6, vL.z));
  vec2 ao2 = aoAt(); Surf s; s.alb = alb; s.metal = 0.0; s.rough = B.z; s.N = normalize(mix(N, Nw, 0.85)); s.V = normalize(uCamPos - vWP); s.wp = vWP;
  s.ao = ao2.x * B.w * mix(0.55, 1.0, smoothstep(-0.6, 0.7, N.y)); s.sun = shadowAt(vWP, N) * cloudAt(vWP.xz) * ao2.y;
  vec3 c = fowMix(shade(s), fowAt(vWP.xz));
  o = vec4(atmos(c, vWP), 1.0);
}`;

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
void main() {
  vec4 p = uInvVP * vec4(vUV, 1.0, 1.0);
  vec3 d = normalize(p.xyz / p.w - uCamPos), dd = normalize(vec3(d.x, max(d.y, 0.0) + 0.03, d.z));
  vec3 c = skyBase(dd, uSunDir);
  // 높이 뜬 엷은 먼지 띠
  vec2 cp = d.xz / max(d.y + 0.11, 0.05) * 0.16 + uTime * 0.0006;
  float cl = texture(uNoise, cp * vec2(0.42, 1.0)).r * 0.6 + texture(uNoise, cp * vec2(1.1, 2.7)).a * 0.4;
  float cm = smoothstep(0.5, 0.86, cl) * smoothstep(0.02, 0.3, d.y);
  c = mix(c, c * 1.12 + vec3(0.13, 0.105, 0.085), cm * 0.65);
  // 모행성: 낮 하늘에 비쳐 보이는 큰 가스 행성. 대기에 가려 색이 옅다
  vec3 pc = normalize(vec3(-0.10, 0.155, -0.95)), pu = normalize(cross(vec3(0.0, 1.0, 0.0), pc)), pv = cross(pc, pu);
  float k = dot(d, pc);
  if (k > 0.0) {
    vec2 s = vec2(dot(d, pu), dot(d, pv)) / k / 0.165; float r2 = dot(s, s);
    vec2 e = vec2(s.x * 0.52 + s.y * 0.12, (s.y - s.x * 0.2) * 2.6);
    float er = length(e), rn = texture(uNoise, vec2(er * 1.7, 0.31)).r;
    float ring = smoothstep(0.70, 0.73, er) * smoothstep(1.12, 1.08, er) * (0.25 + 0.75 * smoothstep(0.35, 0.65, rn)) * (1.0 - smoothstep(0.0, 0.012, 0.012 - abs(er - 0.955)));
    bool front = (s.y - s.x * 0.2) < 0.0; vec3 L = normalize(pu * 0.66 - pv * 0.3 - pc * 0.62), pl = vec3(0.0); float cov = 0.0;
    float haze = 0.30 + 0.34 * smoothstep(0.04, 0.4, d.y);
    if (r2 < 1.0) {
      float z = sqrt(1.0 - r2); vec3 n = normalize(s.x * pu + s.y * pv - z * pc);
      float lon = asin(clamp(s.x / sqrt(max(1.0 - s.y * s.y, 1e-3)), -1.0, 1.0));
      vec2 q = vec2(lon * 0.16 + uTime * 0.0004, s.y * 0.5);
      float tb = texture(uNoise, q * vec2(1.0, 2.0)).r - 0.5, t2 = texture(uNoise, q * vec2(3.0, 9.0)).a - 0.5;
      float lat = asin(clamp(s.y, -1.0, 1.0)) + tb * 0.05, b1 = texture(uNoise, vec2(0.07, lat * 0.36)).r, b2 = texture(uNoise, vec2(0.57, lat * 1.1 + t2 * 0.03)).a;
      vec3 pcol = mix(vec3(0.46, 0.31, 0.21), vec3(0.80, 0.70, 0.58), smoothstep(0.3, 0.7, b1)); pcol = mix(pcol, vec3(0.42, 0.45, 0.42), smoothstep(0.55, 0.8, b2) * 0.45);
      float lit = smoothstep(-0.12, 0.9, dot(n, L)); pl = pcol * lit * (0.55 + 0.45 * z) * 1.15; cov = smoothstep(1.0, 0.975, r2);
      if (front) { pl = mix(pl, vec3(0.62, 0.53, 0.43), ring * 0.75); }
    } else if (ring > 0.0) { pl = vec3(0.60, 0.51, 0.41); cov = ring * 0.7; }
    c = mix(c, c * 0.62 + pl * haze * 1.25, cov * smoothstep(-0.01, 0.09, d.y));
  }
  float mu = dot(d, uSunDir); c += vec3(9.0, 7.2, 5.2) * smoothstep(0.99975, 0.99992, mu);
  o = vec4(c, 1.0);
}`;

/* ---------- 모델 (인스턴싱) ---------- */
SH.modelV = SH_VS + `
invariant gl_Position;
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec4 aColor;      // rgb, 팀색 비율
layout(location=3) in vec4 aMat;        // 발광, 거칠기, 부품 번호/255, 차폐
layout(location=8) in vec4 aMat2;       // 질감 번호/255, 금속성, 모서리(마모), 결정
layout(location=4) in vec4 iPosYaw;     // x, y, z, 방향
layout(location=5) in vec4 iAnim;       // 조준 방향, 위상, 움직임, 발사 반동
layout(location=6) in vec4 iTeam;       // 팀색 rgb, 건설 진행도
layout(location=7) in vec4 iMisc;       // 크기, 피격 섬광, 광석 운반, 체력 비율
layout(location=9) in vec4 iTilt;       // 지면 기울기 xz, 난수, 궤도가 굴러간 거리
uniform vec3 uTurret;                   // 포탑 회전축 위치
uniform vec4 uSpin;                     // 회전 부품 중심 xyz, 속도
uniform vec3 uSpinAxis;
uniform vec3 uLeg;                      // 다리 흔드는 각, 무릎 굽히는 각, 반동 거리
uniform vec4 uJoint;                    // 고관절 x, y, 무릎 x, y
uniform vec3 uCarry, uTrack;               // uTrack: 궤도 앞뒤 끝 x, 축 높이, 궤도판 간격
out vec3 vWP; out vec3 vN; out vec3 vOP; out vec3 vON; out vec4 vCol; out vec4 vMat; out vec4 vMat2; out vec4 vTeam; out vec4 vMisc; out vec3 vEx;
vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z); }
vec3 rotZ(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z); }
vec3 rotAx(vec3 p, vec3 k, float a) { float c = cos(a), s = sin(a); return p * c + cross(k, p) * s + k * dot(k, p) * (1.0 - c); }
void main() {
  vec3 p = aPos, n = aNormal;
  int part = int(aMat.z * 255.0 + 0.5);
  vOP = aPos; vON = aNormal;
  if (part == 1 || part == 5) {                       // 포탑 (5는 포신: 반동 포함)
    if (part == 5) p.x -= iAnim.w * uLeg.z;
    float a = iAnim.x - iPosYaw.w;
    p = rotY(p - uTurret, a) + uTurret; n = rotY(n, a);
  } else if (part == 2) {                             // 계속 도는 부품
    float a = uTime * uSpin.w + iAnim.y;
    p = rotAx(p - uSpin.xyz, uSpinAxis, a) + uSpin.xyz; n = rotAx(n, uSpinAxis, a);
  } else if (part == 3 || part == 4 || part == 8 || part == 9) {      // 다리: 허벅지(3, 4)와 정강이(8, 9)
    float ph = iAnim.y + (part == 4 || part == 9 ? 3.14159 : 0.0), th = sin(ph) * iAnim.z * uLeg.x, kn = -max(0.0, cos(ph)) * iAnim.z * uLeg.y;
    vec3 hip = vec3(uJoint.xy, 0.0), knee = vec3(uJoint.zw, 0.0);
    if (part >= 8) { p = rotZ(p - knee, kn - th * 0.35) + knee; n = rotZ(n, kn - th * 0.35); }
    p = rotZ(p - hip, th) + hip; n = rotZ(n, th);
  } else if (part == 6) {                             // 운반 중인 광석
    p = (p - uCarry) * iMisc.z + uCarry;
  } else if (part == 10) {                            // 궤도판: 굴러간 거리만큼 고리를 따라 민다
    float s = mod(iTilt.w, uTrack.z);
    if (abs(p.x) > uTrack.x) { vec3 c = vec3(sign(p.x) * uTrack.x, uTrack.y, 0.0); p = rotZ(p - c, -s / uTrack.y) + c; n = rotZ(n, -s / uTrack.y); } else p.x += p.y > uTrack.y ? s : -s;
  } else if (part == 11) {                            // 바퀴 세 축
    vec3 c = vec3(floor(p.x / uTrack.x + 0.5) * uTrack.x, uTrack.y, 0.0); float a = -mod(iTilt.w, 6.2831853 * uTrack.y) / uTrack.y; p = rotZ(p - c, a) + c; n = rotZ(n, a);
  } else if (part == 7) {                             // 몸통에 달린 포신
    p.x -= iAnim.w * uLeg.z;
  }
  p.y -= uJoint.y * (1.0 - cos(sin(iAnim.y) * iAnim.z * uLeg.x));     // 걸을 때 몸이 오르내린다
  vEx = vec3(p.y, iAnim.z, iTilt.z);
  p *= iMisc.x;
  p = rotY(p, iPosYaw.w); n = rotY(n, iPosYaw.w);
  vec3 up = normalize(vec3(iTilt.x, 1.0, iTilt.y)), T = normalize(cross(up, vec3(0.0, 0.0, 1.0))), B = cross(T, up);
  vWP = T * p.x + up * p.y + B * p.z + iPosYaw.xyz; vN = T * n.x + up * n.y + B * n.z;
  vCol = aColor; vMat = aMat; vMat2 = aMat2; vTeam = iTeam; vMisc = iMisc;
  gl_Position = uVP * vec4(vWP, 1.0);
}`;

const GLSL_TONE = `
// 필름처럼 밝은 곳이 색을 잃으며 흰색으로 넘어가는 톤 곡선 (AgX 근사)
vec3 agx(vec3 v) {
  v = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772, 0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104) * v;
  v = clamp((log2(max(v, 1e-10)) + 12.47393) / 16.5, 0.0, 1.0);
  vec3 x2 = v * v, x4 = x2 * x2;
  v = 15.5 * x4 * x2 - 40.14 * x4 * v + 31.96 * x4 - 6.868 * x2 * v + 0.4298 * x2 + 0.1191 * v - 0.00232;
  float l = dot(v, vec3(0.2126, 0.7152, 0.0722)); v = pow(max(v, 0.0), vec3(1.26)); v = mix(vec3(l * 0.93), v, 1.30);      // 대비와 채도를 조금 올린다
  v = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438, -0.0980208811401368, 1.15190312990417, -0.0980434501171241, -0.0990297440797205, -0.0989611768448433, 1.15107367264116) * v;
  return clamp(v, 0.0, 1.0);
}`;

// 짓는 중인 건물: 외벽보다 먼저 올라가는 철골
const GLSL_FRAME = `
bool steelFrame(vec3 p, vec3 n, float k, float prog) {
  if (prog < 0.005 || k > prog * 2.2 + 0.10) return false;
  vec3 a = abs(n); bool top = a.y > a.x && a.y > a.z; vec2 q = top ? p.xz : a.x > a.z ? p.zy : p.xy, c = vec2(12.0, top ? 12.0 : 9.0);
  vec2 f = fract(q / c), e = (0.5 - abs(f - 0.5)) * c, id = floor(q / c);
  float dg = abs(mod(id.x, 2.0) < 0.5 ? f.x - f.y : 1.0 - f.x - f.y) * c.y;
  return min(e.x, e.y) < 0.62 || (!top && dg < 0.5 && mod(id.x + id.y, 3.0) < 1.5);
}`;
SH.modelF = SH_COMMON + GLSL_TONE + GLSL_FRAME + `
in vec3 vWP; in vec3 vN; in vec3 vOP; in vec3 vON; in vec4 vCol; in vec4 vMat; in vec4 vMat2; in vec4 vTeam; in vec4 vMisc; in vec3 vEx;
uniform float uHeight, uPulse, uDirect, uTexS, uDust;
uniform sampler2DArray uMA, uMB;
out vec4 o;
void main() {
  if (uDirect > 0.5 && vEx.x < -2.0) discard;               // 초상화에는 땅에 묻힌 기초를 그리지 않는다
  vec3 team = toLin(vTeam.rgb), c;
  float cut = vTeam.a * uHeight;
  if (vTeam.a < 0.005) {                                     // 놓을 자리를 보여 주는 도면 (배치 미리보기)
    float f = 1.0 - abs(dot(normalize(vN), normalize(uCamPos - vWP))), g = step(0.90, fract(vWP.y * 0.16 - uTime * 0.5));
    if (ign(floor(gl_FragCoord.xy)) > 0.30 + 0.45 * f + 0.25 * g) discard;
    c = team * (0.35 + 1.1 * f * f + 0.5 * g);
  } else if (vTeam.a < 0.999 && vEx.x > cut) {
    // 아직 외벽이 없는 부분: 녹막이 칠을 한 철골
    if (!steelFrame(vOP, vON, vEx.x / uHeight, vTeam.a)) discard;
    Surf s; s.alb = vec3(0.30, 0.105, 0.045); s.metal = 0.15; s.rough = 0.62; s.N = normalize(vN); s.V = normalize(uCamPos - vWP); s.wp = vWP; s.ao = 0.85;
    s.sun = uDirect > 0.5 ? 1.0 : shadowAt(vWP, s.N) * cloudAt(vWP.xz);
    c = shade(s);
  } else {
    vec3 N = normalize(vN), V = normalize(uCamPos - vWP), an = abs(vON);
    // 상자 투영: 면이 향한 축으로 질감을 붙인다
    vec3 px = dFdx(vOP) * uTexS, py = dFdy(vOP) * uTexS, wx = dFdx(vWP), wy = dFdy(vWP); vec2 uv, dx, dy;
    if (an.y > an.x && an.y > an.z) { uv = vOP.xz; dx = px.xz; dy = py.xz; } else if (an.x > an.z) { uv = vOP.zy + 0.37; dx = px.zy; dy = py.zy; } else { uv = vOP.xy + 0.71; dx = px.xy; dy = py.xy; }
    if (uDirect > 0.5) { dx *= 2.6; dy *= 2.6; }                // 작은 초상화에서는 잔무늬를 뭉개 둔다
    float tx = floor(vMat2.x * 255.0 + 0.5); vec3 st = vec3(uv * uTexS, tx);
    vec4 A = textureGrad(uMA, st, dx, dy), B = textureGrad(uMB, st, dx, dy);
    vec3 p1 = cross(wy, N), p2 = cross(N, wx), T = p1 * dx.x + p2 * dy.x, Bt = p1 * dx.y + p2 * dy.y;
    float iv = inversesqrt(max(max(dot(T, T), dot(Bt, Bt)), 1e-12)); vec2 nt = A.xy * 2.0 - 1.0;
    vec3 Ns = normalize(N + (T * nt.x + Bt * nt.y) * iv * 0.95);
    float isTeam = vCol.a, metal = vMat2.y, rough = vMat.y, edge = vMat2.z;
    vec3 alb = toLin(mix(vCol.rgb, vTeam.rgb, isTeam)) * mix(1.0, 0.8, isTeam) * mix(1.0, 0.16 + 0.22 * clamp(vEx.x / uHeight, 0.0, 1.0), vMat2.w);
    alb = mix(alb, vec3(dot(alb, vec3(0.3, 0.5, 0.2))), isTeam * 0.14);
    alb *= 0.62 + 0.76 * B.x;
    rough = clamp(rough + (A.z - 0.5) * 0.34, 0.05, 1.0);
    if (tx < 0.5) {                                        // 도장면: 모서리가 까져 밑의 강철이 드러난다
      float chip = smoothstep(0.46, 0.60, B.y * 0.62 + edge * 0.36 + (A.z - 0.5) * 0.35);
      alb = mix(alb, vec3(0.30, 0.285, 0.27), chip); metal = mix(metal, 0.85, chip); rough = mix(rough, 0.46, chip);
      float grime = smoothstep(0.35, 0.95, B.z); alb *= 1.0 - grime * 0.36; rough = mix(rough, 0.8, grime * 0.5);
    } else if (tx < 2.5) { float ru = smoothstep(0.62, 0.86, B.z * 0.6 + A.z * 0.5); alb = mix(alb, vec3(0.11, 0.052, 0.026), ru * 0.6); metal *= 1.0 - ru * 0.7; rough = mix(rough, 0.85, ru); alb *= 1.0 + edge * 0.5; }
    // 위로 향한 면과 바닥 가까운 곳에 흙먼지가 앉는다
    float low = smoothstep(uDust, 0.0, vEx.x), du = clamp((smoothstep(0.45, 0.98, N.y) * 0.34 + low * 0.72) * (0.45 + B.z * 0.9), 0.0, 0.85) * (1.0 - vMat.x) * (tx == 7.0 ? 0.35 : 1.0) * (1.0 - vMat2.w);
    alb = mix(alb, vec3(0.125, 0.068, 0.039), du); metal *= 1.0 - du; rough = mix(rough, 0.92, du);
    // 손상되면 군데군데 그을린다
    float dmg = 1.0 - smoothstep(0.05, 0.75, vMisc.w), bn = smoothstep(0.75 - dmg * 0.7, 1.0 - dmg * 0.55, B.z * 0.55 + A.z * 0.55);
    alb = mix(alb, vec3(0.014), bn * dmg * 0.95); rough = mix(rough, 0.95, bn * dmg); metal *= 1.0 - bn * dmg * 0.8;
    if (vMat2.w > 0.5) rough = 0.10 + 0.14 * A.z;
    vec2 ao2 = uDirect > 0.5 ? vec2(1.0) : aoAt();
    Surf s; s.alb = alb; s.metal = metal; s.rough = rough; s.N = Ns; s.V = V; s.wp = vWP; s.ao = vMat.w * mix(1.0, A.w, 0.8) * ao2.x;
    s.sun = (uDirect > 0.5 ? smoothstep(0.1, 0.55, vMat.w) : shadowAt(vWP, N) * cloudAt(vWP.xz)) * mix(1.0, A.w, 0.5) * ao2.y;
    c = shade(s);
    if (vMat2.w > 0.5) {                                   // 광석 결정: 빛이 속으로 스며 가장자리가 밝다
      float th = pow(1.0 - abs(dot(Ns, V)), 2.0), up = clamp(vEx.x / uHeight, 0.0, 1.0), bk = clamp(0.5 - 0.5 * dot(Ns, uSunDir), 0.0, 1.0);
      vec3 rf = refract(-V, N, 0.64), body = toLin(vCol.rgb), deep = mix(vec3(0.04, 0.60, 0.52), vec3(1.5, 1.40, 1.62), up * up);
      // 속의 금과 흐린 결: 꺾인 시선을 따라 두 깊이에서 읽어 겉면과 따로 움직이게 한다
      vec3 q1 = vOP + rf * 1.6, q2 = vOP + rf * 4.2;
      float v1 = texture(uNoise, vec2(q1.x + q1.z * 0.7, q1.y * 0.55 + q1.z * 0.3) / 21.0).r, v2 = texture(uNoise, vec2(q2.z - q2.x * 0.6, q2.y * 0.5 - q2.x * 0.3) / 34.0).a;
      float crk = smoothstep(0.035, 0.0, abs(v1 - 0.5)), milk = smoothstep(0.42, 0.75, v2);
      vec3 inn = textureLod(uEnv, reflect(rf, normalize(vec3(N.z, 0.25, -N.x))), 1.5).rgb;
      c += body * deep * (inn * (0.45 + 1.3 * milk) * (0.25 + 0.75 * up) + uSunCol * s.sun * (0.05 + 0.14 * crk + 0.26 * milk * up + 0.30 * bk * up + 0.30 * up * up + 0.10 * th) + 0.35 * up) * (0.25 + 0.75 * vMat.w);
      // 매끈한 면마다 다른 하늘이 비친다
      vec3 Rf = reflect(-V, normalize(mix(N, Ns, 0.4))); c += textureLod(uEnv, Rf, 0.6).rgb * vec3(0.80, 1.0, 0.95) * (0.13 + 0.7 * pow(1.0 - max(dot(N, V), 0.0), 4.0)) * vMat.w * ao2.x;
    }
    float pulse = mix(1.0, 0.45 + 0.55 * sin(uTime * 6.0 + vEx.z * 20.0), uPulse * vEx.y);
    vec3 em = toLin(mix(vCol.rgb, mix(vTeam.rgb, vec3(1.0), 0.18), isTeam)); c += em * vMat.x * vMat.x * 9.0 * pulse * (1.0 - vMat2.w);
    c += (vec3(1.0, 0.85, 0.7) + team) * 0.35 * vMisc.y;
  }
  if (uDirect > 0.5) { o = vec4(agx(c * 1.45), 1.0); return; }
  c = fowMix(c, fowAt(vWP.xz));
  o = vec4(atmos(c, vWP), 1.0);
}`;

SH.modelShadowF = GLSL_FRAME + `
in vec4 vTeam; in vec3 vEx, vOP, vON;
uniform float uHeight;
void main() { if (vTeam.a < 0.999 && vEx.x > vTeam.a * uHeight && !steelFrame(vOP, vON, vEx.x / uHeight, vTeam.a)) discard; }`;

/* ---------- 깊이를 읽는 셰이더가 함께 쓰는 것 ---------- */
const SH_DEPTH = `
uniform sampler2D uDepth; uniform vec2 uNF; uniform mat4 uInvVP; uniform vec2 uRes;
float linZ(float d) { return 2.0 * uNF.x * uNF.y / (uNF.y + uNF.x - (d * 2.0 - 1.0) * (uNF.y - uNF.x)); }
float sceneZ(vec2 fc) { return linZ(texelFetch(uDepth, ivec2(fc), 0).r); }
vec3 sceneWP(vec2 fc) { float d = texelFetch(uDepth, ivec2(fc), 0).r; vec4 p = uInvVP * vec4(fc / uRes * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
`;

/* ---------- 화면 공간 그늘 + 짧은 접지 그림자 (절반 해상도) ---------- */
SH.ssao = SH_DEPTH + `
in vec2 vUV; uniform vec3 uPI; uniform vec3 uSunV; uniform vec2 uHalf; out vec4 o;      // uPI: 1/proj00, 1/proj11, 반지름의 화면 배율
vec3 P(ivec2 t) { t = clamp(t, ivec2(0), ivec2(uRes) - 1); float z = linZ(texelFetch(uDepth, t, 0).r); return vec3(((vec2(t) + 0.5) / uRes * 2.0 - 1.0) * uPI.xy * z, -z); }
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy) * 2; vec3 p = P(c);
  if (p.z < -9000.0) { o = vec4(1.0, 1.0, 0.0, 1.0); return; }
  vec3 r = P(c + ivec2(1, 0)) - p, l = p - P(c - ivec2(1, 0)), u = P(c + ivec2(0, 1)) - p, d = p - P(c - ivec2(0, 1));
  vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(d.z) ? u : d));
  float g = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))), s = 0.0;
  for (int k = 0; k < 2; k++) {                                              // 넓은 그늘과 좁은 틈
    float R = k == 0 ? 26.0 : 7.0, rad = clamp(R * uPI.z / -p.z, 3.0, 150.0), q = 0.0;
    for (int i = 0; i < 8; i++) {
      float a = (float(i) + 0.5 + g * 0.5) / 8.5, t = a * 6.2831853 * 3.0 + g * 6.2831853 + float(k); vec3 v = P(c + ivec2(vec2(cos(t), sin(t)) * a * rad)) - p;
      float vv = dot(v, v), vn = dot(v, n) - 0.02 * sqrt(-p.z) * 0.35, f = max(1.0 - vv / (R * R), 0.0); q += f * f * max(vn, 0.0) / sqrt(vv + 0.2);
    }
    s += q / 8.0 * (k == 0 ? 2.1 : 1.5);
  }
  float cs = 1.0; vec3 sp = p + n * 0.35;                                    // 해 쪽으로 짧게 더듬어 발밑 그림자를 찾는다
  if (dot(n, uSunV) > 0.0) for (int i = 0; i < 10; i++) {
    vec3 q = sp + uSunV * (float(i) + g + 0.3) * 1.15; vec2 uv = q.xy / (uPI.xy * -q.z) * 0.5 + 0.5; if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) break;
    float dz = -q.z - linZ(texelFetch(uDepth, ivec2(uv * uRes), 0).r); if (dz > 0.25 && dz < 6.0) { cs = smoothstep(4.0, 10.0, float(i)); break; }
  }
  o = vec4(clamp(1.0 - s, 0.05, 1.0), cs, clamp(-p.z / 6000.0, 0.0, 1.0), 1.0);
}`;
SH.aoBlur = `
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uPx; out vec4 o;
void main() {
  vec4 c = textureLod(uTex, vUV, 0.0); vec2 s = c.rg * 1.0; float w = 1.0;
  for (int i = 1; i <= 3; i++) for (int k = -1; k <= 1; k += 2) {
    vec4 t = textureLod(uTex, vUV + uPx * float(i * k), 0.0); float q = exp(-float(i * i) * 0.16) * max(0.0, 1.0 - abs(t.b - c.b) * 6000.0 / 9.0); s += t.rg * q; w += q;
  }
  o = vec4(s / w, c.b, 1.0);
}`;

/* ---------- 물 ---------- */
SH.waterV = SH_VS + `
uniform vec4 uRect;
out vec3 vWP;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  vWP = vec3(mix(uRect.x, uRect.z, c.x), ${WATER_Y.toFixed(1)}, mix(uRect.y, uRect.w, c.y));
  gl_Position = uVP * vec4(vWP, 1.0);
}`;
SH.waterF = SH_COMMON + SH_DEPTH + `
in vec3 vWP; uniform sampler2D uScene, uTM; out vec4 o;
void main() {
  if (texture(uTM, (vWP.xz - (${T_ORG.toFixed(1)})) / ${T_SPAN.toFixed(1)}).g < 0.02) discard;
  vec3 V = normalize(uCamPos - vWP), wp = sceneWP(gl_FragCoord.xy); float z = 1.0 / gl_FragCoord.w;
  if (sceneZ(gl_FragCoord.xy) < z - 0.05) discard;
  float dep = vWP.y - wp.y; vec2 t = vWP.xz;
  // 바람에 이는 잔물결 네 겹
  vec2 g = (texture(uNoise, t / 230.0 + uTime * vec2(0.0062, 0.0031)).gb - 0.5) * 0.55 + (texture(uNoise, t.yx / 97.0 - uTime * vec2(0.0085, 0.0112)).bg - 0.5) * 0.6
         + (texture(uNoise, t / 41.0 + uTime * vec2(-0.021, 0.017)).gb - 0.5) * 0.5 + (texture(uNoise, t.yx / 17.0 + uTime * vec2(0.035, 0.041)).bg - 0.5) * 0.35;
  float far = smoothstep(3600.0, 700.0, z); vec3 N = normalize(vec3(g.x * 0.30 * far, 1.0, g.y * 0.30 * far));
  vec2 fc = gl_FragCoord.xy + N.xz * uRes.y * 0.10 * clamp(dep / 8.0, 0.0, 1.0) * vec2(1.0, -1.0); fc = clamp(fc, vec2(1.0), uRes - 1.0);
  if (sceneZ(fc) < z) fc = gl_FragCoord.xy;
  vec3 bp = sceneWP(fc), under = textureLod(uScene, fc / uRes, 0.0).rgb; float path = max(length(bp - vWP), 0.0), vd = max(vWP.y - bp.y, 0.0);
  vec3 tr = exp(-(path * 0.6 + vd * 0.6) * vec3(0.155, 0.066, 0.078)), scat = vec3(0.018, 0.052, 0.050) * (uSunCol * 0.36 + uSkyCol);     // 구리 염이 녹은 청록 물
  float sh = shadowAt(vWP, vec3(0.0, 1.0, 0.0)) * cloudAt(t);
  vec3 c = under * tr + scat * (1.0 - tr) * mix(0.45, 1.0, sh);
  float nv = max(dot(N, V), 0.02), F = 0.02 + 0.98 * pow(1.0 - nv, 5.0); vec3 R = reflect(-V, N); R.y = abs(R.y);
  c = mix(c, textureLod(uEnv, R, 0.7).rgb, F * 0.9);
  vec3 H = normalize(V + uSunDir); float a2 = 0.0016 + 0.004 * (1.0 - far); c += uSunCol * sh * specD(max(dot(N, H), 0.0), a2) * 0.25 * (0.02 + 0.98 * pow(1.0 - max(dot(V, H), 0.0), 5.0)) * 0.9;
  float fo = smoothstep(1.5, 0.1, dep) * smoothstep(0.42, 0.66, texture(uNoise, t / 47.0 + uTime * 0.006).r + 0.10 * sin(uTime * 0.9 + t.x * 0.06 + t.y * 0.05)); c = mix(c, vec3(0.40, 0.42, 0.37) * (0.35 + 0.75 * sh), fo * 0.42);
  c = fowMix(c, fowAt(t)); float al = smoothstep(0.0, 0.9, dep) * smoothstep(0.02, 0.10, texture(uTM, (t - (${T_ORG.toFixed(1)})) / ${T_SPAN.toFixed(1)}).g);      // 호수 밖의 얕은 웅덩이는 그리지 않는다
  o = vec4(atmos(c, vWP) * al, al);
}`;

/* ---------- 바닥 데칼: 깊이에서 지면 위치를 되찾아 굴곡을 따라 붙인다 ---------- */
SH.decalV = SH_VS + `
layout(location=0) in vec4 iA;      // x, z, 반폭 x, 반폭 z
layout(location=1) in vec4 iB;      // 색, 불투명도
layout(location=2) in vec4 iC;      // 종류, 회전, 매개변수 2개
uniform sampler2D uHT;
flat out vec4 vA; flat out vec4 vB; flat out vec4 vC;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  float cr = cos(iC.y), sr = sin(iC.y);
  vec2 q = vec2(c.x * (iA.z * 1.04 + 9.0), c.y * (iA.w * 1.04 + 9.0));
  q = vec2(q.x * cr - q.y * sr, q.x * sr + q.y * cr);
  ivec2 t = clamp(ivec2((iA.xy - (${T_ORG.toFixed(1)})) / ${HT_STEP.toFixed(4)}), ivec2(0), ivec2(${HT - 1}));
  vA = iA; vB = iB; vC = iC;
  gl_Position = uVP * vec4(iA.x + q.x, min(texelFetch(uHT, t, 0).r, 60.0), iA.y + q.y, 1.0);
}`;
SH.decalF = SH_COMMON + SH_DEPTH + `
flat in vec4 vA; flat in vec4 vB; flat in vec4 vC;
uniform sampler2D uHT;
out vec4 o;
void main() {
  vec3 wp = sceneWP(gl_FragCoord.xy);
  vec2 q = wp.xz - vA.xy; float cr = cos(vC.y), sr = sin(vC.y); vec2 uv = vec2(q.x * cr + q.y * sr, -q.x * sr + q.y * cr) / vA.zw;
  if (abs(uv.x) > 1.0 || abs(uv.y) > 1.0) discard;
  float th = texelFetch(uHT, clamp(ivec2((wp.xz - (${T_ORG.toFixed(1)})) / ${HT_STEP.toFixed(4)}), ivec2(0), ivec2(${HT - 1})), 0).r;
  int t = int(vC.x + 0.5);
  float onG = smoothstep(3.2, 1.4, wp.y - th); if (t == 4 || t == 5 || t == 3) onG = max(onG, smoothstep(9.0, 5.0, wp.y - th));
  if (onG <= 0.0) discard;
  float r = length(uv), a = 0.0, add = 0.0; vec3 col = vB.rgb;
  if (t == 0) a = smoothstep(1.0, 0.5, r);                                        // 부드러운 원
  else if (t == 1) {                                                              // 선택 고리
    float w = vC.z; a = smoothstep(w, w * 0.35, abs(r - (1.0 - w * 1.2)));
    if (vC.w > 0.5) { float g = atan(uv.y, uv.x) / 6.2831853; a *= smoothstep(0.08, 0.2, abs(fract(g * vC.w + uTime * 0.18) - 0.5)); }
    a += smoothstep(1.0, 0.0, r) * 0.07; add = 0.75;
  } else if (t == 2) {                                                            // 그을음
    vec4 n = texture(uNoise, wp.xz / 71.0); float ray = 0.5 + 0.5 * sin(atan(uv.y, uv.x) * 9.0 + n.a * 9.0);
    a = smoothstep(1.0, 0.2, r + (n.r - 0.5) * 0.7 + ray * 0.22 * r) * 0.62; col = vec3(0.016, 0.013, 0.012);
  } else if (t == 3) { a = pow(max(1.0 - r, 0.0), 2.2); add = 1.0; }              // 빛 번짐
  else if (t == 4) {                                                              // 건물 선택 모서리 표시
    vec2 e = abs(uv); float m = max(e.x, e.y), f = smoothstep(vC.z * 2.2, vC.z, abs(m - (1.0 - vC.z * 1.4))); a = f * step(0.52, min(e.x, e.y)); add = 0.75;
  } else if (t == 5) { vec2 e = abs(uv); float m = max(e.x, e.y); a = step(m, 0.94) * (0.26 + 0.5 * smoothstep(0.78, 0.92, m)); add = 0.6; }     // 배치 칸
  else if (t == 6) {                                                              // 충격파에 밀려나는 먼지 고리
    vec4 n = texture(uNoise, wp.xz / 53.0); a = smoothstep(0.16, 0.0, abs(r - vC.z * 0.9)) * (1.0 - vC.z) * (0.4 + 0.9 * n.r); add = 0.35;
  } else if (t == 7) { float g = atan(uv.y, uv.x) / 6.2831853; a = smoothstep(vC.z, vC.z * 0.3, abs(r - (1.0 - vC.z))) * step(0.5, fract(g * vC.w + uTime * 0.03)); add = 0.7; }  // 사거리 점선
  else if (t == 8) { float rr = 1.0 - vC.z * 0.75; a = smoothstep(0.1, 0.03, abs(r - rr)) * (1.0 - vC.z) + smoothstep(0.26, 0.0, r) * (1.0 - vC.z) * 0.8; add = 0.8; }          // 지시 표식
  a *= vB.a * onG;
  if (a < 0.003) discard;
  if (add < 0.5) col = fowMix(col, fowAt(wp.xz));
  o = vec4(atmos(col, wp) * a, a * (1.0 - add));
}`;

/* ---------- 파티클 (빌보드 / 방향 줄기) ---------- */
SH.partV = SH_VS + `
layout(location=0) in vec4 iA;      // 위치, 크기
layout(location=1) in vec4 iB;      // 색 (HDR), 불투명도
layout(location=2) in vec4 iC;      // 방향 xyz, 길이 (0이면 빌보드)
layout(location=3) in vec4 iD;      // 회전, 스프라이트 번호, 가산 비율, 나이
uniform vec3 uCamR, uCamU;
out vec2 vUV; out vec4 vB; out vec3 vWP; flat out vec4 vD; out vec4 vR; out float vZ;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0; vec3 wp; vR = vec4(1.0, 0.0, 0.0, 1.0);
  if (iC.w > 0.0) {
    vec3 side = normalize(cross(iC.xyz, normalize(uCamPos - iA.xyz)));
    wp = iA.xyz + iC.xyz * (c.x * iC.w * 0.5) + side * (c.y * iA.w);
  } else {
    float cr = cos(iD.x), sr = sin(iD.x); vec2 q = vec2(c.x * cr - c.y * sr, c.x * sr + c.y * cr);
    wp = iA.xyz + (uCamR * q.x + uCamU * q.y) * iA.w; vR = vec4(cr, sr, -sr, cr);
  }
  vUV = (vec2(mod(iD.y, 4.0), floor(iD.y / 4.0)) + clamp(c * 0.5 + 0.5, 0.012, 0.988)) * 0.25;
  vB = iB; vWP = wp; vD = vec4(iD.yzw, iA.w); gl_Position = uVP * vec4(wp, 1.0); vZ = gl_Position.w;
}`;
SH.partF = SH_COMMON + SH_DEPTH + `
in vec2 vUV; in vec4 vB; in vec3 vWP; flat in vec4 vD; in vec4 vR; in float vZ;
uniform sampler2D uAtlas; uniform vec3 uCamR, uCamU, uCamF;
out vec4 o;
void main() {
  vec4 t = texture(uAtlas, vUV); float a = t.r, add = vD.y, spr = vD.x;
  bool fire = spr == 6.0, puff = spr == 1.0 || spr == 2.0 || fire || spr == 8.0;
  if (puff) { float th = vD.z * vD.z * 0.62; a = smoothstep(th, th + 0.5, a) * mix(1.0, 0.75, vD.z); }           // 나이가 들수록 엷은 데부터 찢어진다
  a *= vB.a;
  float dz = sceneZ(gl_FragCoord.xy) - vZ, soft = add > 0.5 && !fire ? 3.0 : clamp(vD.w * 0.55, 2.0, 26.0); a *= clamp(dz / soft + (add > 0.5 ? 0.6 : 0.12), 0.0, 1.0) * step(-soft * 0.4, dz);
  if (add < 0.5) a *= smoothstep(90.0, 320.0, vZ);
  if (a < 0.003) discard;
  vec3 c = vB.rgb;
  if (fire) c *= mix(vec3(0.50, 0.13, 0.05), vec3(1.25, 1.1, 0.9), smoothstep(0.2, 0.85, t.r * (1.0 - vD.z * 0.6)) * t.a);       // 불꽃: 바깥은 검붉고 속은 밝다
  else if (add < 0.5) {
    // 연기: 뭉게뭉게한 굴곡에 해가 비치고, 빛이 속을 지나 퍼진다
    vec2 n2 = t.gb * 2.0 - 1.0; n2 = vec2(n2.x * vR.x + n2.y * vR.z, n2.x * vR.y + n2.y * vR.w); vec3 N = normalize(uCamR * n2.x + uCamU * n2.y - uCamF * sqrt(max(0.05, 1.0 - dot(n2, n2))));
    float l = clamp(dot(N, uSunDir) * 0.62 + 0.38, 0.0, 1.0); vec3 lit = uSunCol * l * l * 1.1 * cloudAt(vWP.xz) + mix(uGndCol, uSkyCol, N.y * 0.5 + 0.5) * 0.9;
    for (int i = 0; i < ${MAX_LIGHTS}; i++) { if (i >= uLN) break; vec3 d = uLP[i].xyz - vWP; float k = dot(d, d) / (uLP[i].w * uLP[i].w); if (k < 1.0) lit += uLC[i] * (1.0 - k) * (1.0 - k) / (1.0 + k * 14.0) * 0.35; }
    c = c * lit * mix(0.62, 1.0, t.a); c = fowMix(atmos(c, vWP), fowAt(vWP.xz));
  }
  float vis = 1.0 - smoothstep(0.55, 0.95, fowAt(vWP.xz));
  o = vec4(c * a * vis, a * (1.0 - add) * vis);
}`;
// 스프라이트 아틀라스: r = 짙기, gb = 굴곡의 방향, a = 속 그늘
SH.atlas = GLSL_NOISE + `
in vec2 vUV; out vec4 o;
float puff(vec2 p, int s) {                                       // 여러 덩어리가 겹친 연기 뭉치
  float h = 0.0;
  for (int i = 0; i < 26; i++) { vec3 r = rnd3(ivec2(i, s), 7); float a = r.x * 6.2831853, d = sqrt(r.y) * 0.56, R = mix(0.16, 0.40, r.z) * (1.0 - d * 0.45); vec2 q = p - vec2(cos(a), sin(a)) * d; h = max(h, sqrt(max(0.0, R * R - dot(q, q))) + (0.56 - d) * 0.42); }
  float n = fbm(p * 3.2 + float(s) * 7.0, 0, 6, s); return h + n * 0.30 * smoothstep(0.0, 0.25, h) - 0.05;
}
void main() {
  vec2 g = vUV * 4.0, ce = floor(g), p = fract(g) * 2.0 - 1.0; int k = int(ce.x + ce.y * 4.0); float r = length(p), a = 0.0; vec3 e = vec3(0.5, 0.5, 1.0);
  float u = p.x, v = p.y;
  if (k == 1 || k == 2 || k == 6 || k == 8) {
    int s = k * 5; float h = puff(p, s), q = 0.02, hx = puff(p + vec2(q, 0.0), s), hy = puff(p + vec2(0.0, q), s);
    a = smoothstep(0.02, k == 8 ? 0.85 : 0.52, h) * smoothstep(1.0, 0.72, r); if (k == 8) a *= 0.8;
    e = vec3(clamp(-vec2(hx - h, hy - h) / q * 0.42, -1.0, 1.0) * 0.5 + 0.5, clamp(0.35 + h * 0.9, 0.0, 1.0));
  } else if (k == 0) a = exp(-r * r * 3.8) * smoothstep(1.0, 0.7, r);
  else if (k == 3) { float an = atan(v, u), ry = pow(0.5 + 0.5 * gn(vec2(an * 3.5, 3.0), 0, 5), 2.0) ; a = clamp(exp(-r * r * 13.0) + exp(-r * 4.2) * ry * 1.5, 0.0, 1.0) * smoothstep(1.0, 0.6, r); }
  else if (k == 4) a = exp(-v * v * 11.0) * smoothstep(1.0, 0.25, abs(u)) * (0.35 + 0.65 * (u * 0.5 + 0.5));
  else if (k == 5) a = exp(-pow((r - 0.8) / 0.075, 2.0));
  else if (k == 7) a = smoothstep(0.6, 0.22, r);
  else if (k == 9) a = exp(-v * v * 9.0) * smoothstep(1.0, 0.86, abs(u));
  o = vec4(a, e);
}`;

/* ---------- 지면에 남는 자국 (궤도, 발자국) ---------- */
SH.wearV = `
layout(location=0) in vec4 iA;      // x, z, 반폭, 반길이
layout(location=1) in vec4 iB;      // 방향, 세기, 종류, 채널(0 다져짐, 1 그을음)
uniform vec2 uWorld; out vec2 vP; out vec4 vB; out vec2 vS;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0, q = vec2(c.x * iA.w, c.y * iA.z); float cr = cos(iB.x), sr = sin(iB.x);
  vP = c; vB = iB; vS = iA.zw; gl_Position = vec4((iA.xy + vec2(q.x * cr - q.y * sr, q.x * sr + q.y * cr)) / uWorld * 2.0 - 1.0, 0.0, 1.0);
}`;
SH.wearF = `
in vec2 vP; in vec4 vB; in vec2 vS; out vec4 o;
void main() {
  float a = vB.z < 0.5 ? smoothstep(1.0, 0.5, abs(vP.y)) * smoothstep(1.0, 0.6, abs(vP.x)) * (0.55 + 0.45 * step(0.5, fract(vP.x * vS.y / 3.6))) : smoothstep(1.0, 0.4, length(vP));
  a *= vB.y; o = vB.w < 0.5 ? vec4(a, 0.0, 0.0, a) : vec4(0.0, a, 0.0, a);
}`;

/* ---------- 후처리 ---------- */
SH.copy = `in vec2 vUV; uniform sampler2D uTex; out vec4 o; void main() { o = textureLod(uTex, vUV, 0.0); }`;
SH.flat = `uniform vec4 uCol; out vec4 o; void main() { o = uCol; }`;
SH.bloomPre = `
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uPx;
out vec4 o;
vec3 s(vec2 d) { vec3 c = min(texture(uTex, vUV + uPx * d).rgb, vec3(40.0)); return c / (1.0 + max(c.r, max(c.g, c.b))); }      // 작은 점이 번쩍이지 않게 눌러서 평균 낸다
void main() {
  vec3 c = (s(vec2(-0.5, -0.5)) + s(vec2(0.5, -0.5)) + s(vec2(-0.5, 0.5)) + s(vec2(0.5, 0.5))) * 0.25; c /= max(1.0 - max(c.r, max(c.g, c.b)), 0.03);
  float br = max(c.r, max(c.g, c.b)), k = max(br - 1.0, 0.0) / max(br, 1e-4);
  o = vec4(c * (k + 0.03), 1.0);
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
SH.composite = GLSL_TONE + `
in vec2 vUV; uniform sampler2D uTex, uBloom; uniform vec4 uP;      // 블룸 세기, 노출, -, 블룸 켜짐
out vec4 o;
void main() {
  vec3 c = texture(uTex, vUV).rgb;
  if (uP.w > 0.5) c += texture(uBloom, vUV).rgb * uP.x;
  c = agx(c * uP.y);
  o = vec4(c, dot(c, vec3(0.299, 0.587, 0.114)));
}`;
SH.final = `
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uPx; uniform vec4 uP;      // FXAA 켜짐, 시간, 비네트, 선명도
out vec4 o;
void main() {
  vec4 m = texture(uTex, vUV); vec3 c = m.rgb;
  if (uP.x > 0.5) {
    float lNW = texture(uTex, vUV + uPx * vec2(-1.0, -1.0)).a, lNE = texture(uTex, vUV + uPx * vec2(1.0, -1.0)).a;
    float lSW = texture(uTex, vUV + uPx * vec2(-1.0, 1.0)).a, lSE = texture(uTex, vUV + uPx * vec2(1.0, 1.0)).a;
    float lMin = min(m.a, min(min(lNW, lNE), min(lSW, lSE))), lMax = max(m.a, max(max(lNW, lNE), max(lSW, lSE)));
    if (lMax - lMin > max(0.05, lMax * 0.12)) {
      vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
      float red = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
      dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + red), -8.0, 8.0) * uPx;
      vec4 a = 0.5 * (texture(uTex, vUV + dir * (1.0 / 3.0 - 0.5)) + texture(uTex, vUV + dir * (2.0 / 3.0 - 0.5)));
      vec4 b = a * 0.5 + 0.25 * (texture(uTex, vUV - dir * 0.5) + texture(uTex, vUV + dir * 0.5));
      c = (b.a < lMin || b.a > lMax) ? a.rgb : b.rgb;
    }
  }
  vec3 bl = (texture(uTex, vUV + uPx * vec2(1.0, 0.0)).rgb + texture(uTex, vUV - uPx * vec2(1.0, 0.0)).rgb + texture(uTex, vUV + uPx * vec2(0.0, 1.0)).rgb + texture(uTex, vUV - uPx * vec2(0.0, 1.0)).rgb) * 0.25;
  c += clamp(c - bl, -0.06, 0.06) * uP.w;
  vec2 q = vUV - 0.5; c *= 1.0 - dot(q, q) * uP.z;
  float n = fract(sin(dot(gl_FragCoord.xy + uP.y * 61.0, vec2(12.9898, 78.233))) * 43758.5453);
  c += (n - 0.5) * 0.016;
  o = vec4(clamp(c, 0.0, 1.0), 1.0);
}`;

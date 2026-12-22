'use strict';
/* ============ textures.js — 재질 질감과 하늘 반사맵을 GPU에서 한 번 만들어 둔다 ============ */
// 이미지 파일 없이, 높이 무늬를 먼저 그리고 거기서 법선·틈새 그늘·색을 뽑는다. 모두 이어 붙일 수 있는 무늬다

const GLSL_NOISE = `
uvec3 pcg3(uvec3 v) {
  v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v;
}
vec3 rnd3(ivec2 c, int s) { return vec3(pcg3(uvec3(uint(c.x), uint(c.y), uint(s)))) * (1.0 / 4294967295.0); }
ivec2 wrapi(ivec2 c, int per) { int q = max(per, 1); return per > 0 ? ((c % q) + q) % q : c; }
float gdot(ivec2 i, ivec2 o, vec2 f, int per, int s) {
  float a = rnd3(wrapi(i + o, per), s).x * 6.2831853;
  return dot(vec2(cos(a), sin(a)), f - vec2(o));
}
// 기울기 노이즈 (-1..1). per > 0이면 그 주기로 이어진다
float gn(vec2 p, int per, int s) {
  vec2 fl = floor(p), f = p - fl, u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  ivec2 i = ivec2(fl);
  return 1.45 * mix(mix(gdot(i, ivec2(0, 0), f, per, s), gdot(i, ivec2(1, 0), f, per, s), u.x),
                    mix(gdot(i, ivec2(0, 1), f, per, s), gdot(i, ivec2(1, 1), f, per, s), u.x), u.y);
}
float fbm(vec2 p, int per, int oct, int s) {
  float a = 0.5, r = 0.0;
  for (int k = 0; k < oct; k++) { r += a * gn(p, per, s + k); p *= 2.0; per *= 2; a *= 0.5; }
  return r;
}
float ridge(vec2 p, int per, int oct, int s) {
  float a = 0.5, r = 0.0, w = 1.0;
  for (int k = 0; k < oct; k++) { float n = 1.0 - abs(gn(p, per, s + k)); n *= n; r += a * n * w; w = clamp(n * 1.6, 0.0, 1.0); p *= 2.0; per *= 2; a *= 0.5; }
  return r;
}
// 보로노이: x = 가장 가까운 점까지 거리, y = 경계까지 거리, zw = 칸 난수
vec4 voro(vec2 p, int per, int s) {
  vec2 fl = floor(p), f = p - fl; ivec2 c = ivec2(fl), mo = ivec2(0);
  vec2 mr = vec2(0.0); float md = 9.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    ivec2 o = ivec2(i, j); vec2 r = vec2(o) + 0.08 + 0.84 * rnd3(wrapi(c + o, per), s).xy - f; float d = dot(r, r);
    if (d < md) { md = d; mr = r; mo = o; }
  }
  float me = 9.0;
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
    ivec2 o = mo + ivec2(i, j); vec2 r = vec2(o) + 0.08 + 0.84 * rnd3(wrapi(c + o, per), s).xy - f;
    vec2 e = r - mr; if (dot(e, e) > 1e-5) me = min(me, dot(0.5 * (mr + r), normalize(e)));
  }
  return vec4(sqrt(md), me, rnd3(wrapi(c + mo, per), s + 31).xy);
}
// 깎인 바위 면: 칸마다 기울기와 높이가 다른 평면. per는 가로세로 주기
float facet(vec2 p, ivec2 per, int s) {
  vec2 fl = floor(p), f = p - fl; ivec2 c = ivec2(fl), mo = ivec2(0); vec2 mr = vec2(0.0); float md = 9.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    ivec2 o = ivec2(i, j), w = (((c + o) % per) + per) % per; vec2 r = vec2(o) + 0.08 + 0.84 * rnd3(w, s).xy - f; float d = dot(r, r);
    if (d < md) { md = d; mr = r; mo = w; }
  }
  vec3 q = rnd3(mo, s + 31); float a = q.x * 6.2831853;
  return dot(mr, vec2(cos(a), sin(a))) * (0.4 + 0.9 * q.y) + (q.z - 0.5) * 0.7;
}
// 모난 돌 흩뿌리기: 높이(0..1)와 돌마다 다른 난수
float stones(vec2 uv, int per, float dens, float rmin, float rmax, int s, inout float id) {
  vec2 p = uv * float(per), fl = floor(p), f = p - fl; ivec2 c = ivec2(fl);
  float h = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    ivec2 o = ivec2(i, j), w = wrapi(c + o, per);
    vec3 r = rnd3(w, s), q = rnd3(w, s + 57);
    if (r.z > dens) continue;
    vec2 d = f - (vec2(o) + 0.5 + (r.xy - 0.5) * 0.8);
    float a = q.x * 6.2831853, ca = cos(a), sa = sin(a);
    d = vec2(ca * d.x - sa * d.y, sa * d.x + ca * d.y); d.x *= 1.0 + q.y * 0.7;
    float rad = mix(rmin, rmax, q.z * q.z), k = 0.0;
    for (int m = 0; m < 6; m++) {
      float am = (float(m) + fract(q.x * 91.7 * float(m + 1)) * 0.8) * 1.0472;
      k = max(k, dot(d, vec2(cos(am), sin(am))) * (0.85 + 0.35 * fract(q.y * 57.3 * float(m + 2))));
    }
    float t = 1.0 - mix(length(d), k, 0.72) / rad;
    if (t <= 0.0) continue;
    float top = 0.6 + 0.4 * q.z + dot(d / rad, q.xy - 0.5) * 0.7;
    float v = min(smoothstep(0.0, 0.42, t) * 1.15, top) * rad / rmax;
    if (v > h) { h = v; id = r.x; }
  }
  return h;
}
`;

const TX = {
  // 지면 5겹: 고운 표토, 자갈, 갈라진 굳은 땅, 절벽 지층, 현무암
  groundH: `
in vec2 vUV; const int uLayer = LAYER; out vec4 o;
void main() {
  vec2 uv = vUV; float h = 0.0, a = 0.0, b = 0.0, id = 0.0;
#if LAYER == 0
  {
    float base = fbm(uv * 6.0, 6, 6, 11), rip = sin((uv.y * 22.0 + fbm(uv * 4.0, 4, 3, 5) * 2.2) * 6.2831853) * smoothstep(0.0, 0.35, fbm(uv * 3.0, 3, 2, 77));
    float s1 = stones(uv, 90, 0.16, 0.12, 0.42, 3, id), i2 = 0.0, s2 = stones(uv + 0.37, 210, 0.3, 0.15, 0.42, 9, i2);
    float grain = fbm(uv * 128.0, 128, 3, 21);
    h = base * 0.34 + rip * 0.018 + max(s1 * 0.16, s2 * 0.06) + grain * 0.05;
    a = step(0.01, s1) * smoothstep(0.0, 0.3, s1) + 0.5 * smoothstep(0.0, 0.4, s2); b = id;
  }
#elif LAYER == 1
  {
    float i2 = 0.0, i3 = 0.0;
    float s0 = stones(uv, 22, 0.42, 0.18, 0.46, 40, id), s1 = stones(uv + 0.21, 48, 0.62, 0.2, 0.46, 41, i2), s2 = stones(uv + 0.63, 118, 0.8, 0.2, 0.47, 42, i3);
    h = max(s0 * 0.75, max(s1 * 0.42, s2 * 0.2)) + fbm(uv * 60.0, 60, 4, 43) * 0.07 + fbm(uv * 5.0, 5, 3, 44) * 0.16;
    b = s0 * 0.75 > max(s1 * 0.42, s2 * 0.2) ? id : (s1 * 0.42 > s2 * 0.2 ? i2 : i3); a = smoothstep(0.02, 0.2, max(s0, max(s1 * 0.8, s2 * 0.6)));
  }
#elif LAYER == 2
  {
    vec2 w = uv + vec2(fbm(uv * 9.0, 9, 4, 60), fbm(uv * 9.0, 9, 4, 61)) * 0.035;
    vec4 v = voro(w * 13.0, 13, 62), v2 = voro(w * 37.0, 37, 63);
    float open = smoothstep(-0.35, 0.3, fbm(uv * 3.0, 3, 3, 66));
    float cr = smoothstep(0.0, 0.07, v.y), c2 = mix(1.0, smoothstep(0.0, 0.09, v2.y), 0.55 * open);
    h = mix(0.35, 1.0, cr) * 0.4 * mix(1.0, c2, 0.6) + (v.z - 0.5) * 0.12 + fbm(uv * 24.0, 24, 5, 64) * 0.1;
    float s = stones(uv, 110, 0.12, 0.14, 0.42, 65, id); h = max(h, s * 0.18 + 0.36 * step(0.01, s));
    a = cr * c2; b = v.z;
  }
#elif LAYER == 3
  {
    // 세로가 높이: 가로로 길게 이어지는 지층과 세로 균열
    float bend = fbm(uv * vec2(3.0, 3.0), 3, 4, 80) * 0.09;
    float y = uv.y + bend, lay = 0.0;
    float n1 = gn(vec2(uv.x * 2.0, y * 14.0), 2, 81) * 0.0;
    float st = y * 9.0 + n1, fi = floor(st), fr = st - fi;
    float r = rnd3(ivec2(int(mod(fi, 9.0)), 7), 82).x, r2 = rnd3(ivec2(int(mod(fi + 1.0, 9.0)), 7), 82).x;
    lay = mix(r, r2, smoothstep(0.78, 1.0, fr));
    float thin = 0.5 + 0.5 * sin((y * 54.0 + fbm(uv * 6.0, 6, 3, 83) * 1.4) * 6.2831853);
    vec2 w = uv + vec2(fbm(uv * 8.0, 8, 5, 84), fbm(uv * 8.0, 8, 5, 85)) * 0.075;
    float f1 = facet(w * vec2(9.0, 5.0), ivec2(9, 5), 86), f2 = facet(w * vec2(21.0, 13.0), ivec2(21, 13), 87), f3 = facet(w * vec2(50.0, 38.0), ivec2(50, 38), 89);
    float er = ridge(uv * 12.0, 12, 6, 88), v = voro(w * 7.0, 7, 90).y, cr = mix(1.0, smoothstep(0.0, 0.05, v), smoothstep(-0.05, 0.25, fbm(uv * 5.0, 5, 3, 91)));
    h = lay * 0.36 + smoothstep(0.0, 0.9, fr) * 0.07 + f1 * 0.34 + f2 * 0.19 + f3 * 0.085 + thin * 0.022 + (er - 0.4) * 0.20 + fbm(uv * 40.0, 40, 4, 92) * 0.09 + cr * 0.10 + 0.12;
    a = cr * smoothstep(-0.25, 0.25, f1 * 0.5 + f2 + (er - 0.4)); b = clamp(lay * 0.62 + 0.16 + f2 * 0.07 + fbm(uv * vec2(6.0, 6.0), 6, 5, 93) * 0.38, 0.0, 1.0);
  }
#else
  {
    vec2 w = uv + vec2(fbm(uv * 7.0, 7, 5, 100), fbm(uv * 7.0, 7, 5, 101)) * 0.08;
    float f1 = facet(w * 7.0, ivec2(7), 102), f2 = facet(w * 17.0, ivec2(17), 103), f3 = facet(w * 43.0, ivec2(43), 105), er = ridge(uv * 9.0, 9, 6, 106);
    h = 0.42 + f1 * 0.34 + f2 * 0.22 + f3 * 0.10 + (er - 0.4) * 0.24 + fbm(uv * 36.0, 36, 5, 104) * 0.13;
    a = smoothstep(-0.3, 0.2, f1 * 0.6 + f2 + (er - 0.4) * 0.8); b = clamp(0.5 + f2 * 0.12 + fbm(uv * 6.0, 6, 6, 107) * 0.75, 0.0, 1.0);
  }
#endif
  o = vec4(h, a, b, 1.0);
}`,
  groundF: `
in vec2 vUV; const int uLayer = LAYER; uniform sampler2D uTex;
layout(location=0) out vec4 oA; layout(location=1) out vec4 oB;
float H(vec2 p) { return texture(uTex, p).r; }
void main() {
  vec2 uv = vUV; float px = 1.0 / 1024.0;
  vec4 t = texture(uTex, uv); float h = t.r;
  float k = uLayer == 0 ? 26.0 : uLayer == 1 ? 24.0 : uLayer == 2 ? 24.0 : uLayer == 3 ? 22.0 : 22.0;
  vec2 g = vec2(H(uv + vec2(px, 0.0)) - H(uv - vec2(px, 0.0)), H(uv + vec2(0.0, px)) - H(uv - vec2(0.0, px))) * k * 0.5;
  vec3 n = normalize(vec3(-g, 1.0));
  float oc = 0.0;
  for (int i = 0; i < 24; i++) {
    float r = i < 8 ? 3.0 : i < 16 ? 8.0 : 20.0, an = float(i) * 0.7854 + r;
    oc += clamp((H(uv + vec2(cos(an), sin(an)) * r * px) - h) * 5.0 / sqrt(r), 0.0, 1.0);
  }
  float ao = clamp(1.0 - oc / 24.0 * 2.2, 0.12, 1.0);
  float f1 = fbm(uv * 5.0, 5, 5, 200), f2 = fbm(uv * 40.0, 40, 4, 201), f3 = fbm(uv * 14.0, 14, 4, 202);
  vec3 c; float rough = 0.9;
#if LAYER == 0
  {
    c = mix(vec3(0.235, 0.140, 0.083), vec3(0.330, 0.205, 0.125), clamp(0.5 + f1 * 0.9 + f2 * 0.3, 0.0, 1.0));
    c = mix(c, mix(vec3(0.13, 0.095, 0.075), vec3(0.36, 0.27, 0.2), t.b), t.g * 0.62);
    c *= 0.86 + 0.28 * clamp(0.5 + f2, 0.0, 1.0);
  }
#elif LAYER == 1
  {
    vec3 st = mix(vec3(0.105, 0.085, 0.075), vec3(0.30, 0.225, 0.165), t.b);
    st = mix(st, vec3(0.24, 0.125, 0.07), step(0.8, t.b) * 0.6);
    c = mix(vec3(0.20, 0.122, 0.074), st, t.g) * (0.85 + 0.3 * clamp(0.5 + f2, 0.0, 1.0)); rough = 0.86;
  }
#elif LAYER == 2
  {
    c = mix(vec3(0.275, 0.183, 0.120), vec3(0.360, 0.255, 0.175), clamp(t.b * 0.7 + f3 * 0.6 + 0.15, 0.0, 1.0));
    c = mix(vec3(0.195, 0.120, 0.075), c, t.g); rough = 0.88;
  }
#elif LAYER == 3
  {
    c = mix(vec3(0.150, 0.098, 0.070), vec3(0.330, 0.215, 0.145), clamp(t.b * 0.85 + f3 * 0.5, 0.0, 1.0));
    c = mix(c, vec3(0.24, 0.115, 0.065), smoothstep(0.1, 0.5, f1) * 0.5);
    c *= mix(0.80, 1.0, t.g) * (0.85 + 0.35 * clamp(0.5 + f2, 0.0, 1.0)); rough = 0.84;
  }
#else
  {
    c = mix(vec3(0.088, 0.078, 0.074), vec3(0.205, 0.172, 0.150), clamp(t.b * 0.8 + f3 * 0.6 + 0.1, 0.0, 1.0));
    c *= mix(0.80, 1.0, t.g) * (0.85 + 0.35 * clamp(0.5 + f2, 0.0, 1.0));
    c = mix(c, vec3(0.255, 0.155, 0.095), smoothstep(0.52, 0.22, h) * 0.6); rough = 0.84;      // 틈에 쌓인 흙먼지
  }
#endif
  float hh = uLayer == 0 ? 0.35 + h * 0.9 : uLayer == 1 ? h * 1.05 + 0.1 : uLayer == 2 ? 0.2 + h * 0.9 : 0.15 + h * 0.6;
  oA = vec4(sqrt(clamp(c, 0.0, 1.0)), clamp(hh, 0.0, 1.0));
  oB = vec4(n.xy * 0.5 + 0.5, rough, ao);
}`,
  // 기계 재질 9겹: 장갑판, 강철, 주물, 궤도, 콘크리트, 방열 틈, 기계 배관, 매끈한 면, 바위
  matH: `
in vec2 vUV; const int uLayer = LAYER; out vec4 o;
float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
// 사각형을 무작위로 쪼개 판 하나를 고른다 → 중심 기준 좌표, 반폭, 난수
void panel(vec2 uv, int s, int depth, out vec2 q, out vec2 hs, out vec3 r) {
  vec2 lo = vec2(0.0), hi = vec2(1.0); int id = 1;
  for (int k = 0; k < 7; k++) {
    vec3 z = rnd3(ivec2(id, k), s); vec2 d = hi - lo;
    if (k >= depth || (k > 2 && z.z > 0.72)) break;
    float m = mix(0.33, 0.67, z.x);
    if (d.x > d.y * mix(0.8, 1.25, z.y)) { float c = lo.x + d.x * m; if (uv.x < c) { hi.x = c; id = id * 2; } else { lo.x = c; id = id * 2 + 1; } }
    else { float c = lo.y + d.y * m; if (uv.y < c) { hi.y = c; id = id * 2; } else { lo.y = c; id = id * 2 + 1; } }
  }
  q = uv - (lo + hi) * 0.5; hs = (hi - lo) * 0.5; r = rnd3(ivec2(id, 3), s + 9);
}
void main() {
  vec2 uv = vUV; float h = 0.5, wear = 0.0, dirt = 0.0, lum = 0.5;
  float scr = 0.0;
#if LAYER == 0
  {
    vec2 q, hs; vec3 r; panel(uv, 5, 6, q, hs, r);
    float e = -box(q, hs);
    h = smoothstep(0.0025, 0.0075, e) * 0.5 + (r.x > 0.55 ? 0.14 * smoothstep(0.012, 0.018, e) : 0.0);
    vec2 c = abs(q) - hs + 0.018; float bolt = smoothstep(0.0062, 0.0042, length(c)) * step(0.045, min(hs.x, hs.y));
    h += bolt * 0.22;
    if (r.y > 0.70 && min(hs.x, hs.y) > 0.055) { float b = box(q, hs * 0.52) - 0.01; h -= 0.16 * smoothstep(0.004, 0.0, abs(b) - 0.0015); h += 0.05 * step(b, 0.0); }
    else if (r.y > 0.55 && min(hs.x, hs.y) > 0.05) { float b = box(q, hs * vec2(0.55, 0.5)); h -= 0.3 * step(b, 0.0) * smoothstep(0.25, 0.4, abs(fract(q.y * 62.0) - 0.5)); }
    lum = 0.5 + (r.z - 0.5) * 0.34; wear = smoothstep(0.016, 0.003, e) * 0.6;
    dirt = smoothstep(0.03, 0.0, e) * 0.5;
  }
#elif LAYER == 1
  {
    h = 0.5 + gn(vec2(uv.x * 6.0, uv.y * 220.0), 0, 30) * 0.0 + fbm(uv * 30.0, 30, 4, 31) * 0.08; lum = 0.5 + fbm(uv * 5.0, 5, 4, 32) * 0.5;
  }
#elif LAYER == 2
  {
    h = 0.5 + fbm(uv * 64.0, 64, 4, 33) * 0.34 + fbm(uv * 8.0, 8, 3, 34) * 0.12; lum = 0.5 + fbm(uv * 7.0, 7, 4, 35) * 0.45;
  }
#elif LAYER == 3
  {
    float u = fract(uv.x * 10.0), v = abs(uv.y * 2.0 - 1.0);
    h = smoothstep(0.08, 0.18, u) * smoothstep(0.92, 0.82, u) * 0.42 + smoothstep(0.34, 0.42, u) * smoothstep(0.66, 0.58, u) * 0.5;
    h += fbm(uv * 40.0, 40, 3, 36) * 0.08; wear = smoothstep(0.6, 0.9, h); dirt = 0.6 + 0.4 * (1.0 - h); lum = 0.5;
  }
#elif LAYER == 4
  {
    vec2 g = abs(fract(uv * 4.0) - 0.5); float j = 0.5 - max(g.x, g.y);
    vec3 r = rnd3(ivec2(floor(uv * 4.0)), 37);
    h = 0.5 * smoothstep(0.004, 0.014, j) + fbm(uv * 50.0, 50, 5, 38) * 0.14 + (r.x - 0.5) * 0.05;
    vec4 v = voro((uv + fbm(uv * 6.0, 6, 3, 39) * 0.05) * 5.0, 5, 40); h -= 0.2 * smoothstep(0.012, 0.0, v.y) * step(0.45, v.z);
    lum = 0.5 + fbm(uv * 4.0, 4, 5, 41) * 0.65 + (r.y - 0.5) * 0.18; dirt = smoothstep(0.05, 0.0, j) * 0.7 + clamp(fbm(uv * 3.0, 3, 5, 42) * 1.4, 0.0, 1.0);
  }
#elif LAYER == 5
  {
    float u = fract(uv.y * 16.0); h = smoothstep(0.0, 0.45, u) * (1.0 - smoothstep(0.62, 0.7, u)); lum = 0.35 + 0.3 * h; dirt = 1.0 - h; wear = smoothstep(0.8, 1.0, h) * 0.3;
  }
#elif LAYER == 6
  {
    h = 0.08; lum = 0.4;
    for (int k = 0; k < 3; k++) {
      vec2 q, hs; vec3 r; panel(fract(uv + vec2(0.31, 0.17) * float(k)), 60 + k, 7, q, hs, r); float e = -box(q, hs * 0.86);
      if (r.x > 0.42) { float v = smoothstep(0.0, 0.006, e) * (0.25 + 0.55 * r.y); if (r.z > 0.6) v *= 0.8 + 0.2 * step(0.5, fract(q.x * 90.0)); if (v > h) { h = v; lum = 0.35 + r.z * 0.35; } }
    }
    for (int k = 0; k < 4; k++) { float y = (float(k) + 0.5 + (rnd3(ivec2(k, 1), 70).x - 0.5) * 0.7) / 4.0, w = 0.014 + 0.012 * rnd3(ivec2(k, 2), 70).x, d = abs(uv.y - y) / w; if (d < 1.0) { float v = 0.55 + 0.4 * sqrt(1.0 - d * d); if (v > h) { h = v; lum = 0.6; } } }
    dirt = 1.0 - h; wear = smoothstep(0.7, 0.95, h) * 0.5;
  }
#elif LAYER == 7
  {
    h = 0.5 + fbm(uv * 10.0, 10, 3, 43) * 0.015; lum = 0.5 + fbm(uv * 6.0, 6, 4, 44) * 0.16;
  }
#else
  {
    vec2 w = uv + vec2(fbm(uv * 7.0, 7, 4, 45), fbm(uv * 7.0, 7, 4, 46)) * 0.07; float f1 = facet(w * 6.0, ivec2(6), 47), f2 = facet(w * 16.0, ivec2(16), 48);
    h = 0.45 + f1 * 0.34 + f2 * 0.2 + fbm(uv * 20.0, 20, 5, 49) * 0.26; lum = clamp(0.5 + f2 * 0.5, 0.0, 1.0);
  }
#endif
  // 긁힌 자국: 방향이 제각각인 가는 선
  for (int k = 0; k < 3; k++) {
    float a = float(k) * 1.13 + 0.4; vec2 d = vec2(cos(a), sin(a)); ivec2 dir = k == 0 ? ivec2(3, 1) : k == 1 ? ivec2(1, -4) : ivec2(5, 3);
    float s = uv.x * float(dir.x) + uv.y * float(dir.y), t = uv.x * float(-dir.y) + uv.y * float(dir.x);
    float n = abs(gn(vec2(s * 2.0, t * 34.0), 0, 90 + k)); scr = max(scr, smoothstep(0.035, 0.0, n) * smoothstep(0.1, 0.5, gn(vec2(s, t) * 3.0, 0, 95 + k)));
  }
  float blot = clamp(0.5 + fbm(uv * 9.0, 9, 5, 97) * 1.1, 0.0, 1.0);
  o = vec4(h, clamp(max(wear * 0.75, scr * 0.55) + (blot - 0.5) * 0.5, 0.0, 1.0), clamp(dirt * 0.6 + (clamp(0.5 + fbm(uv * 4.0, 4, 5, 98), 0.0, 1.0)) * 0.5, 0.0, 1.0), clamp(lum, 0.0, 1.0));
}`,
  matF: `
in vec2 vUV; uniform int uLayer; uniform sampler2D uTex;
layout(location=0) out vec4 oA; layout(location=1) out vec4 oB;
float H(vec2 p) { return texture(uTex, p).r; }
void main() {
  float px = 1.0 / 512.0; vec4 t = texture(uTex, vUV); float h = t.r;
  float k = uLayer == 0 ? 5.0 : uLayer == 1 ? 1.6 : uLayer == 2 ? 3.2 : uLayer == 3 ? 6.0 : uLayer == 4 ? 4.0 : uLayer == 5 ? 6.0 : uLayer == 6 ? 6.0 : uLayer == 7 ? 2.0 : 9.0;
  vec2 g = vec2(H(vUV + vec2(px, 0.0)) - H(vUV - vec2(px, 0.0)), H(vUV + vec2(0.0, px)) - H(vUV - vec2(0.0, px))) * k;
  vec3 n = normalize(vec3(-g, 1.0));
  float oc = 0.0;
  for (int i = 0; i < 16; i++) { float r = i < 8 ? 2.5 : 7.0, an = float(i) * 0.7854 + r; oc += clamp((H(vUV + vec2(cos(an), sin(an)) * r * px) - h) * 2.6, 0.0, 1.0); }
  float rv = clamp(0.5 + fbm(vUV * 6.0, 6, 5, 300) * 0.9 + fbm(vUV * 60.0, 60, 3, 301) * 0.25, 0.0, 1.0);
  oA = vec4(n.xy * 0.5 + 0.5, rv, clamp(1.0 - oc / 16.0 * 1.9, 0.1, 1.0));
  oB = vec4(t.a, t.g, t.b, clamp(h, 0.0, 1.0));
}`,
};

/* 하늘: 먼지 낀 얇은 대기. 해 쪽 지평선은 밝고 위로 갈수록 청회색 */
const GLSL_SKY = `
vec3 skyBase(vec3 d, vec3 sun) {
  float mu = max(dot(d, sun), 0.0), y = clamp(d.y, 0.0, 1.0);
  vec3 hor = mix(vec3(0.50, 0.385, 0.295), vec3(0.98, 0.70, 0.45), pow(0.5 + 0.5 * dot(normalize(d.xz + 1e-5), normalize(sun.xz)), 3.0) * 0.75);
  vec3 c = mix(hor, vec3(0.115, 0.150, 0.215), 1.0 - exp(-y * 3.4));
  return c + vec3(1.0, 0.66, 0.36) * (0.22 * pow(mu, 6.0) + 0.9 * pow(mu, 90.0));
}`;
TX.env = GLSL_SKY + `
in vec2 vUV; uniform int uFace; uniform vec3 uSun; out vec4 o;
vec3 dir(vec2 uv, int f) {
  vec2 p = uv * 2.0 - 1.0;
  return normalize(f == 0 ? vec3(1.0, -p.y, -p.x) : f == 1 ? vec3(-1.0, -p.y, p.x) : f == 2 ? vec3(p.x, 1.0, p.y) : f == 3 ? vec3(p.x, -1.0, -p.y) : f == 4 ? vec3(p.x, -p.y, 1.0) : vec3(-p.x, -p.y, -1.0));
}
void main() {
  vec3 d = dir(vUV, uFace);
  vec3 sky = skyBase(normalize(vec3(d.x, max(d.y, 0.0), d.z)), uSun) + vec3(5.0, 3.6, 2.3) * smoothstep(0.994, 0.9995, dot(d, uSun));
  vec3 gnd = vec3(0.30, 0.185, 0.115) * (0.85 + 0.25 * d.y);
  o = vec4(mix(gnd, sky, smoothstep(-0.05, 0.03, d.y)), 1.0);
}`;
TX.envF = `
in vec2 vUV; uniform int uFace; uniform float uRough; uniform samplerCube uEnv; out vec4 o;
vec3 dir(vec2 uv, int f) {
  vec2 p = uv * 2.0 - 1.0;
  return normalize(f == 0 ? vec3(1.0, -p.y, -p.x) : f == 1 ? vec3(-1.0, -p.y, p.x) : f == 2 ? vec3(p.x, 1.0, p.y) : f == 3 ? vec3(p.x, -1.0, -p.y) : f == 4 ? vec3(p.x, -p.y, 1.0) : vec3(-p.x, -p.y, -1.0));
}
void main() {
  vec3 N = dir(vUV, uFace), up = abs(N.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), T = normalize(cross(up, N)), B = cross(N, T), s = vec3(0.0);
  float w = 0.0, a = uRough * uRough;
  for (int i = 0; i < 96; i++) {
    float u = (float(i) + 0.5) / 96.0, ph = float(i) * 2.399963;
    float ct = sqrt((1.0 - u) / (1.0 + (a * a - 1.0) * u)), st = sqrt(1.0 - ct * ct);
    vec3 H = T * (cos(ph) * st) + B * (sin(ph) * st) + N * ct, L = 2.0 * dot(N, H) * H - N; float nl = dot(N, L);
    if (nl > 0.0) { s += min(textureLod(uEnv, L, 2.0 + uRough * 1.5).rgb, vec3(4.0)) * nl; w += nl; }
  }
  o = vec4(s / max(w, 1e-3), 1.0);
}`;

const Tex = { gA: null, gB: null, mA: null, mB: null, env: null, envMips: 6 };
const MAT_LAYERS = 9, GROUND_LAYERS = 5;

const layerSrc = (src, l) => `#define LAYER ${l}\n` + GLSL_NOISE + src;
function genArrays(size, layers, hSrc, fSrc, name) {
  const one = fSrc.includes('uniform int uLayer'); let pF;            // 겹마다 거의 같은 셰이더는 하나로 돌려쓴다
  const A = mkTexArray(size, layers), B = mkTexArray(size, layers);
  const tmp = mkFBO(mkTex(size, size, { ...HDR_TEX(), wrap: gl.REPEAT }), false), f = gl.createFramebuffer();
  gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
  for (let l = 0; l < layers; l++) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, tmp.f); gl.viewport(0, 0, size, size);
    const pH = mkProgram(FS_VERT, layerSrc(hSrc, l), name + 'H' + l); if (!l || !one) pF = mkProgram(FS_VERT, layerSrc(fSrc, l), name + 'F' + l);
    gl.useProgram(pH.p); drawFS();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, A.t, 0, l);
    gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, B.t, 0, l);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
    gl.useProgram(pF.p); if (one) gl.uniform1i(U(pF, 'uLayer'), l); bindTex(0, tmp.color); gl.uniform1i(U(pF, 'uTex'), 0); drawFS();
    gl.deleteProgram(pH.p); if (!one || l === layers - 1) gl.deleteProgram(pF.p);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(f); freeFBO(tmp);
  for (const t of [A, B]) { bindArr(0, t); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); }
  return [A, B];
}
function buildEnv(sun) {
  const S = 128, mips = Tex.envMips, mk = (lv) => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_CUBE_MAP, t); gl.texStorage2D(gl.TEXTURE_CUBE_MAP, lv, gl.RGBA16F, S, S);
    gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return t;
  };
  const src = mk(8), dst = mk(mips), f = gl.createFramebuffer(), p0 = mkProgram(FS_VERT, TX.env, 'env'), p1 = mkProgram(FS_VERT, TX.envF, 'envFilter');
  gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
  gl.activeTexture(gl.TEXTURE0);
  for (const [tex, pass] of [[src, 0], [dst, 0], [dst, 1]]) {
    const pr = pass ? p1 : p0;
    gl.useProgram(pr.p);
    if (pass) { gl.bindTexture(gl.TEXTURE_CUBE_MAP, src); gl.uniform1i(U(pr, 'uEnv'), 0); } else gl.uniform3fv(U(pr, 'uSun'), sun);
    for (let m = pass; m < (pass ? mips : 1); m++) for (let k = 0; k < 6; k++) {
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_CUBE_MAP_POSITIVE_X + k, tex, m);
      gl.viewport(0, 0, S >> m, S >> m); gl.uniform1i(U(pr, 'uFace'), k); if (pass) gl.uniform1f(U(pr, 'uRough'), m / (mips - 1)); drawFS();
    }
    if (tex === src) { gl.bindTexture(gl.TEXTURE_CUBE_MAP, src); gl.generateMipmap(gl.TEXTURE_CUBE_MAP); }
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f); gl.deleteTexture(src); gl.deleteProgram(p0.p); gl.deleteProgram(p1.p);
  Tex.env = { t: dst };
}
// 질감에 쓰는 셰이더를 미리 맡긴다
function startTextures() {
  for (let l = 0; l < GROUND_LAYERS; l++) { startProgram(FS_VERT, layerSrc(TX.groundH, l)); startProgram(FS_VERT, layerSrc(TX.groundF, l)); }
  for (let l = 0; l < MAT_LAYERS; l++) { startProgram(FS_VERT, layerSrc(TX.matH, l)); }
  startProgram(FS_VERT, layerSrc(TX.matF, 0));
  startProgram(FS_VERT, TX.env); startProgram(FS_VERT, TX.envF);
}

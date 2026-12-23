// 공통 셰이더 조각
export const COMMON = /* glsl */`
precision highp float; precision highp sampler3D; precision highp sampler2DArray;
uniform vec3 uCam; uniform float uTime;
uniform sampler3D uV0, uV1; uniform vec3 uVO, uVS, uVN;
uniform sampler2DArray uEnv; uniform float uEnvOn;
uniform sampler2D uNoise, uHgt; uniform vec4 uHR;          // 비 가림 높이 지도: 원점 xz, 크기 역수
uniform vec4 uDL[8]; uniform vec4 uDC[8]; uniform int uDN;
uniform vec3 uAlarm;
#define PI 3.14159265
float sat(float x){ return clamp(x, 0., 1.); }
float hash1(float n){ return fract(sin(n) * 43758.5453); }
float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void vol(vec3 p, out vec3 L0, out vec3 D){ vec3 q = ((p - uVO) / uVS + .5) / uVN; q = clamp(q, .5 / uVN, 1. - .5 / uVN); vec3 a = texture(uV0, q).rgb; L0 = a * a * 6.; D = (texture(uV1, q).rgb * 2. - 1.) * 1.; }
vec3 irr(vec3 p, vec3 n){ vec3 L, D; vol(p + n * .55, L, D); return L * max(.12, 1. + dot(D, n) * 1.6); }
vec2 octE(vec3 d){ d /= abs(d.x) + abs(d.y) + abs(d.z); vec2 e = d.y >= 0. ? d.xz : (1. - abs(d.zx)) * vec2(d.x >= 0. ? 1. : -1., d.z >= 0. ? 1. : -1.); return e * .5 + .5; }
vec3 octD(vec2 e){ e = e * 2. - 1.; vec3 d = vec3(e.x, 1. - abs(e.x) - abs(e.y), e.y); if (d.y < 0.) d.xz = (1. - abs(d.zx)) * vec2(d.x >= 0. ? 1. : -1., d.z >= 0. ? 1. : -1.); return normalize(d); }
vec3 env(vec3 d, float rough, float idx){ vec2 e = octE(d); float l = clamp(sqrt(rough) * 1.25, 0., 1.) * 5.; float b = exp2(l) / 256.; e = clamp(e, b * .5 + .002, 1. - b * .5 - .002); return textureLod(uEnv, vec3(e, idx), l).rgb * uEnvOn; }
vec2 envBRDF(float r, float nv){ vec4 c0 = vec4(-1., -.0275, -.572, .022), c1 = vec4(1., .0425, 1.04, -.04); vec4 q = r * c0 + c1; float a = min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y; return vec2(-1.04, 1.04) * a + q.zw; }
float ggx(float nh, float a){ float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (PI * d * d); }
void lit(vec3 P, vec3 N, vec3 V, float rough, vec3 F0, vec3 lp, vec3 lc, float range, inout vec3 dif, inout vec3 spc){
  vec3 L = lp - P; float d2 = dot(L, L); float w = sat(1. - d2 * d2 / (range * range * range * range)); if (w <= 0.) return; L /= sqrt(d2); float at = w * w / (d2 + .05), nl = sat(dot(N, L)); if (nl <= 0.) return;
  vec3 H = normalize(L + V); float a = max(rough * rough, .012), k = a * .5 + .0001, nv = abs(dot(N, V)) + .01; float vis = .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k)); vec3 F = F0 + (1. - F0) * pow(1. - sat(dot(V, H)), 5.);
  dif += lc * at * nl; spc += min(vec3(14.), lc * at * nl * ggx(sat(dot(N, H)), a) * vis * F * PI);
}
void dynLights(vec3 P, vec3 N, vec3 V, float rough, vec3 F0, inout vec3 dif, inout vec3 spc){ for (int i = 0; i < 8; i++) { if (i >= uDN) break; lit(P, N, V, rough, F0, uDL[i].xyz, uDC[i].rgb, uDL[i].w, dif, spc); } }
float openSky(vec3 p){ vec2 q = (p.xz - uHR.xy) * uHR.zw; if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) return 1.; vec2 e = uHR.zw * .22; float y = p.y + .35, s = 0.; s += step(texture(uHgt, q + e * vec2(1., .4)).r, y); s += step(texture(uHgt, q + e * vec2(-.4, 1.)).r, y); s += step(texture(uHgt, q + e * vec2(-1., -.4)).r, y); s += step(texture(uHgt, q + e * vec2(.4, -1.)).r, y); return s * .25; }
vec3 ripple(vec2 p, float t){ vec2 o = vec2(0.); for (int i = 0; i < 2; i++) { vec2 c = floor(p), f = fract(p) - .5; float h = hash2(c + float(i) * 17.), ph = fract(t * (.9 + .4 * h) + h * 7.); vec2 q = f - (vec2(hash2(c + 3.1), hash2(c + 9.7)) - .5) * .5; float d = length(q), r = ph * .42; float w = sin((d - r) * 60.) * smoothstep(.07, .0, abs(d - r)) * (1. - ph) * (1. - ph); o += q / (d + .001) * w; p = p * 1.37 + 5.3; } return vec3(o, 0.); }
`;
// 정적 면: 라이트맵(A) 또는 볼륨(B, 소품)
export const CITY_V = /* glsl */`
in vec4 nrm; in vec4 mt;
#ifdef LM
in vec2 lmuv; out vec2 vLm;
#endif
in vec2 tuv;
#ifdef PROP
in float lay; in vec4 iP; in vec4 iR; in float iE;             // 위치, 크기 / 회전, 색 / 프로브
flat out float vEnv;
#else
uniform float uChEnv; flat out float vEnv;
#endif
uniform float uScale; out vec3 vP, vN; out vec2 vUv; flat out vec4 vMt;
void main(){
  #ifdef PROP
    vec3 p = position / 4000. * iP.w; float c = cos(iR.x), s = sin(iR.x); mat2 m = mat2(c, -s, s, c); p.xz = m * p.xz; vec3 n = nrm.xyz / 127.; n.xz = m * n.xz; vP = p + iP.xyz; vN = n; vUv = tuv / 8000.; vMt = vec4(iR.yzw, lay); vEnv = iE;
  #else
    vP = position * uScale; vN = nrm.xyz / 127.; vUv = tuv / 700.; vec3 t = mt.xyz / 255.; vMt = vec4(t * t * 2., mt.w); vEnv = uChEnv;
  #endif
  #ifdef LM
    vLm = lmuv / 65535.;
  #endif
  gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.);
}`;
export const CITY_F = COMMON + /* glsl */`
uniform sampler2DArray uTA, uTN; uniform sampler2D uLm, uLmd, uRefl; uniform mat4 uRVP; uniform float uReflOn, uWet, uReflY; uniform float uMet[32]; uniform vec4 uOc[14]; uniform vec4 uOd[14]; uniform int uON;
in vec3 vP, vN; in vec2 vUv; flat in vec4 vMt; flat in float vEnv;
#ifdef LM
in vec2 vLm;
#endif
layout(location=0) out vec4 o;
void main(){
  #ifdef CLIP
    if (vP.y < uReflY + .02) discard;
  #endif
  vec3 N = normalize(vN), V = uCam - vP; float dist = length(V); V /= dist;
  #ifndef LM
    if (dot(N, V) < 0. && !gl_FrontFacing) N = -N;
  #endif
  vec3 alb = texture(uTA, vec3(vUv, vMt.w)).rgb * vMt.rgb; vec3 tn = texture(uTN, vec3(vUv, vMt.w)).rgb; float rough = tn.b; vec3 nt = vec3(tn.xy * 2. - 1., 0.);
  vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 ux = dFdx(vUv), uy = dFdy(vUv); float det = ux.x * uy.y - ux.y * uy.x; vec3 T = det == 0. ? vec3(1., 0., 0.) : (dx * uy.y - dy * ux.y) * sign(det); T = normalize(T - N * dot(N, T) + 1e-6); vec3 B = det == 0. ? cross(N, T) : normalize((dy * ux.x - dx * uy.x) * sign(det));
  #ifdef REFL
    nt = vec3(0., 0., 1.);
  #else
    nt.xy *= 1.15; nt.z = sqrt(max(.05, 1. - dot(nt.xy, nt.xy)));
  #endif
  float flatG = smoothstep(.85, .97, N.y), pud = 0., wet = 0., pudM = 0.;
  #if !defined(REFL)
    float sky = openSky(vP); wet = sky * uWet;
    #ifdef LM
    if (flatG > 0. && vP.y < uReflY + .3) { vec3 nz = texture(uNoise, vP.xz * .043).rgb; float h = nz.r * .55 + nz.g * .3 + texture(uNoise, vP.xz * .31).b * .22; float lo = 1. - smoothstep(.0, .75, length(alb) * 1.4); pud = smoothstep(.50, .60, h + lo * .05) * flatG * smoothstep(.2, .8, wet); wet = max(wet, uWet * .55 * step(.0, vP.y + .2) * smoothstep(3., 0., uCam.y - vP.y > 0. ? 0. : 1.)); }
    #endif
    vec2 rp = vec2(0.); if (sky > .3 && dist < 22. && flatG > 0.) rp = ripple(vP.xz * 2.6, uTime * 1.5).xy * smoothstep(22., 8., dist);
    nt = normalize(mix(nt, vec3(0., 0., 1.), pud * .96)); alb *= mix(1., .55, wet * .85 + pud * .15); rough = mix(rough, rough * .42 + .06, wet); rough = mix(rough, .035, pud); pudM = pud;
  #endif
  vec3 Nw = normalize(T * nt.x + B * nt.y + N * nt.z);
  #if !defined(REFL)
    Nw = normalize(Nw + vec3(rp.x, 0., rp.y) * (.10 + pud * .30) * flatG);
  #endif
  vec3 E;
  #ifdef LM
    vec3 l = texture(uLm, vLm).rgb; E = l * l * 8.;
    #ifndef REFL
    vec3 r = texture(uLmd, vLm).rgb * 3.; vec3 w = vec3(dot(nt, vec3(-.40825, -.70711, .57735)), dot(nt, vec3(-.40825, .70711, .57735)), dot(nt, vec3(.81650, 0., .57735))); w = max(w, 0.); w *= w; E *= dot(w, r);
    #endif
  #else
    E = irr(vP, Nw);
  #endif
  E += uAlarm * (.35 + .65 * sat(N.y * .5 + .5)) ;
  float occ = 1.;
  if (N.y > .4) for (int i = 0; i < 14; i++) { if (i >= uON) break; vec4 c = uOc[i]; vec3 d = vP - c.xyz; if (abs(d.y) > .8) continue; float a = length(d.xz) / c.w; occ *= 1. - .72 * exp(-a * a * 1.6); vec4 s = uOd[i]; float t = clamp(dot(d.xz, s.xy) / max(s.z * s.z, .01), 0., 1.); float q = length(d.xz - s.xy * t); float ww = c.w * (.55 + t * .7); occ *= 1. - s.w * (1. - t * .75) * smoothstep(ww, ww * .25, q); }
  E *= occ;
  vec3 dif = E, spc = vec3(0.); float met = 0.;
  #ifndef PROP
    met = uMet[int(vMt.w + .5)] * (1. - pudM);
  #endif
  vec3 F0 = mix(vec3(mix(.04, .028, wet)), alb * 1.2 + .05, met); alb *= 1. - met * .85;
  #ifndef REFL
    dynLights(vP, Nw, V, max(rough, .08), F0, dif, spc);
    float nv = sat(dot(Nw, V)); vec2 ab = envBRDF(rough, nv); vec3 R = reflect(-V, Nw); vec3 rc = env(R, rough, vEnv);
    #ifdef LM
    if (flatG > .5 && uReflOn > .5 && abs(vP.y - uReflY) < .3) {
      vec4 q = uRVP * vec4(vP + vec3(Nw.x, 0., Nw.z) * mix(1.6, .55, pud), 1.); vec2 s = q.xy / q.w * .5 + .5; float lod = mix(1., 4.2, sat(rough * 2.6)) * (1. - pud), sp = rough * .16 * (1. - pud * .8); vec3 a = vec3(0.); float ws = 0.; float jt = hash2(gl_FragCoord.xy) - .5;
      for (int i = -2; i <= 2; i++) { float k = float(i) + jt; float w = exp(-k * k * .3); a += min(textureLod(uRefl, clamp(s + vec2(0., k * sp * .5), .002, .998), lod).rgb, vec3(9.)) * w; ws += w; } rc = a / ws;
    }
    #endif
    spc += rc * (F0 * ab.x + ab.y) * mix(.55, 1., wet) * mix(1., occ, .5);
  #endif
  o = vec4(alb * dif + spc, 1.);
}`;
export const WIN_V = /* glsl */`
in vec4 nrm; in vec2 wh; in vec4 st; in vec4 st2; uniform float uScale, uChEnv; out vec3 vP, vN; out vec2 vL; flat out vec2 vWh; flat out vec4 vSt; flat out vec3 vC; flat out float vEnv;
void main(){ vP = position * uScale; vN = nrm.xyz / 127.; int k = gl_VertexID & 3; vWh = wh / 100.; vL = vec2(k == 1 || k == 2 ? 1. : 0., k >= 2 ? 1. : 0.) * vWh; vSt = vec4(st.x, st.yz / 255., 0.); vC = st2.xyz / 255.; vEnv = uChEnv; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`;
export const WIN_F = COMMON + /* glsl */`
in vec3 vP, vN; in vec2 vL; flat in vec2 vWh; flat in vec4 vSt; flat in vec3 vC; flat in float vEnv; uniform float uReflY; layout(location=0) out vec4 o;
float bx(vec2 p, vec2 c, vec2 h){ vec2 d = abs(p - c) - h; return step(max(d.x, d.y), 0.); }
void main(){
  #ifdef CLIP
    if (vP.y < uReflY) discard;
  #endif
  vec3 N = normalize(vN), V = normalize(uCam - vP), T = vec3(-N.z, 0., N.x) * -1.; vec3 d = -V; vec3 r = vec3(dot(d, T), d.y, -dot(d, N)); float kind = vSt.x, litv = vSt.y, sd = vSt.z; vec3 col = vec3(0.); vec2 L = vL; float W = vWh.x, H = vWh.y; float refl = 1.;
  if (kind > 1.5 && kind < 2.5) {                           // 창호지
    float n = texture(uNoise, L * .35 + sd).r; col = vC * litv * (1.0 + .5 * n) * (1.25 - .55 * abs(L.y / H - .55)); refl = .12;
  } else if (kind > 2.5) { col = vC * litv * .8 * (.7 + .6 * L.y / H); refl = .6; }
  else {
    bool shop = kind > .5; float DZ = shop ? 2.6 : 3.4, rw = shop ? W : W + 1.6, rh = shop ? H + .4 : 2.7; vec2 o0 = vec2(shop ? 0. : .8, shop ? 0. : .85);
    vec3 p = vec3(L + o0, 0.), t3 = vec3((r.x > 0. ? rw - p.x : -p.x) / (abs(r.x) < 1e-4 ? 1e-4 : r.x), (r.y > 0. ? rh - p.y : -p.y) / (abs(r.y) < 1e-4 ? 1e-4 : r.y), DZ / max(r.z, 1e-3)); float t = min(t3.x, min(t3.y, t3.z)); vec3 q = p + r * t;
    vec3 wall = mix(vec3(.52, .47, .40), vec3(.36, .42, .44), hash1(sd * 91.)); vec3 a = wall; float li = 1.;
    if (t == t3.z) {
      float s = hash1(sd * 13.7);
      if (shop) { vec2 g = vec2(q.x / .34, q.y / .42); vec2 c = floor(g), f = fract(g); float h = hash2(c + sd * 50.); a = mix(vec3(.12, .10, .09), .25 + .75 * vec3(hash1(h * 7.), hash1(h * 11.), hash1(h * 17.)), step(.12, f.y) * step(.08, f.x) * step(f.x, .3 + .65 * h) * step(f.y, .45 + .5 * hash1(h * 3.))); }
      else { a *= 1. - .75 * bx(q.xy, vec2(rw * (.25 + .5 * s), .55), vec2(.6 + .4 * s, .55)); a = mix(a, vec3(.5, .2, .12) * (.5 + hash1(sd * 7.)), bx(q.xy, vec2(rw * (1. - .6 * s), 1.65), vec2(.28, .36))); a *= 1. - .85 * bx(q.xy, vec2(rw * (.8 - .5 * s), 1.05), vec2(.16, 1.05)) * step(.55, s); }
    } else if (t == t3.y) { a = r.y > 0. ? vec3(.62) : vec3(.20, .14, .10); if (r.y > 0.) { float g = bx(q.xz, vec2(rw * .5, DZ * .5), shop ? vec2(rw * .4, .12) : vec2(.32, .32)); li += g * 14.; } } else a *= .85;
    vec3 lp = vec3(rw * .5, rh - .15, DZ * .5), dl = q - lp; float at = 1.35 / (.55 + dot(dl, dl) * .55); col = a * at * li * vC * litv * (shop ? 1.5 : 1.15);
    float cs = hash1(sd * 29.); if (!shop && cs < .62) { float w = cs < .3 ? step(L.x, W * (.18 + cs)) + step(W * (1. - .15 - cs * .7), L.x) : step(H * (.25 + cs), L.y); w = sat(w); float fo = cs < .3 ? .75 + .25 * sin(L.x * 46. + sd * 40.) : .8 + .2 * step(.5, fract(L.y * 14.)); col = mix(col, mix(vec3(.62, .55, .44), vec3(.5, .22, .16), step(.45, hash1(sd * 5.))) * vC * (litv * .42 * fo) , w * .93); }
    col += vC * litv * .02;
  }
  float nv = sat(dot(N, V)), F = .04 + .96 * pow(1. - nv, 5.); vec3 nn = normalize(N + (texture(uNoise, vP.xz * .12 + vP.y * .09).rgb - .5) * .035); 
  #ifndef REFL
    vec3 rf = env(reflect(-V, nn), .06, vEnv); vec3 df = vec3(0.), sp = vec3(0.); dynLights(vP, N, V, .12, vec3(.04), df, sp); col += rf * F * refl + sp;
    float streak = texture(uNoise, vec2(dot(vP, T) * 2.2, vP.y * .07 + floor(dot(vP, T) * 9.) * .13 + uTime * .02)).g; col *= 1. - .12 * smoothstep(.55, .7, streak) * refl;
  #endif
  o = vec4(col, 1.);
}`;
export const SIGN_V = /* glsl */`
in vec4 nrm; in vec2 suv; in vec4 sp; uniform float uScale; out vec3 vP; out vec2 vUv; flat out vec4 vS; flat out vec3 vN; void main(){ vP = position * uScale; vUv = suv / 65535.; vS = sp; vN = nrm.xyz / 127.; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`;
export const FLICK = /* glsl */`
float flick(float f, float ph, float t){ if (f < .5) return 1.; if (f < 2.5) return step(.5, fract(t * .7 + ph)); if (f < 3.5) return .82 + .18 * sin(t * 9. + ph * 40.) * sin(t * 5.3 + ph * 17.); float a = fract(sin(floor(t * 11. + ph * 50.) * 12.9898) * 43758.5); float g = step(.86, fract(t * .11 + ph)); return mix(1., .25 + .75 * step(.45, a), g); }`;
export const SIGN_F = COMMON + FLICK + /* glsl */`
uniform sampler2D uSign; uniform float uReflY; in vec3 vP; in vec2 vUv; flat in vec4 vS; flat in vec3 vN; layout(location=0) out vec4 o;
void main(){
  #ifdef CLIP
    if (vP.y < uReflY) discard;
  #endif
  vec4 t = texture(uSign, vUv); float k = flick(vS.y, vS.z / 255., uTime); vec3 c = t.rgb * vS.x / 20. * k * .62; if (vS.x < 1.) { c = t.rgb * irr(vP, vN) * .8; } o = vec4(c, 1.); }`;
export const GLOW_V = /* glsl */`
in vec4 ecol; in vec2 efl; uniform float uScale; out vec3 vC; out vec3 vP; flat out vec2 vF; void main(){ vP = position * uScale; vC = ecol.rgb / 255. * ecol.a / 6.; vF = efl; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`;
export const GLOW_F = COMMON + FLICK + /* glsl */`
in vec3 vC, vP; flat in vec2 vF; uniform float uReflY; layout(location=0) out vec4 o; void main(){
  #ifdef CLIP
    if (vP.y < uReflY) discard;
  #endif
  vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); float f = abs(dot(n, normalize(uCam - vP))); o = vec4(vC * flick(vF.x, vF.y / 255., uTime) * .62 * mix(.42, 1.12, f * f), 1.); }`;
export const DECAL_F = COMMON + /* glsl */`
uniform sampler2D uSign; in vec3 vP; in vec2 vUv; flat in vec4 vS; flat in vec3 vN; layout(location=0) out vec4 o;
void main(){ vec4 t = texture(uSign, vUv); vec3 V = normalize(uCam - vP); vec3 L = irr(vP, vN); vec3 df = L, sp = vec3(0.); dynLights(vP, vN, V, .4, vec3(.04), df, sp); o = vec4(t.rgb * df * .7 + sp, t.a * vS.x / 255. * .85); }`;

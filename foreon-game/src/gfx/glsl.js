// 함께 쓰는 빛 계산: 해(가까운 그림자 + 단지 전체 그림자), 하늘빛, 바닥에서 튀는 빛, 안개
export const COMMON = /* glsl */`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray; precision highp sampler2DShadow; precision highp samplerCube;
#define PI 3.14159265
#define sat(x) clamp(x, 0., 1.)
uniform float uTime; uniform vec3 uCam, uSun, uSunC; uniform mat4 uSM[2]; uniform sampler2DShadow uS0, uS1; uniform vec4 uSTx; uniform sampler2D uNoise, uAO; uniform vec4 uAOb; uniform samplerCube uEnv; uniform vec4 uFog; uniform vec3 uWind; uniform float uIn;
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 skyG(vec3 d){ float y = max(d.y, 0.); vec3 c = mix(vec3(.60, .81, 1.02), vec3(.115, .325, .84), 1. - exp(-y * 2.9)); float s = max(dot(d, uSun), 0.); c = mix(c, vec3(.86, .93, 1.0), .55 * exp(-y * 14.)); c += vec3(1., .92, .76) * (.16 * pow(s, 6.) + .42 * pow(s, 60.)); return c * 1.12; }
vec2 aoT(vec3 P){ vec2 t = (P.xz - uAOb.xy) * uAOb.zw; vec2 a = textureLod(uAO, vec2(t.x, t.y), 0.).rg; return vec2(.22 + .78 * a.r, a.g); }
vec3 amb(vec3 N, float ao, float bn){ vec3 up = vec3(.50, .70, 1.02), sd = vec3(.72, .80, .90); vec3 c = mix(sd, up, sat(N.y)) * (N.y < 0. ? 1. + N.y * .8 : 1.) * ao; c += vec3(.62, .60, .46) * (bn * .66 + .24) * (.5 - .5 * N.y) * (.35 + .65 * ao) * 1.15; return c * 1.02; }
float shd(sampler2DShadow s, vec3 p, float tx, float k){
  #ifdef LOWSH
    return texture(s, p);
  #else
    float a = 0., r = h12(FC.xy) * 6.2832; vec2 d = vec2(cos(r), sin(r)) * tx * k; a += texture(s, vec3(p.xy + d * .35, p.z)); a += texture(s, vec3(p.xy + vec2(-d.y, d.x) * .8, p.z)); a += texture(s, vec3(p.xy - d * 1.1, p.z)); a += texture(s, vec3(p.xy + vec2(d.y, -d.x) * 1.4, p.z)); a += texture(s, vec3(p.xy + d.yx * .6, p.z)); return a * .2;
  #endif
}
float shadow(vec3 P, vec3 N){ vec3 b = (uSM[1] * vec4(P + N * .32 + uSun * .10, 1.)).xyz, a = (uSM[0] * vec4(P + N * .035, 1.)).xyz, e = abs(a - .5); float m = max(e.x, e.y), n = 1.; float k = smoothstep(.42, .49, m); if (e.z > .5) k = 1.; if (k < 1.) n = shd(uS0, a, uSTx.x, 1.5); if (k <= 0.) return n; vec3 f = abs(b - .5); float w = max(f.x, f.y) > .498 || f.z > .5 ? 1. : shd(uS1, b, uSTx.y, 1.3); return mix(n, w, k); }
float ggx(float nh, float a){ float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (PI * d * d + 1e-7); }
vec2 envBRDF(float r, float nv){ vec4 c0 = vec4(-1., -.0275, -.572, .022), c1 = vec4(1., .0425, 1.04, -.04), q = r * c0 + c1; float a = min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y; return vec2(-1.04, 1.04) * a + q.zw; }
vec3 env(vec3 R, float rough){ return textureLod(uEnv, R, rough * 6.).rgb; }
vec3 lit(vec3 P, vec3 N, vec3 V, vec3 alb, float rough, float metal, float ao, float bn, float sh, float inn){
  vec3 F0 = mix(vec3(.04), alb, metal), dif = alb * (1. - metal); float nl = sat(dot(N, uSun)), nv = sat(dot(N, V)) + 1e-3; vec3 H = normalize(uSun + V); float a = max(rough * rough, .015), nh = sat(dot(N, H)), k = a * .5, vs = .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k)); vec3 F = F0 + (1. - F0) * pow(1. - sat(dot(V, H)), 5.);
  vec3 r = dif * (uSunC * nl * sh + amb(N, ao, bn) * (1. - inn * .72) + vec3(1.0, .90, .76) * inn * (.62 + .10 * N.y)); r += min(vec3(8.), uSunC * PI * nl * sh * ggx(nh, a) * vs * F);
  vec2 ab = envBRDF(rough, nv); float so = sat(pow(nv + ao, 1.4) - 1. + ao); r += env(reflect(-V, N), rough) * (F0 * ab.x + ab.y) * so * (1. - inn * .6); return r; }
vec3 fog(vec3 c, vec3 P){ vec3 D = P - uCam; float L = length(D); D /= L; float t = 1. - exp(-L * uFog.x); vec3 f = skyG(normalize(vec3(D.x, max(D.y, 0.) + .035, D.z))); return mix(c, f, t * uFog.y); }
`;
export const BUMP = /* glsl */`vec3 bump(vec3 N, vec3 P, vec2 uv, vec2 nn){ vec3 dx = dFdx(P), dy = dFdy(P); vec2 ux = dFdx(uv), uy = dFdy(uv); float det = ux.x * uy.y - ux.y * uy.x; if (abs(det) < 1e-14) return N; vec3 T = (dx * uy.y - dy * ux.y) * sign(det); T /= length(T) + 1e-12; T -= N * dot(N, T); T /= length(T) + 1e-9; vec3 B = (dy * ux.x - dx * uy.x) * sign(det); B /= length(B) + 1e-12; return normalize(T * nn.x + B * nn.y + N * sqrt(max(.1, 1. - dot(nn, nn)))); }`;

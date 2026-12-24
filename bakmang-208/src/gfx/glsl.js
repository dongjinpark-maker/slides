// 모든 셰이더가 함께 쓰는 조명: 해(계단식 그림자), 하늘 빛, 안개
export const COMMON = /* glsl */`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray; precision highp sampler2DShadow;
#define PI 3.14159265
#define sat(x) clamp(x, 0., 1.)
uniform float uTime; uniform vec3 uCam, uSun, uSunC; uniform vec3 uSH[9]; uniform sampler2D uSky, uNoise; uniform mat4 uSM[2]; uniform sampler2DShadow uS0, uS1; uniform vec4 uFog; uniform vec2 uSTx; uniform vec4 uFire[4]; uniform vec4 uWind;
float hash2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 skyL(vec3 d, float lod){ vec2 uv = vec2(atan(d.x, d.z) / (2. * PI), asin(clamp(d.y, 0., .9999)) / (PI * .5)); uv.y = max(uv.y, exp2(lod) / 1024. * .5 + .0012); vec3 c = textureLod(uSky, uv, lod).rgb; return pow(c, vec3(2.4)) * 12.; }
vec3 irr(vec3 n){ return max(vec3(0.), uSH[0] * .282095 + uSH[1] * .488603 * n.y + uSH[2] * .488603 * n.z + uSH[3] * .488603 * n.x + uSH[4] * 1.092548 * n.x * n.y + uSH[5] * 1.092548 * n.y * n.z + uSH[6] * .315392 * (3. * n.z * n.z - 1.) + uSH[7] * 1.092548 * n.x * n.z + uSH[8] * .546274 * (n.x * n.x - n.y * n.y)); }
vec3 fogCol(vec3 d){ vec3 h = normalize(vec3(d.x, 0., d.z) + vec3(1e-4)); vec3 c = skyL(normalize(h + vec3(0., .07, 0.)), 6.); c = mix(vec3(dot(c, vec3(.3, .55, .15))), c, .80); c = c / (1. + .30 * c); float s = max(dot(d, uSun), 0.); return c * uFog.w + uSunC * (.012 * pow(s, 4.) + .035 * pow(s, 24.)) * uFog.z; }
float fogT(vec3 P){ vec3 D = P - uCam; float L = length(D), k = D.y / L * uFog.y; float t = uFog.x * exp(-uFog.y * max(uCam.y, 0.)) * (abs(k * L) > 1e-3 ? (1. - exp(-k * L)) / k : L); return exp(-max(t, 0.)); }
vec3 fog(vec3 c, vec3 P){ return mix(fogCol(normalize(P - uCam)), c, fogT(P)); }
float shd(sampler2DShadow s, vec3 p, vec2 tx){
  #ifdef LOWSH
    return texture(s, p);
  #else
    float a = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) a += texture(s, vec3(p.xy + vec2(x, y) * tx, p.z)); return a / 9.;
  #endif
}
float shadow(vec3 P, vec3 N){ vec3 a = (uSM[0] * vec4(P + N * .035, 1.)).xyz; vec3 e = abs(a - .5); if (max(e.x, e.y) < .485 && e.z < .5) return shd(uS0, a, vec2(uSTx.x)); vec3 b = (uSM[1] * vec4(P + N * .16, 1.)).xyz; e = abs(b - .5); float m = max(e.x, e.y); if (m > .5 || e.z > .5) return 1.; return mix(shd(uS1, b, vec2(uSTx.y)), 1., smoothstep(.42, .5, m)); }
float ggx(float nh, float a){ float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (PI * d * d + 1e-7); }
vec2 envBRDF(float r, float nv){ vec4 c0 = vec4(-1., -.0275, -.572, .022), c1 = vec4(1., .0425, 1.04, -.04), q = r * c0 + c1; float a = min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y; return vec2(-1.04, 1.04) * a + q.zw; }
vec3 fires(vec3 P, vec3 N){ vec3 s = vec3(0.); for (int i = 0; i < 4; i++) { if (uFire[i].w <= 0.) continue; vec3 l = uFire[i].xyz - P; float d2 = dot(l, l); s += vec3(1., .36, .10) * uFire[i].w * sat(dot(N, l) / sqrt(d2) * .7 + .3) / (d2 + 1.2) * sat(1. - d2 / 400.); } return s; }
vec3 lit(vec3 P, vec3 N, vec3 V, vec3 alb, float rough, float metal, float ao, float sh, float back, vec3 bcol){
  vec3 F0 = mix(vec3(.04), alb, metal), dif = alb * (1. - metal); float nl = sat(dot(N, uSun)), nv = sat(dot(N, V)) + 1e-3; vec3 H = normalize(uSun + V); float a = max(rough * rough, .02), nh = sat(dot(N, H)), k = a * .5; float vis = .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k)); vec3 F = F0 + (1. - F0) * pow(1. - sat(dot(V, H)), 5.);
  vec3 r = dif * (uSunC / PI * nl * sh * mix(ao, 1., .6) + irr(N) * ao + fires(P, N) * mix(ao, 1., .4)); r += min(vec3(9.), uSunC * nl * sh * ggx(nh, a) * vis * F); r += bcol * uSunC / PI * back * sh * sat(-dot(N, uSun) * .7 + .3) * (.35 + 1.6 * pow(sat(dot(-V, uSun)), 5.)); vec2 ab = envBRDF(rough, nv); vec3 R = reflect(-V, N); float so = sat(pow(nv + ao, 1.5) - 1. + ao); vec3 ev = skyL(vec3(R.x, max(R.y, .02), R.z), 2. + rough * 5.) * mix(.22, 1., sat(R.y * 2.2 + .55)); ev = ev / (1. + ev * .25); r += ev * (F0 * ab.x + ab.y) * so; return r; }
`;
export const HGT = /* glsl */`uniform sampler2D uHM; uniform vec4 uHB;
vec4 hm(vec2 p){ vec2 q = (p - uHB.xy) / uHB.z; ivec2 i = ivec2(floor(q)); vec2 f = q - floor(q); ivec2 m = textureSize(uHM, 0) - 1; vec4 a = texelFetch(uHM, clamp(i, ivec2(0), m), 0), b = texelFetch(uHM, clamp(i + ivec2(1, 0), ivec2(0), m), 0), c = texelFetch(uHM, clamp(i + ivec2(0, 1), ivec2(0), m), 0), d = texelFetch(uHM, clamp(i + ivec2(1), ivec2(0), m), 0); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }`;
export const BUMP = /* glsl */`vec3 bump(vec3 N, vec3 P, vec2 uv, vec2 nn){ vec3 dx = dFdx(P), dy = dFdy(P); vec2 ux = dFdx(uv), uy = dFdy(uv); float det = ux.x * uy.y - ux.y * uy.x; if (abs(det) < 1e-14) return N; vec3 T = (dx * uy.y - dy * ux.y) * sign(det); T /= length(T) + 1e-12; T -= N * dot(N, T); T /= length(T) + 1e-9; vec3 B = (dy * ux.x - dx * uy.x) * sign(det); B /= length(B) + 1e-12; return normalize(T * nn.x + B * nn.y + N * sqrt(max(.1, 1. - dot(nn, nn)))); }`;

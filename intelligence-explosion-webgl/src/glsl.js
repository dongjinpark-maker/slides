// Shared GLSL: palette (linear light), hashing, noise, small helpers.
window.GLSL_COMMON = `
#define PI 3.14159265
#define TAU 6.2831853
const vec3 FIRE = vec3(1.0, 0.147, 0.025);
const vec3 HOT = vec3(1.0, 0.62, 0.30);
const vec3 ICE = vec3(0.205, 0.768, 0.905);
const vec3 PAPER = vec3(0.81, 0.85, 0.87);
const vec3 INK = vec3(0.0018, 0.0024, 0.0037);
const vec3 STAR = vec3(0.55, 0.70, 0.90);
float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 h22(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + vec2(17.1, 9.2); a *= .5; } return s; }
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float sat(float x){ return clamp(x, 0., 1.); }
float ease(float x){ x = sat(x); return x * x * (3. - 2. * x); }
float gauss(float d, float w){ return exp(-d * d / (w * w)); }
float stars(vec2 uv, float dens){
  vec2 g = floor(uv * dens), f = fract(uv * dens) - .5; vec2 r = h22(g);
  float d = length(f - (r - .5) * .7);
  return step(.9, h21(g + 7.3)) * smoothstep(.07, .0, d) * (.35 + .65 * r.x);
}
`;

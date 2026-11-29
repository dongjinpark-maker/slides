// Shared GLSL for "Silicon Siege": die-shot palette (gold = trust, magenta = adversary), noise, helpers.
window.GLSL_COMMON = `
#define PI 3.14159265
#define TAU 6.2831853
const vec3 GOLD = vec3(1.0, 0.56, 0.047);
const vec3 HOT = vec3(1.0, 0.85, 0.60);
const vec3 MAG = vec3(1.0, 0.026, 0.159);
const vec3 CYAN = vec3(0.159, 0.768, 1.0);
const vec3 VIO = vec3(0.195, 0.107, 1.0);
const vec3 PAPER = vec3(0.86, 0.83, 0.95);
const vec3 INK = vec3(0.0022, 0.0018, 0.0045);
const vec3 STAR = vec3(0.60, 0.55, 0.95);
// names the shared transition shader expects
const vec3 FIRE = vec3(1.0, 0.026, 0.159);
const vec3 ICE = vec3(0.159, 0.768, 1.0);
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
float box(vec2 p, vec2 c, vec2 h){ vec2 d = abs(p - c) - h; return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
`;

// The battlefield: a mobile SoC floorplan. Blocks: 0 CPU, 1 GPU, 2 modem, 3 NPU, 4 secure processor, 5 boot ROM.
window.GLSL_DIE = `
const vec4 BLK[6] = vec4[6](
  vec4(-.85, .30, .55, .40), vec4(.275, .40, .475, .30), vec4(1.125, 0., .275, .70),
  vec4(.275, -.35, .475, .35), vec4(-1.175, -.45, .225, .25), vec4(-.575, -.45, .275, .25));
vec3 die(vec2 p, int act, float hot, float t){
  vec3 c = vec3(0.);
  float outer = box(p, vec2(0.), vec2(1.45, .75));
  if (outer > 0.) { vec2 g = fract(p * 14.) - .5;
    c += VIO * .05 * smoothstep(.12, .0, length(g)) * exp(-outer * 2.2); c += GOLD * gauss(outer, .006) * .6 + GOLD * .05 * exp(-outer * 6.); return c; }
  c += vec3(.010, .008, .020);
  for (int i = 0; i < 6; i++) { vec4 b = BLK[i]; float d = box(p, b.xy, b.zw - .03); bool on = (i == act) || (act == 9);
    vec3 lc = on ? mix(GOLD, MAG, hot) : vec3(.16, .13, .30);
    if (d < 0.) { vec2 q = (p - b.xy) * (i == 0 ? vec2(18., 26.) : (i == 2 ? vec2(30., 12.) : vec2(22., 22.)));
      vec2 id = floor(q); vec2 f = fract(q);
      float cell = step(.12, f.x) * step(f.x, .88) * step(.2, f.y) * step(f.y, .8) * step(.35, h21(id + float(i) * 7.));
      float tw = .5 + .5 * sin(t * (1. + 3. * h21(id)) + 6.28 * h21(id + 3.));
      c += (on ? lc : VIO * .6) * cell * (on ? (.08 + .30 * tw) : .045); }
    c += lc * gauss(d, .004) * (on ? 1.7 : .8) + lc * gauss(d, .05) * (on ? .22 : 0.);
  }
  return c;
}`;

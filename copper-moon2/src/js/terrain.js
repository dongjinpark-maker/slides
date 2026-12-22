'use strict';
/* ============ terrain.js — 지형. 타일 지도 → 거리장 → GPU 높이맵·법선맵 → 청크 메시와 바위 ============ */

const PAD = 16;                                // 지도 밖 장식 지형 폭(타일)
const GT = MAP_W + PAD * 2;                    // 패딩을 포함한 타일 수 (128)
const T_ORG = -PAD * TILE, T_SPAN = GT * TILE; // 지형의 왼쪽 위 좌표와 한 변 길이 (월드 단위)
const HT = 2048, HT_STEP = T_SPAN / HT;        // 높이맵 한 변의 칸 수, 칸 간격 (2 단위)
const GN = 512, GS = T_SPAN / GN;              // CPU가 쓰는 높이 격자와 간격 (8 단위)
const CLIFF_H = 46, LAKE_D = 17, WATER_Y = -5;
const CH_TILES = 8, NCH = GT / CH_TILES, CH_SIZE = CH_TILES * TILE;
const Terrain = { h: null, chunks: [], heightTex: null, normTex: null, maskTex: null, noiseTex: null, relief: null, lods: [], sdf: null, rocks: null, rockRev: -1 };

// 좌표 해시 기반 값 노이즈 (CPU용, 결정적)
function vnoise(x, y, seed) {
  const x0 = Math.floor(x), y0 = Math.floor(y);
  let tx = x - x0, ty = y - y0;
  tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
  const a = hash2(x0, y0, seed), b = hash2(x0 + 1, y0, seed), c = hash2(x0, y0 + 1, seed), d = hash2(x0 + 1, y0 + 1, seed);
  return lerp(lerp(a, b, tx), lerp(c, d, tx), ty);
}
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// 이동 합으로 계산하는 상자 흐림 (반지름과 상관없이 빠르다)
function boxBlur(src, n, r) {
  const tmp = new Float32Array(n * n), out = new Float32Array(n * n), w = 1 / (2 * r + 1);
  for (let y = 0; y < n; y++) {
    const o = y * n; let s = src[o] * (r + 1);
    for (let k = 1; k <= r; k++) s += src[o + Math.min(n - 1, k)];
    for (let x = 0; x < n; x++) { tmp[o + x] = s * w; s += src[o + Math.min(n - 1, x + r + 1)] - src[o + Math.max(0, x - r)]; }
  }
  for (let x = 0; x < n; x++) {
    let s = tmp[x] * (r + 1);
    for (let k = 1; k <= r; k++) s += tmp[Math.min(n - 1, k) * n + x];
    for (let y = 0; y < n; y++) { out[y * n + x] = s * w; s += tmp[Math.min(n - 1, y + r + 1) * n + x] - tmp[Math.max(0, y - r) * n + x]; }
  }
  return out;
}
/* 정확한 유클리드 거리 변환. on(i)인 칸까지의 거리(칸 단위) */
function edt(on, n) {
  const INF = 1e9, g = new Float32Array(n * n), f = new Float32Array(n), v = new Int32Array(n), z = new Float32Array(n + 1), d = new Float32Array(n);
  const pass = () => {
    let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF;
    for (let q = 1; q < n; q++) {
      let s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
      while (s <= z[k]) { k--; s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); }
      k++; v[k] = q; z[k] = s; z[k + 1] = INF;
    }
    k = 0;
    for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; d[q] = (q - v[k]) * (q - v[k]) + f[v[k]]; }
  };
  for (let x = 0; x < n; x++) { for (let y = 0; y < n; y++) f[y] = on(y * n + x) ? 0 : 1e6; pass(); for (let y = 0; y < n; y++) g[y * n + x] = d[y]; }
  for (let y = 0; y < n; y++) { for (let x = 0; x < n; x++) f[x] = g[y * n + x]; pass(); for (let x = 0; x < n; x++) g[y * n + x] = Math.sqrt(d[x]); }
  return g;
}

/* ---------- 높이 셰이더 ---------- */
const TER = {
  height: GLSL_NOISE + `
in vec2 vUV; uniform sampler2D uSdf; uniform float uSeed; out vec4 o;
vec4 S(vec2 p) { return texture(uSdf, (p - (${T_ORG.toFixed(1)})) / ${T_SPAN.toFixed(1)}); }
float crater(vec2 p, float cell, float dens, int s) {
  vec2 g = p / cell, fl = floor(g); float h = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    ivec2 c = ivec2(fl) + ivec2(i, j); vec3 r = rnd3(c + 4096, s), q = rnd3(c + 4096, s + 5);
    if (q.x > dens) continue;
    float R = cell * mix(0.10, 0.30, r.z * r.z), dep = min(R * 0.10, 4.2), d = length(p - (vec2(c) + 0.5 + (r.xy - 0.5) * 0.7) * cell) / R;
    if (d < 2.2) h += (d < 1.0 ? (d * d - 1.0) * dep : 0.0) + exp(-pow((d - 1.02) * (d < 1.0 ? 5.0 : 2.6), 2.0)) * dep * 0.42;
  }
  return h;
}
float heightAt(vec2 p) {
  vec2 q = p + uSeed * 37.0 + 9000.0;
  vec2 w = vec2(fbm(q / 95.0, 0, 3, 1), fbm(q / 95.0, 0, 3, 2)) * 26.0 + vec2(fbm(q / 27.0, 0, 3, 3), fbm(q / 27.0, 0, 3, 4)) * 9.0;
  vec4 s = S(p), sw = S(p + w);
  float n = fbm(q / 60.0, 0, 4, 5) + 0.5, rd = ridge(q / 38.0, 0, 4, 6);
  // 절벽: 걸을 수 있는 타일 쪽으로는 넘어가지 않게 안쪽으로만 깎는다
  float cd = min(s.r, sw.r) - 1.5 - n * 7.0, t = clamp(cd / (15.0 + 9.0 * n), 0.0, 1.0);
  float k = 3.0, y = t * k + fbm(q / 44.0, 0, 2, 7) * 0.7 * t * (1.0 - t) * 4.0, ft = floor(y);
  float led = clamp((ft + smoothstep(0.42, 1.0, y - ft)) / k, 0.0, 1.0), prof = mix(smoothstep(0.0, 1.0, t), led, 0.62);
  float h = ${CLIFF_H.toFixed(1)} * prof + t * (1.0 - t) * 4.0 * ((rd - 0.35) * 15.0 + fbm(q / 11.0, 0, 3, 8) * 5.0);
  h += smoothstep(-15.0, 5.0, s.r + fbm(q / 20.0, 0, 3, 9) * 12.0) * (1.0 - prof) * 4.6;                    // 비탈 아래 쌓인 돌무더기
  float top = smoothstep(0.8, 1.0, t) * smoothstep(6.0, 60.0, s.r);
  h += top * (fbm(q / 150.0, 0, 5, 10) * 17.0 + ridge(q / 70.0, 0, 5, 12) * 9.0 - 3.0);
  // 평지의 완만한 굴곡과 작은 운석 구덩이. 기지 터와 분출구 둘레는 평평하게 둔다
  float fl = (1.0 - t) * (1.0 - s.a * 0.88);
  h += fl * (fbm(q / 340.0, 0, 3, 13) * 10.0 + fbm(q / 90.0, 0, 3, 14) * 2.6 + fbm(q / 26.0, 0, 3, 16) * 0.8);
  h += fl * (crater(q, 460.0, 0.5, 15) + crater(q + 77.0, 170.0, 0.34, 17) * 0.8) * smoothstep(14.0, -30.0, max(s.r, s.g));
  // 호수
  float ld = min(s.g + 13.0, S(p + w * 0.9).g + fbm(q / 120.0, 0, 3, 19) * 52.0) - 6.0 - n * 5.0;
  h = mix(h, ${(-LAKE_D).toFixed(1)} + fbm(q / 40.0, 0, 3, 18) * 5.0, smoothstep(-3.0, 34.0, ld));
  // 지도 밖 산맥
  // 카메라가 늘 남쪽에 있으므로 남쪽 산은 낮은 언덕으로 둔다
  float m = smoothstep(0.4, 9.0, s.b), so = 1.0 - smoothstep(${(WORLD_H - 700).toFixed(1)}, ${(WORLD_H + 60).toFixed(1)}, p.y), rg = 0.0, am = 0.5, wt = 1.0; vec2 mq = q / 620.0;
  for (int k = 0; k < 6; k++) { float gg = gn(mq, 0, 20 + k), nn = 1.0 - sqrt(gg * gg + 0.012 / float(k + 1)); nn *= nn; rg += am * nn * wt; wt = clamp(nn * 1.5, 0.0, 1.0); mq *= 2.03; am *= 0.47; }
  h += m * (mix(-26.0, 22.0, so) + 400.0 * so * pow(rg, 1.55) + fbm(q / 200.0, 0, 5, 26) * mix(12.0, 40.0, so));
  return h;
}
void main() { o = vec4(heightAt((gl_FragCoord.xy - 0.5) * ${HT_STEP.toFixed(4)} + (${T_ORG.toFixed(1)})), 0.0, 0.0, 1.0); }`,
  normal: `
in vec2 vUV; uniform sampler2D uH; out vec4 o;
float H(ivec2 p) { return texelFetch(uH, clamp(p, ivec2(0), ivec2(${HT - 1})), 0).r; }
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy); float h = H(c), st = ${HT_STEP.toFixed(4)};
  float a = H(c - ivec2(1, 0)), b = H(c + ivec2(1, 0)), d = H(c - ivec2(0, 1)), e = H(c + ivec2(0, 1));
  vec3 n = normalize(vec3((a - b) / (2.0 * st), 1.0, (d - e) / (2.0 * st)));
  float oc = 0.0;                                          // 8방향으로 지평선을 찾아 가려진 정도를 잰다
  for (int i = 0; i < 8; i++) {
    float an = float(i) * 0.7854 + 0.3; vec2 dr = vec2(cos(an), sin(an)); float m = 0.0;
    for (int k = 1; k <= 7; k++) { float r = float(k * k) * 0.9 + 1.0; m = max(m, (H(c + ivec2(dr * r)) - h) / (r * st + 1.0)); }
    oc += m / sqrt(1.0 + m * m);
  }
  float cv = clamp(0.5 + (h * 4.0 - a - b - d - e) * 0.10, 0.0, 1.0);
  o = vec4(n.xz * 0.5 + 0.5, clamp(1.0 - oc / 8.0 * 1.15, 0.06, 1.0), cv);
}`,
  down: `
uniform sampler2D uH; out vec4 o;
void main() { o = vec4(texelFetch(uH, ivec2(gl_FragCoord.xy) * ${HT / GN}, 0).r, 0.0, 0.0, 1.0); }`,
};

/* 새 게임마다 호출한다 */
function buildTerrain() {
  const seed = (G.seed % 1000) + 3, n = GN;
  // 1. 타일 → 8단위 격자 → 흐려서 모서리를 둥글린 뒤 거리장
  const cl = new Float32Array(n * n), lk = new Float32Array(n * n), sd = new Float32Array(n * n * 4), q = TILE / GS;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const tx = ((x / q) | 0) - PAD, ty = ((y / q) | 0) - PAD;
    if (tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H) cl[y * n + x] = 1;
    else { const t = G.tiles[ty * MAP_W + tx]; cl[y * n + x] = t === T_CLIFF ? 1 : 0; lk[y * n + x] = t === T_LAKE ? 1 : 0; }
  }
  const field = (src) => {
    const b = boxBlur(boxBlur(src, n, 2), n, 2), i = edt((k) => b[k] < 0.5, n), o = edt((k) => b[k] >= 0.5, n), d = new Float32Array(n * n);
    for (let k = 0; k < d.length; k++) d[k] = clamp((i[k] - o[k]) * GS, -900, 900);
    return boxBlur(d, n, 1);
  };
  const dc = field(cl), dl = field(lk);
  const mask = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const k = y * n + x, tx = (x + 0.5) / q - PAD, ty = (y + 0.5) / q - PAD;
    sd[k * 4] = dc[k]; sd[k * 4 + 1] = dl[k];
    sd[k * 4 + 2] = Math.max(0, -tx, tx - MAP_W, -ty, ty - MAP_H);
    mask[k * 4] = clamp(1 - Math.max(0, -dc[k]) / 70, 0, 1) * 255; mask[k * 4 + 1] = clamp(1 - Math.max(0, -dl[k]) / 44, 0, 1) * 255;
  }
  const stamp = (cx, cy, r0, r1, fn) => {           // 원 안의 칸에 값을 찍는다 (타일 좌표)
    const X = (cx + PAD) * q, Y = (cy + PAD) * q, R = r1 * q;
    for (let y = Math.max(0, (Y - R) | 0); y <= Math.min(n - 1, Y + R); y++) for (let x = Math.max(0, (X - R) | 0); x <= Math.min(n - 1, X + R); x++) {
      const d = Math.hypot(x + 0.5 - X, y + 0.5 - Y) / q; if (d < r1) fn((y * n + x) * 4, 1 - sstep(r0, r1, d));
    }
  };
  for (const s of G.sites) stamp(s.x, s.y, s.main ? 7 : 5, s.main ? 13 : 10, (k, v) => { sd[k + 3] = Math.max(sd[k + 3], v); });
  for (const v of G.vents) { stamp(v.tx + 1, v.ty + 1, 1.6, 4, (k, w) => { sd[k + 3] = Math.max(sd[k + 3], w); }); stamp(v.tx + 1, v.ty + 1, 0.6, 3.4, (k, w) => { mask[k + 2] = Math.max(mask[k + 2], w * 255); }); }
  for (const o of G.ores) { stamp(o.tx + 0.5, o.ty + 0.5, 0.4, 2.4, (k, w) => { mask[k + 3] = Math.max(mask[k + 3], w * 235); }); stamp(o.tx + 0.5, o.ty + 0.5, 0.8, 2.6, (k, w) => { sd[k + 3] = Math.max(sd[k + 3], w); }); }
  Terrain.sdf = sd;
  // 2. GPU에서 높이맵과 법선맵
  const T = Terrain;
  if (!T.pH) { T.pH = mkProgram(FS_VERT, TER.height, 'height'); T.pN = mkProgram(FS_VERT, TER.normal, 'normal'); T.pD = mkProgram(FS_VERT, TER.down, 'heightDown'); }
  if (!T.heightTex) {
    T.heightTex = mkTex(HT, HT, { internal: GLS.cbf ? gl.R32F : gl.R16F, format: gl.RED, type: gl.FLOAT, filter: gl.NEAREST });
    T.normTex = mkTex(HT, HT, {}); T.lowTex = mkTex(GN, GN, GLS.cbf ? { internal: gl.RGBA32F, type: gl.FLOAT, filter: gl.NEAREST } : { ...HDR_TEX(), filter: gl.NEAREST });
    gl.bindTexture(gl.TEXTURE_2D, T.normTex.t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    if (GLS.aniso) gl.texParameterf(gl.TEXTURE_2D, GLS.aniso.TEXTURE_MAX_ANISOTROPY_EXT, GLS.anisoMax);
    T.fH = mkFBO(T.heightTex, false); T.fN = mkFBO(T.normTex, false); T.fL = mkFBO(T.lowTex, false);
  }
  const sdfTex = mkTex(n, n, { internal: gl.RGBA16F, type: gl.FLOAT, data: sd });
  if (T.maskTex) gl.deleteTexture(T.maskTex.t);
  T.maskTex = mkTex(n, n, { data: mask });
  gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, T.fH.f); gl.viewport(0, 0, HT, HT); gl.useProgram(T.pH.p);
  bindTex(0, sdfTex); gl.uniform1i(U(T.pH, 'uSdf'), 0); gl.uniform1f(U(T.pH, 'uSeed'), seed); drawFS();
  gl.bindFramebuffer(gl.FRAMEBUFFER, T.fN.f); gl.useProgram(T.pN.p); bindTex(0, T.heightTex); gl.uniform1i(U(T.pN, 'uH'), 0); drawFS();
  bindTex(0, T.normTex); gl.generateMipmap(gl.TEXTURE_2D);
  gl.bindFramebuffer(gl.FRAMEBUFFER, T.fL.f); gl.viewport(0, 0, GN, GN); gl.useProgram(T.pD.p); bindTex(0, T.heightTex); gl.uniform1i(U(T.pD, 'uH'), 0); drawFS();
  const px = new Float32Array(n * n * 4);
  gl.readPixels(0, 0, GN, GN, gl.RGBA, gl.FLOAT, px);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteTexture(sdfTex.t);
  const h = T.h = new Float32Array(n * n);
  for (let k = 0; k < h.length; k++) h[k] = px[k * 4];
  // 3. 청크 범위
  T.chunks = [];
  const cc = CH_SIZE / GS;
  for (let cy = 0; cy < NCH; cy++) for (let cx = 0; cx < NCH; cx++) {
    let a = 1e9, b = -1e9;
    for (let y = cy * cc; y <= Math.min(n - 1, (cy + 1) * cc); y++) for (let x = cx * cc; x <= Math.min(n - 1, (cx + 1) * cc); x++) { const v = h[y * n + x]; if (v < a) a = v; if (v > b) b = v; }
    const X = T_ORG + cx * CH_SIZE, Z = T_ORG + cy * CH_SIZE;
    T.chunks.push({ minX: X, maxX: X + CH_SIZE, minZ: Z, maxZ: Z + CH_SIZE, minY: a - 6, maxY: b + 6, lake: a < WATER_Y + 0.5, dist: 0, lod: 0, cx: X + CH_SIZE / 2, cz: Z + CH_SIZE / 2 });
  }
  if (!T.lods.length) for (const c of [64, 32, 16]) T.lods.push(gridPatch(c));
  T.lakes = false; for (let i = 0; i < NCELL && !T.lakes; i++) T.lakes = G.tiles[i] === T_LAKE;
  scatterRocks(seed);
  buildRelief();
}
// 청크 하나를 덮는 격자. 가장자리에는 치마를 달아 단계가 다른 청크 사이 틈을 가린다
function gridPatch(c) {
  const N = c + 1, v = [], idx = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) v.push(x / c, y / c, 0);
  for (let y = 0; y < c; y++) for (let x = 0; x < c; x++) {
    const a = y * N + x, b = a + 1, e = a + N, d = e + 1;
    if ((x + y) & 1) idx.push(a, e, b, b, e, d); else idx.push(a, e, d, a, d, b);
  }
  const side = (f) => { for (let k = 0; k < c; k++) { const [x0, y0] = f(k), [x1, y1] = f(k + 1), s = v.length / 3; v.push(x0 / c, y0 / c, 0, x1 / c, y1 / c, 0, x0 / c, y0 / c, 1, x1 / c, y1 / c, 1); idx.push(s, s + 2, s + 1, s + 1, s + 2, s + 3, s, s + 1, s + 2, s + 1, s + 3, s + 2); } };
  side((k) => [k, 0]); side((k) => [k, c]); side((k) => [0, k]); side((k) => [c, k]);
  const vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer(), inst = gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, inst); gl.bufferData(gl.ARRAY_BUFFER, NCH * NCH * 8, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(1, 1);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), gl.STATIC_DRAW);
  gl.bindVertexArray(null);
  return { vao, inst, count: idx.length, data: new Float32Array(NCH * NCH * 2), n: 0 };
}

// 월드 좌표의 지형 높이 (이중 선형 보간)
function terrainH(x, z) {
  const fx = clamp((x - T_ORG) / GS, 0, GN - 1.001), fz = clamp((z - T_ORG) / GS, 0, GN - 1.001);
  const i = fx | 0, j = fz | 0, tx = fx - i, tz = fz - j, h = Terrain.h, k = j * GN + i;
  return lerp(lerp(h[k], h[k + 1], tx), lerp(h[k + GN], h[k + GN + 1], tx), tz);
}
// 거리장 값: which 0 = 절벽 안쪽(+)까지의 거리, 1 = 호수
function sdfAt(x, z, which) {
  const i = clamp(((x - T_ORG) / GS) | 0, 0, GN - 1), j = clamp(((z - T_ORG) / GS) | 0, 0, GN - 1);
  return Terrain.sdf[(j * GN + i) * 4 + which];
}

/* ---------- 바위 ---------- */
const ROCK_KINDS = 6;
function rockMesh(k) {
  const rng = mulberry32(900 + k * 17), big = k >= 3;
  // 정이십면체를 나눠 공을 만들고, 평면 몇 개로 깎아 모난 바위로 만든다
  const t = (1 + Math.sqrt(5)) / 2;
  let vs = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map((p) => { const l = Math.hypot(...p); return p.map((c) => c / l); });
  let fs = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  for (let s = 0; s < (big ? 3 : 2); s++) {
    const mid = {}, nf = [], m = (a, b) => { const key = a < b ? a + '_' + b : b + '_' + a; if (mid[key] === undefined) { const p = vs[a].map((c, i) => c + vs[b][i]), l = Math.hypot(...p); mid[key] = vs.push(p.map((c) => c / l)) - 1; } return mid[key]; };
    for (const [a, b, c] of fs) { const x = m(a, b), y = m(b, c), z = m(c, a); nf.push([a, x, z], [b, y, x], [c, z, y], [x, y, z]); }
    fs = nf;
  }
  const planes = [];
  for (let i = 0; i < 11; i++) { const a = rng() * TAU, y = rng() * 1.7 - 0.7, r = Math.sqrt(Math.max(0, 1 - y * y)); planes.push([Math.cos(a) * r, y, Math.sin(a) * r, 0.6 + rng() * 0.28]); }
  const sx = 0.85 + rng() * 0.4, sy = 0.6 + rng() * 0.3, sz = 0.75 + rng() * 0.4;
  vs = vs.map((p) => {
    let r = 1; for (const q of planes) { const d = p[0] * q[0] + p[1] * q[1] + p[2] * q[2]; if (d > 0.01) r = Math.min(r, q[3] / d); }
    r *= 1 + (vnoise(p[0] * 3 + 9, p[1] * 3 + p[2] * 3 + 9, 60 + k) - 0.5) * 0.16 + (vnoise(p[0] * 7 + 19, p[1] * 7 + p[2] * 6 + 9, 80 + k) - 0.5) * 0.07;
    return [p[0] * r * sx, p[1] * r * sy, p[2] * r * sz];
  });
  const nr = vs.map(() => [0, 0, 0]);
  for (const f of fs) { const [a, b, c] = f.map((i) => vs[i]), u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]), m = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; for (const i of f) for (let q = 0; q < 3; q++) nr[i][q] += m[q]; }
  const data = new Float32Array(vs.length * 6);
  vs.forEach((p, i) => { const l = Math.hypot(...nr[i]) || 1; data.set([p[0], p[1], p[2], nr[i][0] / l, nr[i][1] / l, nr[i][2] / l], i * 6); });
  return { data, idx: new Uint16Array(fs.flat()) };
}
const ROCK_F = 8, MAX_ROCK = 6000;
function buildRocks() {
  Terrain.rockGeo = [];
  for (let k = 0; k < ROCK_KINDS; k++) {
    const m = rockMesh(k), vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer(), inst = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, m.data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
    gl.bindBuffer(gl.ARRAY_BUFFER, inst); gl.bufferData(gl.ARRAY_BUFFER, MAX_ROCK * ROCK_F * 4, gl.DYNAMIC_DRAW);
    for (let l = 0; l < 2; l++) { gl.enableVertexAttribArray(4 + l); gl.vertexAttribPointer(4 + l, 4, gl.FLOAT, false, ROCK_F * 4, l * 16); gl.vertexAttribDivisor(4 + l, 1); }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.idx, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    Terrain.rockGeo.push({ vao, inst, count: m.idx.length, data: new Float32Array(MAX_ROCK * ROCK_F), n: 0 });
  }
}
// 바위 놓기: 절벽 밑과 고원 위에 많이, 걷는 땅에는 발에 차이는 크기만
function scatterRocks(seed) {
  if (!Terrain.rockGeo) buildRocks();
  const rng = mulberry32(seed * 7 + 1), near = (x, z) => { for (const o of G.ores) if (Math.abs(o.x - x) < 24 && Math.abs(o.y - z) < 24) return true; for (const v of G.vents) if (Math.abs(v.x - x) < 46 && Math.abs(v.y - z) < 46) return true; return false; };
  for (const c of Terrain.chunks) {
    c.rocks = [];
    const add = (x, z, s) => {
      const k = s > 4.5 ? 3 + ((rng() * 3) | 0) : (rng() * 3) | 0, f = () => s * (0.8 + rng() * 0.45);
      c.rocks.push({ k, x, z, s, d: [x, terrainH(x, z) - s * (0.12 + rng() * 0.2), z, rng() * TAU, f(), f(), f(), rng()], hide: false });
    };
    for (let i = 0; i < 54; i++) {
      const x = c.minX + rng() * CH_SIZE, z = c.minZ + rng() * CH_SIZE, cd = sdfAt(x, z, 0), ld = sdfAt(x, z, 1), r = rng(), r2 = rng();
      const out = x < 0 || z < 0 || x > WORLD_W || z > WORLD_H;
      if (out) { if (r < 0.3) add(x, z, 5 + r2 * r2 * 26); continue; }
      if (cd > 34) { if (r < 0.34) add(x, z, 2.4 + r2 * r2 * 11); continue; }
      if (cd > 6 || ld > 24) continue;
      const blk = G.block[cellIdx(clamp(x, 0, WORLD_W - 1), clamp(z, 0, WORLD_H - 1))], close = sstep(-46, -4, cd), shore = sstep(-26, -2, ld);
      if (r < 0.10 + close * 0.85 + shore * 0.45 && !near(x, z)) add(x, z, blk ? 2.4 + r2 * 6 : (close > 0.4 ? 1.1 + r2 * r2 * 3.4 : 0.8 + r2 * r2 * 2.4));
      // 돌은 무리 지어 있는 것이 자연스럽다
      if (close > 0.5 && rng() < 0.5) for (let j = 0; j < 4; j++) add(x + (rng() - 0.5) * 30, z + (rng() - 0.5) * 30, 0.7 + rng() * 1.6);
    }
  }
  Terrain.rockRev = -1;
}

/* 반복되는 노이즈 텍스처: R = 프랙탈 노이즈, G·B = R의 기울기(잔주름 법선), A = 다른 노이즈 */
function buildNoiseTex() {
  const N = 256, rng = mulberry32(90210);
  const layer = (period) => {
    const lat = new Float32Array(period * period);
    for (let i = 0; i < lat.length; i++) lat[i] = rng();
    const o = new Float32Array(N * N), s = period / N;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const fx = x * s, fy = y * s, x0 = fx | 0, y0 = fy | 0;
      let tx = fx - x0, ty = fy - y0; tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
      const x1 = (x0 + 1) % period, y1 = (y0 + 1) % period;
      o[y * N + x] = lerp(lerp(lat[y0 * period + x0], lat[y0 * period + x1], tx), lerp(lat[y1 * period + x0], lat[y1 * period + x1], tx), ty);
    }
    return o;
  };
  const mix = (ps) => {
    const o = new Float32Array(N * N); let amp = 0.5, tot = 0;
    for (const pd of ps) { const l = layer(pd); for (let i = 0; i < o.length; i++) o[i] += l[i] * amp; tot += amp; amp *= 0.5; }
    for (let i = 0; i < o.length; i++) o[i] /= tot;
    return o;
  };
  const a = mix([4, 8, 16, 32, 64]), b = mix([6, 12, 24, 48]);
  const data = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x;
    const dx = a[y * N + ((x + 1) % N)] - a[y * N + ((x + N - 1) % N)], dy = a[((y + 1) % N) * N + x] - a[((y + N - 1) % N) * N + x];
    data[i * 4] = Math.round(clamp((a[i] - 0.5) * 1.9 + 0.5, 0, 1) * 255);
    data[i * 4 + 1] = Math.round(clamp(0.5 + dx * 9, 0, 1) * 255);
    data[i * 4 + 2] = Math.round(clamp(0.5 + dy * 9, 0, 1) * 255);
    data[i * 4 + 3] = Math.round(clamp((b[i] - 0.5) * 1.9 + 0.5, 0, 1) * 255);
  }
  Terrain.noiseTex = mkTex(N, N, { data, wrap: gl.REPEAT, mips: true });
  gl.bindTexture(gl.TEXTURE_2D, Terrain.noiseTex.t);
}

/* 미니맵 바탕: 타일 색에 높이 음영을 입힌다 */
function buildRelief() {
  const S = MAP_W * 2;
  const cv = Terrain.relief || (Terrain.relief = document.createElement('canvas'));
  cv.width = cv.height = S;
  const g = cv.getContext('2d'), im = g.createImageData(S, S), d = im.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const wx = (x + 0.5) * (WORLD_W / S), wz = (y + 0.5) * (WORLD_H / S);
    const hh = terrainH(wx, wz), sh = clamp(0.5 + (terrainH(wx - 14, wz - 14) - terrainH(wx + 14, wz + 14)) * 0.012, 0.12, 1.2);
    const n = hash2(x, y, 77) * 0.06 - 0.03;
    let r, gg, b;
    if (hh < WATER_Y) { r = 0.1; gg = 0.23 + n; b = 0.25 + n; }
    else if (hh > 18) { r = 0.3 + n; gg = 0.27 + n; b = 0.25 + n; }
    else { r = 0.5 + n; gg = 0.4 + n; b = 0.31 + n; }
    const k = (hh < WATER_Y ? 1 : sh * 1.5);
    const i = (y * S + x) * 4;
    d[i] = clamp(r * k, 0, 1) * 255; d[i + 1] = clamp(gg * k, 0, 1) * 255; d[i + 2] = clamp(b * k, 0, 1) * 255; d[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
}

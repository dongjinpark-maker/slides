'use strict';
/* ============ terrain.js — 높이장, 지형 메시, 노이즈·높이 텍스처, 미니맵 바탕 ============ */

const SUB = 3, PAD = 10;                       // 타일당 꼭짓점 칸 수, 지도 밖 장식 지형 폭(타일)
const GT = MAP_W + PAD * 2;                    // 패딩을 포함한 타일 수
const GN = GT * SUB + 1;                       // 한 변의 꼭짓점 수
const GS = TILE / SUB;                         // 꼭짓점 간격 (월드 단위)
const CLIFF_H = 46, LAKE_D = 16, WATER_Y = -5;
const CHUNK_CELLS = 58;                        // 청크 한 변의 칸 수 (6×6 청크)
const Terrain = { h: null, vao: null, chunks: [], heightTex: null, noiseTex: null, relief: null };

// 좌표 해시 기반 값 노이즈 (CPU용, 결정적)
function vnoise(x, y, seed) {
  const x0 = Math.floor(x), y0 = Math.floor(y);
  let tx = x - x0, ty = y - y0;
  tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
  const a = hash2(x0, y0, seed), b = hash2(x0 + 1, y0, seed), c = hash2(x0, y0 + 1, seed), d = hash2(x0 + 1, y0 + 1, seed);
  return lerp(lerp(a, b, tx), lerp(c, d, tx), ty);
}
function fbm(x, y, seed) { return vnoise(x, y, seed) * 0.55 + vnoise(x * 2.1, y * 2.1, seed + 7) * 0.3 + vnoise(x * 4.3, y * 4.3, seed + 13) * 0.15; }

function boxBlur(src, n, r) {
  const tmp = new Float32Array(n * n), out = new Float32Array(n * n), w = 1 / (2 * r + 1);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let s = 0;
    for (let k = -r; k <= r; k++) s += src[y * n + clamp(x + k, 0, n - 1)];
    tmp[y * n + x] = s * w;
  }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let s = 0;
    for (let k = -r; k <= r; k++) s += tmp[clamp(y + k, 0, n - 1) * n + x];
    out[y * n + x] = s * w;
  }
  return out;
}
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/* 현재 G.tiles에서 지형을 만든다. 새 게임마다 호출한다 */
function buildTerrain() {
  const seed = (G.seed % 1000) + 3;
  // 1. 타일 마스크 (패딩 포함)
  const cl = new Float32Array(GT * GT), lk = new Float32Array(GT * GT), bd = new Float32Array(GT * GT);
  for (let ty = 0; ty < GT; ty++) for (let tx = 0; tx < GT; tx++) {
    const mx = tx - PAD, my = ty - PAD, i = ty * GT + tx;
    if (mx >= 0 && my >= 0 && mx < MAP_W && my < MAP_H) {
      const t = G.tiles[my * MAP_W + mx];
      cl[i] = t === T_CLIFF ? 1 : 0; lk[i] = t === T_LAKE ? 1 : 0;
    } else { cl[i] = 1; bd[i] = Math.max(-mx, mx - (MAP_W - 1), -my, my - (MAP_H - 1)); }
  }
  // 2. 꼭짓점 마스크: 닿아 있는 네 칸의 평균 → 타일 경계에서 정확히 0.5
  const vm = (src) => {
    const o = new Float32Array(GN * GN);
    for (let j = 0; j < GN; j++) for (let i = 0; i < GN; i++) {
      let s = 0;
      for (let dj = -1; dj <= 0; dj++) for (let di = -1; di <= 0; di++) {
        const cx = clamp(i + di, 0, GN - 2), cy = clamp(j + dj, 0, GN - 2);
        s += src[((cy / SUB) | 0) * GT + ((cx / SUB) | 0)];
      }
      o[j * GN + i] = s * 0.25;
    }
    return o;
  };
  const mc = boxBlur(boxBlur(vm(cl), GN, 1), GN, 1), ml = boxBlur(boxBlur(vm(lk), GN, 1), GN, 1), mb = boxBlur(vm(bd), GN, 3);
  // 3. 높이
  const h = new Float32Array(GN * GN);
  for (let j = 0; j < GN; j++) for (let i = 0; i < GN; i++) {
    const k = j * GN + i, x = (i / SUB - PAD), z = (j / SUB - PAD);         // 타일 단위 좌표
    const c = sstep(0.5, 0.86, mc[k]), top = sstep(0.8, 1.0, mc[k]);
    let v = CLIFF_H * c;
    v += top * ((fbm(x * 0.35, z * 0.35, seed) - 0.5) * 16 + (vnoise(x * 1.7, z * 1.7, seed + 3) - 0.5) * 5);
    v += top * sstep(0.4, 5.5, mb[k]) * (34 + 110 * fbm(x * 0.13, z * 0.13, seed + 5));   // 지도 밖 산맥
    v -= LAKE_D * sstep(0.5, 0.92, ml[k]);
    h[k] = v;
  }
  Terrain.h = h;
  // 4. 법선, 주변광 차폐
  const avg = boxBlur(h, GN, 3);
  let ao = new Float32Array(GN * GN);
  for (let k = 0; k < GN * GN; k++) ao[k] = 1 - clamp((avg[k] - h[k]) / 30, 0, 0.62);
  ao = boxBlur(ao, GN, 1);
  const buf = new ArrayBuffer(GN * GN * 16), f32 = new Float32Array(buf), i8 = new Int8Array(buf);
  for (let j = 0; j < GN; j++) for (let i = 0; i < GN; i++) {
    const k = j * GN + i;
    const hl = h[j * GN + Math.max(0, i - 1)], hr = h[j * GN + Math.min(GN - 1, i + 1)];
    const hu = h[Math.max(0, j - 1) * GN + i], hd = h[Math.min(GN - 1, j + 1) * GN + i];
    let nx = (hl - hr) / (2 * GS), nz = (hu - hd) / (2 * GS), ny = 1;
    const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
    f32[k * 4] = (i / SUB - PAD) * TILE; f32[k * 4 + 1] = h[k]; f32[k * 4 + 2] = (j / SUB - PAD) * TILE;
    i8[k * 16 + 12] = Math.round(nx * 127); i8[k * 16 + 13] = Math.round(ny * 127); i8[k * 16 + 14] = Math.round(nz * 127);
    i8[k * 16 + 15] = Math.round(clamp(ao[k], 0, 1) * 127);
  }
  // 5. 인덱스 (청크 단위로 묶어 시야 밖은 그리지 않는다)
  const cells = GN - 1, nc = Math.ceil(cells / CHUNK_CELLS);
  const idx = new Uint32Array(cells * cells * 6);
  let p = 0;
  Terrain.chunks = [];
  for (let cy = 0; cy < nc; cy++) for (let cx = 0; cx < nc; cx++) {
    const start = p;
    let minY = 1e9, maxY = -1e9;
    const i0 = cx * CHUNK_CELLS, i1 = Math.min(cells, i0 + CHUNK_CELLS), j0 = cy * CHUNK_CELLS, j1 = Math.min(cells, j0 + CHUNK_CELLS);
    for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
      const a = j * GN + i, b = a + 1, c = a + GN, d = c + 1;
      if ((i + j) & 1) { idx[p++] = a; idx[p++] = c; idx[p++] = b; idx[p++] = b; idx[p++] = c; idx[p++] = d; }
      else { idx[p++] = a; idx[p++] = c; idx[p++] = d; idx[p++] = a; idx[p++] = d; idx[p++] = b; }
      const m0 = Math.min(h[a], h[b], h[c], h[d]), m1 = Math.max(h[a], h[b], h[c], h[d]);
      if (m0 < minY) minY = m0; if (m1 > maxY) maxY = m1;
    }
    Terrain.chunks.push({
      start, count: p - start, minY, maxY,
      minX: (i0 / SUB - PAD) * TILE, maxX: (i1 / SUB - PAD) * TILE, minZ: (j0 / SUB - PAD) * TILE, maxZ: (j1 / SUB - PAD) * TILE,
    });
  }
  // 6. GPU 버퍼
  if (!Terrain.vao) { Terrain.vao = gl.createVertexArray(); Terrain.vbo = gl.createBuffer(); Terrain.ibo = gl.createBuffer(); }
  gl.bindVertexArray(Terrain.vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, Terrain.vbo); gl.bufferData(gl.ARRAY_BUFFER, buf, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.BYTE, true, 16, 12);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, Terrain.ibo); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  gl.bindVertexArray(null);
  Terrain.tris = idx.length / 3;
  // 7. 수심 텍스처 (물 셰이더용): 0 = 지면, 1 = 깊이 20
  const dep = new Uint8Array(GN * GN);
  for (let k = 0; k < GN * GN; k++) dep[k] = Math.round(clamp(-h[k] / 20, 0, 1) * 255);
  if (Terrain.heightTex) gl.deleteTexture(Terrain.heightTex.t);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  Terrain.heightTex = mkTex(GN, GN, { internal: gl.R8, format: gl.RED, type: gl.UNSIGNED_BYTE, data: dep });
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
  buildRelief();
}

// 월드 좌표의 지형 높이 (이중 선형 보간)
function terrainH(x, z) {
  const fx = clamp((x / TILE + PAD) * SUB, 0, GN - 1.001), fz = clamp((z / TILE + PAD) * SUB, 0, GN - 1.001);
  const i = fx | 0, j = fz | 0, tx = fx - i, tz = fz - j, h = Terrain.h, k = j * GN + i;
  return lerp(lerp(h[k], h[k + 1], tx), lerp(h[k + GN], h[k + GN + 1], tx), tz);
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
    if (hh < -3) { r = 0.07; gg = 0.3 + n; b = 0.33 + n; }
    else if (hh > 18) { r = 0.27 + n; gg = 0.28 + n; b = 0.33 + n; }
    else { r = 0.45 + n; gg = 0.39 + n; b = 0.33 + n; }
    const k = (hh < -3 ? 1 : sh * 1.5);
    const i = (y * S + x) * 4;
    d[i] = clamp(r * k, 0, 1) * 255; d[i + 1] = clamp(gg * k, 0, 1) * 255; d[i + 2] = clamp(b * k, 0, 1) * 255; d[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
}

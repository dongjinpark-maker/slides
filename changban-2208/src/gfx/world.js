// 도시 자료를 읽어 그릴 수 있는 메시로 만든다
import * as THREE from 'three';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { CITY_V, CITY_F, WIN_V, WIN_F, SIGN_V, SIGN_F, GLOW_V, GLOW_F, DECAL_F } from './glsl.js';

const PRE = {}; export const prefetch = (url, onp) => { const p = (PRE[url] = fetchBuf(url, onp)); p.catch(() => {}); };   // 미리 받아 둔다
export async function fetchBuf(url, onp) {
  if (PRE[url]) { const p = PRE[url]; delete PRE[url]; return p; }
  const r = await fetch(url); if (!r.ok) throw new Error(`${url} 을(를) 받지 못했습니다 (${r.status})`);
  if (!r.body || !onp) { const b = await r.arrayBuffer(); onp && onp(b.byteLength); return b; }
  const rd = r.body.getReader(), ps = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; ps.push(value); n += value.length; onp(value.length); }
  const o = new Uint8Array(n); n = 0; for (const p of ps) { o.set(p, n); n += p.length; } return o.buffer;
}
export async function gunzip(buf) { const u = new Uint8Array(buf); if (u[0] !== 0x1f || u[1] !== 0x8b) return buf; return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }
const TY = { i16: Int16Array, u16: Uint16Array, i8: Int8Array, u8: Uint8Array, f32: Float32Array, u32: Uint32Array };
export const PROBES = [[0, 2.2, -184], [0, 2.2, -146], [0, 2.2, -108], [0, 2.2, -76], [2, 2.2, -44], [-17, 2.2, -44], [18, 2.2, -44], [-16.5, 2.2, -17], [-16.5, 2.2, 3], [-16.5, 2.2, 22], [-14, 2.2, 40], [-14.2, 2.2, 54], [-30, 2.2, 56], [10, 2.2, 53], [10, 2.2, 77], [10, 2.2, 94], [11, 2.2, 110], [31, 2.2, 108], [31, 2.2, 80], [31, 2.2, 52], [31, 2.2, 24], [31, 2.2, -4], [31, 2.2, -34], [-25, 1.7, 7]];
export function nearProbe(x, y, z) { let b = 0, bd = 1e9; for (let i = 0; i < PROBES.length; i++) { const p = PROBES[i], d = (p[0] - x) ** 2 * (i === 23 || i === 16 ? 2 : 1) + (p[2] - z) ** 2 * (i === 23 || i === 16 ? 2 : 1); if (d < bd) { bd = d; b = i; } } return b; }

export async function loadCity(gl, base, onp) {
  const kt = new KTX2Loader().setTranscoderPath(base + 'lib/basis/').setWorkerLimit(Math.min(4, Math.max(2, (navigator.hardwareConcurrency || 4) >> 1))).detectSupport(gl);
  const tex = async (f, o = {}) => { const b = await fetchBuf(base + 'assets/tex/' + f, onp), t = await new Promise((ok, no) => kt.parse(b, ok, no)); t.wrapS = t.wrapT = o.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.minFilter = o.mip === false ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = o.an || 1; t.colorSpace = o.srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true; return t; };
  const [J, raw, vb, ta, tn, pa, pn, sg, lm, lmd] = await Promise.all([fetchBuf(base + 'assets/city.json', onp).then((b) => JSON.parse(new TextDecoder().decode(b))), fetchBuf(base + 'assets/city.bin', onp).then(gunzip), fetchBuf(base + 'assets/vol.bin', onp).then(gunzip),
    tex('city_a.ktx2', { srgb: 1, an: 8 }), tex('city_n.ktx2', { an: 4 }), tex('prop_a.ktx2', { srgb: 1, an: 4 }), tex('prop_n.ktx2', { an: 2 }), tex('signs.ktx2', { srgb: 1, an: 4, clamp: 1 }), tex('lm.ktx2', { clamp: 1, mip: false }), tex('lmd.ktx2', { clamp: 1, mip: false })]);
  const [nx, ny, nz] = J.vol.n, vn = nx * ny * nz * 4; const v3 = (o) => { const t = new THREE.Data3DTexture(new Uint8Array(vb, o, vn), nx, ny, nz); t.minFilter = t.magFilter = THREE.LinearFilter; t.format = THREE.RGBAFormat; t.needsUpdate = true; return t; };
  return { J, raw, kt, tex: { ta, tn, pa, pn, sg, lm, lmd, v0: v3(0), v1: v3(vn) } };
}

export function buildCity(C, U) {
  const { J, raw } = C, arr = (k) => { const a = J.arr[k]; return new TY[a.t](raw, a.o, a.n); }, BA = (k, n, norm = false) => new THREE.BufferAttribute(arr(k), n, norm);
  const metal = new Float32Array(32); J.mats.forEach((m, i) => { metal[i] = { plate: .8, tread: .85, grate: .85, corr: .55, rust: .45, rib: .45 }[m] || 0; }); const put = (o) => { for (const k in o) U[k] ? (U[k].value = o[k].value) : (U[k] = o[k]); }; put({ uMet: { value: metal } });
  put({ uTA: { value: C.tex.ta }, uTN: { value: C.tex.tn }, uLm: { value: C.tex.lm }, uLmd: { value: C.tex.lmd }, uSign: { value: C.tex.sg }, uV0: { value: C.tex.v0 }, uV1: { value: C.tex.v1 }, uVO: { value: new THREE.Vector3(...J.vol.o) }, uVS: { value: new THREE.Vector3(...J.vol.s) }, uVN: { value: new THREE.Vector3(...J.vol.n) }, uScale: { value: 1 / J.scale } });
  const mk = (vs, fs, def, extra = {}, u = {}) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vs, fragmentShader: fs, defines: def, uniforms: { ...U, ...u }, ...extra });
  const VAR = { main: {}, refl: { REFL: 1, CLIP: 1 }, probe: { REFL: 1 } }, set = (vs, fs, def, extra, u) => Object.fromEntries(Object.entries(VAR).map(([k, d]) => [k, mk(vs, fs, { ...def, ...d }, extra, u)]));
  const pu = { uTA: { value: C.tex.pa }, uTN: { value: C.tex.pn } }, M = { A: set(CITY_V, CITY_F, { LM: 1 }), B: set(CITY_V, CITY_F, {}), W: set(WIN_V, WIN_F, {}), S: set(SIGN_V, SIGN_F, {}), E: set(GLOW_V, GLOW_F, {}, { side: THREE.DoubleSide }), P: set(CITY_V, CITY_F, { PROP: 1 }, { side: THREE.DoubleSide }, pu) };
  const group = new THREE.Group(), list = [], maxQ = Math.max(...['A', 'B', 'W', 'E', 'S', 'D'].map((k) => J.arr[k + '.pos'].n / 16)); const idx = new Uint32Array(maxQ * 6); for (let i = 0; i < maxQ; i++) idx.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6); const IB = new THREE.BufferAttribute(idx, 1);
  const add = (key, attrs, chunks, far) => {
    const at = attrs(); for (const c of chunks) {
      const g = new THREE.BufferGeometry(); for (const k in at) g.setAttribute(k, at[k]); g.setIndex(IB); g.setDrawRange(c[0] * 6, c[1] * 6); const lo = new THREE.Vector3(c[2], c[3], c[4]), hi = new THREE.Vector3(c[5], c[6], c[7]); g.boundingSphere = new THREE.Sphere(lo.clone().add(hi).multiplyScalar(.5), lo.distanceTo(hi) * .5 + .1); 
      const cx = (lo.x + hi.x) / 2, cz = (lo.z + hi.z) / 2, pr = nearProbe(cx, 2, cz), m = new THREE.Mesh(g, M[key].main); m.matrixAutoUpdate = false; const sph = g.boundingSphere.clone(); g.boundingSphere.center.set(0, 0, 0); m.matrix.setPosition(sph.center); m.userData = { key, M: M[key], pr, far, sph, tris: c[1] * 2 }; m.onBeforeRender = function (r, s, c2, ge, mat) { mat.uniforms.uChEnv.value = this.userData.pr; mat.uniformsNeedUpdate = true; }; group.add(m); list.push(m);
    }
  };
  for (const k of ['A', 'B', 'W', 'S', 'E']) for (const v in M[k]) M[k][v].uniforms.uChEnv = { value: 0 };
  add('A', () => ({ position: BA('A.pos', 4), nrm: BA('A.nrm', 4), tuv: BA('A.uv', 2), mt: BA('A.mt', 4), lmuv: BA('A.lm', 2) }), J.meshes.A, 400);
  add('B', () => ({ position: BA('B.pos', 4), nrm: BA('B.nrm', 4), tuv: BA('B.uv', 2), mt: BA('B.mt', 4) }), J.meshes.B, 130);
  add('W', () => { const ib = new THREE.InterleavedBuffer(arr('W.st'), 8); return { position: BA('W.pos', 4), nrm: BA('W.nrm', 4), wh: BA('W.wh', 2), st: new THREE.InterleavedBufferAttribute(ib, 4, 0), st2: new THREE.InterleavedBufferAttribute(ib, 4, 4) }; }, J.meshes.W, 400);
  add('E', () => ({ position: BA('E.pos', 4), ecol: BA('E.col', 4), efl: BA('E.fl', 2) }), J.meshes.E, 400);
  const ns = J.arr['S.pos'].n / 16; { const g = new THREE.BufferGeometry(); g.setAttribute('position', BA('S.pos', 4)); g.setAttribute('nrm', BA('S.nrm', 4)); g.setAttribute('suv', BA('S.uv', 2)); g.setAttribute('sp', BA('S.p', 4)); g.setIndex(IB); g.setDrawRange(0, ns * 6); const m = new THREE.Mesh(g, M.S.main); m.frustumCulled = false; m.matrixAutoUpdate = false; m.userData = { key: 'S', M: M.S, far: 1e9, tris: ns * 2 }; group.add(m); list.push(m); }
  // 바닥·벽 그림(반투명)
  const nd = J.arr['D.pos'].n / 16, dg = new THREE.BufferGeometry(); { const op = arr('D.op'), sp = new Uint8Array(op.length * 4); op.forEach((v, i) => (sp[i * 4] = v)); dg.setAttribute('position', BA('D.pos', 4)); dg.setAttribute('nrm', BA('D.nrm', 4)); dg.setAttribute('suv', BA('D.uv', 2)); dg.setAttribute('sp', new THREE.BufferAttribute(sp, 4)); dg.setIndex(IB); dg.setDrawRange(0, nd * 6); }
  const dm = new THREE.Mesh(dg, mk(SIGN_V, DECAL_F, {}, { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })); dm.frustumCulled = false; dm.renderOrder = 1; dm.userData = { key: 'D', noRefl: 1 }; group.add(dm); list.push(dm);
  // 소품: 종류마다 인스턴스 버퍼 하나, 매 프레임 가까운 것만 채운다
  const pg = { position: BA('P.pos', 4), nrm: BA('P.nrm', 4), tuv: BA('P.uv', 2), lay: BA('P.lay', 1) }, PI = arr('P.idx'), types = {}; for (const p of J.place) (types[p[0]] ||= []).push(p); const props = [];
  for (const n in types) {
    const T = types[n], inf = J.meshes.props[n], g = new THREE.InstancedBufferGeometry(); for (const k in pg) { const a = pg[k], S = a.array.constructor, w = a.itemSize; g.setAttribute(k, new THREE.BufferAttribute(new S(a.array.buffer, a.array.byteOffset + inf.v * w * a.array.BYTES_PER_ELEMENT, inf.nv * w), w)); } g.setIndex(new THREE.BufferAttribute(PI.subarray(inf.i, inf.i + inf.ni), 1));
    const iP = new THREE.InstancedBufferAttribute(new Float32Array(T.length * 4), 4), iR = new THREE.InstancedBufferAttribute(new Float32Array(T.length * 4), 4), iE = new THREE.InstancedBufferAttribute(new Float32Array(T.length), 1); for (const a of [iP, iR, iE]) a.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iP', iP); g.setAttribute('iR', iR); g.setAttribute('iE', iE); g.instanceCount = 0;
    const rad = Math.hypot(...[0, 1, 2].map((i) => Math.max(Math.abs(inf.lo[i]), Math.abs(inf.hi[i])))), m = new THREE.Mesh(g, M.P.main); m.frustumCulled = false; m.matrixAutoUpdate = false; m.userData = { key: 'P', M: M.P, far: 1e9 }; group.add(m); list.push(m);
    props.push({ m, g, iP, iR, iE, rad, L: T.map((p) => ({ x: p[1], y: p[2], z: p[3], r: p[4], s: p[5], t: [p[6], p[7], p[8]], e: nearProbe(p[1], p[2], p[3]), rad: rad * p[5], hide: 0, n })) });
  }
  const cullProps = (cx, cy, cz, fx, fz, mul) => { for (const T of props) { let k = 0; for (const p of T.L) { if (p.hide) continue; const dx = p.x - cx, dy = p.y - cy, dz = p.z - cz, d2 = dx * dx + dy * dy + dz * dz, R = (16 + p.rad * 42) * mul; if (d2 > R * R || (dx * fx + dz * fz < -p.rad - 1 && d2 > 16)) continue; T.iP.array.set([p.x, p.y, p.z, p.s], k * 4); T.iR.array[k * 4] = p.r; T.iR.array[k * 4 + 1] = p.t[0]; T.iR.array[k * 4 + 2] = p.t[1]; T.iR.array[k * 4 + 3] = p.t[2]; T.iE.array[k] = p.e; k++; } T.g.instanceCount = k; T.m.visible = k > 0; if (k) { for (const a of [T.iP, T.iR, T.iE]) { a.clearUpdateRanges(); a.addUpdateRange(0, k * a.itemSize); a.needsUpdate = true; } } } };
  return { group, list, M, props, cullProps, J, U };
}

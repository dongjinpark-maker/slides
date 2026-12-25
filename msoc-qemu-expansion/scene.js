// 카드마다 있는 3D 그림. WebGL 하나로 네 장면을 차례로 그려 각 카드의 canvas에 옮긴다.
// 1) 일의 결과 그림(진행률 p까지 그린다)  2) 보드 장면

// ---- 1. 결과 그림 (320×200) ----
const PW = 320, PH = 200;
function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function photo() {   // GPU, ISP, Codec, NPU가 함께 쓰는 풍경
  const c = mk(PW, PH), g = c.getContext('2d'), grad = (a, b, y0, y1) => { const k = g.createLinearGradient(0, y0, 0, y1); k.addColorStop(0, a); k.addColorStop(1, b); return k; };
  const poly = (f, ...p) => { g.fillStyle = f; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
  g.fillStyle = grad('#3f7fc4', '#f6c79a', 0, 120); g.fillRect(0, 0, PW, 125);
  g.fillStyle = '#fff1cf'; g.beginPath(); g.arc(232, 62, 15, 0, 7); g.fill();
  poly('#7f93b8', [0, 112], [50, 52], [88, 88], [132, 36], [190, 100], [240, 66], [320, 112], [320, 130], [0, 130]);
  poly('#dfe6f2', [132, 36], [115, 60], [128, 57], [138, 64], [152, 59]); poly('#dfe6f2', [50, 52], [38, 66], [52, 64], [62, 67]);
  poly('#5d6f8f', [132, 36], [190, 100], [150, 112], [138, 64]);
  poly('#3f6a57', [0, 112], [60, 100], [130, 118], [210, 104], [320, 116], [320, 140], [0, 140]);
  g.fillStyle = grad('#5f9fb5', '#2c5f7a', 126, 168); g.fillRect(0, 128, PW, 40);
  g.fillStyle = 'rgba(255,240,205,.55)'; for (let i = 0; i < 9; i++) g.fillRect(222 - i * 1.5 + (i % 2) * 5, 131 + i * 4, 22 - i, 1.6);
  poly('#4a7a45', [0, 158], [110, 150], [320, 162], [320, 200], [0, 200]); poly('#8f8574', [120, 200], [168, 156], [184, 156], [220, 200]);
  for (const [x, y, s] of [[26, 160, 26], [52, 166, 34], [286, 164, 32], [304, 172, 40]]) { g.fillStyle = '#5b4434'; g.fillRect(x - 2, y - 2, 4, 12); poly('#20503a', [x, y - s], [x - s * 0.36, y], [x + s * 0.36, y]); poly('#2d6b4c', [x, y - s], [x - s * 0.1, y], [x + s * 0.36, y]); }
  g.fillStyle = '#c7362b'; g.beginPath(); g.roundRect(196, 170, 52, 15, 4); g.fill(); poly('#c7362b', [206, 171], [213, 160], [233, 160], [241, 171]); poly('#cfe4ee', [210, 170], [215, 162.500], [222, 162.500], [222, 170]); poly('#cfe4ee', [225, 170], [225, 162.500], [232, 162.500], [237, 170]);
  g.fillStyle = '#15181b'; for (const x of [208, 236]) { g.beginPath(); g.arc(x, 185, 5.500, 0, 7); g.fill(); }
  g.fillStyle = '#26384d'; g.fillRect(92, 164, 9, 14); g.fillStyle = '#e8b993'; g.beginPath(); g.arc(96.500, 159, 4.200, 0, 7); g.fill(); g.fillStyle = '#1a2430'; g.fillRect(92.500, 178, 3.200, 11); g.fillRect(97.500, 178, 3.200, 11);
  return c;
}
function home() {   // Display가 내보내는 화면
  const c = mk(PW, PH), g = c.getContext('2d'), k = g.createLinearGradient(0, 0, PW, PH); k.addColorStop(0, '#d9e3ee'); k.addColorStop(1, '#7f9bbd'); g.fillStyle = k; g.fillRect(0, 0, PW, PH);
  g.fillStyle = '#101418'; g.font = '600 12px "Inter Tight",sans-serif'; g.fillText('10:24', 14, 19); g.fillRect(286, 11, 18, 8); g.font = '600 44px "Inter Tight",sans-serif'; g.fillText('10:24', 14, 76);
  const col = ['#c7362b', '#2c5f7a', '#20503a', '#d99a2b', '#5b4b8a', '#ffffff', '#15181b', '#4f8fb0', '#b65a3a', '#3f6a57'];
  for (let i = 0; i < 10; i++) { const x = 16 + (i % 5) * 60, y = 96 + (i / 5 | 0) * 52; g.fillStyle = col[i]; g.beginPath(); g.roundRect(x, y, 38, 38, 10); g.fill(); g.fillStyle = 'rgba(255,255,255,.75)'; if (i === 5) g.fillStyle = '#c7362b'; g.beginPath(); i % 3 ? g.arc(x + 19, y + 19, 8, 0, 7) : g.roundRect(x + 11, y + 13, 16, 12, 2); g.fill(); }
  return c;
}
const PIC = { photo: photo(), home: home() };
PIC.raw = (() => { const c = mk(PW, PH), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(PIC.photo, 0, 0); const im = g.getImageData(0, 0, PW, PH), d = im.data;
  for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) { const i = (y * PW + x) * 4, bx = x >> 1 & 1, by = y >> 1 & 1, ch = by ? (bx ? 2 : 1) : (bx ? 1 : 0), v = d[i + ch] * 0.55; d[i] = ch === 0 ? v : v * 0.12; d[i + 1] = ch === 1 ? v : v * 0.12; d[i + 2] = ch === 2 ? v : v * 0.12; } g.putImageData(im, 0, 0); return c; })();
PIC.blk = (() => { const s = mk(20, 13), c = mk(PW, PH); s.getContext('2d').drawImage(PIC.photo, 0, 0, 20, 13); const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(s, 0, 0, PW, PH); return c; })();
const HEX = Array.from({ length: 96 }, (_, i) => ((i * 197 + 91) * 31 % 256).toString(16).padStart(2, '0'));

function drawJob(g, kind, p) {
  g.save(); g.fillStyle = '#0d1013'; g.fillRect(0, 0, PW, PH); p = Math.max(0, Math.min(1, p));
  if (kind === 'rot') {
    g.font = '600 15px "IBM Plex Mono",Consolas,monospace'; const n = p * 96;
    for (let i = 0; i < 96; i++) { const x = 16 + (i % 12) * 24.500, y = 32 + (i / 12 | 0) * 20; g.fillStyle = i < n ? '#ffffff' : '#3c444c'; g.fillText(HEX[i], x, y); }
    if (p >= 1) { g.fillStyle = '#e8251a'; g.fillRect(0, PH / 2 - 26, PW, 52); g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.moveTo(70, 100); g.lineTo(82, 112); g.lineTo(104, 86); g.stroke(); g.fillStyle = '#fff'; g.font = '700 24px "Noto Sans KR",sans-serif'; g.fillText('서명 검증 완료', 122, 109); }
  } else if (kind === 'disp') {
    const y = p * PH; g.drawImage(PIC.home, 0, 0, PW, y || 0.01, 0, 0, PW, y || 0.01); if (p < 1) { g.fillStyle = '#e8251a'; g.fillRect(0, y, PW, 2); }
  } else if (kind === 'isp') {
    g.drawImage(PIC.raw, 0, 0); const y = p * PH; if (y > 0.5) g.drawImage(PIC.photo, 0, 0, PW, y, 0, 0, PW, y); if (p < 1) { g.fillStyle = '#e8251a'; g.fillRect(0, y, PW, 2); }
  } else if (kind === 'gpu' || kind === 'codec') {
    const s = kind === 'gpu' ? 40 : 16, nx = PW / s, ny = Math.ceil(PH / s), n = p * nx * ny;
    if (kind === 'gpu') { g.strokeStyle = '#4b545d'; g.lineWidth = 1; for (let i = 0; i < 40; i++) { const x = (i * 83) % PW, y = (i * 47) % PH; g.beginPath(); g.moveTo(x, y); g.lineTo((x + 58) % PW, (y + 23) % PH); g.lineTo((x + 21) % PW, (y + 61) % PH); g.closePath(); g.stroke(); } }
    else { g.globalAlpha = 0.35; g.drawImage(PIC.blk, 0, 0); g.globalAlpha = 1; }
    for (let i = 0; i < Math.floor(n); i++) { const x = (i % nx) * s, y = (i / nx | 0) * s, h = Math.min(s, PH - y); g.drawImage(PIC.photo, x, y, s, h, x, y, s, h); }
    if (p < 1) { const i = Math.floor(n); g.strokeStyle = '#e8251a'; g.lineWidth = 2; g.strokeRect((i % nx) * s + 1, (i / nx | 0) * s + 1, s - 2, s - 2); }
  } else if (kind === 'npu') {
    g.globalAlpha = 0.45 + 0.55 * p; g.drawImage(PIC.photo, 0, 0); g.globalAlpha = 1; const L = 16, on = p * L;
    for (let i = 0; i < L; i++) { g.fillStyle = i < on ? '#e8251a' : 'rgba(255,255,255,.32)'; const h = 8 + 14 * Math.abs(Math.sin(i * 1.3 + 0.6)); g.fillRect(14 + i * 18.500, 32 - h, 13, h); }
    if (p >= 1) { g.lineWidth = 3; g.font = '700 14px "Noto Sans KR",sans-serif'; for (const [x, y, w, h, t] of [[190, 155, 64, 38, '자동차 0.97'], [84, 150, 26, 42, '사람 0.93']]) { g.strokeStyle = '#e8251a'; g.strokeRect(x, y, w, h); const tw = g.measureText(t).width + 8; g.fillStyle = '#e8251a'; g.fillRect(x - 1.500, y - 19, tw, 19); g.fillStyle = '#fff'; g.fillText(t, x + 3, y - 5); } }
  }
  g.restore();
}

// ---- 2. 보드 장면 ----
class Board {
  constructor() {
    this.ok = false; if (!window.THREE) return;
    try { this.r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
    this.ok = true; this.r.setPixelRatio(1); this.c = new THREE.PerspectiveCamera(17, 1.4, 1, 200);
    const L = (c, k) => (this[k] = new THREE.MeshLambertMaterial({ color: c })); ['plate', 'sysc', 'chip', 'core', 'dram', 'model', 'cab', 'rim', 'cable'].forEach((k) => L(0xffffff, k));
    this.lit = new THREE.MeshBasicMaterial({ color: 0xffffff }); this.dot = new THREE.MeshBasicMaterial({ color: 0xe8251a });
    this.st = {}; for (const k of Object.keys(WAYS)) this.st[k] = this.build(k); this.theme();
  }
  css(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  theme() {
    if (!this.ok) return; const dark = this.dark = matchMedia('(prefers-color-scheme:dark)').matches && document.documentElement.dataset.theme !== 'light' || document.documentElement.dataset.theme === 'dark';
    const C = dark ? { plate: '#4a545e', sysc: '#2c343b', chip: '#eef1f4', core: '#aab4bd', dram: '#7d8a96', model: '#ffffff', cab: '#0b0d0f', rim: '#59646e', cable: '#aab4bd' } : { plate: '#2a3036', sysc: '#97a3ae', chip: '#ffffff', core: '#b9c3cc', dram: '#6d7a86', model: '#ffffff', cab: '#15181b', rim: '#6d7a86', cable: '#2a3036' };
    for (const k in C) this[k].color.set(C[k]); this.red = new THREE.Color(dark ? '#ff4b3a' : '#e8251a'); this.off = new THREE.Color(dark ? '#4a2420' : '#5a2522'); this.dot.color.copy(this.red);
  }
  build(way) {
    const s = new THREE.Scene(); s.add(new THREE.HemisphereLight(0xffffff, 0x8f9aa5, 0.85)); const sun = new THREE.DirectionalLight(0xffffff, 0.55); sun.position.set(-5, 12, 8); s.add(sun);
    const box = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); s.add(b); return b; };
    const o = { s, seed: 0, labels: [] }, AX = -2.5, BX = 2.7, top = way === 'qbox' ? 0.42 : 0.2;
    if (way === 'model') box(9.6, 0.4, 4.4, 0, 0, 0, this.plate);
    else { if (way === 'qbox') box(10.2, 0.34, 4.9, 0, -0.1, 0, this.sysc); box(4.5, 0.4, 4.1, AX, way === 'qbox' ? 0.22 : 0, 0, this.plate); if (way !== 'zebu') box(3.5, way === 'qbox' ? 0.12 : 0.4, 3.6, BX, way === 'qbox' ? 0.12 : 0, 0, way === 'qbox' ? this.rim : this.sysc); }
    // AP: core 8개, DRAM 2개
    box(1.9, 0.22, 1.5, AX - 0.75, top + 0.11, 0.95, this.chip); for (let i = 0; i < 8; i++) box(0.34, 0.1, 0.5, AX - 0.75 - 0.63 + (i % 4) * 0.42, top + 0.27, 0.95 - 0.31 + (i >> 2) * 0.62, this.core);
    box(0.5, 0.3, 1.5, AX + 0.95, top + 0.15, 0.95, this.dram); box(0.5, 0.3, 1.5, AX + 1.6, top + 0.15, 0.95, this.dram);
    // 결과를 보여 주는 화면
    const cv = mk(PW, PH), tx = new THREE.CanvasTexture(cv); tx.minFilter = THREE.LinearFilter; tx.colorSpace && (tx.colorSpace = THREE.SRGBColorSpace); o.pic = cv.getContext('2d'); o.tx = tx;
    box(4.5, 2.85, 0.16, AX, top + 1.75, -1.2, this.cab); const scr = new THREE.Mesh(new THREE.PlaneGeometry(4.24, 2.65), new THREE.MeshBasicMaterial({ map: tx })); scr.position.set(AX, top + 1.75, -1.11); s.add(scr); box(0.5, 0.4, 0.4, AX, top + 0.18, -1.2, this.cab);
    // 블록
    const cells = [], A = new THREE.Vector3(AX - 0.75, top + 0.42, 0.95); let B;
    if (way === 'model') { box(2.3, 0.75, 2.0, BX, top + 0.37, 0.6, this.model); B = new THREE.Vector3(BX, top + 0.95, 0.6); }
    else if (way !== 'zebu') { box(2.5, 0.3, 2.3, BX, top + 0.05, 0.5, this.cab); for (let x = 0; x < 9; x++) for (let z = 0; z < 8; z++) cells.push([BX - 1.04 + x * 0.26, top + 0.24, -0.41 + z * 0.26, 0.19, 0.12, 0.19]); B = new THREE.Vector3(BX, top + 0.6, 0.5); }
    else { box(3.5, 4.7, 2.9, BX + 0.1, 2.15, -0.2, this.cab); box(3.7, 0.24, 3.1, BX + 0.1, -0.1, -0.2, this.rim); box(3.7, 0.14, 3.1, BX + 0.1, 4.56, -0.2, this.rim); for (let y = 0; y < 13; y++) for (let x = 0; x < 11; x++) cells.push([BX - 1.3 + x * 0.28, 0.42 + y * 0.31, 1.28, 0.2, 0.17, 0.06]); B = new THREE.Vector3(BX - 1.2, 1.0, 1.5); }
    if (cells.length) { const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), this.lit, cells.length), m = new THREE.Matrix4(); cells.forEach((c, i) => { m.makeScale(c[3], c[4], c[5]); m.setPosition(c[0], c[1], c[2]); im.setMatrixAt(i, m); im.setColorAt(i, new THREE.Color(0x552222)); }); s.add(im); o.im = im; o.n = cells.length; }
    // 경계를 넘는 길
    const mid = way === 'model' || way === 'qbox' ? 0.35 : 1.15, pts = [A, new THREE.Vector3((A.x + B.x) / 2 + 0.3, Math.max(A.y, B.y) + mid, 1.35), B]; o.path = new THREE.QuadraticBezierCurve3(A, pts[1], B);
    if (way === 'rp' || way === 'zebu') { const n = way === 'zebu' ? 3 : 1; for (let i = 0; i < n; i++) { const a = new THREE.Vector3(AX + 2.2, 0.05, 1.3 - i * 0.3), b = way === 'zebu' ? new THREE.Vector3(BX - 1.6, 0.35, 1.0 - i * 0.3) : new THREE.Vector3(BX - 1.7, 0.05, 1.3), q = new THREE.QuadraticBezierCurve3(a, new THREE.Vector3((a.x + b.x) / 2, 0.75, a.z + 0.1), b); s.add(new THREE.Mesh(new THREE.TubeGeometry(q, 20, way === 'zebu' ? 0.09 : 0.07, 8), this.cable)); } }
    if (way === 'qbox') for (const z of [0.5, 0.9, 1.3]) box(1.0, 0.06, 0.12, 0.35, 0.2, z, this.cable);
    o.ball = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), this.dot); s.add(o.ball);
    o.labels = [['QEMU', AX + 0.1, top - 0.16, way === 'model' ? 2.24 : 2.08, 'w'], ['AP', AX - 0.75, top + 0.36, 0.95, 'k'], ...(way === 'zebu' ? [['ZeBu', BX + 0.1, 5.0, 0.6, 'i'], ['host PC', AX, -0.75, 2.4, 'i']] : way === 'model' ? [['model', BX, top + 0.8, 0.75, 'k']] : way === 'rp' ? [['SystemC + RTL', BX - 0.1, -0.62, 1.9, 'i']] : [['SystemC', 0.95, 0.02, 2.2, 'i'], ['RTL', BX, top + 0.24, 1.75, 'w']])];
    return o;
  }
  // 카드 하나를 그린다. o: {kind, p, t, link(왕복 표시 주기 초), rate(깜박임 Hz), still}
  draw(cv, way, a) {
    const w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2); if (!w || !h) return; const W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const g = cv.getContext('2d'); g.clearRect(0, 0, W, H);
    if (!this.ok) { const c = this.flat || (this.flat = mk(PW, PH)); drawJob(c.getContext('2d'), a.kind, a.p); const k = Math.min(W / PW, H / PH) * 0.86; g.drawImage(c, (W - PW * k) / 2, (H - PH * k) / 2, PW * k, PH * k); return; }
    const o = this.st[way]; const key = a.kind + (a.p >= 1 ? 1 : a.p.toFixed(4)); if (o.key !== key) { drawJob(o.pic, a.kind, a.p); o.tx.needsUpdate = true; o.key = key; }
    if (o.im) { const f = Math.floor(a.t * a.rate); if (f !== o.f) { o.f = f; const c = new THREE.Color(); for (let i = 0; i < o.n; i++) { const r = Math.abs(Math.sin((i + 1) * 12.9898 + f * 78.233) * 43758.5453) % 1; c.copy(this.off).lerp(this.red, r > 0.62 ? 1 : r > 0.4 ? 0.35 : 0); o.im.setColorAt(i, c); } o.im.instanceColor.needsUpdate = true; } }
    const u = a.still ? 0.5 : (a.t % a.link) / a.link, v = u < 0.5 ? u * 2 : 2 - u * 2; o.ball.position.copy(o.path.getPoint(v));
    const c = this.c; c.aspect = w / h; const dir = new THREE.Vector3(0.36, 0.42, 1).normalize(), half = Math.tan((c.fov * Math.PI) / 360), need = Math.max(3.4 / half, 5.35 / (half * c.aspect)); c.position.copy(dir.multiplyScalar(need)).add(new THREE.Vector3(0, 1.75, 0)); c.lookAt(0, 1.75, 0); c.updateProjectionMatrix(); c.updateMatrixWorld();
    const z = this.sz; if (!z || z[0] !== W || z[1] !== H) { this.r.setSize(W, H, false); this.sz = [W, H]; } this.r.render(o.s, c); g.drawImage(this.r.domElement, 0, 0);
    const fs = Math.max(11.500, Math.min(14, w / 24)) * dpr; g.font = `600 ${fs}px "Inter Tight","Noto Sans KR",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; const q = new THREE.Vector3();
    for (const [t, x, y, z2, tone] of o.labels) { if (w < 230 && ['AP', 'RTL', 'host PC'].includes(t)) continue; // 좁은 카드에서는 겹치지 않게 줄인다
      q.set(x, y, z2).project(c); g.fillStyle = tone === 'w' ? '#fff' : tone === 'k' ? '#101214' : this.css('--ink'); g.fillText(t, (q.x + 1) / 2 * W, (1 - q.y) / 2 * H); }
  }
}

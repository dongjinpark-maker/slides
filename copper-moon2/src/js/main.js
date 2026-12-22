'use strict';
/* ============ main.js — 화면 전환, 설정, 게임 루프 ============ */

const DT = 1 / 60;
let lastTs = 0, acc = 0;
const Demo = { t: 0, x: 0, y: 0, endT: 0, a: 0 };
const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const Settings = { quality: 'auto', perf: false };
const Perf = { n: 0, t: 0, cpu: 0, fps: 0, ms: 0, bad: 0, grace: 3, lostShown: false };
const FOV_GAME = (30 * Math.PI) / 180, FOV_TITLE = (48 * Math.PI) / 180;
const defaultDist = () => clamp(980 + (VH - 800) * 0.12, 900, 1100);

/* ---------- 설정 ---------- */
function loadSettings() {
  try {
    const s = JSON.parse(localStorage.getItem('coppermoon2') || '{}');
    if (s.quality === 'auto' || QUALITY[s.quality]) Settings.quality = s.quality;
    Settings.perf = !!s.perf;
  } catch (e) { /* 저장소를 못 쓰는 환경이면 기본값으로 */ }
}
function saveSettings() { try { localStorage.setItem('coppermoon2', JSON.stringify(Settings)); } catch (e) { /* 무시 */ } }
// 소프트웨어 렌더러에서는 처음부터 낮은 품질로 시작한다
const softwareGL = () => /swiftshader|llvmpipe|software|basic render/i.test(GLS.renderer || '');
// 내장 그래픽과 모바일은 낮음에서 시작한다. 직접 높은 품질을 고를 수 있다
const smallGPU = () => /Intel(?!.*Arc)|UHD|Iris|Radeon(\(TM\))? Graphics|Adreno|Mali|PowerVR/i.test(GLS.renderer || '');
function applyQuality(name) {
  Settings.quality = name;
  if (name === 'auto') { R.step = softwareGL() || smallGPU() ? 4 : 0; setQuality(LADDER[R.step][0], LADDER[R.step][1], true); }
  else setQuality(name, 1, false);
  Perf.grace = 3; Perf.bad = 0;
  syncSettingsUI();
}
function syncSettingsUI() {
  for (const b of document.querySelectorAll('.seg button')) {
    const on = b.dataset.q === Settings.quality;
    b.classList.toggle('on', on); b.setAttribute('aria-checked', on ? 'true' : 'false');
  }
  for (const c of document.querySelectorAll('.perf-chk')) c.checked = Settings.perf;
  const now = `지금: ${R.q.label}${R.auto ? ' (자동)' : ''} · ${R.rw}×${R.rh}`;
  for (const p of document.querySelectorAll('.gfx-now')) p.textContent = now;
  $('perf').hidden = !Settings.perf;
}
function togglePerf() { Settings.perf = !Settings.perf; saveSettings(); syncSettingsUI(); drawPerf(); }
function drawPerf() {
  if (!Settings.perf) return;
  const s = R.stats, k = (n) => (n >= 1000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1) + 'k' : String(n));
  $('perf').textContent = `FPS ${Perf.fps.toFixed(0)} · CPU ${Perf.ms.toFixed(1)} ms/프레임\n`
    + `그리기 호출 ${s.draws} · 삼각형 ${k(Math.round(s.tris))}\n`
    + `개체 ${s.inst} · 파티클 ${s.parts}\n`
    + `${R.rw}×${R.rh} · ${R.q.label}${R.auto ? ' (자동)' : ''}${GLS.hdr ? ' · HDR' : ''}\n`
    + (GLS.renderer || '').replace(/^ANGLE \((.*)\)$/, '$1').slice(0, 52);
}
// 1초마다 평균을 내고, 자동 품질이면 느릴 때 한 단계씩 내린다
function perfTick(el, cpuMs) {
  Perf.n++; Perf.t += el; Perf.cpu += cpuMs;
  if (Perf.t < 1) return;
  Perf.fps = Perf.n / Perf.t; Perf.ms = Perf.cpu / Perf.n;
  Perf.n = 0; Perf.t = 0; Perf.cpu = 0;
  if (Perf.grace > 0) { Perf.grace--; Perf.bad = 0; }
  else if (R.auto && !document.hidden) {
    if (Perf.fps < 45) Perf.bad += Perf.fps < 24 ? 3 : 1; else if (Perf.bad > 0) Perf.bad--;
    if (Perf.bad >= 3 && R.step < LADDER.length - 1) {
      R.step++;
      setQuality(LADDER[R.step][0], LADDER[R.step][1], true);
      Perf.bad = 0; Perf.grace = 3;
      syncSettingsUI();
    }
  }
  drawPerf();
}

/* ---------- 화면 전환 ---------- */
function startDemo() {
  initState({ demo: true });
  G.ais = [makeAI(P, 'demo'), makeAI(E, 'demo')];
  demoSetup();
  resetView();
  UI.sel = []; UI.selSet = new Set(); UI.mode = null; UI.marks = []; UI.pings = [];
  UI.screen = 'title';
  R.cinematic = true; R.portrait = null;
  cam.fov = FOV_TITLE; cam.th = 125;
  const core = G.blds.find((b) => b.team === P && b.type === 'core');
  Demo.x = core.x + 90; Demo.y = core.y - 110; Demo.t = 9; Demo.endT = 0;
  cam.x = Demo.x; cam.y = Demo.y;
}
function startGame(level) {
  sndInit();
  UI.level = level;
  initState({ level });
  G.ais = [makeAI(E, level)];
  UI.screen = 'game'; UI.paused = false; UI.speed = 1; UI.groups = {}; UI.marks = []; UI.pings = [];
  UI.alertAt = null; UI.alertT = {}; UI.guideOff = false; UI.cmdSig = ''; UI.infoSig = ''; UI.hudT = 0; UI.zoomAnchor = null;
  UI.shown = { ore: G.teams[P].ore, en: G.teams[P].en }; UI.income = { t: 0, last: 0, rate: 0 };
  setSel([]);
  resetView();
  R.cinematic = false;
  cam.fov = FOV_GAME; cam.th = 0; cam.yaw = 0;
  $('title').hidden = true; $('pause').hidden = true; $('end').hidden = true; $('hud').hidden = false;
  $('msgs').innerHTML = ''; $('guide').querySelector('ol').dataset.sig = '';
  setText('speed-n', '×1'); setText('sound-n', SND.on ? '켬' : '끔'); setText('r-inc', '+0/분');
  const core = G.blds.find((b) => b.team === P && b.type === 'core');
  cam.gdist = defaultDist();
  focusOn(core.x, core.y, true);
  if (!REDUCED) cam.dist = cam.gdist * 1.5;              // 높이서 내려오며 시작
  Perf.grace = 2;
  note(P, '작전 개시. 적의 건물을 모두 파괴하면 승리합니다', 'good');
}
function toTitle() {
  $('hud').hidden = true; $('pause').hidden = true; $('end').hidden = true; $('title').hidden = false;
  startDemo();
  const b = $('start'); if (b) b.focus({ preventScroll: true });
}
function setPaused(on) {
  if (UI.screen !== 'game' || G.over) return;
  UI.paused = on; UI.keys = {}; UI.drag = null; UI.mouse.out = null;
  $('pause').hidden = !on;
  if (on) $('resume').focus({ preventScroll: true });
}
Hooks.over = (winner) => {
  if (G.demo) return;
  const win = winner === P, s = G.teams[P].stats;
  $('end').className = 'screen dim ' + (win ? 'win' : 'lose');
  G.fogOn = false;                       // 끝나면 전장을 모두 보여 준다
  $('end-title').textContent = win ? '승리' : '패배';
  $('end-sub').textContent = win ? '버밀리온 군단의 기지를 모두 무너뜨렸습니다.' : '코발트 연합의 기지가 모두 파괴되었습니다.';
  const rows = [['교전 시간', fmtTime(G.time)], ['생산한 유닛', s.made], ['격파한 적 유닛', s.kills], ['파괴한 적 건물', s.razed], ['잃은 유닛', s.lost], ['캔 광석', Math.round(s.mined)]];
  $('end-stats').innerHTML = rows.map((r) => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');
  $('end').hidden = false; $('pause').hidden = true; hideTip();
  UI.mode = null; UI.drag = null; UI.pan = null; UI.keys = {};
  play(win ? 'win' : 'lose', 1);
  $('again').focus({ preventScroll: true });
};

/* 처음 화면: 교전이 벌어지는 곳을 낮은 각도로 천천히 돌며 비춘다 */
function demoCamera(dt) {
  Demo.t -= dt;
  if (Demo.t <= 0) {
    Demo.t = 10;
    let p = null;
    if (G.combat && G.time - G.combat.t < 4) p = G.combat;
    else if (G.blds.length) p = G.blds[(Math.random() * G.blds.length) | 0];
    if (p) { Demo.x = p.x; Demo.y = p.y; }
  }
  if (!REDUCED) Demo.a += dt;
  cam.yaw = 0.36 + Math.sin(Demo.a * 0.055) * 0.3;
  cam.dist = cam.gdist = 660 + Math.sin(Demo.a * 0.08) * 70;
  // 제목이 왼쪽에 있으니 전장은 화면 오른쪽에 오도록 주시점을 왼쪽으로 민다
  const off = Math.min(230, VW * 0.16);
  const tx = clamp(Demo.x - Math.cos(cam.yaw) * off, 260, WORLD_W - 260), ty = clamp(Demo.y + Math.sin(cam.yaw) * off, 260, WORLD_H - 260);
  const k = REDUCED ? 1 : Math.min(1, dt * 0.5);
  cam.x += (tx - cam.x) * k; cam.y += (ty - cam.y) * k;
  cam.gx = cam.x; cam.gy = cam.y;
  // 카메라가 산이나 절벽에 묻히지 않을 만큼만 든다
  let pitch = 0.4;
  for (let i = 0; i < 3; i++) {
    const cp = Math.cos(pitch), ex = cam.x + Math.sin(cam.yaw) * cp * cam.dist, ez = cam.y + Math.cos(cam.yaw) * cp * cam.dist;
    const need = terrainH(ex, ez) + 70;
    if (Math.sin(pitch) * cam.dist < need) pitch = Math.asin(Math.min(0.95, need / cam.dist));
  }
  cam.pitch += (pitch - cam.pitch) * (REDUCED ? 1 : Math.min(1, dt * 1.5));
  cam.shake[0] = cam.shake[1] = 0;
  camUpdateMatrices();
}

function showFatal(title, text, reload) {
  $('boot').hidden = true;
  $('fatal-title').textContent = title; $('fatal-text').textContent = text;
  $('fatal-reload').hidden = !reload;
  $('fatal').hidden = false;
}

function frame(ts) {
  requestAnimationFrame(frame);
  if (GLS.lost) {
    if (!Perf.lostShown) { Perf.lostShown = true; showFatal('그래픽 장치와 연결이 끊겼습니다', '브라우저가 WebGL 컨텍스트를 회수했습니다. 페이지를 새로 고치면 다시 시작할 수 있습니다.', true); }
    return;
  }
  const t0 = performance.now();
  const el = clamp((ts - lastTs) / 1000 || 0, 0, 0.1);          // 화면 시각이 뒤로 가는 브라우저가 있어 음수를 막는다
  lastTs = ts;
  const game = UI.screen === 'game', frozen = game && UI.paused;
  if (!G.over && !frozen) {
    acc += el * (game ? UI.speed : 1);
    let n = 0;
    while (acc >= DT && n < 10 && !G.over) { simTick(DT); acc -= DT; n++; }
    if (n === 10) acc = 0;
  } else if (G.over && !frozen) {
    updateFx(el);
    if (G.demo) { Demo.endT += el; if (Demo.endT > 5) startDemo(); }
  }
  // 시뮬레이션이 남긴 이벤트를 한 번씩만 3D 연출로 옮긴다
  for (const f of G.fx) if (!f.seen) { f.seen = true; fxFromSim(f); }
  const vdt = frozen ? 0 : el;
  R.time += vdt;
  if (game) updateCamera(el); else demoCamera(el);
  renderScene(vdt);
  drawPortrait();
  drawOverlay();
  updateUI(el);
  perfTick(el, performance.now() - t0);
}

async function boot() {
  loadSettings();
  const bar = $('boot-bar'), step = (k) => { bar.style.width = Math.round(k * 100) + '%'; return new Promise((r) => { let d = 0; const go = () => { if (!d) { d = 1; r(); } }; requestAnimationFrame(() => setTimeout(go, 0)); setTimeout(go, 60); }); };
  let ok = false;
  try { ok = await initRenderer(step); } catch (e) { showFatal('그래픽을 준비하지 못했습니다', String((e && e.message) || e), false); return; }
  if (!ok) {
    showFatal('WebGL2를 쓸 수 없습니다', '이 게임은 WebGL2로 그립니다. 최신 Chrome, Edge, Firefox, Safari에서 하드웨어 가속을 켠 뒤 다시 열어 주세요.', false);
    return;
  }
  applyQuality(Settings.quality);
  window.addEventListener('resize', () => { resizeView(); clampCam(); Perf.grace = 2; syncSettingsUI(); });
  bindInput();
  await step(0.93);
  for (const k of UNIT_KEYS.concat(BLD_KEYS)) iconURL(k);          // 버튼 그림을 미리 구워 둔다
  await step(0.96);
  $('pause-keys').innerHTML = $('keys').innerHTML;
  $('pause-gfx').innerHTML = $('title-gfx').innerHTML;
  for (const b of document.querySelectorAll('.seg button')) b.addEventListener('click', () => { applyQuality(b.dataset.q); saveSettings(); });
  for (const c of document.querySelectorAll('.perf-chk')) c.addEventListener('change', () => { Settings.perf = c.checked; saveSettings(); syncSettingsUI(); drawPerf(); });
  syncSettingsUI();
  $('start').addEventListener('click', () => {
    const r = document.querySelector('input[name="level"]:checked');
    startGame(r ? r.value : 'normal');
  });
  $('resume').addEventListener('click', () => setPaused(false));
  $('restart').addEventListener('click', () => startGame(UI.level));
  $('quit').addEventListener('click', toTitle);
  $('again').addEventListener('click', () => startGame(UI.level));
  $('end-quit').addEventListener('click', toTitle);
  $('fatal-reload').addEventListener('click', () => location.reload());
  $('portrait').addEventListener('mousedown', (e) => {
    e.preventDefault();
    const s = UI.sel[0]; if (s && e.button === 0) focusOn(s.x, s.y);
  });
  startDemo();
  cam.pitch = 0.4;
  frame(performance.now());                                        // 첫 화면을 그려 둔 뒤 준비 화면을 걷는다
  await step(1);
  const bootEl = $('boot');
  bootEl.classList.add('done');
  setTimeout(() => { bootEl.hidden = true; }, 700);
}
// 준비 화면이 먼저 그려진 뒤에 무거운 초기화를 시작한다
requestAnimationFrame(() => setTimeout(boot, 0));

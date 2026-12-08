'use strict';
/* ============ main.js — 화면 전환과 게임 루프 ============ */

const DT = 1 / 60;
let lastTs = 0, acc = 0;
const Demo = { t: 0, x: 0, y: 0, endT: 0 };
const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function startDemo() {
  initState({ demo: true });
  G.ais = [makeAI(P, 'demo'), makeAI(E, 'demo')];
  demoSetup();
  resetView();
  UI.sel = []; UI.selSet = new Set(); UI.mode = null; UI.marks = []; UI.pings = [];
  UI.screen = 'title';
  cam.z = defaultZoom();
  const core = G.blds.find((b) => b.team === P && b.type === 'core');
  Demo.x = core.x + 220; Demo.y = core.y - 160; Demo.t = 7; Demo.endT = 0;
  cam.x = Demo.x - VW * 0.62; cam.y = Demo.y - VH / 2; clampCam();
}
function startGame(level) {
  sndInit();
  UI.level = level;
  initState({ level });
  G.ais = [makeAI(E, level)];
  UI.screen = 'game'; UI.paused = false; UI.speed = 1; UI.groups = {}; UI.marks = []; UI.pings = [];
  UI.alertAt = null; UI.alertT = {}; UI.guideOff = false; UI.cmdSig = ''; UI.infoSig = ''; UI.hudT = 0;
  setSel([]);
  resetView();
  $('title').hidden = true; $('pause').hidden = true; $('end').hidden = true; $('hud').hidden = false;
  $('msgs').innerHTML = ''; $('guide').querySelector('ol').dataset.sig = '';
  setText('speed-n', '×1'); setText('sound-n', SND.on ? '켬' : '끔');
  cam.z = defaultZoom();
  const core = G.blds.find((b) => b.team === P && b.type === 'core');
  focusOn(core.x, core.y);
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

/* 타이틀 화면: 교전이 벌어지는 곳을 천천히 따라간다 */
function demoCamera(dt) {
  Demo.t -= dt;
  if (Demo.t <= 0) {
    Demo.t = 8;
    let p = null;
    if (G.combat && G.time - G.combat.t < 4) p = G.combat;
    else if (G.blds.length) p = G.blds[(Math.random() * G.blds.length) | 0];
    if (p) { Demo.x = p.x; Demo.y = p.y; }
  }
  if (REDUCED) return;
  const tx = Demo.x - (VW / cam.z) * 0.62, ty = Demo.y - VH / cam.z / 2, k = Math.min(1, dt * 0.7);
  cam.x += (tx - cam.x) * k; cam.y += (ty - cam.y) * k;
  clampCam();
}

function frame(ts) {
  requestAnimationFrame(frame);
  const el = Math.min(0.1, (ts - lastTs) / 1000 || 0);
  lastTs = ts;
  const game = UI.screen === 'game';
  if (!G.over && !(game && UI.paused)) {
    acc += el * (game ? UI.speed : 1);
    let n = 0;
    while (acc >= DT && n < 10 && !G.over) { simTick(DT); acc -= DT; n++; }
    if (n === 10) acc = 0;
  } else if (G.over) {
    updateFx(el);
    if (G.demo) { Demo.endT += el; if (Demo.endT > 4) startDemo(); }
  }
  if (game) updateCamera(el); else demoCamera(el);
  render(el);
  updateUI(el);
}

function boot() {
  resizeView();
  window.addEventListener('resize', () => { resizeView(); clampCam(); });
  bindInput();
  $('pause-keys').innerHTML = $('keys').innerHTML;
  $('start').addEventListener('click', () => {
    const r = document.querySelector('input[name="level"]:checked');
    startGame(r ? r.value : 'normal');
  });
  $('resume').addEventListener('click', () => setPaused(false));
  $('restart').addEventListener('click', () => startGame(UI.level));
  $('quit').addEventListener('click', toTitle);
  $('again').addEventListener('click', () => startGame(UI.level));
  $('end-quit').addEventListener('click', toTitle);
  startDemo();
  requestAnimationFrame(frame);
}
boot();

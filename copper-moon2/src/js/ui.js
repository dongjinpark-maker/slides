'use strict';
/* ============ ui.js — 입력과 HUD ============ */

const UI = {
  screen: 'title', sel: [], selSet: new Set(), mode: null, page: 'main', drag: null, pan: null, miniDrag: false,
  mouse: { x: 0, y: 0, wx: 0, wy: 0, inside: false, armed: false, onMap: false, out: null }, keys: {}, groups: {}, marks: [], pings: [],
  cmds: new Array(12).fill(null), cmdSig: '', infoSig: '', infoRefs: null, tipSlot: -1,
  speed: 1, paused: false, level: 'normal', lastClick: { t: 0, type: '' }, lastGroup: { n: '', t: 0 },
  alertAt: null, alertT: {}, idleIdx: 0, guideOff: false, hudT: 0, lastNote: { text: '', t: 0 },
  zoomAnchor: null, income: { t: 0, last: 0, rate: 0 }, shown: { ore: 0, en: 0 }, icons: {},
};
const $ = (id) => document.getElementById(id);
const HOTKEYS = ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyZ', 'KeyX', 'KeyC', 'KeyV'];
const HOTLBL = 'QWERASDFZXCV';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- 아이콘: 유닛·건물은 3D 모델을 구워서, 명령은 선으로 그려서 ---------- */
const GLYPH = {
  attack(g) { g.lineWidth = 4; g.beginPath(); g.arc(32, 32, 15, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(32, 8); g.lineTo(32, 22); g.moveTo(32, 42); g.lineTo(32, 56); g.moveTo(8, 32); g.lineTo(22, 32); g.moveTo(42, 32); g.lineTo(56, 32); g.stroke(); g.beginPath(); g.arc(32, 32, 3.5, 0, TAU); g.fill(); },
  stop(g) { g.fillRect(18, 18, 28, 28); },
  hold(g) { g.beginPath(); g.moveTo(32, 10); g.lineTo(51, 17); g.lineTo(51, 32); g.quadraticCurveTo(50, 47, 32, 55); g.quadraticCurveTo(14, 47, 13, 32); g.lineTo(13, 17); g.closePath(); g.lineWidth = 4; g.stroke(); g.beginPath(); g.moveTo(32, 20); g.lineTo(32, 45); g.stroke(); },
  build(g) { g.lineWidth = 4; g.strokeRect(13, 28, 24, 23); g.beginPath(); g.moveTo(13, 28); g.lineTo(25, 15); g.lineTo(37, 28); g.stroke(); g.beginPath(); g.moveTo(47, 12); g.lineTo(47, 30); g.moveTo(38, 21); g.lineTo(56, 21); g.stroke(); },
  back(g) { g.lineWidth = 5; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(38, 16); g.lineTo(22, 32); g.lineTo(38, 48); g.stroke(); },
  cancel(g) { g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(19, 19); g.lineTo(45, 45); g.moveTo(45, 19); g.lineTo(19, 45); g.stroke(); },
  rally(g) { g.lineWidth = 4; g.beginPath(); g.moveTo(21, 54); g.lineTo(21, 11); g.stroke(); g.beginPath(); g.moveTo(21, 12); g.lineTo(48, 21); g.lineTo(21, 31); g.closePath(); g.fill(); },
  weapons(g) { g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(14, 50); g.lineTo(40, 24); g.stroke(); g.beginPath(); g.moveTo(50, 14); g.lineTo(46, 32); g.lineTo(32, 18); g.closePath(); g.fill(); g.beginPath(); g.moveTo(12, 40); g.lineTo(24, 52); g.stroke(); },
  armor(g) { g.beginPath(); g.moveTo(32, 9); g.lineTo(52, 16); g.lineTo(52, 32); g.quadraticCurveTo(51, 48, 32, 56); g.quadraticCurveTo(13, 48, 12, 32); g.lineTo(12, 16); g.closePath(); g.fill(); g.strokeStyle = '#10171c'; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(22, 34); g.lineTo(32, 24); g.lineTo(42, 34); g.moveTo(22, 44); g.lineTo(32, 34); g.lineTo(42, 44); g.stroke(); },
  servo(g) { g.beginPath(); for (let i = 0; i < 16; i++) { const a0 = (i * TAU) / 16, a1 = ((i + 1) * TAU) / 16, r = i % 2 ? 21 : 16; g.lineTo(32 + Math.cos(a0) * r, 32 + Math.sin(a0) * r); g.lineTo(32 + Math.cos(a1) * r, 32 + Math.sin(a1) * r); } g.closePath(); g.fill(); g.fillStyle = '#10171c'; g.beginPath(); g.arc(32, 32, 7, 0, TAU); g.fill(); },
  optics(g) { g.lineWidth = 4; g.beginPath(); g.arc(28, 28, 14, 0, TAU); g.stroke(); g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(39, 39); g.lineTo(52, 52); g.stroke(); g.beginPath(); g.arc(28, 28, 4, 0, TAU); g.fill(); },
};
function iconURL(key) {
  if (UI.icons[key]) return UI.icons[key];
  let c;
  if (UNITS[key] || BUILDINGS[key] || key === 'ore') c = bakeModel(key, 144, P);
  else {
    c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d'); g.scale(2, 2); g.fillStyle = g.strokeStyle = '#ffc08a';
    if (GLYPH[key]) GLYPH[key](g);
  }
  return (UI.icons[key] = c.toDataURL());
}

/* ---------- 선택 ---------- */
function setSel(list) { UI.sel = list; UI.selSet = new Set(list); UI.page = 'main'; UI.mode = null; }
function pruneSel() { if (UI.sel.some((e) => e.dead)) { UI.sel = UI.sel.filter((e) => !e.dead); UI.selSet = new Set(UI.sel); } }
const ownUnits = () => UI.sel.filter((e) => e.kind === 'unit' && e.team === P && !e.dead);
const _pp = [0, 0, 0];
// 화면 좌표에서 개체 고르기: 유닛은 화면에 투영한 위치로, 건물과 광맥은 광선과 상자의 교차로
function pickAt(sx, sy) {
  let best = null, bd = Infinity;
  const t = R.time;
  for (const u of G.units) {
    if (u.dead || !isVisible(u)) continue;
    project(u.x, unitAlt(u, t) + (u.def.h || 16) * 0.5, u.y, _pp);
    if (_pp[2] <= 0) continue;
    const rad = Math.max(10, (u.r + 3) * pxPerUnit(_pp[2]) * 1.2);
    if (hyp(sx - _pp[0], sy - _pp[1]) <= rad && _pp[2] < bd) { bd = _pp[2]; best = u; }
  }
  if (best) return best;
  // 광선
  const nx = (sx / VW) * 2 - 1, ny = 1 - (sy / VH) * 2, v = new Float32Array(4);
  M4.xform(cam.inv, nx, ny, 1, v);
  const ox = cam.pos[0], oy = cam.pos[1], oz = cam.pos[2];
  let dx = v[0] / v[3] - ox, dy = v[1] / v[3] - oy, dz = v[2] / v[3] - oz;
  const l = Math.hypot(dx, dy, dz); dx /= l; dy /= l; dz /= l;
  const hitBox = (x0, y0, z0, x1, y1, z1) => {
    let t0 = 0, t1 = 1e9;
    for (const [o, d, a, b] of [[ox, dx, x0, x1], [oy, dy, y0, y1], [oz, dz, z0, z1]]) {
      if (Math.abs(d) < 1e-9) { if (o < a || o > b) return -1; continue; }
      let ta = (a - o) / d, tb = (b - o) / d;
      if (ta > tb) { const s = ta; ta = tb; tb = s; }
      if (ta > t0) t0 = ta; if (tb < t1) t1 = tb;
      if (t0 > t1) return -1;
    }
    return t0;
  };
  bd = Infinity;
  for (const b of G.blds) {
    if (b.dead || !isVisible(b)) continue;
    const h = (b.size * TILE) / 2, tt = hitBox(b.x - h, 0, b.y - h, b.x + h, b.built ? b.def.h * 0.85 : 8, b.y + h);
    if (tt >= 0 && tt < bd) { bd = tt; best = b; }
  }
  for (const o of G.ores) {
    if (o.dead || !isVisible(o)) continue;
    const tt = hitBox(o.x - 15, 0, o.y - 15, o.x + 15, 16, o.y + 15);
    if (tt >= 0 && tt < bd) { bd = tt; best = o; }
  }
  return best;
}

/* ---------- 알림 ---------- */
function note(team, text, kind, x, y) {
  if (team !== P || UI.screen !== 'game') return;
  const now = performance.now();
  if (UI.lastNote.text === text && now - UI.lastNote.t < 1500) return;
  UI.lastNote = { text, t: now };
  const box = $('msgs'), el = document.createElement('div');
  el.className = 'msg ' + (kind || ''); el.textContent = text;
  box.appendChild(el);
  while (box.children.length > 4) box.firstChild.remove();
  setTimeout(() => el.classList.add('out'), 3600);
  setTimeout(() => el.remove(), 4100);
  if (x !== undefined) { UI.alertAt = { x, y }; if (kind === 'bad') ping(x, y, 'bad'); }
  if (kind === 'err') uiSfx('error');
}
function ping(x, y, kind) { UI.pings.push({ x, y, t: 0, kind, life: 4.5 }); if (UI.pings.length > 8) UI.pings.shift(); }
function mark(x, y, kind) { UI.marks.push({ x, y, t: 0, kind }); }
Hooks.note = note;
Hooks.sfx = sfx;
Hooks.hurt = (t) => {
  if (t.team !== P || UI.screen !== 'game') return;
  const key = t.kind === 'bld' ? 'b' : 'u', now = performance.now();
  if (now - (UI.alertT[key] || 0) < 9000) return;
  UI.alertT[key] = now;
  project(t.x, 0, t.y, _pp);
  const on = _pp[2] > 0 && _pp[0] > 0 && _pp[0] < VW && _pp[1] > 0 && _pp[1] < VH;
  ping(t.x, t.y, 'bad'); UI.alertAt = { x: t.x, y: t.y };
  if (!on) { note(P, t.kind === 'bld' ? '기지가 공격받고 있습니다' : '아군 유닛이 공격받고 있습니다', 'bad'); uiSfx('alert'); }
};

/* ---------- 플레이어 명령 ---------- */
function placeAt(wx, wy, btype) {
  const d = BUILDINGS[btype], s = d.size;
  let tx = Math.round(wx / TILE - s / 2), ty = Math.round(wy / TILE - s / 2);
  if (d.onVent) {
    let best = null, bd = 3.2 * TILE;
    for (const v of G.vents) { const dd = hyp(v.x - wx, v.y - wy); if (dd < bd) { bd = dd; best = v; } }
    if (best) { tx = best.tx; ty = best.ty; }
  }
  return { tx, ty, ok: canPlace(btype, tx, ty, P, false) };
}
function issueBuild(btype, wx, wy, shift) {
  const ws = UI.sel.filter((e) => e.kind === 'unit' && e.def.worker && e.team === P && !e.dead);
  if (!ws.length) { UI.mode = null; return; }
  const pl = placeAt(wx, wy, btype), s = BUILDINGS[btype].size;
  const cx = (pl.tx + s / 2) * TILE, cy = (pl.ty + s / 2) * TILE;
  const busy = (u) => (u.order.type === 'build' || u.order.type === 'construct' ? 3000 : 0);
  ws.sort((a, b) => hyp(a.x - cx, a.y - cy) + (shift ? 0 : busy(a)) - hyp(b.x - cx, b.y - cy) - (shift ? 0 : busy(b)));
  const err = cmdBuild(ws[0], btype, pl.tx, pl.ty, shift);
  if (err) { note(P, err, 'err'); return; }
  uiSfx('place'); mark(cx, cy, 'work');
  if (!shift) { UI.mode = null; UI.page = 'main'; }
}
function smartCommand(wx, wy, queued, hit) {
  const units = ownUnits();
  if (units.length) {
    const workers = units.filter((u) => u.def.worker), rest = units.filter((u) => !u.def.worker);
    if (hit && hit.team === E) { cmdAttack(units, hit, queued); mark(hit.x, hit.y, 'atk'); }
    else if (hit && hit.kind === 'ore' && workers.length) {
      cmdGather(workers, hit, queued); if (rest.length) cmdMove(rest, wx, wy, queued); mark(hit.x, hit.y, 'work');
    } else if (hit && hit.kind === 'bld' && hit.team === P && (!hit.built || hit.hp < hit.maxHp) && workers.length) {
      cmdConstruct(workers, hit, queued); if (rest.length) cmdMove(rest, wx, wy, queued); mark(hit.x, hit.y, 'work');
    } else if (hit && hit.kind === 'bld' && hit.team === P && hit.def.dropoff && hit.built && workers.some((u) => u.carry > 0)) {
      for (const u of workers) if (u.carry > 0) cmdReturn(u);
      const others = units.filter((u) => !(u.def.worker && u.carry > 0));
      if (others.length) cmdMove(others, wx, wy, queued);
      mark(hit.x, hit.y, 'work');
    } else { cmdMove(units, wx, wy, queued); mark(wx, wy, 'move'); }
    uiSfx('order');
    return;
  }
  const blds = UI.sel.filter((e) => e.kind === 'bld' && e.team === P && e.def.trains);
  if (blds.length) {
    for (const b of blds) b.rally = { x: clamp(wx, 8, WORLD_W - 8), y: clamp(wy, 8, WORLD_H - 8), ent: hit && hit.kind === 'ore' ? hit : null };
    mark(wx, wy, 'work'); uiSfx('order');
  }
}
function execMode(wx, wy, shift, hit) {
  const m = UI.mode;
  if (!m) return;
  if (m.type === 'place') { issueBuild(m.btype, wx, wy, shift); return; }
  if (m.type === 'amove') {
    const units = ownUnits();
    if (units.length) {
      if (hit && hit.team === E) { cmdAttack(units, hit, shift); mark(hit.x, hit.y, 'atk'); }
      else { cmdAMove(units, wx, wy, shift); mark(wx, wy, 'atk'); }
      uiSfx('order');
    }
    if (!shift) UI.mode = null;
    return;
  }
  if (m.type === 'rally') {
    for (const b of UI.sel) if (b.kind === 'bld' && b.team === P && b.def.trains) b.rally = { x: clamp(wx, 8, WORLD_W - 8), y: clamp(wy, 8, WORLD_H - 8), ent: hit && hit.kind === 'ore' ? hit : null };
    mark(wx, wy, 'work'); uiSfx('order'); UI.mode = null;
  }
}

/* ---------- 명령 카드 ---------- */
function unitStats(d) {
  const a = d.atk;
  let s = `체력 ${d.hp} · 방어 ${d.armor}`;
  if (a) s += ` · 공격 ${a.dmg}${a.airMult ? ' (공중 ×' + a.airMult + ')' : ''}${a.bldMult ? ' (건물 ×' + a.bldMult + ')' : ''} · 사거리 ${a.kind === 'melee' ? '근접' : (a.range / TILE).toFixed(1)}`;
  return s;
}
function getCommands() {
  const c = new Array(12).fill(null), sel = UI.sel, T = G.teams[P];
  if (!sel.length || sel[0].team !== P) return c;
  const units = ownUnits();
  if (units.length) {
    const hasWorker = units.some((u) => u.def.worker);
    if (UI.page === 'build' && hasWorker) {
      BUILD_MENU.forEach((k, i) => {
        const d = BUILDINGS[k], locked = !!(d.req && !T.have[d.req]);
        c[i] = {
          id: 'b_' + k, name: d.name, icon: k, desc: d.desc, cost: { ore: d.ore, en: d.en, time: d.time },
          locked, lockWhy: locked ? `${iga(BUILDINGS[d.req].name)} 먼저 필요합니다` : '',
          poor: T.ore < d.ore || T.en < d.en, active: UI.mode && UI.mode.type === 'place' && UI.mode.btype === k,
          run() { UI.mode = { type: 'place', btype: k }; },
        };
      });
      c[11] = { id: 'back', name: '뒤로', icon: 'back', desc: '명령 목록으로 돌아갑니다.', run() { UI.page = 'main'; UI.mode = null; } };
      return c;
    }
    if (hasWorker) c[0] = { id: 'build', name: '건설', icon: 'build', desc: '지을 건물을 고릅니다. 오른쪽 클릭으로 광맥을 찍으면 채굴, 짓다 만 건물이나 부서진 건물을 찍으면 건설·수리를 돕습니다.', run() { UI.page = 'build'; } };
    c[4] = { id: 'amove', name: '공격 이동', icon: 'attack', desc: '찍은 곳까지 가면서 만나는 적을 모두 공격합니다.', active: UI.mode && UI.mode.type === 'amove', run() { UI.mode = { type: 'amove' }; } };
    c[5] = { id: 'stop', name: '정지', icon: 'stop', desc: '하던 일을 멈춥니다.', run() { cmdStop(units); } };
    c[6] = { id: 'hold', name: '위치 사수', icon: 'hold', desc: '제자리에서 사거리 안의 적만 공격합니다.', run() { cmdHold(units); } };
    return c;
  }
  const b = sel[0];
  if (b.kind !== 'bld') return c;
  if (!b.built) {
    c[9] = { id: 'cancelb', name: '건설 취소', icon: 'cancel', desc: '건설을 취소하고 비용의 75%를 돌려받습니다.', run() { cancelConstruction(b); } };
    return c;
  }
  const group = sel.filter((e) => e.kind === 'bld' && e.type === b.type && e.built && !e.dead);
  if (b.def.trains) {
    b.def.trains.forEach((k, i) => {
      const d = UNITS[k], locked = !!(d.req && !T.have[d.req]);
      c[i] = {
        id: 't_' + k, name: d.name, icon: k, desc: d.desc, stats: unitStats(d), cost: { ore: d.ore, en: d.en, sup: d.supply, time: d.time },
        locked, lockWhy: locked ? `${iga(BUILDINGS[d.req].name)} 먼저 필요합니다` : '',
        poor: T.ore < d.ore || T.en < d.en || T.supplyUsed + d.supply > T.supplyCap,
        run() {
          const g = group.filter((x) => !x.dead).sort((x, y) => x.queue.length - y.queue.length)[0];
          const err = g ? trainUnit(g, k) : '건물이 없습니다';
          if (err) note(P, err, 'err'); else uiSfx('click');
        },
      };
    });
    c[8] = { id: 'rally', name: '집결지', icon: 'rally', desc: '새로 나온 유닛이 모일 곳을 정합니다. 건물을 고른 채 오른쪽 클릭해도 됩니다.', active: UI.mode && UI.mode.type === 'rally', run() { UI.mode = { type: 'rally' }; } };
  }
  if (b.def.research) {
    b.def.research.forEach((k, i) => {
      const td = TECHS[k], lv = T.tech[k], maxed = lv >= td.max, busy = !!T.techQ[k];
      const cost = maxed ? null : td.cost[lv];
      c[i] = {
        id: 'r_' + k, name: td.name + (td.max > 1 ? ` ${Math.min(lv + 1, td.max)}단계` : ''), icon: k, desc: td.desc, badge: `${lv}/${td.max}`,
        cost: cost ? { ore: cost[0], en: cost[1], time: td.time[lv] } : null,
        locked: maxed || busy, lockWhy: maxed ? '연구를 모두 마쳤습니다' : '연구하고 있습니다',
        poor: !!cost && (T.ore < cost[0] || T.en < cost[1]),
        run() { const err = startResearch(b, k); if (err) note(P, err, 'err'); else uiSfx('click'); },
      };
    });
  }
  if (b.def.trains || b.def.research) {
    c[9] = { id: 'cancelq', name: '마지막 예약 취소', icon: 'cancel', desc: '대기열 맨 뒤의 항목을 취소하고 비용을 돌려받습니다.', poor: !group.some((x) => x.queue.length), run() {
      const g = group.filter((x) => x.queue.length).sort((x, y) => y.queue.length - x.queue.length)[0];
      if (g) { cancelItem(g, g.queue.length - 1); uiSfx('click'); }
    } };
  }
  return c;
}
function runCmd(c) {
  if (!c) return;
  if (c.locked) { note(P, c.lockWhy, 'err'); return; }
  c.run();
  refreshCmds();
}
function refreshCmds() {
  const cmds = (UI.cmds = getCommands()), box = $('cmds');
  const sig = cmds.map((c) => (c ? c.id + (c.badge || '') + c.name : '-')).join('|');
  if (sig !== UI.cmdSig) {
    UI.cmdSig = sig;
    box.innerHTML = cmds.map((c, i) => (c
      ? `<button class="cmd" data-slot="${i}" tabindex="-1" aria-label="${esc(c.name)}"><img src="${iconURL(c.icon)}" alt=""><kbd>${HOTLBL[i]}</kbd>${c.badge ? `<em>${c.badge}</em>` : ''}</button>`
      : '<span class="cmd empty"></span>')).join('');
    if (UI.tipSlot >= 0) showTip(UI.tipSlot);
  }
  const els = box.children;
  for (let i = 0; i < 12; i++) {
    const c = cmds[i], el = els[i];
    if (!c || !el) continue;
    el.classList.toggle('poor', !!c.poor); el.classList.toggle('locked', !!c.locked); el.classList.toggle('on', !!c.active);
  }
}
function showTip(slot) {
  const c = UI.cmds[slot], tip = $('tip');
  UI.tipSlot = slot;
  if (!c) { tip.hidden = true; return; }
  let h = `<h4>${esc(c.name)} <kbd>${HOTLBL[slot]}</kbd></h4>`;
  if (c.cost) {
    h += '<p class="cost">';
    if (c.cost.ore) h += `<span class="c-ore">광석 ${c.cost.ore}</span>`;
    if (c.cost.en) h += `<span class="c-en">에너지 ${c.cost.en}</span>`;
    if (c.cost.sup) h += `<span class="c-sup">인구 ${c.cost.sup}</span>`;
    if (c.cost.time) h += `<span class="c-time">${c.cost.time}초</span>`;
    h += '</p>';
  }
  if (c.desc) h += `<p>${esc(c.desc)}</p>`;
  if (c.stats) h += `<p class="stats">${esc(c.stats)}</p>`;
  if (c.locked) h += `<p class="warn">${esc(c.lockWhy)}</p>`;
  tip.innerHTML = h; tip.hidden = false;
}
function hideTip() { UI.tipSlot = -1; $('tip').hidden = true; }

/* ---------- 정보 패널 ---------- */
const ORDER_TEXT = { idle: '대기 중', move: '이동 중', amove: '공격 이동 중', attack: '공격 중', hold: '위치 사수 중', build: '건설 위치로 이동 중' };
function stateText(e) {
  if (e.kind === 'ore') return `남은 광석 ${Math.ceil(e.amount)}`;
  if (e.kind === 'bld') {
    if (!e.built) return e.working ? `건설 중 ${Math.floor(e.progress * 100)}%` : `건설 멈춤 ${Math.floor(e.progress * 100)}% (작업봇 필요)`;
    if (e.queue.length) { const it = e.queue[0]; return `${it.kind === 'unit' ? UNITS[it.key].name + ' 생산' : TECHS[it.key].name + ' 연구'} 중 ${Math.floor((it.t / it.total) * 100)}%`; }
    if (e.type === 'reactor') return `에너지 생산 중 (분당 ${Math.round((60 / ENERGY_PERIOD) * ENERGY_AMOUNT)})`;
    return e.def.supply ? `인구 +${e.def.supply}` : '가동 중';
  }
  const o = e.order;
  if (o.type === 'gather') return o.st === 'mine' ? '채굴 중' : o.st === 'ret' ? '광석 운반 중' : '광맥으로 이동 중';
  if (o.type === 'construct') return o.target && o.target.built ? '수리 중' : '건설 중';
  if (o.type === 'idle' && e.tgt) return '교전 중';
  return ORDER_TEXT[o.type] || '';
}
function statLine(e) {
  if (e.kind === 'ore') return '작업봇을 고른 뒤 오른쪽 클릭하면 캡니다';
  const a = e.def.atk, T = G.teams[e.team];
  let s = `방어 ${e.def.armor + (e.kind === 'unit' ? T.tech.armor : 0)}`;
  if (a) s = `공격 ${Math.round(a.dmg * (1 + 0.12 * T.tech.weapons))} · ` + s + ` · 사거리 ${a.kind === 'melee' ? '근접' : (atkRange(e) / TILE).toFixed(1)}`;
  return s;
}
function refreshInfo() {
  const box = $('info'), sel = UI.sel;
  let sig;
  if (!sel.length) sig = 'none';
  else if (sel.length === 1) { const e = sel[0]; sig = 's' + e.id + (e.built ? 1 : 0) + (e.queue ? e.queue.map((q) => q.key).join(',') : ''); }
  else sig = 'm' + sel.slice(0, 24).map((e) => e.id).join(',') + ':' + sel.length;
  if (sig !== UI.infoSig) {
    UI.infoSig = sig;
    if (!sel.length) {
      box.innerHTML = '<p class="hint">유닛이나 건물을 선택하세요.<br>왼쪽 버튼으로 끌면 여러 유닛을 한꺼번에 고릅니다.</p>';
      UI.infoRefs = null;
    } else if (sel.length === 1) {
      const e = sel[0], name = e.kind === 'ore' ? '쿠프라 광맥' : e.def.name;
      const side = e.team === P ? TEAMS[P].name : e.team === E ? TEAMS[E].name : '중립 자원';
      let q = '';
      if (e.kind === 'bld' && e.team === P && e.queue.length) {
        q = '<div class="queue">' + e.queue.map((it, i) => `<button class="qi" data-q="${i}" tabindex="-1" aria-label="${esc((it.kind === 'unit' ? UNITS[it.key].name : TECHS[it.key].name) + ' 취소')}"><img src="${iconURL(it.key)}" alt="">${i === 0 ? '<i class="prog"></i>' : ''}</button>`).join('') + '</div>';
      }
      box.innerHTML = `<div class="meta"><h3>${esc(name)}<small class="${e.team === E ? 'foe' : ''}">${esc(side)}</small></h3><div class="hp"><i></i></div><span class="hpn"></span>`
        + `<p class="stat"></p><p class="state"></p></div>${q}`;
      UI.infoRefs = { hp: box.querySelector('.hp i'), hpn: box.querySelector('.hpn'), stat: box.querySelector('.stat'), state: box.querySelector('.state'), prog: box.querySelector('.prog') };
    } else {
      const shown = sel.slice(0, 24);
      box.innerHTML = '<div class="multi">' + shown.map((e, i) => `<button class="mini" data-i="${i}" tabindex="-1" aria-label="${esc(e.def.name)}"><img src="${iconURL(e.type)}" alt=""><i></i></button>`).join('')
        + (sel.length > 24 ? `<span class="more">+${sel.length - 24}</span>` : '') + '</div>';
      UI.infoRefs = { minis: [...box.querySelectorAll('.mini i')] };
    }
  }
  // 초상 창: 선택한 첫 개체의 3D 모델을 그대로 보여 준다
  const pf = $('portrait'), first = sel[0] || null, pr = $('portrait-win').getBoundingClientRect();
  pf.classList.toggle('foe', !!first && first.team === E);
  pf.classList.toggle('empty', !first);
  R.portrait = { ent: first, x: pr.left, y: pr.top, w: pr.width, h: pr.height };
  const r = UI.infoRefs;
  if (!r) return;
  if (sel.length === 1) {
    const e = sel[0];
    if (e.kind === 'ore') { r.hp.style.width = (e.amount / e.max) * 100 + '%'; r.hp.style.background = '#58d6a6'; r.hpn.textContent = ''; }
    else { const k = e.hp / e.maxHp; r.hp.style.width = clamp(k, 0, 1) * 100 + '%'; r.hp.style.background = hpColor(k); r.hpn.textContent = `${Math.max(0, Math.ceil(e.hp))} / ${e.maxHp}`; }
    r.stat.textContent = statLine(e); r.state.textContent = stateText(e);
    if (r.prog && e.queue && e.queue.length) r.prog.style.width = (e.queue[0].t / e.queue[0].total) * 100 + '%';
  } else if (r.minis) {
    r.minis.forEach((el, i) => { const e = sel[i]; if (!e) return; const k = e.hp / e.maxHp; el.style.width = clamp(k, 0, 1) * 100 + '%'; el.style.background = hpColor(k); });
  }
}

/* ---------- 첫 임무 안내 ---------- */
const GUIDE = [
  ['코어를 고르고 Q를 눌러 작업봇 생산', () => G.teams[P].stats.made >= 1],
  ['작업봇을 고르고 Q(건설)로 거주 모듈 짓기', () => G.teams[P].have.habitat > 0],
  ['조립소를 지어 스팅어 생산', () => G.units.some((u) => u.team === P && !u.def.worker)],
  ['지열 분출구 위에 반응로 짓기', () => G.teams[P].have.reactor > 0],
  ['병력을 모아 A + 클릭으로 적 기지 공격', () => G.teams[P].stats.razed >= 1],
];
function refreshGuide() {
  const box = $('guide');
  if (UI.guideOff) { box.hidden = true; return; }
  const done = GUIDE.map((s) => !!s[1]());
  if (done.every(Boolean)) { UI.guideOff = true; box.hidden = true; return; }
  box.hidden = false;
  const next = done.indexOf(false), ol = box.querySelector('ol');
  if (ol.dataset.sig !== done.join()) {
    ol.dataset.sig = done.join();
    ol.innerHTML = GUIDE.map((s, i) => `<li class="${done[i] ? 'done' : i === next ? 'next' : ''}">${s[0]}</li>`).join('');
  }
}

/* ---------- 매 프레임 UI 갱신 ---------- */
const _txt = {};
function setText(id, v) { v = String(v); if (_txt[id] !== v) { _txt[id] = v; $(id).textContent = v; } }
function updateUI(dt) {
  for (let i = UI.marks.length - 1; i >= 0; i--) { UI.marks[i].t += dt; if (UI.marks[i].t >= 0.45) UI.marks.splice(i, 1); }
  for (let i = UI.pings.length - 1; i >= 0; i--) { UI.pings[i].t += dt; if (UI.pings[i].t >= UI.pings[i].life) UI.pings.splice(i, 1); }
  if (UI.screen !== 'game') return;
  pruneSel();
  const T = G.teams[P], sh = UI.shown, k = Math.min(1, dt * 12);
  // 숫자가 스르륵 따라오게
  sh.ore += (T.ore - sh.ore) * k; sh.en += (T.en - sh.en) * k;
  if (Math.abs(T.ore - sh.ore) < 0.6) sh.ore = T.ore; if (Math.abs(T.en - sh.en) < 0.6) sh.en = T.en;
  setText('r-ore', Math.floor(sh.ore)); setText('r-en', Math.floor(sh.en));
  setText('r-sup', `${T.supplyUsed}/${T.supplyCap}`);
  $('r-sup').parentNode.classList.toggle('capped', T.supplyUsed >= T.supplyCap && T.supplyCap < MAX_SUPPLY);
  setText('r-time', fmtTime(G.time));
  const inc = UI.income;
  if (G.time - inc.t >= 4) { inc.rate = ((T.stats.mined - inc.last) / (G.time - inc.t)) * 60; inc.last = T.stats.mined; inc.t = G.time; setText('r-inc', '+' + Math.round(inc.rate) + '/분'); }
  UI.hudT -= dt;
  if (UI.hudT <= 0) {
    UI.hudT = 0.12;
    refreshCmds(); refreshInfo(); refreshGuide(); renderMini();
    let idle = 0;
    for (const u of G.units) if (u.team === P && u.def.worker && u.order.type === 'idle') idle++;
    setText('idle-n', idle); $('btn-idle').classList.toggle('has', idle > 0);
  }
  const m = UI.mode;
  cv.style.cursor = m ? (m.type === 'place' ? 'cell' : 'crosshair') : 'default';
}

/* ---------- 카메라 조작 ---------- */
const EDGE_HUD = 10, EDGE_OUT_TIME = 1.2;
const edgeBand = () => clamp(Math.round(Math.min(VW, VH) * 0.05), 30, 56);
function updateCamera(dt) {
  const m = UI.mouse;
  if (!(UI.paused || G.over)) {
    const sp = cam.gdist * 1.0 * dt, k = UI.keys;
    let dx = 0, dy = 0;
    if (k.ArrowLeft) dx -= 1; if (k.ArrowRight) dx += 1; if (k.ArrowUp) dy -= 1; if (k.ArrowDown) dy += 1;
    if (m.armed && !UI.drag && !UI.pan && !UI.miniDrag) {
      if (m.inside) {
        const band = m.onMap ? edgeBand() : EDGE_HUD;
        const push = (d) => (d >= band ? 0 : 0.22 + 0.78 * Math.pow(1 - Math.max(0, d) / band, 1.4));
        dx += push(VW - 1 - m.x) - push(m.x);
        dy += push(VH - 1 - m.y) - push(m.y);
      } else if (m.out) { dx += m.out.x; dy += m.out.y; m.out.t -= dt; if (m.out.t <= 0) m.out = null; }
    }
    if (dx || dy) { cam.gx += clamp(dx, -1, 1) * sp; cam.gy += clamp(dy, -1, 1) * sp; clampCam(); UI.zoomAnchor = null; }
  }
  const k = 1 - Math.exp(-dt * 13);
  cam.x += (cam.gx - cam.x) * k; cam.y += (cam.gy - cam.y) * k; cam.dist += (cam.gdist - cam.dist) * k;
  cam.pitch = pitchFor(cam.dist); cam.yaw = 0;
  const s = G.shake > 0 ? G.shake * 0.9 : 0;
  cam.shake[0] = (Math.random() - 0.5) * s; cam.shake[1] = (Math.random() - 0.5) * s;
  camUpdateMatrices();
  // 휠로 당기고 밀 때 마우스가 가리키던 지점이 제자리에 있도록
  const za = UI.zoomAnchor;
  if (za) {
    za.t -= dt;
    const g = groundAt(za.sx, za.sy);
    if (g) { const ox = za.wx - g.x, oy = za.wy - g.y; cam.x += ox; cam.y += oy; cam.gx += ox; cam.gy += oy; clampCam(); cam.x = clamp(cam.x, 0, WORLD_W); camUpdateMatrices(); }
    if (za.t <= 0) UI.zoomAnchor = null;
  }
  const g = groundAt(m.x, m.y);
  if (g) { m.wx = g.x; m.wy = g.y; }
}
function zoomAt(sx, sy, f) {
  const g = groundAt(sx, sy);
  cam.gdist = clamp(cam.gdist / f, DIST_MIN, DIST_MAX);
  if (g) UI.zoomAnchor = { sx, sy, wx: g.x, wy: g.y, t: 0.45 };
}
function jumpToAlert() {
  if (UI.alertAt) { focusOn(UI.alertAt.x, UI.alertAt.y); return; }
  const core = G.blds.find((b) => b.team === P && b.type === 'core') || G.blds.find((b) => b.team === P);
  if (core) focusOn(core.x, core.y);
}
function selectIdleWorker() {
  const idle = G.units.filter((u) => u.team === P && u.def.worker && u.order.type === 'idle' && !u.dead);
  if (!idle.length) { note(P, '쉬고 있는 작업봇이 없습니다', ''); return; }
  const u = idle[UI.idleIdx++ % idle.length];
  setSel([u]); focusOn(u.x, u.y); uiSfx('select');
}

/* ---------- 마우스 ---------- */
function unitScreen(u) { project(u.x, unitAlt(u, R.time) + (u.def.h || 16) * 0.5, u.y, _pp); return _pp; }
function finishDrag(e) {
  const d = UI.drag; UI.drag = null;
  if (!d) return;
  const shift = e.shiftKey;
  if (!d.moved) {
    const hit = pickAt(d.x1, d.y1), now = performance.now();
    if (!hit) { if (!shift) setSel([]); return; }
    const own = hit.team === P;
    if (own && hit.kind === 'unit' && (e.ctrlKey || (now - UI.lastClick.t < 320 && UI.lastClick.type === hit.type))) {
      setSel(G.units.filter((u) => { if (u.team !== P || u.type !== hit.type || u.dead) return false; const p = unitScreen(u); return p[2] > 0 && p[0] > 0 && p[0] < VW && p[1] > 0 && p[1] < VH; }));
    } else if (shift && own && hit.kind === 'unit' && UI.sel.length && UI.sel[0].team === P && UI.sel[0].kind === 'unit') {
      setSel(UI.selSet.has(hit) ? UI.sel.filter((x) => x !== hit) : UI.sel.concat([hit]));
    } else setSel([hit]);
    UI.lastClick = { t: now, type: hit.type || '' };
    if (own) uiSfx('select');
    return;
  }
  const x0 = Math.min(d.x0, d.x1) - 4, x1 = Math.max(d.x0, d.x1) + 4, y0 = Math.min(d.y0, d.y1) - 4, y1 = Math.max(d.y0, d.y1) + 4;
  let list = G.units.filter((u) => { if (u.team !== P || u.dead) return false; const p = unitScreen(u); return p[2] > 0 && p[0] >= x0 && p[0] <= x1 && p[1] >= y0 && p[1] <= y1; });
  // 전투 유닛과 작업봇이 섞이면 전투 유닛만 고른다
  if (list.some((u) => !u.def.worker) && list.some((u) => u.def.worker)) list = list.filter((u) => !u.def.worker);
  if (!list.length) {
    const bl = G.blds.filter((b) => { if (b.team !== P || b.dead) return false; project(b.x, (b._y || 0) + b.def.h * 0.4, b.y, _pp); return _pp[2] > 0 && _pp[0] >= x0 && _pp[0] <= x1 && _pp[1] >= y0 && _pp[1] <= y1; });
    if (bl.length) list = bl.filter((b) => b.type === bl[0].type);
  }
  if (shift && UI.sel.length && UI.sel[0].team === P && list.length && list[0].kind === UI.sel[0].kind) {
    const s = new Set(UI.sel); for (const u of list) s.add(u); list = [...s];
  }
  if (list.length || !shift) setSel(list);
  if (list.length) uiSfx('select');
}
function bindInput() {
  cv.addEventListener('mousedown', (e) => {
    if (UI.screen !== 'game' || UI.paused || G.over) return;
    const g = groundAt(e.clientX, e.clientY), wx = g ? g.x : cam.x, wy = g ? g.y : cam.y;
    if (e.button === 0) {
      if (UI.mode) { execMode(wx, wy, e.shiftKey, pickAt(e.clientX, e.clientY)); return; }
      UI.drag = { x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY, moved: false };
    } else if (e.button === 2) {
      if (UI.mode) { UI.mode = null; return; }
      smartCommand(wx, wy, e.shiftKey, pickAt(e.clientX, e.clientY));
    } else if (e.button === 1) { UI.pan = { x: e.clientX, y: e.clientY, g: g ? { x: g.x, y: g.y } : null }; e.preventDefault(); }
  });
  window.addEventListener('mousemove', (e) => {
    const m = UI.mouse; m.x = e.clientX; m.y = e.clientY; m.inside = true; m.out = null;
    m.onMap = e.target === cv;
    const B = edgeBand() + 8;
    if (m.x > B && m.y > B && m.x < VW - B && m.y < VH - B) m.armed = true;
    const d = UI.drag;
    if (d) { d.x1 = e.clientX; d.y1 = e.clientY; if (Math.abs(d.x1 - d.x0) + Math.abs(d.y1 - d.y0) > 6) d.moved = true; }
    if (UI.pan && UI.pan.g) {        // 가운데 버튼: 잡은 지점을 끌고 다닌다
      const g = groundAt(e.clientX, e.clientY);
      if (g) { cam.gx += UI.pan.g.x - g.x; cam.gy += UI.pan.g.y - g.y; clampCam(); cam.x = cam.gx; cam.y = cam.gy; camUpdateMatrices(); }
    }
    if (UI.miniDrag) miniMove(e);
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) { if (UI.drag) finishDrag(e); UI.miniDrag = false; }
    if (e.button === 1) UI.pan = null;
  });
  const onLeave = (e) => {
    const m = UI.mouse;
    if (!m.inside) return;
    m.inside = false;
    const x = e.clientX, y = e.clientY, B = edgeBand();
    const ox = x <= 1 || m.x < B ? -1 : x >= VW - 2 || m.x > VW - 1 - B ? 1 : 0;
    const oy = y <= 1 || m.y < B ? -1 : y >= VH - 2 || m.y > VH - 1 - B ? 1 : 0;
    m.out = m.armed && (ox || oy) && UI.screen === 'game' ? { x: ox, y: oy, t: EDGE_OUT_TIME } : null;
  };
  document.documentElement.addEventListener('mouseleave', onLeave);
  document.addEventListener('mouseout', (e) => { if (!e.relatedTarget) onLeave(e); });
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  cv.addEventListener('wheel', (e) => {
    if (UI.screen !== 'game' || UI.paused) return;
    e.preventDefault(); zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.14 : 1 / 1.14);
  }, { passive: false });
  window.addEventListener('blur', () => { UI.keys = {}; UI.mouse.inside = false; UI.mouse.out = null; UI.drag = null; UI.pan = null; });

  // 미니맵
  const miniWorld = (e) => { const r = miniCv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * WORLD_W, ((e.clientY - r.top) / r.height) * WORLD_H]; };
  window.miniMove = (e) => { const [wx, wy] = miniWorld(e); centerOn(clamp(wx, 0, WORLD_W), clamp(wy, 0, WORLD_H)); };
  miniCv.addEventListener('mousedown', (e) => {
    if (UI.paused || G.over) return;
    e.preventDefault();
    const [wx, wy] = miniWorld(e);
    if (e.button === 0) {
      if (UI.mode && UI.mode.type !== 'place') execMode(wx, wy, e.shiftKey, null);
      else { UI.miniDrag = true; centerOn(wx, wy); }
    } else if (e.button === 2) smartCommand(wx, wy, e.shiftKey, null);
  });

  // 명령 카드, 정보 패널
  const cmds = $('cmds');
  cmds.addEventListener('mousedown', (e) => {
    e.preventDefault();
    const b = e.target.closest('.cmd'); if (!b || e.button !== 0 || !b.dataset.slot) return;
    runCmd(UI.cmds[+b.dataset.slot]);
  });
  cmds.addEventListener('mouseover', (e) => { const b = e.target.closest('.cmd'); if (b && b.dataset.slot) showTip(+b.dataset.slot); });
  cmds.addEventListener('mouseleave', hideTip);
  $('info').addEventListener('mousedown', (e) => {
    e.preventDefault();
    if (e.button !== 0) return;
    const q = e.target.closest('.qi'), m = e.target.closest('.mini');
    if (q && UI.sel.length === 1) { cancelItem(UI.sel[0], +q.dataset.q); uiSfx('click'); }
    else if (m) {
      const ent = UI.sel[+m.dataset.i]; if (!ent) return;
      setSel(e.shiftKey ? UI.sel.filter((x) => x !== ent) : [ent]);
    }
  });
  $('deck').addEventListener('mousedown', (e) => e.preventDefault());

  // 키보드
  window.addEventListener('keydown', (e) => {
    const code = e.code;
    if (code === 'F3') { e.preventDefault(); togglePerf(); return; }
    if (UI.screen !== 'game') return;
    if (code.startsWith('Arrow')) { UI.keys[code] = true; e.preventDefault(); return; }
    if (G.over) return;
    if (code === 'Escape') {
      e.preventDefault();
      if (UI.paused) setPaused(false);
      else if (UI.mode) UI.mode = null;
      else if (UI.page !== 'main') UI.page = 'main';
      else setPaused(true);
      return;
    }
    if (code === 'KeyP' || code === 'Pause' || code === 'F10') { e.preventDefault(); if (!e.repeat) setPaused(!UI.paused); return; }
    if (UI.paused) return;
    if (/^Digit[1-9]$/.test(code) && !e.altKey && !e.metaKey) {
      e.preventDefault();
      const n = code[5];
      if (e.ctrlKey) {
        const own = UI.sel.filter((x) => x.team === P);
        if (own.length) { UI.groups[n] = own.slice(); note(P, `${n}번 부대 지정 (${own.length})`, ''); }
      } else {
        const g = (UI.groups[n] || []).filter((x) => !x.dead);
        UI.groups[n] = g;
        if (g.length) {
          const now = performance.now();
          if (UI.lastGroup.n === n && now - UI.lastGroup.t < 350) { let x = 0, y = 0; for (const u of g) { x += u.x; y += u.y; } focusOn(x / g.length, y / g.length); }
          UI.lastGroup = { n, t: now };
          setSel(g.slice()); uiSfx('select');
        }
      }
      return;
    }
    if (code === 'Tab') { e.preventDefault(); if (!e.repeat) selectIdleWorker(); return; }
    if (code === 'Space') { e.preventDefault(); if (!e.repeat) jumpToAlert(); return; }
    if (code === 'KeyM') { toggleSound(); return; }
    if (code === 'Equal' || code === 'NumpadAdd') { zoomAt(VW / 2, VH / 2, 1.18); return; }
    if (code === 'Minus' || code === 'NumpadSubtract') { zoomAt(VW / 2, VH / 2, 1 / 1.18); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const slot = HOTKEYS.indexOf(code);
    if (slot >= 0 && UI.cmds[slot]) { e.preventDefault(); runCmd(UI.cmds[slot]); }
  });
  window.addEventListener('keyup', (e) => { UI.keys[e.code] = false; });

  // 상단 버튼
  const press = (id, fn) => $(id).addEventListener('mousedown', (e) => { e.preventDefault(); if (e.button === 0) fn(); });
  press('btn-idle', selectIdleWorker);
  press('btn-speed', () => { UI.speed = UI.speed === 1 ? 1.5 : UI.speed === 1.5 ? 2 : 1; setText('speed-n', '×' + UI.speed); });
  press('btn-sound', toggleSound);
  press('btn-menu', () => setPaused(true));
  press('guide-close', () => { UI.guideOff = true; $('guide').hidden = true; });
}
function toggleSound() { SND.on = !SND.on; setText('sound-n', SND.on ? '켬' : '끔'); }

'use strict';
/* ============ ui.js — 입력과 HUD ============ */

const UI = {
  screen: 'title', sel: [], selSet: new Set(), mode: null, page: 'main', drag: null, pan: null, miniDrag: false,
  mouse: { x: 0, y: 0, wx: 0, wy: 0, inside: false, armed: false, onMap: false, out: null }, keys: {}, groups: {}, marks: [], pings: [],
  cmds: new Array(12).fill(null), cmdSig: '', infoSig: '', infoRefs: null, tipSlot: -1,
  speed: 1, paused: false, level: 'normal', lastClick: { t: 0, type: '' }, lastGroup: { n: '', t: 0 },
  alertAt: null, alertT: {}, idleIdx: 0, guideOff: false, hudT: 0, lastNote: { text: '', t: 0 },
};
const $ = (id) => document.getElementById(id);
const HOTKEYS = ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyZ', 'KeyX', 'KeyC', 'KeyV'];
const HOTLBL = 'QWERASDFZXCV';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- 선택 ---------- */
function setSel(list) {
  UI.sel = list; UI.selSet = new Set(list); UI.page = 'main'; UI.mode = null;
}
function pruneSel() {
  if (UI.sel.some((e) => e.dead)) { UI.sel = UI.sel.filter((e) => !e.dead); UI.selSet = new Set(UI.sel); }
}
const ownUnits = () => UI.sel.filter((e) => e.kind === 'unit' && e.team === P && !e.dead);
function pickAt(wx, wy) {
  for (const u of G.units) if (!u.dead && u.air && isVisible(u) && hyp(wx - u.x, wy - (u.y - AIR_H)) <= u.r + 5) return u;
  let best = null, bd = Infinity;
  for (const u of G.units) {
    if (u.dead || u.air || !isVisible(u)) continue;
    const d = hyp(wx - u.x, wy - u.y);
    if (d <= u.r + 5 && d < bd) { bd = d; best = u; }
  }
  if (best) return best;
  if (wx < 0 || wy < 0 || wx >= WORLD_W || wy >= WORLD_H) return null;
  const o = G.occ[cellIdx(wx, wy)];
  return o && !o.dead && isVisible(o) ? o : null;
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
  const on = t.x > cam.x && t.x < cam.x + VW / cam.z && t.y > cam.y && t.y < cam.y + VH / cam.z;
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
  else sig = 'm' + sel.slice(0, 27).map((e) => e.id).join(',') + ':' + sel.length;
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
      box.innerHTML = `<div class="single"><div class="portrait ${e.team === E ? 'foe' : ''}"><img src="${iconURL(e.kind === 'ore' ? 'ore' : e.type)}" alt=""></div>`
        + `<div class="meta"><h3>${esc(name)}<small>${esc(side)}</small></h3><div class="hp"><i></i></div><span class="hpn"></span>`
        + `<p class="stat"></p><p class="state"></p></div></div>${q}`;
      UI.infoRefs = { hp: box.querySelector('.hp i'), hpn: box.querySelector('.hpn'), stat: box.querySelector('.stat'), state: box.querySelector('.state'), prog: box.querySelector('.prog') };
    } else {
      const shown = sel.slice(0, 27);
      box.innerHTML = '<div class="multi">' + shown.map((e, i) => `<button class="mini" data-i="${i}" tabindex="-1" aria-label="${esc(e.def.name)}"><img src="${iconURL(e.type)}" alt=""><i></i></button>`).join('')
        + (sel.length > 27 ? `<span class="more">+${sel.length - 27}</span>` : '') + '</div>';
      UI.infoRefs = { minis: [...box.querySelectorAll('.mini i')] };
    }
  }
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
  const next = done.indexOf(false);
  const html = GUIDE.map((s, i) => `<li class="${done[i] ? 'done' : i === next ? 'next' : ''}">${s[0]}</li>`).join('');
  const ol = box.querySelector('ol');
  if (ol.dataset.sig !== done.join()) { ol.dataset.sig = done.join(); ol.innerHTML = html; }
}

/* ---------- 매 프레임 UI 갱신 ---------- */
function updateUI(dt) {
  for (let i = UI.marks.length - 1; i >= 0; i--) { UI.marks[i].t += dt; if (UI.marks[i].t >= 0.45) UI.marks.splice(i, 1); }
  for (let i = UI.pings.length - 1; i >= 0; i--) { UI.pings[i].t += dt; if (UI.pings[i].t >= UI.pings[i].life) UI.pings.splice(i, 1); }
  if (UI.screen !== 'game') return;
  pruneSel();
  const T = G.teams[P];
  setText('r-ore', Math.floor(T.ore)); setText('r-en', Math.floor(T.en));
  setText('r-sup', `${T.supplyUsed}/${T.supplyCap}`);
  $('r-sup').parentNode.classList.toggle('capped', T.supplyUsed >= T.supplyCap && T.supplyCap < MAX_SUPPLY);
  setText('r-time', fmtTime(G.time));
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
const _txt = {};
function setText(id, v) { v = String(v); if (_txt[id] !== v) { _txt[id] = v; $(id).textContent = v; } }

/* ---------- 카메라 ---------- */
// 가장자리 스크롤: 전장 위에서는 창 끝에서 edgeBand() px 안쪽부터(화면 짧은 변의 5%, 30~56px),
// HUD 패널 위에서는 창 끝 EDGE_HUD px에서만 시작한다. 띠 안쪽은 느리고 창 끝으로 갈수록 빨라진다.
// 창 모드에서는 포인터가 창 밖으로 넘어가기 쉬우므로, 나간 쪽으로 EDGE_OUT_TIME 초 동안 더 민다.
const EDGE_HUD = 10, EDGE_OUT_TIME = 1.2;
const edgeBand = () => clamp(Math.round(Math.min(VW, VH) * 0.05), 30, 56);
function updateCamera(dt) {
  if (UI.screen !== 'game' || UI.paused || G.over) return;
  const sp = (1050 / cam.z) * dt, k = UI.keys, m = UI.mouse;
  let dx = 0, dy = 0;
  if (k.ArrowLeft) dx -= 1; if (k.ArrowRight) dx += 1; if (k.ArrowUp) dy -= 1; if (k.ArrowDown) dy += 1;
  if (m.armed && !UI.drag && !UI.pan && !UI.miniDrag) {
    if (m.inside) {
      const band = m.onMap ? edgeBand() : EDGE_HUD;
      const push = (d) => (d >= band ? 0 : 0.22 + 0.78 * Math.pow(1 - Math.max(0, d) / band, 1.4));
      dx += push(VW - 1 - m.x) - push(m.x);
      dy += push(VH - 1 - m.y) - push(m.y);
    } else if (m.out) {
      dx += m.out.x; dy += m.out.y;
      m.out.t -= dt; if (m.out.t <= 0) m.out = null;
    }
  }
  if (dx || dy) { cam.x += clamp(dx, -1, 1) * sp; cam.y += clamp(dy, -1, 1) * sp; clampCam(); }
  m.wx = toWorldX(m.x); m.wy = toWorldY(m.y);
}
function zoomAt(sx, sy, f) {
  const wx = toWorldX(sx), wy = toWorldY(sy);
  cam.z = clamp(cam.z * f, minZoom(), MAX_ZOOM);
  cam.x = wx - sx / cam.z; cam.y = wy - sy / cam.z; clampCam();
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
function finishDrag(e) {
  const d = UI.drag; UI.drag = null;
  if (!d) return;
  const shift = e.shiftKey;
  if (!d.moved) {
    const wx = toWorldX(d.x1), wy = toWorldY(d.y1), hit = pickAt(wx, wy), now = performance.now();
    if (!hit) { if (!shift) setSel([]); return; }
    const own = hit.team === P;
    if (own && hit.kind === 'unit' && (e.ctrlKey || (now - UI.lastClick.t < 320 && UI.lastClick.type === hit.type))) {
      const x0 = cam.x, y0 = cam.y, x1 = cam.x + VW / cam.z, y1 = cam.y + VH / cam.z;
      setSel(G.units.filter((u) => u.team === P && u.type === hit.type && !u.dead && u.x > x0 && u.x < x1 && u.y > y0 && u.y < y1));
    } else if (shift && own && hit.kind === 'unit' && UI.sel.length && UI.sel[0].team === P && UI.sel[0].kind === 'unit') {
      const list = UI.selSet.has(hit) ? UI.sel.filter((x) => x !== hit) : UI.sel.concat([hit]);
      setSel(list);
    } else setSel([hit]);
    UI.lastClick = { t: now, type: hit.type || '' };
    if (own) uiSfx('select');
    return;
  }
  const x0 = toWorldX(Math.min(d.x0, d.x1)), x1 = toWorldX(Math.max(d.x0, d.x1));
  const y0 = toWorldY(Math.min(d.y0, d.y1)), y1 = toWorldY(Math.max(d.y0, d.y1));
  let list = G.units.filter((u) => {
    if (u.team !== P || u.dead) return false;
    const uy = u.y - (u.air ? AIR_H : 0);
    return u.x >= x0 - u.r * 0.5 && u.x <= x1 + u.r * 0.5 && uy >= y0 - u.r * 0.5 && uy <= y1 + u.r * 0.5;
  });
  // 전투 유닛과 작업봇이 섞이면 전투 유닛만 고른다
  if (list.some((u) => !u.def.worker) && list.some((u) => u.def.worker)) list = list.filter((u) => !u.def.worker);
  if (!list.length) {
    const bl = G.blds.filter((b) => b.team === P && !b.dead && b.x >= x0 && b.x <= x1 && b.y >= y0 && b.y <= y1);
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
    const wx = toWorldX(e.clientX), wy = toWorldY(e.clientY);
    if (e.button === 0) {
      if (UI.mode) { execMode(wx, wy, e.shiftKey, pickAt(wx, wy)); return; }
      UI.drag = { x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY, moved: false };
    } else if (e.button === 2) {
      if (UI.mode) { UI.mode = null; return; }
      smartCommand(wx, wy, e.shiftKey, pickAt(wx, wy));
    } else if (e.button === 1) { UI.pan = { x: e.clientX, y: e.clientY }; e.preventDefault(); }
  });
  window.addEventListener('mousemove', (e) => {
    const m = UI.mouse; m.x = e.clientX; m.y = e.clientY; m.inside = true; m.out = null;
    m.onMap = e.target === cv;             // HUD 패널이 아니라 전장 위에 있는가
    // 포인터가 화면 안쪽에 한 번 들어온 뒤에만 가장자리 스크롤을 켠다 (브라우저가 만든 (0,0) 가짜 이동 방지)
    const B = edgeBand() + 8;
    if (m.x > B && m.y > B && m.x < VW - B && m.y < VH - B) m.armed = true;
    m.wx = toWorldX(m.x); m.wy = toWorldY(m.y);
    const d = UI.drag;
    if (d) { d.x1 = e.clientX; d.y1 = e.clientY; if (Math.abs(d.x1 - d.x0) + Math.abs(d.y1 - d.y0) > 6) d.moved = true; }
    if (UI.pan) { cam.x -= (e.clientX - UI.pan.x) / cam.z; cam.y -= (e.clientY - UI.pan.y) / cam.z; UI.pan.x = e.clientX; UI.pan.y = e.clientY; clampCam(); }
    if (UI.miniDrag) miniMove(e);
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) { if (UI.drag) finishDrag(e); UI.miniDrag = false; }
    if (e.button === 1) UI.pan = null;
  });
  // 포인터가 창(또는 프레임) 밖으로 나감: 나간 쪽을 기억해 잠시 더 스크롤한다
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
    e.preventDefault(); zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.1 : 1 / 1.1);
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
    if (code === 'Equal' || code === 'NumpadAdd') { zoomAt(VW / 2, VH / 2, 1.15); return; }
    if (code === 'Minus' || code === 'NumpadSubtract') { zoomAt(VW / 2, VH / 2, 1 / 1.15); return; }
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
function toggleSound() {
  SND.on = !SND.on;
  setText('sound-n', SND.on ? '켬' : '끔');
}

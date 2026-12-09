'use strict';
/* ============ sim.js — 게임 상태와 시뮬레이션 ============ */

const G = {};
// UI/사운드 쪽에서 덮어쓰는 훅. 시뮬레이션은 화면 없이도 돌아간다.
const Hooks = { note() {}, sfx() {}, hurt() {}, over() {} };

function mkTeam(id) {
  return {
    id, ore: 100, en: 0, supplyUsed: 0, supplyCap: 0, incomeMult: 1,
    tech: { weapons: 0, armor: 0, servo: 0, optics: 0 }, techQ: {}, have: {},
    stats: { made: 0, kills: 0, lost: 0, mined: 0, razed: 0, bLost: 0 },
  };
}

function initState(opts) {
  opts = opts || {};
  const seed = opts.seed || (((Math.random() * 2147483646) | 0) + 1);
  const m = genMap(seed);
  for (const k in G) delete G[k];
  Object.assign(G, {
    seed, time: 0, tick: 0, nextId: 1, demo: !!opts.demo, level: opts.level || 'normal',
    tiles: m.tiles, block: new Uint8Array(NCELL), occ: new Array(NCELL).fill(null), ventAt: new Int16Array(NCELL).fill(-1),
    sites: m.sites, vents: [], units: [], blds: [], ores: [], projs: [], fx: [], decals: [],
    mapVersion: 1, over: false, winner: -1, fogOn: !opts.demo, dirty: false,
    vis: new Uint8Array(NCELL), exp: new Uint8Array(NCELL), fogT: 0,
    teams: [mkTeam(P), mkTeam(E)], ais: [], shake: 0, combat: null,
  });
  for (let i = 0; i < NCELL; i++) G.block[i] = m.tiles[i] === T_GROUND ? 0 : 1;
  m.vents.forEach((v, i) => {
    G.vents.push({ tx: v.x, ty: v.y, x: (v.x + 1) * TILE, y: (v.y + 1) * TILE, reactor: null });
    for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) G.ventAt[(v.y + dy) * MAP_W + v.x + dx] = i;
  });
  for (const o of m.ores) spawnOre(o.x, o.y, o.amount);
  ffCache.clear();
  for (const s of G.sites) {
    if (!s.main) continue;
    const core = spawnBuilding('core', s.home, s.x - 2, s.y - 2, true);
    for (let i = 0; i < 5; i++) {
      const a = s.dir + (i - 2) * 0.36;
      spawnUnit('worker', s.home, s.x * TILE + Math.cos(a) * 98, s.y * TILE + Math.sin(a) * 98);
    }
    for (const u of G.units) if (u.team === s.home && u.order.type === 'idle') {
      const n = pickOreFor(core); if (n) startOrder(u, { type: 'gather', node: n, st: 'go', t: 0 });
    }
  }
  rebuildHash(); recomputeTeams();
  if (G.fogOn) updateFog(); else { G.vis.fill(1); G.exp.fill(1); }
}

/* ---------- 생성 / 제거 ---------- */
function spawnUnit(type, team, x, y) {
  const d = UNITS[type];
  const u = {
    id: G.nextId++, kind: 'unit', type, def: d, team, x, y, r: d.r, hp: d.hp, maxHp: d.hp, dead: false, air: !!d.air,
    ang: team === P ? -0.7 : 2.4, aim: 0, cd: 0, order: { type: 'idle' }, queue: [], tgt: null, tgtLeash: 0,
    scanT: Math.random() * 0.3, carry: 0, lastNode: null, moving: false,
    navT: 0, wpx: x, wpy: y, wpFinal: true, stuckT: 0, stuckX: x, stuckY: y,
    flash: 0, hitT: -9, helpT: -9, bob: Math.random() * TAU, noCol: false, anim: 0,
  };
  u.aim = u.ang;
  G.units.push(u);
  return u;
}
function spawnBuilding(type, team, tx, ty, built) {
  const d = BUILDINGS[type], s = d.size;
  const b = {
    id: G.nextId++, kind: 'bld', type, def: d, team, tx, ty, size: s,
    x: (tx + s / 2) * TILE, y: (ty + s / 2) * TILE, r: (s * TILE) / 2,
    hp: built ? d.hp : Math.max(1, d.hp * 0.1), maxHp: d.hp, dead: false, built: !!built, progress: built ? 1 : 0,
    buildPower: 0, working: false, queue: [], rally: null, aim: -Math.PI / 2, cd: 0, tgt: null, scanT: 0, enT: 0,
    seen: false, hitT: -9, helpT: -9, anim: Math.random() * 10, flash: 0, vent: null,
  };
  for (let y = ty; y < ty + s; y++) for (let x = tx; x < tx + s; x++) { const i = y * MAP_W + x; G.block[i] = 1; G.occ[i] = b; }
  if (d.onVent) { const v = G.vents[G.ventAt[ty * MAP_W + tx]]; if (v) { v.reactor = b; b.vent = v; } }
  G.blds.push(b); G.mapVersion++;
  return b;
}
function spawnOre(tx, ty, amount) {
  const o = {
    id: G.nextId++, kind: 'ore', team: -1, tx, ty, size: 1, x: (tx + 0.5) * TILE, y: (ty + 0.5) * TILE, r: 14,
    amount, max: amount, busy: null, busyUntil: 0, dead: false,
  };
  const i = ty * MAP_W + tx; G.block[i] = 1; G.occ[i] = o;
  G.ores.push(o);
  return o;
}
function freeFootprint(e) {
  for (let y = e.ty; y < e.ty + e.size; y++) for (let x = e.tx; x < e.tx + e.size; x++) {
    const i = y * MAP_W + x; if (G.occ[i] === e) { G.occ[i] = null; G.block[i] = 0; }
  }
  G.mapVersion++;
}
function addDecal(x, y, r) { G.decals.push({ x, y, r, t: G.time }); if (G.decals.length > 140) G.decals.shift(); }

const FX_LIFE = { hit: 0.14, spark: 0.2, pop: 0.35, boom: 0.6, die: 0.6, bdie: 1.1, puff: 0.55, smoke: 1.3, mine: 0.3, weld: 0.16, txt: 0.9, fire: 0.5 };
function addFx(kind, x, y, s, extra) {
  if (G.fx.length > 800) return null;
  const f = { kind, x, y, t: 0, life: FX_LIFE[kind] || 0.4, s: s || 0, seed: (Math.random() * 1e6) | 0 };
  if (extra) Object.assign(f, extra);
  G.fx.push(f);
  return f;
}
function updateFx(dt) {
  const a = G.fx;
  for (let i = a.length - 1; i >= 0; i--) { const f = a[i]; f.t += dt; if (f.t >= f.life) { a[i] = a[a.length - 1]; a.pop(); } }
  if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 20);
  while (G.decals.length && G.time - G.decals[0].t > 50) G.decals.shift();
}

function killEnt(t, src) {
  if (t.dead) return;
  t.dead = true; G.dirty = true;
  const T = G.teams[t.team];
  if (t.kind === 'unit') {
    clearOrderSide(t, t.order); for (const q of t.queue) clearOrderSide(t, q);
    T.stats.lost++; if (src) G.teams[src.team].stats.kills++;
    addFx('die', t.x, t.y, t.r, { h: t.air ? AIR_H : 0, team: t.team, utype: t.type }); if (!t.air) addDecal(t.x, t.y, t.r * 1.4);
    Hooks.sfx(t.r > 12 ? 'boom' : 'pop', t.x, t.y);
  } else if (t.kind === 'bld') {
    freeFootprint(t); if (t.vent) t.vent.reactor = null;
    for (const it of t.queue) if (it.kind === 'tech') delete T.techQ[it.key];
    T.stats.bLost++; if (src) G.teams[src.team].stats.razed++;
    addFx('bdie', t.x, t.y, (t.size * TILE) / 2, { h: 0, team: t.team, bh: t.def.h }); addDecal(t.x, t.y, t.size * TILE * 0.55);
    Hooks.sfx('bigboom', t.x, t.y); G.shake = Math.max(G.shake, 7);
    Hooks.note(t.team, `${iga(t.def.name)} 파괴되었습니다`, 'bad', t.x, t.y);
  }
}
function killOre(n) { n.dead = true; G.dirty = true; freeFootprint(n); }

function applyDamage(t, dmg, src) {
  if (t.dead || t.kind === 'ore') return;
  const T = G.teams[t.team];
  const armor = t.def.armor + (t.kind === 'unit' ? T.tech.armor : 0);
  t.hp -= Math.max(1, dmg - armor);
  t.hitT = G.time;
  G.combat = { x: t.x, y: t.y, t: G.time };
  const s = src && !src.dead ? src : null;
  if (G.time - t.helpT > 0.6) {
    t.helpT = G.time;
    if (s) {
      if (t.kind === 'unit' && !t.def.worker && t.order.type === 'idle' && !t.tgt && canAttack(t, s)) { t.tgt = s; t.tgtLeash = 800; }
      forUnitsNear(t.x, t.y, 260, (a) => {
        if (a.team === t.team && !a.dead && !a.def.worker && a.order.type === 'idle' && !a.tgt && canAttack(a, s)) { a.tgt = s; a.tgtLeash = 800; }
      });
    }
    for (const ai of G.ais) if (ai.team === t.team) aiOnDamaged(ai, t, s);
    Hooks.hurt(t, s);
  }
  if (t.hp <= 0) killEnt(t, src);
}

/* ---------- 유닛 공간 해시 ---------- */
const UH = 64, UHW = Math.ceil(WORLD_W / UH), UHH = Math.ceil(WORLD_H / UH);
const uhCells = Array.from({ length: UHW * UHH }, () => []);
function rebuildHash() {
  for (let i = 0; i < uhCells.length; i++) uhCells[i].length = 0;
  for (const u of G.units) if (!u.dead) uhCells[((u.y / UH) | 0) * UHW + ((u.x / UH) | 0)].push(u);
}
function forUnitsNear(x, y, r, fn) {
  const x0 = Math.max(0, ((x - r) / UH) | 0), x1 = Math.min(UHW - 1, ((x + r) / UH) | 0);
  const y0 = Math.max(0, ((y - r) / UH) | 0), y1 = Math.min(UHH - 1, ((y + r) / UH) | 0);
  for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) {
    const c = uhCells[cy * UHW + cx];
    for (let i = 0; i < c.length; i++) fn(c[i]);
  }
}

/* ---------- 전투 계산 ---------- */
function unitSpeed(u) { return u.def.speed * (!u.air && G.teams[u.team].tech.servo ? 1.15 : 1); }
function atkRange(e) {
  let r = e.def.atk.range;
  if ((e.type === 'stinger' || e.type === 'turret') && G.teams[e.team].tech.optics) r += TILE;
  return r;
}
function canAttack(a, t) {
  const k = a.def.atk;
  return !!k && !t.dead && t.kind !== 'ore' && t.team !== a.team && (t.air ? k.air : k.ground);
}
// a 중심에서 t 표면까지의 거리
function gapTo(a, t) {
  if (t.kind === 'unit') return hyp(t.x - a.x, t.y - a.y) - t.r;
  const h = (t.size * TILE) / 2;
  return rectDist(a.x, a.y, t.x - h, t.y - h, t.x + h, t.y + h);
}
function inRange(a, t) { return gapTo(a, t) <= atkRange(a) + (a.kind === 'unit' ? a.r : 0); }
function nearEnt(u, e, pad) {
  const h = (e.size * TILE) / 2;
  return rectDist(u.x, u.y, e.x - h, e.y - h, e.x + h, e.y + h) <= u.r + pad;
}
function acquire(a, range) {
  const k = a.def.atk;
  let best = null, bs = Infinity;
  forUnitsNear(a.x, a.y, range + 30, (t) => {
    if (t.team === a.team || t.dead) return;
    if (t.air ? !k.air : !k.ground) return;
    const d = hyp(t.x - a.x, t.y - a.y) - t.r;
    if (d > range) return;
    const s = d + (t.def.worker ? 400 : 0);
    if (s < bs) { bs = s; best = t; }
  });
  if (k.ground) for (const b of G.blds) {
    if (b.team === a.team || b.dead) continue;
    const d = gapTo(a, b);
    if (d > range) continue;
    const s = d + (b.def.atk && b.built ? 0 : 800);
    if (s < bs) { bs = s; best = b; }
  }
  return best;
}
function fire(a, t) {
  const k = a.def.atk;
  a.cd = k.cd * (0.94 + Math.random() * 0.12); a.flash = 0.09;
  let dmg = k.dmg * (1 + 0.12 * G.teams[a.team].tech.weapons);
  if (t.air && k.airMult) dmg *= k.airMult;
  const ang = Math.atan2(t.y - a.y, t.x - a.x), reach = a.kind === 'unit' ? a.r + 2 : 20;
  const mx = a.x + Math.cos(ang) * reach, my = a.y + Math.sin(ang) * reach;
  const h0 = (a.air ? AIR_H : 0) + (a.def.mh || 10), h1 = (t.air ? AIR_H : 0) + (t.def.h || 16) * 0.5, d0 = Math.max(1, hyp(t.x - mx, t.y - my));
  const base = { x: mx, y: my, tx: t.x, ty: t.y, target: t, src: a, team: a.team, ang, h0, h1, d0, trail: 0 };
  switch (k.kind) {
    case 'melee':
      applyDamage(t, dmg, a);
      addFx('spark', a.x + Math.cos(ang) * (a.r + 4), a.y + Math.sin(ang) * (a.r + 4), 0, { h: h1, team: a.team });
      Hooks.sfx('melee', a.x, a.y); break;
    case 'bullet':
      G.projs.push(Object.assign(base, { kind: 'bullet', speed: 820, dmg }));
      Hooks.sfx('shot', a.x, a.y); break;
    case 'missile':
      G.projs.push(Object.assign(base, { kind: 'missile', speed: 370, dmg }));
      Hooks.sfx('missile', a.x, a.y); break;
    case 'cannon':
      G.projs.push(Object.assign(base, { kind: 'cannon', speed: 640, dmg }));
      Hooks.sfx('cannon', a.x, a.y); break;
    case 'shell':
      G.projs.push(Object.assign(base, { kind: 'shell', speed: 310, dmg, target: null, h1: 0, splash: k.splash, bld: k.bldMult || 1 }));
      Hooks.sfx('shell', a.x, a.y); break;
  }
}
function updateProjs(dt) {
  const ps = G.projs;
  for (let i = ps.length - 1; i >= 0; i--) {
    const p = ps[i];
    if (p.target) { if (p.target.dead) p.target = null; else { p.tx = p.target.x; p.ty = p.target.y; } }
    const dx = p.tx - p.x, dy = p.ty - p.y, d = hyp(dx, dy), step = p.speed * dt;
    if (d > 0.5) p.ang = Math.atan2(dy, dx);
    if (d <= step + 2) { impact(p); ps[i] = ps[ps.length - 1]; ps.pop(); }
    else { p.x += (dx / d) * step; p.y += (dy / d) * step; }
  }
}
function impact(p) {
  if (p.splash) {
    addFx('boom', p.tx, p.ty, p.splash, { h: 0, team: p.team }); addDecal(p.tx, p.ty, p.splash * 0.7);
    Hooks.sfx('boom', p.tx, p.ty); G.shake = Math.max(G.shake, 2.5);
    forUnitsNear(p.tx, p.ty, p.splash + 24, (t) => {
      if (t.team === p.team || t.dead || t.air) return;
      const d = hyp(t.x - p.tx, t.y - p.ty) - t.r;
      if (d <= p.splash) applyDamage(t, p.dmg * (d < p.splash * 0.4 ? 1 : 0.55), p.src);
    });
    for (const b of G.blds) {
      if (b.team === p.team || b.dead) continue;
      const h = (b.size * TILE) / 2;
      if (rectDist(p.tx, p.ty, b.x - h, b.y - h, b.x + h, b.y + h) <= p.splash * 0.6) applyDamage(b, p.dmg * p.bld, p.src);
    }
  } else {
    if (p.target) applyDamage(p.target, p.dmg, p.src);
    if (p.kind === 'bullet') addFx('hit', p.tx, p.ty, 0, { h: p.h1, team: p.team });
    else { addFx('pop', p.tx, p.ty, p.kind === 'cannon' ? 16 : 11, { h: p.h1, team: p.team }); Hooks.sfx('pop', p.tx, p.ty); }
  }
}

/* ---------- 이동 ---------- */
// 반환값: 0 = 이동 중, 1 = 도착, -1 = 갈 수 없음
function stepTo(u, gx, gy, dt, goalEnt, arrive) {
  const dx = gx - u.x, dy = gy - u.y;
  if (!goalEnt && dx * dx + dy * dy <= arrive * arrive) return 1;
  let tx = gx, ty = gy;
  if (!u.air) {
    u.navT -= dt;
    const wd = hyp(u.wpx - u.x, u.wpy - u.y);
    if (u.navT <= 0 || (wd < 5 && !u.wpFinal)) {
      u.navT = 0.2 + (u.id % 7) * 0.012;
      if (computeWaypoint(u, gx, gy, goalEnt) < 0) return -1;
    }
    tx = u.wpx; ty = u.wpy;
  }
  const mx = tx - u.x, my = ty - u.y, md = hyp(mx, my);
  if (md > 0.01) {
    const step = Math.min(md, unitSpeed(u) * dt);
    u.x += (mx / md) * step; u.y += (my / md) * step;
    u.ang = turnToward(u.ang, Math.atan2(my, mx), 12 * dt);
    u.moving = true; u.anim += dt;
  }
  return 0;
}
function computeWaypoint(u, gx, gy, goalEnt) {
  const ci = cellIdx(u.x, u.y);
  if (G.block[ci]) {                       // 막힌 칸 안에 있다(건물이 위에 지어짐): 빈 칸으로 빠져나간다
    const f = nearestFreeCell(ci);
    if (f < 0) return -1;
    u.wpx = cellCX(f); u.wpy = cellCY(f); u.wpFinal = false;
    return 0;
  }
  if (losClear(u, gx, gy, goalEnt)) { u.wpx = gx; u.wpy = gy; u.wpFinal = true; return 0; }
  const cost = (goalEnt ? ffForEnt(goalEnt) : ffForPoint(gx, gy)).cost;
  if (cost[ci] === FF_INF) return -1;
  if (cost[ci] === 0) { u.wpx = gx; u.wpy = gy; u.wpFinal = true; return 0; }
  let cur = ci, best = -1;
  for (let k = 0; k < 10; k++) {
    const n = ffNext(cost, cur);
    if (n < 0) break;
    if (k > 0 && !losClear(u, cellCX(n), cellCY(n), null)) break;
    best = n; cur = n;
    if (cost[n] === 0) break;
  }
  if (best < 0) return -1;
  u.wpx = cellCX(best); u.wpy = cellCY(best); u.wpFinal = false;
  return 0;
}
function isStuck(u, dt) {
  u.stuckT += dt;
  if (u.stuckT < 0.6) return false;
  const moved = hyp(u.x - u.stuckX, u.y - u.stuckY);
  u.stuckT = 0; u.stuckX = u.x; u.stuckY = u.y;
  return moved < unitSpeed(u) * 0.15;
}

/* ---------- 명령 ---------- */
function refund(team, ore, en) { const T = G.teams[team]; T.ore += ore; T.en += en; }
function clearOrderSide(u, o) {
  if (!o) return;
  if (o.type === 'build' && !o.placed) { o.placed = true; refund(u.team, o.ore, o.en); }
  if (o.type === 'gather' && o.node && o.node.busy === u) o.node.busy = null;
}
function startOrder(u, o) {
  u.order = o; u.tgt = null; u.tgtLeash = 0; u.navT = 0; u.wpFinal = true; u.wpx = u.x; u.wpy = u.y;
  u.stuckT = 0; u.stuckX = u.x; u.stuckY = u.y;
  u.noCol = o.type === 'gather';
}
function setOrder(u, o, queued) {
  if (u.dead) return;
  if (queued && u.order.type !== 'idle') { u.queue.push(o); return; }
  if (!queued) { for (const q of u.queue) clearOrderSide(u, q); u.queue.length = 0; }
  clearOrderSide(u, u.order);
  startOrder(u, o);
}
function finishOrder(u) {
  clearOrderSide(u, u.order);
  startOrder(u, u.queue.shift() || { type: 'idle' });
}

function formation(units, x, y) {
  const n = units.length;
  if (n === 1) return [fixPoint(x, y, units[0].air)];
  let maxR = 0; for (const u of units) maxR = Math.max(maxR, u.r);
  const sp = maxR * 2 + 7, cols = Math.ceil(Math.sqrt(n)), rows = Math.ceil(n / cols);
  const slots = [];
  for (let i = 0; i < n; i++) slots.push({ x: x + ((i % cols) - (cols - 1) / 2) * sp, y: y + (((i / cols) | 0) - (rows - 1) / 2) * sp, used: false });
  const order = units.map((u, i) => i).sort((a, b) => hyp(units[a].x - x, units[a].y - y) - hyp(units[b].x - x, units[b].y - y));
  const out = new Array(n);
  for (const i of order) {
    const u = units[i]; let bj = -1, bd = Infinity;
    for (let j = 0; j < n; j++) { if (slots[j].used) continue; const d = hyp(slots[j].x - u.x, slots[j].y - u.y); if (d < bd) { bd = d; bj = j; } }
    slots[bj].used = true;
    out[i] = fixPoint(slots[bj].x, slots[bj].y, u.air);
  }
  return out;
}
function cmdMove(units, x, y, queued) {
  const pts = formation(units, x, y);
  units.forEach((u, i) => setOrder(u, { type: 'move', x: pts[i].x, y: pts[i].y }, queued));
}
function cmdAMove(units, x, y, queued) {
  const pts = formation(units, x, y);
  units.forEach((u, i) => setOrder(u, { type: 'amove', x: pts[i].x, y: pts[i].y }, queued));
}
function cmdAttack(units, t, queued) {
  for (const u of units) {
    if (canAttack(u, t)) setOrder(u, { type: 'attack', target: t }, queued);
    else { const p = fixPoint(t.x, t.y, u.air); setOrder(u, { type: 'move', x: p.x, y: p.y }, queued); }
  }
}
function cmdGather(units, node, queued) {
  for (const u of units) if (u.def.worker) setOrder(u, { type: 'gather', node, st: 'go', t: 0 }, queued);
}
function cmdReturn(u) { setOrder(u, { type: 'gather', node: u.lastNode, st: 'ret', t: 0 }, false); }
function cmdConstruct(units, b, queued) {
  for (const u of units) if (u.def.worker) setOrder(u, { type: 'construct', target: b }, queued);
}
function cmdStop(units) { for (const u of units) setOrder(u, { type: 'idle' }, false); }
function cmdHold(units) { for (const u of units) setOrder(u, { type: 'hold' }, false); }
// 건설 명령. 실패하면 사유 문자열, 성공하면 null
function cmdBuild(u, btype, tx, ty, queued) {
  const d = BUILDINGS[btype], T = G.teams[u.team];
  if (d.req && !T.have[d.req]) return `${iga(BUILDINGS[d.req].name)} 먼저 필요합니다`;
  if (T.ore < d.ore) return '광석이 부족합니다';
  if (T.en < d.en) return '에너지가 부족합니다';
  if (!canPlace(btype, tx, ty, u.team, false)) return '그 위치에는 지을 수 없습니다';
  T.ore -= d.ore; T.en -= d.en;
  setOrder(u, { type: 'build', btype, tx, ty, ore: d.ore, en: d.en, placed: false }, queued);
  return null;
}
function canPlace(type, tx, ty, team, ignoreFog) {
  const d = BUILDINGS[type], s = d.size;
  if (tx < 0 || ty < 0 || tx + s > MAP_W || ty + s > MAP_H) return false;
  if (d.onVent) {
    const vi = G.ventAt[ty * MAP_W + tx]; if (vi < 0) return false;
    const v = G.vents[vi]; if (v.tx !== tx || v.ty !== ty || v.reactor) return false;
  }
  for (let y = ty; y < ty + s; y++) for (let x = tx; x < tx + s; x++) {
    const i = y * MAP_W + x;
    if (G.block[i]) return false;
    if (!d.onVent && G.ventAt[i] >= 0) return false;
    if (!ignoreFog && team === P && G.fogOn && !G.exp[i]) return false;
  }
  return true;
}

/* ---------- 유닛 행동 ---------- */
function attackStep(u, t, dt, chase) {
  if (inRange(u, t)) {
    u.aim = turnToward(u.aim, Math.atan2(t.y - u.y, t.x - u.x), 14 * dt);
    if (!u.def.turret) u.ang = u.aim;
    if (u.cd <= 0) fire(u, t);
  } else if (chase) {
    if (stepTo(u, t.x, t.y, dt, t.kind === 'unit' ? null : t, 0) < 0) { u.tgt = null; return false; }
  }
  return true;
}
// 자동 교전. 목표가 있으면 true
function engage(u, dt, chase) {
  if (!u.def.atk) return false;
  let t = u.tgt;
  const reach = atkRange(u) + u.r, acq = Math.max(reach + 70, 210);
  if (t) {
    if (t.dead || !canAttack(u, t)) t = u.tgt = null;
    else { const g = gapTo(u, t); if (g > (chase ? (u.tgtLeash || acq * 1.7) : reach)) t = u.tgt = null; }
  }
  if (!t) {
    u.scanT -= dt;
    if (u.scanT > 0) return false;
    u.scanT = 0.22 + Math.random() * 0.12;
    t = u.tgt = acquire(u, chase ? acq : reach); u.tgtLeash = 0;
    if (!t) return false;
  }
  return attackStep(u, t, dt, chase);
}

function nearestOre(x, y, range) {
  let best = null, bd = range;
  for (const o of G.ores) { if (o.dead) continue; const d = hyp(o.x - x, o.y - y); if (d < bd) { bd = d; best = o; } }
  return best;
}
function countOresNear(x, y, range) {
  let n = 0; for (const o of G.ores) if (!o.dead && hyp(o.x - x, o.y - y) < range) n++;
  return n;
}
// 코어 주변 광맥 중 일꾼이 가장 적게 붙은 곳
function pickOreFor(b) {
  const users = new Map();
  for (const u of G.units) if (u.team === b.team && !u.dead && u.order.type === 'gather' && u.order.node) users.set(u.order.node, (users.get(u.order.node) || 0) + 1);
  let best = null, bs = Infinity;
  for (const o of G.ores) {
    if (o.dead) continue;
    const d = hyp(o.x - b.x, o.y - b.y);
    if (d > 12 * TILE) continue;
    const s = (users.get(o) || 0) * 1000 + d;
    if (s < bs) { bs = s; best = o; }
  }
  return best || nearestOre(b.x, b.y, 40 * TILE);
}
function findFreeOre(u, n) {
  let best = null, bd = Infinity;
  for (const o of G.ores) {
    if (o.dead || o === n) continue;
    if (o.busy && o.busy !== u && !o.busy.dead && o.busyUntil > G.time) continue;
    if (hyp(o.x - n.x, o.y - n.y) > 7 * TILE) continue;
    const d = hyp(o.x - u.x, o.y - u.y);
    if (d < bd) { bd = d; best = o; }
  }
  return best;
}
function nearestDropoff(u) {
  let best = null, bd = Infinity;
  for (const b of G.blds) {
    if (b.team !== u.team || b.dead || !b.built || !b.def.dropoff) continue;
    const d = hyp(b.x - u.x, b.y - u.y);
    if (d < bd) { bd = d; best = b; }
  }
  return best;
}
function doGather(u, o, dt) {
  if (o.st === 'go') {
    if (u.carry > 0) { o.st = 'ret'; o.base = null; return; }
    let n = o.node;
    if (!n || n.dead) {
      n = o.node = nearestOre(n ? n.x : u.x, n ? n.y : u.y, 14 * TILE);
      if (!n) { finishOrder(u); return; }
    }
    if (nearEnt(u, n, 7)) {
      if (n.busy && n.busy !== u && !n.busy.dead && n.busyUntil > G.time) {
        o.waitT = (o.waitT || 0) - dt;
        if (o.waitT <= 0) { o.waitT = 0.35; const alt = findFreeOre(u, n); if (alt) o.node = alt; }
        return;
      }
      n.busy = u; n.busyUntil = G.time + MINE_TIME + 0.15; o.st = 'mine'; o.t = MINE_TIME; u.lastNode = n;
    } else if (stepTo(u, n.x, n.y, dt, n, 0) < 0) finishOrder(u);
  } else if (o.st === 'mine') {
    const n = o.node;
    if (!n || n.dead) { o.st = 'go'; return; }
    u.ang = turnToward(u.ang, Math.atan2(n.y - u.y, n.x - u.x), 10 * dt);
    o.t -= dt; u.anim += dt;
    if (Math.random() < dt * 5) addFx('mine', lerp(u.x, n.x, 0.7) + (Math.random() - 0.5) * 8, lerp(u.y, n.y, 0.7) + (Math.random() - 0.5) * 8, 0, { h: 9 });
    if (o.t <= 0) {
      const amt = Math.min(CARRY, n.amount);
      n.amount -= amt; u.carry = amt; if (n.busy === u) n.busy = null;
      if (n.amount <= 0) killOre(n);
      o.st = 'ret'; o.base = null;
    }
  } else {
    let b = o.base;
    if (!b || b.dead) b = o.base = nearestDropoff(u);
    if (!b) { finishOrder(u); return; }
    if (nearEnt(u, b, 7)) {
      const T = G.teams[u.team], amt = u.carry * T.incomeMult;
      T.ore += amt; T.stats.mined += amt; u.carry = 0; o.st = 'go';
      if (u.team === P && amt > 0) addFx('txt', u.x, u.y, 0, { text: '+' + Math.round(amt), h: 30 });
    } else if (stepTo(u, b.x, b.y, dt, b, 0) < 0) finishOrder(u);
  }
}
function failBuild(u, o, why) {
  if (!o.placed) { o.placed = true; refund(u.team, o.ore, o.en); }
  if (why) Hooks.note(u.team, why, 'err');
  finishOrder(u);
}
function doBuild(u, o, dt) {
  const s = BUILDINGS[o.btype].size * TILE, x0 = o.tx * TILE, y0 = o.ty * TILE;
  if (rectDist(u.x, u.y, x0, y0, x0 + s, y0 + s) <= u.r + 12) {
    if (!canPlace(o.btype, o.tx, o.ty, u.team, true)) { failBuild(u, o, '건설 위치가 막혀 있어 취소되었습니다'); return; }
    const b = spawnBuilding(o.btype, u.team, o.tx, o.ty, false);
    o.placed = true;
    Hooks.sfx('place', b.x, b.y);
    u.order = { type: 'construct', target: b }; u.navT = 0; u.noCol = false;
    return;
  }
  const r = stepTo(u, x0 + s / 2, y0 + s / 2, dt, null, 0);
  if (r === 0 && u.moving && u.stuckT + dt >= 0.6) o.stuckN = isStuck(u, dt) ? (o.stuckN || 0) + 1 : 0; else if (r === 0) u.stuckT += dt;
  if (r < 0 || o.stuckN >= 4) failBuild(u, o, '건설 위치에 갈 수 없습니다');
}
function doConstruct(u, o, dt) {
  const b = o.target;
  if (!b || b.dead || (b.built && b.hp >= b.maxHp)) { afterWork(u); return; }
  if (nearEnt(u, b, 9)) {
    u.ang = turnToward(u.ang, Math.atan2(b.y - u.y, b.x - u.x), 10 * dt); u.anim += dt;
    if (!b.built) b.buildPower++;
    else b.hp = Math.min(b.maxHp, b.hp + 14 * dt);
    if (Math.random() < dt * 7) {
      const a = Math.atan2(b.y - u.y, b.x - u.x);
      addFx('weld', u.x + Math.cos(a) * (u.r + 5) + (Math.random() - 0.5) * 6, u.y + Math.sin(a) * (u.r + 5) + (Math.random() - 0.5) * 6, 0, { h: 6 + Math.random() * 10 });
    }
  } else if (stepTo(u, b.x, b.y, dt, b, 0) < 0) finishOrder(u);
}
// 건설/수리를 마친 작업봇은 하던 채굴로 돌아간다
function afterWork(u) {
  if (u.queue.length) { finishOrder(u); return; }
  const n = u.lastNode && !u.lastNode.dead ? u.lastNode : (u.lastNode ? nearestOre(u.lastNode.x, u.lastNode.y, 12 * TILE) : null);
  if (n) startOrder(u, { type: 'gather', node: n, st: 'go', t: 0 });
  else finishOrder(u);
}

function updateUnit(u, dt) {
  if (u.cd > 0) u.cd -= dt;
  if (u.flash > 0) u.flash -= dt;
  u.moving = false;
  const o = u.order;
  switch (o.type) {
    case 'idle':
      if (u.def.worker) u.tgt = null; else engage(u, dt, true);
      break;
    case 'hold': engage(u, dt, false); break;
    case 'move': {
      const r = stepTo(u, o.x, o.y, dt, null, 3);
      if (r !== 0 || (isStuck(u, dt) && hyp(o.x - u.x, o.y - u.y) < 120)) finishOrder(u);
      break;
    }
    case 'amove': {
      if (!u.def.worker && engage(u, dt, true)) { u.stuckT = 0; u.stuckX = u.x; u.stuckY = u.y; break; }
      const r = stepTo(u, o.x, o.y, dt, null, 3);
      if (r !== 0 || (isStuck(u, dt) && hyp(o.x - u.x, o.y - u.y) < 120)) finishOrder(u);
      break;
    }
    case 'attack': {
      const t = o.target;
      if (!t || t.dead || !canAttack(u, t)) { finishOrder(u); break; }
      u.tgt = t;
      if (!attackStep(u, t, dt, true)) finishOrder(u);
      break;
    }
    case 'gather': doGather(u, o, dt); break;
    case 'build': doBuild(u, o, dt); break;
    case 'construct': doConstruct(u, o, dt); break;
  }
  if (!u.def.turret) u.aim = u.ang;
  else if (!u.tgt) u.aim = turnToward(u.aim, u.ang, 6 * dt);
}

/* ---------- 충돌 ---------- */
function massOf(u) { return u.r * (u.moving ? 1 : (u.tgt || u.order.type === 'hold') ? 4 : 1.6); }
function resolveCollisions(dt) {
  rebuildHash();
  const us = G.units;
  for (let n = 0; n < us.length; n++) {
    const a = us[n];
    if (a.dead || a.noCol) continue;
    const cx = (a.x / UH) | 0, cy = (a.y / UH) | 0;
    for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
      const X = cx + ox, Y = cy + oy;
      if (X < 0 || Y < 0 || X >= UHW || Y >= UHH) continue;
      const c = uhCells[Y * UHW + X];
      for (let i = 0; i < c.length; i++) {
        const b = c[i];
        if (b.id <= a.id || b.dead || b.noCol || b.air !== a.air) continue;
        let dx = b.x - a.x, dy = b.y - a.y;
        const min = a.r + b.r + (a.air ? 5 : 1), d2 = dx * dx + dy * dy;
        if (d2 >= min * min) continue;
        let d = Math.sqrt(d2);
        if (d < 0.01) { const g = (a.id * 2.399) % TAU; dx = Math.cos(g); dy = Math.sin(g); d = 1; }
        const ov = (min - d) * 0.5, ma = massOf(a), mb = massOf(b), fa = mb / (ma + mb), fb = ma / (ma + mb);
        const nx = dx / d, ny = dy / d;
        a.x -= nx * ov * fa; a.y -= ny * ov * fa; b.x += nx * ov * fb; b.y += ny * ov * fb;
      }
    }
  }
  for (let n = 0; n < us.length; n++) {
    const u = us[n];
    if (u.dead) continue;
    u.x = clamp(u.x, 4, WORLD_W - 4); u.y = clamp(u.y, 4, WORLD_H - 4);
    if (!u.air) tilePush(u, dt);
  }
}
function tilePush(u, dt) {
  const r = u.r > 14 ? 14 : u.r;
  const ci = cellIdx(u.x, u.y);
  if (G.block[ci]) {
    const f = nearestFreeCell(ci);
    if (f >= 0) {
      const fx = cellCX(f) - u.x, fy = cellCY(f) - u.y, d = hyp(fx, fy), st = Math.min(d, 220 * dt);
      if (d > 0.01) { u.x += (fx / d) * st; u.y += (fy / d) * st; }
    }
    return;
  }
  const x0 = ((u.x - r) / TILE) | 0, x1 = ((u.x + r) / TILE) | 0, y0 = ((u.y - r) / TILE) | 0, y1 = ((u.y + r) / TILE) | 0;
  for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) {
    if (cx < 0 || cy < 0 || cx >= MAP_W || cy >= MAP_H || !G.block[cy * MAP_W + cx]) continue;
    const px = clamp(u.x, cx * TILE, (cx + 1) * TILE), py = clamp(u.y, cy * TILE, (cy + 1) * TILE);
    const dx = u.x - px, dy = u.y - py, d2 = dx * dx + dy * dy;
    if (d2 < r * r && d2 > 1e-6) { const d = Math.sqrt(d2); u.x += (dx / d) * (r - d); u.y += (dy / d) * (r - d); }
  }
}

/* ---------- 건물 ---------- */
function spawnCell(b, px, py) {
  let best = -1, bd = Infinity;
  for (const i of ringCells(b)) {
    const dx = cellCX(i) - px, dy = cellCY(i) - py, d = dx * dx + dy * dy;
    if (d < bd) { bd = d; best = i; }
  }
  return best < 0 ? nearestFreeCell(cellIdx(b.x, b.y)) : best;
}
function produce(b, key) {
  const d = UNITS[key], r = b.rally;
  let x = b.x, y = b.y;
  if (!d.air) {
    const c = spawnCell(b, r ? r.x : b.x, r ? r.y : b.y + b.size * TILE);
    if (c >= 0) { x = cellCX(c); y = cellCY(c); }
  }
  const u = spawnUnit(key, b.team, x, y);
  G.teams[b.team].stats.made++;
  if (r && r.ent && !r.ent.dead && r.ent.kind === 'ore' && d.worker) startOrder(u, { type: 'gather', node: r.ent, st: 'go', t: 0 });
  else if (r) {
    const p = fixPoint(r.x + (Math.random() - 0.5) * 70, r.y + (Math.random() - 0.5) * 70, u.air);
    startOrder(u, { type: 'move', x: p.x, y: p.y });
  } else if (d.worker) {
    const n = pickOreFor(b); if (n) startOrder(u, { type: 'gather', node: n, st: 'go', t: 0 });
  } else {
    const dx = x - b.x, dy = y - b.y, dd = hyp(dx, dy) || 1, k = d.air ? 90 : 56;
    const ox = d.air ? Math.cos(u.bob) : dx / dd, oy = d.air ? Math.sin(u.bob) : dy / dd;
    const p = fixPoint(x + ox * k + (Math.random() - 0.5) * 40, y + oy * k + (Math.random() - 0.5) * 40, u.air);
    startOrder(u, { type: 'move', x: p.x, y: p.y });
  }
  Hooks.sfx('ready', b.x, b.y, b.team);
  return u;
}
// 생산 예약. 실패하면 사유 문자열, 성공하면 null
function trainUnit(b, key) {
  const d = UNITS[key], T = G.teams[b.team];
  if (!b.built || b.dead) return '건물이 아직 완성되지 않았습니다';
  if (b.queue.length >= QUEUE_MAX) return '생산 대기열이 가득 찼습니다';
  if (d.req && !T.have[d.req]) return `${iga(BUILDINGS[d.req].name)} 먼저 필요합니다`;
  if (T.ore < d.ore) return '광석이 부족합니다';
  if (T.en < d.en) return '에너지가 부족합니다';
  if (T.supplyUsed + d.supply > T.supplyCap) return T.supplyCap >= MAX_SUPPLY ? '인구 한도에 도달했습니다' : '인구가 부족합니다. 거주 모듈을 더 지으세요';
  T.ore -= d.ore; T.en -= d.en; T.supplyUsed += d.supply;
  b.queue.push({ kind: 'unit', key, t: 0, total: d.time, ore: d.ore, en: d.en });
  return null;
}
function startResearch(b, key) {
  const td = TECHS[key], T = G.teams[b.team], lv = T.tech[key] + 1;
  if (!b.built || b.dead) return '건물이 아직 완성되지 않았습니다';
  if (lv > td.max) return '이미 최고 단계입니다';
  if (T.techQ[key]) return '이미 연구하고 있습니다';
  if (b.queue.length >= QUEUE_MAX) return '연구 대기열이 가득 찼습니다';
  const ore = td.cost[lv - 1][0], en = td.cost[lv - 1][1];
  if (T.ore < ore) return '광석이 부족합니다';
  if (T.en < en) return '에너지가 부족합니다';
  T.ore -= ore; T.en -= en; T.techQ[key] = true;
  b.queue.push({ kind: 'tech', key, level: lv, t: 0, total: td.time[lv - 1], ore, en });
  return null;
}
function cancelItem(b, idx) {
  const it = b.queue[idx]; if (!it) return;
  refund(b.team, it.ore, it.en);
  if (it.kind === 'tech') delete G.teams[b.team].techQ[it.key];
  b.queue.splice(idx, 1);
}
function cancelConstruction(b) {
  if (b.dead || b.built) return;
  refund(b.team, Math.floor(b.def.ore * 0.75), Math.floor(b.def.en * 0.75));
  b.dead = true; G.dirty = true; freeFootprint(b); if (b.vent) b.vent.reactor = null;
  addFx('pop', b.x, b.y, 18, { h: 10, team: b.team });
}
function updateBuilding(b, dt) {
  const T = G.teams[b.team];
  b.anim += dt; if (b.flash > 0) b.flash -= dt;
  if (!b.built) {
    b.working = b.buildPower > 0;
    if (b.working) {
      const rate = ((1 + 0.5 * (b.buildPower - 1)) * dt) / b.def.time;
      b.progress += rate; b.hp = Math.min(b.maxHp, b.hp + rate * b.maxHp * 0.9);
    }
    b.buildPower = 0;
    if (b.progress >= 1) {
      b.progress = 1; b.built = true;
      Hooks.note(b.team, `${b.def.name} 건설 완료`, 'good', b.x, b.y);
      Hooks.sfx('done', b.x, b.y, b.team);
    }
    return;
  }
  b.buildPower = 0;
  if (b.type === 'reactor') {
    b.enT += dt;
    if (b.enT >= ENERGY_PERIOD) { b.enT -= ENERGY_PERIOD; T.en += ENERGY_AMOUNT * T.incomeMult; }
  }
  if (b.queue.length) {
    const it = b.queue[0];
    it.t += dt;
    if (it.t >= it.total) {
      b.queue.shift();
      if (it.kind === 'unit') produce(b, it.key);
      else {
        T.tech[it.key] = it.level; delete T.techQ[it.key];
        Hooks.note(b.team, `${TECHS[it.key].name} ${it.level}단계 연구 완료`, 'good', b.x, b.y);
        Hooks.sfx('research', b.x, b.y, b.team);
      }
    }
  }
  if (b.def.atk) {
    if (b.cd > 0) b.cd -= dt;
    let t = b.tgt;
    if (t && (t.dead || !canAttack(b, t) || !inRange(b, t))) t = b.tgt = null;
    if (!t) {
      b.scanT -= dt;
      if (b.scanT <= 0) { b.scanT = 0.25; t = b.tgt = acquire(b, atkRange(b)); }
    }
    if (t) {
      b.aim = turnToward(b.aim, Math.atan2(t.y - b.y, t.x - b.x), 9 * dt);
      if (b.cd <= 0) fire(b, t);
    }
  }
}

/* ---------- 틱 ---------- */
function recomputeTeams() {
  for (const T of G.teams) { T.supplyUsed = 0; T.supplyCap = 0; T.have = {}; }
  for (const u of G.units) if (!u.dead) G.teams[u.team].supplyUsed += u.def.supply;
  for (const b of G.blds) {
    if (b.dead || !b.built) continue;
    const T = G.teams[b.team];
    T.supplyCap += b.def.supply || 0;
    T.have[b.type] = (T.have[b.type] || 0) + 1;
    for (const it of b.queue) if (it.kind === 'unit') T.supplyUsed += UNITS[it.key].supply;
  }
  for (const T of G.teams) T.supplyCap = Math.min(MAX_SUPPLY, T.supplyCap);
}
function checkVictory() {
  if (G.over) return;
  const alive = [0, 0];
  for (const b of G.blds) if (!b.dead) alive[b.team]++;
  if (alive[P] === 0 || alive[E] === 0) { G.over = true; G.winner = alive[P] === 0 ? E : P; Hooks.over(G.winner); }
}
function simTick(dt) {
  G.time += dt; G.tick++;
  recomputeTeams();
  const us = G.units;
  for (let i = 0; i < us.length; i++) if (!us[i].dead) updateUnit(us[i], dt);
  resolveCollisions(dt);
  const bs = G.blds;
  for (let i = 0; i < bs.length; i++) if (!bs[i].dead) updateBuilding(bs[i], dt);
  updateProjs(dt);
  updateFx(dt);
  for (const ai of G.ais) aiUpdate(ai, dt);
  if (G.fogOn) { G.fogT -= dt; if (G.fogT <= 0) { G.fogT = 0.15; updateFog(); } }
  if (G.dirty) {
    G.units = G.units.filter((e) => !e.dead); G.blds = G.blds.filter((e) => !e.dead); G.ores = G.ores.filter((e) => !e.dead);
    G.dirty = false;
  }
  if (G.tick % 30 === 0) checkVictory();
}

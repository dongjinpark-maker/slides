'use strict';
/* ============ ai.js — 컴퓨터 지휘관 ============ */

const AI_CFG = {
  // army0 + armyRate*분 = 그 시점에 유지하는 최대 병력(인구). 쉬움/보통은 병력을 일부러 덜 뽑는다.
  easy:   { think: 1.8, workers: 10, income: 0.8,  first: 6,  grow: 3, maxWave: 24, minTime: 400, army0: 2,  armyRate: 1.4, expand: [],         tech: 1e9, foundry: 480, air: 1e9, prod: 3, turrets: 1, qlen: 1 },
  normal: { think: 1.0, workers: 20, income: 1.0,  first: 10, grow: 5, maxWave: 44, minTime: 270, army0: 5,  armyRate: 3.0, expand: [460],      tech: 380, foundry: 240, air: 520, prod: 5, turrets: 2, qlen: 1 },
  hard:   { think: 0.6, workers: 30, income: 1.25, first: 12, grow: 8, maxWave: 64, minTime: 230, army0: 99, armyRate: 0,   expand: [300, 620], tech: 260, foundry: 190, air: 400, prod: 8, turrets: 3, qlen: 2 },
  demo:   { think: 0.7, workers: 18, income: 1.6,  first: 8,  grow: 3, maxWave: 30, minTime: 12,  army0: 99, armyRate: 0,   expand: [240],      tech: 60,  foundry: 0,   air: 30,  prod: 6, turrets: 2, qlen: 1 },
};

function makeAI(team, level) {
  const cfg = AI_CFG[level] || AI_CFG.normal;
  G.teams[team].incomeMult = cfg.income;
  return { team, cfg, next: 0.5 + team * 0.31, wave: 0, nextWave: cfg.first, attackers: [], threat: null, home: null, stage: null, sinceTitan: 0 };
}
function aiOnDamaged(ai, t, src) {
  if (!ai.home) return;
  if (t.kind === 'bld' || t.def.worker || hyp(t.x - ai.home.x, t.y - ai.home.y) < 26 * TILE) {
    ai.threat = { x: src ? src.x : t.x, y: src ? src.y : t.y, t: G.time };
  }
}

function aiPend(o, c) {
  if (o.type === 'build' && !o.placed) {
    c.pend[o.btype] = (c.pend[o.btype] || 0) + 1;
    c.pendRects.push({ tx: o.tx, ty: o.ty, s: BUILDINGS[o.btype].size });
  }
}
function aiContext(ai) {
  const team = ai.team;
  const c = {
    ai, team, foe: 1 - team, T: G.teams[team], cfg: ai.cfg,
    workers: [], army: [], cores: [], prod: [], labs: [], unfinished: [], cnt: {}, pend: {}, pendRects: [], foeAir: 0,
  };
  for (const u of G.units) {
    if (u.dead) continue;
    if (u.team !== team) { if (u.air) c.foeAir++; continue; }
    if (u.def.worker) { c.workers.push(u); aiPend(u.order, c); for (const q of u.queue) aiPend(q, c); }
    else c.army.push(u);
  }
  for (const b of G.blds) {
    if (b.dead || b.team !== team) continue;
    c.cnt[b.type] = (c.cnt[b.type] || 0) + 1;
    if (!b.built) { c.unfinished.push(b); continue; }
    if (b.type === 'core') c.cores.push(b); else if (b.def.trains) c.prod.push(b);
    if (b.type === 'lab') c.labs.push(b);
  }
  c.N = (k) => (c.cnt[k] || 0) + (c.pend[k] || 0);
  if (!ai.home) {
    const s = G.sites.find((q) => q.main && q.home === team);
    ai.home = { x: s.x * TILE, y: s.y * TILE };
    const cx = WORLD_W / 2, cy = WORLD_H / 2, d = hyp(cx - ai.home.x, cy - ai.home.y) || 1;
    ai.stage = fixPoint(ai.home.x + ((cx - ai.home.x) / d) * 10 * TILE, ai.home.y + ((cy - ai.home.y) / d) * 10 * TILE, false);
  }
  return c;
}

function aiFreeWorker(workers, x, y) {
  let best = null, bd = Infinity;
  for (const w of workers) {
    const t = w.order.type;
    if (t !== 'idle' && t !== 'gather') continue;
    if (w.queue.length) continue;
    const d = hyp(w.x - x, w.y - y) + (t === 'gather' && w.order.st === 'mine' ? 80 : 0) + (w.carry ? 60 : 0);
    if (d < bd) { bd = d; best = w; }
  }
  return best;
}
function aiVent(c) {
  let best = null, bd = 14 * TILE;
  for (const v of G.vents) {
    if (v.reactor) continue;
    if (c.pendRects.some((p) => p.tx === v.tx && p.ty === v.ty)) continue;
    if (!canPlace('reactor', v.tx, v.ty, c.team, true)) continue;
    for (const core of c.cores) { const d = hyp(v.x - core.x, v.y - core.y); if (d < bd) { bd = d; best = v; } }
  }
  return best;
}
function aiSite(c) {
  let best = null, bd = Infinity;
  for (const s of G.sites) {
    const sx = s.x * TILE, sy = s.y * TILE;
    let taken = false;
    for (const b of G.blds) if (!b.dead && hyp(b.x - sx, b.y - sy) < (b.team === c.team ? 7 : 12) * TILE && (b.type === 'core' || b.team !== c.team)) { taken = true; break; }
    if (taken || c.pendRects.some((p) => p.tx === s.x - 2 && p.ty === s.y - 2)) continue;
    if (!canPlace('core', s.x - 2, s.y - 2, c.team, true)) continue;
    if (countOresNear(sx, sy, 11 * TILE) < 3) continue;
    const d = hyp(sx - c.ai.home.x, sy - c.ai.home.y);
    if (d < bd) { bd = d; best = s; }
  }
  return best;
}
function aiSpotOk(c, type, tx, ty) {
  const s = BUILDINGS[type].size;
  if (!canPlace(type, tx, ty, c.team, true)) return false;
  for (let y = ty - 1; y <= ty + s; y++) for (let x = tx - 1; x <= tx + s; x++) {
    if (!inMap(x, y)) return false;
    const i = y * MAP_W + x;
    if (G.occ[i] || G.ventAt[i] >= 0) return false;
  }
  for (const p of c.pendRects) if (tx < p.tx + p.s + 1 && tx + s + 1 > p.tx && ty < p.ty + p.s + 1 && ty + s + 1 > p.ty) return false;
  // 채굴 동선은 비워 둔다
  const fx = (tx + s / 2) * TILE, fy = (ty + s / 2) * TILE, rad = (s / 2 + 1.7) * TILE;
  for (const core of c.cores) {
    if (hyp(core.x - fx, core.y - fy) > 17 * TILE) continue;
    for (const o of G.ores) if (!o.dead && hyp(o.x - core.x, o.y - core.y) < 11 * TILE && segDist(fx, fy, o.x, o.y, core.x, core.y) < rad) return false;
    for (const v of G.vents) if (hyp(v.x - core.x, v.y - core.y) < 11 * TILE && segDist(fx, fy, v.x, v.y, core.x, core.y) < rad) return false;
  }
  return true;
}
function aiFindSpot(c, type) {
  const s = BUILDINGS[type].size;
  if (type === 'reactor') { const v = aiVent(c); return v ? { tx: v.tx, ty: v.ty } : null; }
  if (type === 'core') { const st = aiSite(c); return st ? { tx: st.x - 2, ty: st.y - 2 } : null; }
  const core = c.cores.length ? c.cores[(Math.random() * c.cores.length) | 0] : null;
  let ax = (core ? core.x : c.ai.home.x) / TILE, ay = (core ? core.y : c.ai.home.y) / TILE, r0 = 4, r1 = 15;
  if (type === 'turret') {
    const dx = MAP_W / 2 - ax, dy = MAP_H / 2 - ay, dd = hyp(dx, dy) || 1;
    ax += (dx / dd) * 6.5; ay += (dy / dd) * 6.5; r0 = 0; r1 = 6;
  }
  for (let r = r0; r <= r1; r++) {
    const cand = [];
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      cand.push(Math.round(ax + dx - s / 2), Math.round(ay + dy - s / 2));
    }
    const n = cand.length / 2, start = (Math.random() * n) | 0;
    for (let k = 0; k < n; k++) {
      const j = ((start + k * 7) % n) * 2;        // 고르게 건너뛰며 검사
      if (aiSpotOk(c, type, cand[j], cand[j + 1])) return { tx: cand[j], ty: cand[j + 1] };
    }
  }
  return null;
}
function aiBuild(c, type) {
  const d = BUILDINGS[type], T = c.T;
  if (T.ore < d.ore || T.en < d.en) return false;
  if (d.req && !T.have[d.req]) return false;
  const spot = aiFindSpot(c, type); if (!spot) return false;
  const w = aiFreeWorker(c.workers, (spot.tx + d.size / 2) * TILE, (spot.ty + d.size / 2) * TILE); if (!w) return false;
  if (cmdBuild(w, type, spot.tx, spot.ty, false)) return false;
  c.pend[type] = (c.pend[type] || 0) + 1;
  c.pendRects.push({ tx: spot.tx, ty: spot.ty, s: d.size });
  return true;
}
// 다음에 지을 건물
function aiPlan(c) {
  const { N, cfg, T } = c, time = G.time, w = c.workers.length;
  const vent = !!aiVent(c);
  const totalProd = N('assembly') + N('foundry') + N('skydock');
  const steps = [
    ['core', N('core') === 0],
    ['assembly', N('assembly') === 0 && w >= 7],
    ['reactor', N('reactor') === 0 && w >= 8 && vent],
    ['assembly', N('assembly') < 2 && time > 150 && cfg.prod >= 4],
    ['foundry', N('foundry') === 0 && (c.cnt.reactor || 0) > 0 && time > cfg.foundry],
    ['reactor', N('reactor') < 2 && time > cfg.foundry - 30 && vent],
    ['turret', N('turret') < cfg.turrets && time > 200],
    ['lab', N('lab') === 0 && time > cfg.tech && N('foundry') > 0],
    ['core', N('core') < 1 + cfg.expand.filter((t) => time > t).length && !!aiSite(c)],
    ['skydock', N('skydock') === 0 && time > cfg.air && N('foundry') > 0],
    ['reactor', N('reactor') < N('core') * 2 && time > cfg.tech && vent],
    ['foundry', N('foundry') === 1 && T.ore > 450 && totalProd < cfg.prod],
    ['assembly', N('assembly') > 0 && totalProd < cfg.prod && T.ore > 500],
    ['turret', N('turret') < cfg.turrets + N('core') - 1 && T.ore > 600],
  ];
  const out = [];
  for (const [k, ok] of steps) if (ok && !(BUILDINGS[k].req && !T.have[BUILDINGS[k].req]) && !out.includes(k)) out.push(k);
  return out;
}
function aiPickUnit(c, b) {
  const air = c.foeAir > 2;
  if (b.type === 'assembly') return Math.random() < (air ? 0.78 : 0.55) ? 'stinger' : 'brawler';
  if (b.type === 'foundry') {
    if (c.T.have.lab && c.ai.sinceTitan >= 3) return 'titan';
    return Math.random() < (air ? 0.72 : 0.5) ? 'javelin' : 'thunder';
  }
  if (b.type === 'skydock') return 'wasp';
  return null;
}
function aiTarget(foe, units) {
  let cx = 0, cy = 0;
  for (const u of units) { cx += u.x; cy += u.y; }
  cx /= units.length; cy /= units.length;
  let best = null, bd = Infinity;
  for (const b of G.blds) { if (b.team !== foe || b.dead) continue; const d = hyp(b.x - cx, b.y - cy); if (d < bd) { bd = d; best = b; } }
  if (best) return best;
  for (const u of G.units) { if (u.team !== foe || u.dead) continue; const d = hyp(u.x - cx, u.y - cy); if (d < bd) { bd = d; best = u; } }
  return best;
}

function aiUpdate(ai, dt) {
  ai.next -= dt;
  if (ai.next > 0 || G.over) return;
  ai.next = ai.cfg.think;
  const c = aiContext(ai), { T, cfg, workers, cores, prod } = c, time = G.time;

  // 1. 짓다 만 건물에 일꾼 붙이기
  for (const b of c.unfinished) {
    if (workers.some((w) => w.order.type === 'construct' && w.order.target === b)) continue;
    const w = aiFreeWorker(workers, b.x, b.y);
    if (w) cmdConstruct([w], b, false);
  }
  // 2. 쉬는 일꾼은 채굴
  for (const w of workers) {
    if (w.order.type !== 'idle') continue;
    let core = null, bd = Infinity;
    for (const k of cores) { if (countOresNear(k.x, k.y, 12 * TILE) === 0) continue; const d = hyp(k.x - w.x, k.y - w.y); if (d < bd) { bd = d; core = k; } }
    const n = core ? pickOreFor(core) : nearestOre(w.x, w.y, 60 * TILE);
    if (n) cmdGather([w], n, false);
  }
  // 3. 일꾼 생산
  let nodes = 0, queuedW = 0;
  for (const k of cores) { nodes += countOresNear(k.x, k.y, 12 * TILE); for (const it of k.queue) if (it.key === 'worker') queuedW++; }
  const wantW = Math.min(cfg.workers, 3 + nodes * 2);
  for (const k of cores) {
    if (workers.length + queuedW >= wantW) break;
    if (k.queue.length === 0 && countOresNear(k.x, k.y, 12 * TILE) > 0 && !trainUnit(k, 'worker')) queuedW++;
  }
  // 4. 인구
  let reserveOre = 0, reserveEn = 0;
  const habSoon = (c.pend.habitat || 0) + c.unfinished.filter((b) => b.type === 'habitat').length;
  const capSoon = Math.min(MAX_SUPPLY, T.supplyCap + habSoon * BUILDINGS.habitat.supply);
  if (capSoon < MAX_SUPPLY && T.supplyUsed >= capSoon - 3 - prod.length && cores.length) {
    if (!aiBuild(c, 'habitat')) reserveOre = BUILDINGS.habitat.ore;
  }
  // 5. 건설 계획
  for (const want of aiPlan(c)) {
    const d = BUILDINGS[want];
    if (T.ore >= d.ore + reserveOre && T.en >= d.en) { if (aiBuild(c, want)) break; }   // 자리가 없으면 다음 계획으로
    else { reserveOre += d.ore; reserveEn += d.en; break; }
  }
  // 6. 연구 (병력보다 먼저 자원을 잡는다)
  if (time > cfg.tech + 40) for (const lab of c.labs) {
    if (lab.queue.length) continue;
    const keys = Object.keys(TECHS).filter((k) => T.tech[k] < TECHS[k].max && !T.techQ[k]).sort((a, b) => T.tech[a] - T.tech[b]);
    if (!keys.length) continue;
    const k = keys[0], cost = TECHS[k].cost[T.tech[k]];
    if (T.ore >= cost[0] + reserveOre && T.en >= cost[1] + reserveEn) startResearch(lab, k);
    else { reserveEn += cost[1]; reserveOre += Math.min(cost[0], 120); }
  }
  // 7. 병력 생산
  let armySup = 0;
  for (const u of c.army) armySup += u.def.supply;
  for (const b of prod) for (const it of b.queue) armySup += UNITS[it.key].supply;
  const armyMax = cfg.army0 + cfg.armyRate * (time / 60);
  for (const b of prod) {
    if (!b.rally && ai.stage) b.rally = { x: ai.stage.x, y: ai.stage.y, ent: null };
    if (b.queue.length >= cfg.qlen || armySup >= armyMax) continue;
    let k = aiPickUnit(c, b);
    if (!k) continue;
    let d = UNITS[k];
    if (T.en < d.en + reserveEn && b.type === 'assembly') { k = 'stinger'; d = UNITS[k]; }
    if (k === 'titan' && (T.en < d.en || T.ore < d.ore)) { reserveEn += d.en; continue; }   // 타이탄 값을 모으는 중
    if (T.ore - d.ore < reserveOre || T.en - d.en < reserveEn) continue;
    if (!trainUnit(b, k)) {
      armySup += d.supply;
      if (b.type === 'foundry') ai.sinceTitan = k === 'titan' ? 0 : ai.sinceTitan + 1;
    }
  }
  // 8. 군대 운용
  ai.attackers = ai.attackers.filter((u) => !u.dead);
  const atk = new Set(ai.attackers);
  const homeArmy = c.army.filter((u) => !atk.has(u));
  const threatened = ai.threat && time - ai.threat.t < 4;
  if (threatened) {
    const th = ai.threat;
    const def = homeArmy.filter((u) => !u.tgt && (u.order.type === 'idle' || u.order.type === 'move' || (u.order.type === 'amove' && hyp(u.order.x - th.x, u.order.y - th.y) > 180)));
    if (def.length) cmdAMove(def, th.x, th.y, false);
  }
  let sup = 0; for (const u of homeArmy) sup += u.def.supply;
  const maxed = T.supplyUsed >= MAX_SUPPLY - 4 && sup >= 12;
  if (homeArmy.length && ((sup >= ai.nextWave && time >= cfg.minTime) || maxed || cores.length === 0)) {
    const tgt = aiTarget(c.foe, homeArmy);
    if (tgt) {
      cmdAMove(homeArmy, tgt.x, tgt.y, false);
      for (const u of homeArmy) ai.attackers.push(u);
      if (sup >= ai.nextWave) { ai.wave++; ai.nextWave = Math.min(cfg.maxWave, cfg.first + cfg.grow * ai.wave); }
    }
  } else if (!threatened) {
    const stray = homeArmy.filter((u) => u.order.type === 'idle' && !u.tgt && hyp(u.x - ai.stage.x, u.y - ai.stage.y) > 9 * TILE);
    if (stray.length) cmdMove(stray, ai.stage.x, ai.stage.y, false);
  }
  const idle = ai.attackers.filter((u) => u.order.type === 'idle' && !u.tgt);
  if (idle.length) { const tgt = aiTarget(c.foe, idle); if (tgt) cmdAMove(idle, tgt.x, tgt.y, false); }
}

/* 타이틀 화면용: 양쪽 모두 발전된 기지에서 시작해 곧바로 교전이 벌어지게 한다 */
function demoSetup() {
  for (const ai of G.ais) {
    const T = G.teams[ai.team];
    T.ore = 900; T.en = 500;
    for (const type of ['reactor', 'reactor', 'habitat', 'habitat', 'habitat', 'assembly', 'assembly', 'foundry', 'lab', 'skydock', 'turret', 'turret']) {
      const c = aiContext(ai);
      const spot = aiFindSpot(c, type);
      if (spot) spawnBuilding(type, ai.team, spot.tx, spot.ty, true);
    }
    const core = G.blds.find((b) => b.team === ai.team && b.type === 'core');
    for (let i = 0; i < 6; i++) {
      const p = fixPoint(core.x + (Math.random() - 0.5) * 260, core.y + (Math.random() - 0.5) * 260, false);
      const u = spawnUnit('worker', ai.team, p.x, p.y);
      const n = pickOreFor(core); if (n) startOrder(u, { type: 'gather', node: n, st: 'go', t: 0 });
    }
    const army = ['stinger', 'stinger', 'stinger', 'stinger', 'brawler', 'brawler', 'brawler', 'javelin', 'javelin', 'thunder', 'wasp', 'wasp'];
    army.forEach((k) => {
      const p = fixPoint(ai.stage.x + (Math.random() - 0.5) * 220, ai.stage.y + (Math.random() - 0.5) * 220, !!UNITS[k].air);
      spawnUnit(k, ai.team, p.x, p.y);
    });
  }
  recomputeTeams();
}

// 부대와 병사: 진형, 맞붙기, 장수에게 덤비기, 방패 줄, 흩어짐
import { clamp, wrap, rng } from '../gfx/m.js';
export const FORM = 0, FIGHT = 1, STAG = 2, FLY = 3, FLEE = 4, OPEN = 5, RING = 6, DOWN = 7, DEAD = 8, CHEER = 9;
const HP = [3, 2, 4, 3], CELL = 2.5, GN = 64, R = Math.random, pick = (a) => a[(R() * a.length) | 0];
const RUN = ['h_run', 's_run', 's_run', 'f_walk'], WALK = ['h_walk', 's_walk', 's_walk', 'f_walk'], ATK = ['h_cut', 's_thr', 's_thr', 's_thr'], STAND = ['h_wall', 's_ready', 's_ready', 'f_idle'];
export class Army {
  constructor(G) {
    this.G = G; const M = (this.M = G.K.men), n = M.max; for (const k of ['st', 'hp', 'tm', 'cd', 'vx', 'vz', 'vy', 'ox', 'oz', 'gd', 'th', 'ang', 'dl']) this[k] = new Float32Array(n); this.un = new Int16Array(n).fill(-1); this.foe = new Int32Array(n).fill(-1); this.hitAt = new Float32Array(n).fill(-1); this.tok = new Uint8Array(n); this.hasFlag = new Array(n).fill(null); this.U = []; this.cell = new Int32Array(GN * GN); this.next = new Int32Array(n); this.near = []; this.tokens = 0; this.lastAtk = 0; this.ring = null; this.dead = []; this.rnd = rng(7); this.kills = 0; this.maxTok = 3; this.gap = .55; this.dmg = 1;
  }
  clear() { this.M.clear(); this.U = []; this.G.flags.L.length = 0; this.hasFlag.fill(null); this.un.fill(-1); this.tok.fill(0); this.tokens = 0; this.ring = null; this.dead = []; }
  // o: {side, x, z, yaw, w 가로, d 세로, types(r,c) → 종류, sx, sz, wall, flag:{cell,tail,big}, mode, line, aggro}
  unit(o) {
    const M = this.M, u = { side: 0, yaw: 0, w: 8, d: 4, sx: 1.05, sz: 1.5, mode: 'hold', v: 0, line: '', aggro: 0, wall: 0, men: [], bearer: -1, alert: 1, loss: 0, id: this.U.length, ...o }; u.tx = u.x; u.tz = u.z; this.U.push(u); const mid = u.flagAt ?? [Math.floor(u.d / 2), Math.floor(u.w / 2)];
    for (let r = 0; r < u.d; r++) for (let c = 0; c < u.w; c++) { const fl = u.flag && r === mid[0] && c === mid[1], t = fl ? 3 : u.types ? u.types(r, c) : r === 0 ? 0 : 1; if (t == null) continue; const i = this.man(u, t, (c - (u.w - 1) / 2) * u.sx + (R() - .5) * .22, -r * u.sz + (R() - .5) * .25); if (i < 0) return u; if (fl) { u.bearer = i; this.hp[i] = u.flag.hp || 3; const big = u.flag.tail; this.hasFlag[i] = this.G.flags.add({ row: i, cell: u.flag.cell, side: u.side, w: big ? 1.5 : 1.15, h: big ? 2.5 : 2.0, top: big ? 4.6 : 3.7, tail: big ? 1 : 0 }); } }
    return u;
  }
  man(u, t, ox, oz) { const M = this.M, c = Math.cos(u.yaw), s = Math.sin(u.yaw), x = u.x + ox * c + oz * s, z = u.z - ox * s + oz * c, i = M.add(t, { x, z, y: this.G.land.at(x, z), side: u.side, yaw: u.yaw, clip: this.standClip(u, t) }); if (i < 0) return i; this.st[i] = FORM; this.hp[i] = HP[t]; this.tm[i] = 0; this.cd[i] = R() * 2; this.vx[i] = this.vz[i] = this.vy[i] = 0; this.ox[i] = ox; this.oz[i] = oz; this.gd[i] = 3; this.th[i] = R() * .3; this.ang[i] = R() * 6.28; this.dl[i] = 0; this.un[i] = u.id; this.foe[i] = -1; this.hitAt[i] = -1; this.tok[i] = 0; this.hasFlag[i] = null; u.men.push(i); return i; }
  standClip(u, t) { return t === 0 ? 'h_wall' : t === 3 ? 'f_idle' : u.alert ? 's_ready' : 's_up'; }
  alive(i) { return this.M.on[i] && this.st[i] < DOWN; }
  kill(u) { for (const i of u.men) this.rm(i); u.men.length = 0; u.mode = 'gone'; }
  rm(i) { if (this.hasFlag[i]) { this.G.flags.del(this.hasFlag[i]); this.hasFlag[i] = null; } if (this.tok[i]) this.free(i); this.M.del(i); this.un[i] = -1; }
  free(i) { if (this.tok[i]) { this.tok[i] = 0; this.tokens--; } }
  // ── 자리 찾기 격자(장수 둘레 160m)
  grid(fx, fz) { const M = this.M; this.gx = fx - GN * CELL / 2; this.gz = fz - GN * CELL / 2; this.cell.fill(-1); this.near.length = 0; for (let i = 0; i < M.n; i++) { if (!M.on[i] || this.st[i] >= DOWN) continue; const a = ((M.x[i] - this.gx) / CELL) | 0, b = ((M.z[i] - this.gz) / CELL) | 0; if (a < 0 || b < 0 || a >= GN || b >= GN || M.x[i] < this.gx || M.z[i] < this.gz) continue; const k = b * GN + a; this.next[i] = this.cell[k]; this.cell[k] = i; const d = (M.x[i] - fx) ** 2 + (M.z[i] - fz) ** 2; if (d < 45 * 45) this.near.push(i); } }
  each(x, z, r, f) { const M = this.M, a0 = Math.max(0, ((x - r - this.gx) / CELL) | 0), a1 = Math.min(GN - 1, ((x + r - this.gx) / CELL) | 0), b0 = Math.max(0, ((z - r - this.gz) / CELL) | 0), b1 = Math.min(GN - 1, ((z + r - this.gz) / CELL) | 0), r2 = r * r; for (let b = b0; b <= b1; b++) for (let a = a0; a <= a1; a++) for (let i = this.cell[b * GN + a]; i >= 0; i = this.next[i]) { const dx = M.x[i] - x, dz = M.z[i] - z, d = dx * dx + dz * dz; if (d < r2 && f(i, Math.sqrt(d), dx, dz) === false) return; } }
  nearest(i, r) { const M = this.M, s = M.side[i]; let b = -1, bd = 1e9; this.each(M.x[i], M.z[i], r, (j, d) => { if (M.side[j] === s || !this.alive(j) || this.un[j] === -2) return; const u = this.U[this.un[j]]; if (u?.safe) return; const q = d + (this.st[j] === FLEE ? 6 : 0) + this.dl[j] * 1.5; if (q < bd) { bd = q; b = j; } }); return b; }
  // ── 한 프레임
  update(dt) {
    const G = this.G, M = this.M, P = G.hero, px = P.p[0], pz = P.p[2], land = G.land, t = G.t; this.grid(px, pz); this.dl.fill(0); for (const i of this.near) if (this.foe[i] >= 0 && this.st[i] === FIGHT) this.dl[this.foe[i]]++;
    for (const u of this.U) this.moveUnit(u, dt);
    for (let i = 0; i < M.n; i++) {
      if (!M.on[i] || this.un[i] === -2) continue; const s = this.st[i], u = this.U[this.un[i]], x0 = M.x[i], z0 = M.z[i], dx = px - x0, dz = pz - z0, D = Math.sqrt(dx * dx + dz * dz); if (this.tm[i] > 0) this.tm[i] -= dt; if (this.cd[i] > 0) this.cd[i] -= dt;
      if (s === DEAD) { if (this.tm[i] <= 0) { M.y[i] -= dt * .28; this.tm[i] -= dt; if (this.tm[i] < -1.6) this.rm(i); } continue; }
      if (s === DOWN || s === FLY) { this.fall(i, dt); continue; }
      if (s === STAG || s === OPEN) { const f = Math.exp(-dt * 5); this.vx[i] *= f; this.vz[i] *= f; this.step(i, dt); if (this.tm[i] <= 0) { this.st[i] = u.mode === 'rout' ? FLEE : FORM; this.cd[i] = .4 + R(); } continue; }
      if (this.hitAt[i] >= 0) { this.hitAt[i] -= dt; if (this.hitAt[i] < 0) { this.hitAt[i] = -1; this.land_(i); } }
      this.th[i] -= dt; const th = this.th[i] <= 0; if (th) this.th[i] = D < 16 ? .10 + R() * .08 : D < 45 ? .22 + R() * .12 : .5 + R() * .4;
      if (s === FLEE) { if (th) this.flee(i, u, D, dx, dz); this.step(i, dt); continue; }
      if (th) this.think(i, u, D, dx, dz, t); this.step(i, dt);
    }
    this.sep(dt, px, pz);
  }
  moveUnit(u, dt) {
    if (u.mode === 'march') { const dx = u.tx - u.x, dz = u.tz - u.z, d = Math.hypot(dx, dz); if (d < .4) { u.mode = u.next || 'hold'; u.v = 0; u.arrive?.(u); } else { u.v = u.sp || 1.35; const k = Math.min(1, u.v * dt / d); u.x += dx * k; u.z += dz * k; u.yaw += wrap(Math.atan2(dx, dz) - u.yaw) * Math.min(1, dt * 1.5); } }
    else if (u.mode === 'clash' && u.loss) { u.lt = (u.lt ?? R() / u.loss) - dt; if (u.lt <= 0) { u.lt = (.5 + R()) / u.loss; const i = pick(u.men); if (i !== undefined && this.alive(i) && this.st[i] === FORM && this.hasFlag[i] == null && this.oz[i] > -u.sz * 1.5) { const a = u.yaw + (R() - .5); this.die(i, -Math.sin(a), -Math.cos(a), 1.5, 1); } } }
  }
  slot(u, i) { const c = Math.cos(u.yaw), s = Math.sin(u.yaw); return [u.x + this.ox[i] * c + this.oz[i] * s, u.z - this.ox[i] * s + this.oz[i] * c]; }
  go(i, tx, tz, v, face = null, near = .18) {              // 목표로 걸음을 옮긴다. face 가 있으면 그쪽을 본다
    const M = this.M, dx = tx - M.x[i], dz = tz - M.z[i], d = Math.hypot(dx, dz), t = M.type[i]; if (d < near) { this.vx[i] *= .4; this.vz[i] *= .4; this.fy = face ?? M.yaw[i]; return 0; } const sp = Math.min(v, d * 2.6 + .3); this.vx[i] += (dx / d * sp - this.vx[i]) * .45; this.vz[i] += (dz / d * sp - this.vz[i]) * .45; this.fy = face != null && sp < 2.4 ? face : Math.atan2(dx, dz); return sp; }
  gait(i, sp, u) { const M = this.M, t = M.type[i]; if (this.busy(i)) return; if (sp < .3) M.play(i, this.standClip(u, t), .22); else if (t === 3) M.play(i, 'f_walk', .22, clamp(sp / 1.5, .7, 2.3)); else if (sp < 2.3) { const f = Math.sin(M.yaw[i]) * this.vx[i] + Math.cos(M.yaw[i]) * this.vz[i]; M.play(i, !u.alert && t !== 0 ? 's_march' : WALK[t], .22, (f < -.2 ? -1 : 1) * clamp(sp / 1.45, .7, 1.6)); } else M.play(i, RUN[t], .2, clamp(sp / 3.6, .75, 1.45)); }
  busy(i) { const M = this.M, c = M.CL[M.ca[i]]; return !c.l && !M.done(i); }
  turn(i, k) { const M = this.M; M.yaw[i] += wrap(this.fy - M.yaw[i]) * k; }
  think(i, u, D, dx, dz, t) {
    const M = this.M, G = this.G, ty = M.type[i], P = G.hero, near = D < 45, fb = this.hasFlag[i] != null;
    if (this.ring && near && this.ringThink(i, u, D)) return;
    if (this.st[i] === CHEER) { if (this.tm[i] <= 0) this.st[i] = FORM; else { this.vx[i] = this.vz[i] = 0; if (ty === 3) M.play(i, 'f_idle', .2); else M.play(i, 's_cheer', .25, .9 + R() * .3); return; } }
    if (this.busy(i) && this.hitAt[i] < 0 && M.CL[M.ca[i]].n !== 'getup') { /* 휘두른 뒤 마무리 */ this.vx[i] *= .5; this.vz[i] *= .5; return; }
    if (this.hitAt[i] >= 0) { const f = this.foe[i]; this.vx[i] *= .5; this.vz[i] *= .5; if (f === -2) { this.fy = Math.atan2(dx, dz); this.turn(i, .25); } else if (f >= 0) { this.fy = Math.atan2(M.x[f] - M.x[i], M.z[f] - M.z[i]); this.turn(i, .3); } return; }
    // 방패 줄: 자리를 지킨다. 장수가 뒤로 돌아 들어오면 줄이 풀린다
    const foePl = u.side !== P.side && P.targetable;
    if (u.wall) { const [sx, sz] = this.slot(u, i), sp = this.go(i, sx, sz, 2.6, u.yaw, .12); if (sp) { this.turn(i, .25); this.gait(i, sp, u); return; } this.fy = u.yaw; if (foePl && D < 7) { const a = wrap(Math.atan2(dx, dz) - u.yaw); this.fy = u.yaw + clamp(a, -.4, .4); if (Math.abs(a) > 1.9 && D < 3.6) { u.flank = (u.flank || 0) + .15; if (u.flank > 1) { u.wall = 0; u.aggro = 14; G.ev('flank', u); } } else if (Math.abs(a) < .9 && D < 2.5 && this.cd[i] <= 0 && ty === 0 && t - this.lastAtk > this.gap * 1.3) { this.lastAtk = t; this.attack(i, -2, t); } } this.turn(i, .3); this.gait(i, 0, u); return; }
    // 장수와 싸우기
    if (foePl && u.aggro && D < u.aggro && P.mode === 'foot') {
      if (fb) { const [sx, sz] = this.slot(u, i); const sp = D < 6 ? this.go(i, M.x[i] - dx / D * 2, M.z[i] - dz / D * 2, 1.4, Math.atan2(dx, dz)) : this.go(i, sx, sz, 1.6, Math.atan2(dx, dz)); this.turn(i, .25); this.gait(i, sp, u); return; }
      this.st[i] = FIGHT; this.foe[i] = -2; const reach = ty === 0 ? 1.75 : 2.35, face = Math.atan2(dx, dz); if (this.tok[i] && this.cd[i] > 3) this.free(i);
      if (!this.tok[i] && this.tokens < this.maxTok && this.cd[i] <= 0 && D < 7.5) { this.tok[i] = 1; this.tokens++; this.tm[i] = 3.5; }
      if (this.tok[i]) { if (D < reach && t - this.lastAtk > this.gap && P.targetable) { this.lastAtk = t; this.attack(i, -2, t); return; } if (this.tm[i] <= 0) { this.free(i); this.cd[i] = 1 + R() * 2; } const sp = this.go(i, P.p[0] - dx / D * (reach - .35), P.p[2] - dz / D * (reach - .35), D > 5 ? 4.6 : 2.6, face, .1); this.turn(i, .35); this.gait(i, sp, u); return; }
      this.ang[i] += (R() - .5) * .35; const rr = 3.7 + (i % 5) * .55 + (ty === 0 ? -.4 : .3), ca = Math.atan2(-dx, -dz) + Math.sin(this.ang[i]) * .28, tx = P.p[0] + Math.sin(ca) * rr, tz = P.p[2] + Math.cos(ca) * rr, sp = this.go(i, tx, tz, D > rr + 3 ? 4.4 : 1.5, face, .45); this.turn(i, .3); this.gait(i, sp, u); return;
    }
    if (this.tok[i]) this.free(i); if (foePl && u.aggro && P.mode === 'horse' && D < 3.4 && this.cd[i] <= 0 && !fb) { this.attack(i, -2, t); return; }
    // 병사끼리 싸우기
    if (near && u.aggro && !fb) {
      let f = this.foe[i]; if (f === -2 || f < 0 || !this.alive(f) || M.side[f] === u.side || R() < .08) f = this.foe[i] = this.nearest(i, 10);
      if (f >= 0) { this.st[i] = FIGHT; const ex = M.x[f] - M.x[i], ez = M.z[f] - M.z[i], ed = Math.hypot(ex, ez) || 1, face = Math.atan2(ex, ez), re = ty === 0 ? 1.55 : 2.0; if (ed < re + .25) { if (this.cd[i] <= 0) { this.attack(i, f, t); return; } this.vx[i] *= .4; this.vz[i] *= .4; this.fy = face; this.turn(i, .35); this.gait(i, 0, u); return; } const sp = this.go(i, M.x[f] - ex / ed * re, M.z[f] - ez / ed * re, ed > 4 ? 4.2 : 1.8, face, .1); this.turn(i, .35); this.gait(i, sp, u); return; }
    }
    this.st[i] = FORM; this.foe[i] = -1; const [sx, sz] = this.slot(u, i), v = u.mode === 'march' ? (u.v || 1.4) * 1.35 : 3.6, sp = this.go(i, sx, sz, v, u.yaw, u.mode === 'march' ? .05 : .22);
    if (u.mode === 'clash' && !sp && this.oz[i] > -u.sz * 1.4 && ty !== 3) { this.fy = u.yaw; this.turn(i, .4); if (this.cd[i] <= 0) { M.play(i, ATK[ty], .15, .85 + R() * .35); this.cd[i] = 1.4 + R() * 2.2; if (D < 120 && R() < .3) G.fx.sparks([M.x[i] + Math.sin(u.yaw), M.y[i] + 1.2, M.z[i] + Math.cos(u.yaw)], [0, 0, 0], 3, 4); } else this.gait(i, 0, u); return; }
    this.turn(i, .35); this.gait(i, u.mode === 'march' ? Math.max(sp, .5) : sp, u);
  }
  ringThink(i, u, D) {                                       // 겨루기: 병사들은 둥글게 물러나 지켜본다
    const M = this.M, r = this.ring, dx = M.x[i] - r.x, dz = M.z[i] - r.z, d = Math.hypot(dx, dz) || 1; if (d > r.r + 9) return false; if (this.tok[i]) this.free(i); this.foe[i] = -1; this.st[i] = FORM; const rr = r.r + .5 + (i % 4) * 1.15, face = Math.atan2(-dx, -dz), mid = d < rr - .4 || d > rr + .8, sp = mid ? this.go(i, r.x + dx / d * rr, r.z + dz / d * rr, d < r.r - 2 ? 3.8 : 1.8, face, .2) : (this.vx[i] *= .4, this.vz[i] *= .4, (this.fy = face), 0); if (d < r.r - 2) this.fy = face; this.turn(i, .3); if (!sp && M.type[i] && M.type[i] < 3 && Math.sin(i * 7.7 + this.G.t * .21) > .75) M.play(i, 's_cheer', .3, 1); else this.gait(i, sp, u); return true; }
  attack(i, f, t) { const M = this.M, ty = M.type[i], sp = (ty === 2 ? 1.12 : 1) * (.92 + R() * .16), c = ATK[ty]; this.foe[i] = f; this.hitAt[i] = .62 / sp; M.play(i, c, .12, sp, 0); this.cd[i] = (f === -2 ? 2.2 : 1.6) + R() * 2.4; this.vx[i] *= .3; this.vz[i] *= .3; if (f === -2) this.G.ev('windup', i); }
  land_(i) {                                                 // 찌르기가 닿는 순간
    const M = this.M, G = this.G, f = this.foe[i], fx = Math.sin(M.yaw[i]), fz = Math.cos(M.yaw[i]); if (this.st[i] >= STAG && this.st[i] !== RING) return; if (f === -2) { const P = G.hero, dx = P.p[0] - M.x[i], dz = P.p[2] - M.z[i], d = Math.hypot(dx, dz) || 1, re = M.type[i] === 0 ? 2.05 : 2.75; this.free(i); if (d < re && (dx * fx + dz * fz) / d > .72) P.hurt((M.type[i] === 2 ? 11 : 8) * this.dmg, [dx / d, dz / d], { man: i }); return; }
    if (f >= 0 && this.alive(f) && M.side[f] !== M.side[i]) { const d = Math.hypot(M.x[f] - M.x[i], M.z[f] - M.z[i]); if (d > 3) return; const p = [(M.x[f] + M.x[i]) / 2, M.y[i] + 1.15, (M.z[f] + M.z[i]) / 2]; if (R() < (M.side[i] === G.hero.side ? .50 : .34)) this.hit(f, 1, fx, fz, 1.2, 'ai'); else { G.fx.sparks(p, [0, .2, 0], 5, 4); if (R() < .5) G.au.play('clang', { p, v: .35 }); } } }
  // ── 맞는 쪽
  // kind: light heavy thrust horse cut ai → 'block' 'hit' 'kill' 'none'
  hit(i, dmg, dx, dz, force = 2, kind = 'light') {
    const M = this.M, G = this.G; if (!this.alive(i)) return 'none'; const u = this.U[this.un[i]], ty = M.type[i], s = this.st[i], fr = dx * Math.sin(M.yaw[i]) + dz * Math.cos(M.yaw[i]);
    if (ty === 0 && fr < -.30 && kind !== 'cut' && s < STAG) { if (u.wall && kind !== 'ai') { M.play(i, 'h_brace', .05, 1, 0); return 'block'; } if (kind === 'heavy' || (kind !== 'horse' && kind !== 'cav' && --this.gd[i] <= 0)) { this.gd[i] = 3; this.stag(i, 'shield_break', 1.25, dx, dz, 2.4, OPEN); return 'break'; } if (kind !== 'horse' && kind !== 'cav') { M.play(i, 'h_brace', .05, 1, 0); this.vx[i] = dx * 1.6; this.vz[i] = dz * 1.6; return 'block'; } }
    this.hp[i] -= dmg * (s === OPEN ? 2 : 1); M.fx[i] = kind === 'ai' || kind === 'cav' ? 0 : 1; if (this.hp[i] <= 0) { this.die(i, dx, dz, force, fr); if (kind !== 'ai' && kind !== 'cav') this.kills++; return 'kill'; }
    if (kind === 'heavy' || kind === 'horse' || kind === 'cav') { this.fly(i, dx, dz, force, 2.6); return 'hit'; } this.stag(i, R() < .5 ? 'hit_a' : 'hit_b', .42, dx, dz, force * .8, STAG); return 'hit';
  }
  stag(i, c, tm, dx, dz, f, st) { const M = this.M; this.free(i); this.hitAt[i] = -1; this.st[i] = st; this.tm[i] = tm; M.play(i, c, .06, c === 'shield_break' ? 1 : 1, 0); this.vx[i] = dx * f; this.vz[i] = dz * f; }
  fly(i, dx, dz, f, up) { const M = this.M; this.free(i); this.hitAt[i] = -1; this.st[i] = FLY; this.vx[i] = dx * f; this.vz[i] = dz * f; this.vy[i] = up; M.yaw[i] = Math.atan2(-dx, -dz); M.play(i, 'knock', .06, 1.05, 0); this.tm[i] = 1.5 + R() * .7; }
  die(i, dx, dz, force = 2, fr = -1) {
    const M = this.M, u = this.U[this.un[i]], G = this.G; this.free(i); this.hitAt[i] = -1; this.st[i] = DOWN; const big = force > 4.5; if (big) { M.yaw[i] = Math.atan2(-dx, -dz) + (R() - .5) * .7; fr = -1; } M.play(i, fr < -.35 ? 'd_back' : fr > .5 ? 'd_front' : 'd_side', .08, big ? .95 : 1 + R() * .15, 0); this.vx[i] = dx * force * (.8 + R() * .4); this.vz[i] = dz * force * (.8 + R() * .4); this.vy[i] = big ? 1.6 + force * .28 * (.7 + R() * .5) : 0; this.tm[i] = 0; const k = u.men.indexOf(i); if (k >= 0) u.men.splice(k, 1); G.lost(M.side[i], 1); u.dn = (u.dn || 0) + 1;
    // 열네 명쯤 잃은 부대는 겁먹고 흩어진다. 큰 깃발의 기수가 있는 부대는 버틴다
    if (u.aggro && !u.safe && !u.flag?.tail && u.side !== G.hero.side && G.hero.mode === 'foot' && u.dn >= Math.min(14, (u.dn + u.men.length) * .5)) { this.routU(u, G.hero.p); this.cheer(G.hero.side, G.hero.p, 45, 2.2); G.ev('broke', u); }
    if (this.hasFlag[i]) { const f = this.hasFlag[i]; f.tail = 0; G.flagDown(u, i); G.after(5.2, () => { G.flags.del(f); if (this.hasFlag[i] === f) this.hasFlag[i] = null; }); }
    if (u.refill && u.mode !== 'rout' && u.mode !== 'gone') { const ox = this.ox[i], oz = this.oz[i], ty = M.type[i]; let b = -1, bz = 1e9; for (const j of u.men) if (Math.abs(this.ox[j] - ox) < u.sx * .6 && this.oz[j] < oz - .5 && M.type[j] === ty && this.oz[j] < bz) { bz = this.oz[j]; b = j; } if (b >= 0) { const t = this.oz[b]; this.oz[b] = oz; G.after(3, () => { if (u.mode === 'clash') { const j = this.man(u, ty, ox, t - 1.5); if (j >= 0) this.oz[j] = t; } }); } }
  }
  fall(i, dt) {
    const M = this.M, G = this.G, gy = G.land.at(M.x[i], M.z[i]); M.x[i] += this.vx[i] * dt; M.z[i] += this.vz[i] * dt; const air = M.y[i] > gy + .02 || this.vy[i] > 0; if (air) { this.vy[i] -= 11 * dt; M.y[i] += this.vy[i] * dt; if (M.y[i] <= gy) { M.y[i] = gy; if (this.vy[i] < -2 && !this.landed) { G.fx.dust([M.x[i], gy, M.z[i]], 3, .5, .5, .9, .26); if (this.near.length < 400) G.au.play('fall', { p: [M.x[i], gy, M.z[i]], v: .5 }); } this.vy[i] = 0; } } else { M.y[i] = gy; const f = Math.exp(-dt * 6); this.vx[i] *= f; this.vz[i] *= f; }
    if (this.st[i] === FLY) { if (this.tm[i] <= 0 && !air) { this.st[i] = OPEN; this.tm[i] = 1.25; M.play(i, 'getup', .15, 1.2, 0); } return; }
    if (M.done(i) && !air) { this.st[i] = DEAD; this.tm[i] = 16 + R() * 8; this.dead.push(i); while (this.dead.length > 130) { const j = this.dead.shift(); if (M.on[j] && this.st[j] === DEAD) this.tm[j] = Math.min(this.tm[j], 0); } }
  }
  step(i, dt) { const M = this.M; M.x[i] += this.vx[i] * dt; M.z[i] += this.vz[i] * dt; M.y[i] = this.G.land.at(M.x[i], M.z[i]); }
  sep(dt, px, pz) {                                          // 서로 겹치지 않게
    const M = this.M, C = this.G.props.col, P = this.G.hero; for (const i of this.near) { const d2 = (M.x[i] - px) ** 2 + (M.z[i] - pz) ** 2, u = this.U[this.un[i]]; if (d2 > 900 || !u || this.st[i] >= FLY && this.st[i] !== FLEE && this.st[i] !== OPEN) continue; const wall = u.wall && this.st[i] === FORM; if (!wall && this.st[i] !== FORM || (this.st[i] === FORM && u.mode !== 'clash' && !wall)) this.each(M.x[i], M.z[i], .78, (j, d, dx, dz) => { if (j === i || this.st[j] >= FLY && this.st[j] !== FLEE) return; const k = (.78 - d) * Math.min(1, dt * 9) * .5 / (d + .01); M.x[i] -= dx * k; M.z[i] -= dz * k; });
      if (d2 < 9 && P.solid) { const d = Math.sqrt(d2) || .01, r = P.rad + .36; if (d < r && !wall) { const k = (r - d) * Math.min(1, dt * 14) / d; M.x[i] += (M.x[i] - px) * k; M.z[i] += (M.z[i] - pz) * k; } }
      if (!wall && this.st[i] !== FORM) for (const c of C) { const dx = M.x[i] - c[0], dz = M.z[i] - c[1]; if (c.length === 3) { const d = Math.hypot(dx, dz); if (d < c[2] + .3) { const k = (c[2] + .3 - d) / (d + .01); M.x[i] += dx * k; M.z[i] += dz * k; } } } }
  }
  // 장수가 휘두른 자리에 있는 적을 고른다
  strike(o) { const M = this.M, L = []; this.each(o.x, o.z, o.r + .4, (i, d, dx, dz) => { if (M.side[i] === o.side || !this.alive(i) || this.st[i] === FLY && o.kind !== 'heavy' || o.done?.has(i)) return; if (d > .7 && Math.abs(wrap(Math.atan2(dx, dz) - o.yaw)) > o.half) return; if (Math.abs(M.y[i] - o.y) > 1.6) return; L.push([d - (this.hasFlag[i] ? .8 : 0), i, dx / (d || 1), dz / (d || 1)]); }); L.sort((a, b) => a[0] - b[0]); return L.slice(0, o.max || 99); }
  rout(line, from) {                                          // 부대가 흩어진다
    for (const u of this.U) if (u.line === line) this.routU(u, from);
  }
  routU(u, from) {
    const M = this.M; { if (u.mode === 'rout' || u.mode === 'gone') return; u.mode = 'rout'; u.wall = 0; u.aggro = 0; for (const i of u.men) { if (!this.alive(i)) continue; const d = Math.hypot(M.x[i] - from[0], M.z[i] - from[2]); this.free(i); this.hitAt[i] = -1; this.foe[i] = -1; if (this.st[i] < STAG || this.st[i] === CHEER) { this.st[i] = FLEE; this.th[i] = d * .022 + R() * .5; this.vx[i] = this.vz[i] = 0; } this.tm[i] = Math.max(this.tm[i], 13 + R() * 6); this.ang[i] = (R() - .5) * 1.5; this.cd[i] = d < 16 && R() < .16 && M.type[i] !== 3 ? 99 : 0; if (this.hasFlag[i] && i !== u.bearer) this.hasFlag[i].tail = 0; } } }
  flee(i, u, D, dx, dz) { const M = this.M; if (this.cd[i] > 50) { this.vx[i] = this.vz[i] = 0; if (!M.is(i, 'd_kneel')) M.play(i, 'd_kneel', .25, 1.4, 0); if (this.tm[i] <= 0 || D > 70) this.rm(i); return; } const a = (this.G.act.flee ?? Math.PI) + this.ang[i] + (D < 9 ? wrap(Math.atan2(-dx, -dz) - (this.G.act.flee ?? Math.PI)) * .5 : 0), v = 4.3 + (i % 7) * .22; this.vx[i] += (Math.sin(a) * v - this.vx[i]) * .4; this.vz[i] += (Math.cos(a) * v - this.vz[i]) * .4; this.fy = Math.atan2(this.vx[i], this.vz[i]); this.turn(i, .5); const t = M.type[i]; if (!this.busy(i)) M.play(i, t === 0 ? 'h_run' : t === 3 ? 'f_walk' : 's_flee', .2, t === 3 ? 2.2 : 1.15 + (i % 5) * .05); if ((this.tm[i] <= 0 && D > 28) || D > 95) { const k = u.men.indexOf(i); if (k >= 0) u.men.splice(k, 1); this.rm(i); } }
  cheer(side, from, r = 60, tm = 3) { const M = this.M; for (const i of this.near) if (M.side[i] === side && this.st[i] <= FIGHT && Math.hypot(M.x[i] - from[0], M.z[i] - from[2]) < r && this.hitAt[i] < 0) { this.st[i] = CHEER; this.tm[i] = tm * (.5 + R() * .7); this.free(i); } }
  // 방패 줄을 연다: 가까운 자리의 방패가 밀려나 틈이 생긴다. tm 초 뒤 살아남은 사람이 돌아온다
  open(p, half, tm, kill = 0) { const M = this.M, L = []; this.each(p[0], p[2], half + 4, (i, d, dx, dz) => { const u = this.U[this.un[i]]; if (M.side[i] === this.G.hero.side || !u.wall) return; const c = Math.cos(u.yaw), s = Math.sin(u.yaw), lx = dx * c - dz * s; if (Math.abs(lx) > half) return; L.push([i, lx, s, c]); }); for (const [i, lx, s, c] of L) { const side = lx >= 0 ? 1 : -1, push = (half - Math.abs(lx)) * .9 + .5; this.free(i); this.hitAt[i] = -1; this.st[i] = OPEN; this.tm[i] = tm * (.9 + R() * .15); M.play(i, M.type[i] === 0 ? 'shield_break' : 'hit_b', .08, .8, 0); this.vx[i] = (side * c * push - s * 1.6) * 4.6; this.vz[i] = (-side * s * push - c * 1.6) * 4.6; this.hp[i] = Math.min(this.hp[i], 1); } return L.length; }
}

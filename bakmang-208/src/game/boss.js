// 적장: 일대일로 겨루는 장수
import { V, clamp, wrap, damp } from '../gfx/m.js';
import { Rig } from '../gfx/rig.js';
const S = Math.sin, C = Math.cos, R = Math.random;
export const FOES = {
  xiahou: { name: '하후은', han: '夏侯恩', side: 1, w: 'w_qing', tip: .95, base: .15, cape: [.35, .03, .03], st: 'sword', hp: 100, dm: 1, v: ['l7', 'l8'] },
  guan: { name: '관평', han: '關平', side: 0, w: 'w_greend', tip: 1.65, base: .85, cape: [.05, .20, .10], st: 'pole', hp: 100, dm: 1, v: ['c7', 'c8'] },
  xuchu: { name: '허저', han: '許褚', side: 1, w: 'w_dao', tip: 1.2, base: .3, cape: [.10, .08, .07], st: 'dao', hp: 150, dm: 1.25, v: ['l12', 'l13'], s: 1.06 },
  fei: { name: '장비', han: '張飛', side: 0, w: 'w_serpent', tip: 1.95, base: .9, cape: [.20, .05, .03], st: 'pole', hp: 150, dm: 1.2, v: ['c12', 'c13'], s: 1.04 },
};
// 동작, 닿는 때, 준비 시간, 이어지는 때, 피해, 거리, 반각, 다가서기, 막을 수 없음
const M = {
  a: { c: 'atk_a', h: .16, w: .50, n: .40, d: 10, r: 2.3, a: 1.0, l: 1.6 }, b: { c: 'atk_b', h: .18, w: .40, n: .50, d: 10, r: 2.3, a: 1.0, l: 1.4 }, c: { c: 'atk_c', h: .62, w: .78, n: 1.25, d: 17, r: 2.6, a: .9, l: 2.2 }, dash: { c: 'atk_dash', h: .32, w: .60, n: .95, d: 14, r: 2.5, a: .7, l: 4.8 }, spin: { c: 'atk_s', h: .42, w: .95, n: 1.2, d: 24, r: 3.0, a: 2.2, l: 2.2, red: 1 }, leap: { c: 'atk_h', h: .60, w: 1.0, n: 1.5, d: 26, r: 3.2, a: 3.2, l: 4.4, red: 1 },
  p1: { c: 'p_a1', h: .28, w: .55, n: .48, d: 11, r: 2.9, a: 1.1, l: 1.6 }, p2: { c: 'p_a2', h: .25, w: .42, n: .48, d: 11, r: 2.9, a: 1.1, l: 1.4 }, p3: { c: 'p_a3', h: .32, w: .55, n: .70, d: 13, r: 3.0, a: 3.2, l: 1.4 }, p4: { c: 'p_a4', h: .32, w: .60, n: .92, d: 15, r: 3.9, a: .32, l: 2.6 }, pr: { c: 'p_a3', h: .32, w: .95, n: .95, d: 24, r: 3.3, a: 3.2, l: 3.0, red: 1 },
};
const SETS = { sword: [['a', 'b'], ['a', 'b', 'c'], ['dash'], ['c'], ['dash', 'a']], dao: [['a', 'b', 'c'], ['c'], ['spin'], ['leap'], ['dash', 'b', 'c']], pole: [['p1', 'p2'], ['p1', 'p2', 'p3'], ['p4'], ['p1', 'p4'], ['pr']] };
export class Boss {
  constructor(G, id, x, z, yaw) {
    const D = (this.D = FOES[id]); this.G = G; this.id = id; this.p = [x, G.land.at(x, z), z]; this.yaw = yaw; this.hp = this.hpM = D.hp; this.po = 0; this.st = 'talk'; this.t = 0; this.q = []; this.rest = 1; this.vx = this.vz = 0; this.solid = true; this.ang = 1; this.guardT = 0; this.pole = D.st === 'pole'; const r = (this.rig = new Rig(G.K, id, { side: D.side, anim: this.pole ? 'p_ready' : 'guard', scale: D.s || 1, cape: { c: D.cape } })); r.two = this.pole ? 1 : 0; r.ground = r.cape.ground = (a, b) => G.land.at(a, b); r.attach(D.w); r.p = this.p.slice(); r.yaw = yaw; this.tr = G.fx.trail({ life: .15, f: () => [r.tip(D.base), r.tip(D.tip)] });
  }
  get active() { return this.st !== 'talk' && this.st !== 'dead'; }
  dispose() { this.rig.dispose(); this.tr.on = false; this.tr.h = []; }
  stand() { this.rig.play(this.pole ? 'p_ready' : 'guard', { fade: .25 }); }
  begin() { this.st = 'move'; this.rest = .9; }
  update(dt) {
    const G = this.G, P = G.hero, r = this.rig, dx = P.p[0] - this.p[0], dz = P.p[2] - this.p[2], d = Math.hypot(dx, dz) || 1, face = Math.atan2(dx, dz); this.t += dt; let tx = 0, tz = 0, k = 9; this.po = Math.max(0, this.po - dt * 3.5); r.look = this.st === 'dead' ? null : V.add(P.p, [0, 1.5, 0]);
    if (this.st === 'move') {
      this.rest -= dt; this.yaw += wrap(face - this.yaw) * Math.min(1, dt * 7); const f = [dx / d, dz / d]; if (R() < dt * .5) this.ang *= -1; const want = this.rest > 0 ? 3.7 : 2.5; if (d > want + 2.5) { tx = f[0] * 5; tz = f[1] * 5; } else { const e = clamp((d - want) * 1.6, -1.7, 2.6); tx = f[0] * e + f[1] * this.ang * 1.15; tz = f[1] * e - f[0] * this.ang * 1.15; }
      const v = Math.hypot(this.vx, this.vz), b = this.vx * f[0] + this.vz * f[1]; if (this.guardT > 0) { this.guardT -= dt; r.play('p_guard', { fade: .1 }); } else if (v > 3.4) r.play(this.pole ? 'p_run' : 'run', { fade: .2 }); else if (v > .4) r.play(this.pole ? 'p_walk' : 'walk_c', { fade: .25, speed: (b < -.4 ? -1 : 1) * clamp(v / 1.4, .6, 1.8) }); else this.stand();
      if (this.rest <= 0 && P.hp > 0 && !P.lock && d < (this.D.st === 'pole' ? 4.6 : 4.2) + (R() < .02 ? 2 : 0)) { const T = SETS[this.D.st], low = this.hp < this.hpM * .5; let i; do i = (R() * T.length) | 0; while (i === this.li || (M[T[i][0]].red && !low && R() < .6)); this.li = i; this.q = T[i].slice(); this.go(); }
    } else if (this.st === 'atk') {
      const a = this.a; a.t += dt; if (a.t < a.w * .86) this.yaw += wrap(face - this.yaw) * Math.min(1, dt * (a.red ? 5 : 8)); const A = r.act; if (A) A.sp = a.t < a.w ? a.h / a.w : 1.05; if (a.t > a.w - .20 && a.t < a.w + .06) { const v = a.l / .26 * clamp((d - 1.2) / 1.2); tx = S(this.yaw) * v; tz = C(this.yaw) * v; k = 20; } this.tr.on = a.t > a.w - .12 && a.t < a.w + .20; if (!a.sw && a.t > a.w - .14) { a.sw = 1; G.au.play('whoosh', { p: this.p, v: 1, ref: 5 }); }
      if (!a.done && a.t >= a.w) { a.done = 1; if (a.c === 'atk_h') { G.fx.dust(this.p, 16, .8, .7, 2.6, .4); G.cam.shake(.4); G.au.play('smash', { p: this.p, v: 1, ref: 6 }); } if (d < a.r && Math.abs(wrap(face - this.yaw)) < a.a) { if (a.red && P.guard && P.inv <= 0) P.guard = false; P.hurt(a.d * this.D.dm * G.army.dmg, [dx / d, dz / d], { boss: this, red: a.red }); } } if (a.t > a.w + (a.n - a.h)) { if (this.q.length && this.st === 'atk') this.go(); else if (this.st === 'atk') { this.st = 'move'; this.rest = 1.0 + R() * .9; this.tr.on = false; r.stop(.25); } }
    } else if (this.st === 'stag') { this.sT -= dt; this.tr.on = false; if (this.sT <= 0) { this.st = 'move'; this.rest = .5; r.stop(.3); } }
    this.vx = damp(this.vx, tx, k, dt); this.vz = damp(this.vz, tz, k, dt); if (this.st !== 'talk' && this.st !== 'dead') { this.p[0] += this.vx * dt; this.p[2] += this.vz * dt; const o = G.army.ring; if (o) { const ex = this.p[0] - o.x, ez = this.p[2] - o.z, e = Math.hypot(ex, ez); if (e > o.r - .6) { this.p[0] = o.x + ex / e * (o.r - .6); this.p[2] = o.z + ez / e * (o.r - .6); } } this.p[1] = G.land.at(this.p[0], this.p[2]); } r.p = this.p.slice(); r.yaw = this.yaw; r.update(dt); if (this.st !== 'talk') G.push(1, this.p, .8);
  }
  go() { const m = M[this.q.shift()], G = this.G, k = G.hard; this.st = 'atk'; this.guardT = 0; this.a = { ...m, w: m.w * k, t: 0 }; this.rig.action(m.c, { fade: .10, out: .25, speed: m.h / (m.w * k) }); if (m.red) { const p = this.rig.tip(this.D.tip); G.fx.sparks(p, [0, .4, 0], 10, 3, [9, .7, .3]); G.au.play('parry', { v: .7, rate: 1.55 }); G.ui.danger(); this.rig.u.uHI.value.z = 1.4; } }
  hit(A, dir) {
    const G = this.G, r = this.rig; if (!this.active) return; const f = [S(this.yaw), C(this.yaw)], fr = dir[0] * f[0] + dir[1] * f[1], p = V.add(this.p, [-dir[0] * .3, 1.25, -dir[1] * .3]), hv = A.k !== 'light';
    if (A.k !== 'cut' && this.st === 'move' && fr < -.2 && (this.guardT > 0 || R() < (this.rest > .55 ? .12 : .5))) { this.guardT = .7; r.play('p_guard', { fade: .05 }); G.fx.sparks(p, [-dir[0], .4, -dir[1]], 16, 6); G.au.play('clang', { p, v: 1 }); this.vx = dir[0] * 2.4; this.vz = dir[1] * 2.4; this.po += hv ? 26 : 5; if (this.po > 100) return this.stun(2.3); if (R() < .35) this.rest = Math.min(this.rest, .15); G.stop(.03); return; }
    const m = this.st === 'stag' ? 1.7 : 1; this.hp -= A.d * 3.5 * m * (A.pw || 1); this.po += hv ? 24 : 7; r.u.uHI.value.z = 1; G.fx.dust(p, 2, .3, .3, .7, .22); G.fx.sparks(p, [dir[0] * .5, .4, dir[1] * .5], 12, 6); G.fx.chips(p, [dir[0], 0, dir[1]], 6, 4); G.au.play('hit', { p, v: 1 }); this.vx = dir[0] * (hv ? 4.4 : 1.8); this.vz = dir[1] * (hv ? 4.4 : 1.8); G.stop(hv ? .09 : .05); G.cam.shake(hv ? .24 : .12); if (this.hp <= 0) return this.lose(dir); if (this.po > 100 && this.st !== 'stag') return this.stun(2.4); if (this.st !== 'atk' || hv) r.flinch(hv ? 1.5 : 1); if (this.st === 'move' && R() < .4) this.rest = Math.min(this.rest, .3);
  }
  parried() { this.po += 38; this.q = []; if (this.po > 100) this.stun(2.6); else { this.st = 'stag'; this.sT = 1.0; this.tr.on = false; this.rig.action('hit_b', { fade: .05, out: .25, speed: .7 }); this.vx = -S(this.yaw) * 3; this.vz = -C(this.yaw) * 3; } }
  stun(t) { this.st = 'stag'; this.sT = t; this.po = 0; this.q = []; this.tr.on = false; this.rig.action('shield_break', { fade: .06, out: .3, speed: .55, hold: true }); this.G.au.play('break', { p: this.p, v: 1 }); this.G.slow(.3, .35); this.G.ui.toast('자세가 무너졌습니다!', 1.3); }
  lose(dir) { this.hp = 0; this.st = 'dead'; this.solid = false; this.tr.on = false; this.vx = this.vz = 0; this.rig.two = 0; this.rig.look = null; this.rig.action('d_kneel', { fade: .12, hold: true, speed: .9 }); const G = this.G; G.slow(.16, 1.1); G.au.play('gong', { v: 1 }); G.cam.shake(.4); G.fx.dust(this.p, 10, .6, .6, 1.8, .3); void dir; G.ev('bossDown', this); }
}

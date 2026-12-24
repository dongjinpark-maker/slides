// 카메라: 어깨 뒤, 1인칭, 연출
import * as THREE from 'three';
import { V, clamp, wrap, damp, mix, sst } from '../gfx/m.js';
const S = Math.sin, C = Math.cos;
export class Cam {
  constructor(G) { this.G = G; this.yaw = Math.PI; this.pitch = -.08; this.fov = 60; this.sh = 0; this.kk = 0; this.fp = false; this.cine = null; this.d = 3.4; this.pv = null; this.sens = 1; this.idle = 0; this.o = [0, 0, 0]; }
  shake(k) { this.sh = Math.min(.6, this.sh + k); } kick(f) { this.kk = f; }
  // 연출: keys [[초, 위치, 보는 곳, 화각], ...]
  play(keys, o = {}) { this.cine = { k: keys, t: 0, end: keys[keys.length - 1][0], ...o }; } stop(blend = .8) { if (this.cine) { this.bl = { t: 0, d: blend, p: this.lp, l: this.ll, f: this.lf }; this.cine = null; } }
  update(dt, rdt) {
    const G = this.G, E = G.E, I = G.I, P = G.hero, c = E.cam; let p, l, fov; if (I.mx || I.my) this.idle = 0; else this.idle += rdt;
    if (!this.cine || this.cine.free) { this.yaw = wrap(this.yaw - I.mx * .0021 * this.sens); this.pitch = clamp(this.pitch - I.my * .0019 * this.sens, -.85, .55); }
    if (this.cine) { const Z = this.cine, K = Z.k; Z.t += Z.real ? rdt : dt; let i = 0; while (i < K.length - 2 && Z.t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1] || a, u = b === a ? 1 : clamp((Z.t - a[0]) / (b[0] - a[0])), w = Z.lin ? u : u * u * (3 - 2 * u), g = (v) => (typeof v === 'function' ? v() : v); p = V.lerp(g(a[1]), g(b[1]), w); l = V.lerp(g(a[2]), g(b[2]), w); fov = mix(a[3] || 50, b[3] || a[3] || 50, w); const q = Z.fill && Z.t > Z.fill[0] ? V.norm(V.sub(l, p)) : null; E.fill = q ? [p[0] - q[2] * .9, p[1] + .7, p[2] + q[0] * .9, Z.fill[1]] : null; if (Z.t >= Z.end && !Z.hold) { this.stop(Z.blend ?? .8); Z.done?.(); } }
    if (!p) {
      E.fill = null;
      const h = P.mode === 'horse', b = G.boss?.active ? G.boss : null; if (h && this.idle > .6) { this.yaw += wrap(P.yaw - this.yaw) * Math.min(1, rdt * 2.4); this.pitch = damp(this.pitch, -.10, 1.2, rdt); } if (b && !P.lock && this.idle > .15) { const a = Math.atan2(b.p[0] - P.p[0], b.p[2] - P.p[2]); this.yaw += wrap(a - this.yaw) * Math.min(1, rdt * 3.0); this.pitch = damp(this.pitch, -.12, 2, rdt); }
      const f = [S(this.yaw) * C(this.pitch), S(this.pitch), C(this.yaw) * C(this.pitch)], r = [-C(this.yaw), 0, S(this.yaw)], T = h ? V.add(P.p, [0, 2.45, 0]) : V.add(P.p, [0, 1.58, 0]); this.pv = this.pv && V.len(V.sub(T, this.pv)) < 6 ? [damp(this.pv[0], T[0], h ? 14 : 16, dt), damp(this.pv[1], T[1], 9, dt), damp(this.pv[2], T[2], h ? 14 : 16, dt)] : T;
      if (this.fp && P.hp > 0) { const hd = P.rig.bone('Head'), t = V.sub(V.add(hd, [S(P.yaw) * .06, .10, C(P.yaw) * .06]), P.p); this.hd = this.hd ? V.lerp(this.hd, t, 1 - Math.exp(-rdt * 9)) : t; p = V.add(P.p, this.hd); l = V.add(p, f); fov = h ? 72 : 70; }
      else { const D = damp(this.d, h ? 5.6 : b ? 4.3 : P.chg ? 2.9 : 3.5, 4, rdt), sd = (this.sd = damp(this.sd ?? .8, h ? .95 : b ? 1.25 : .80, 3, rdt)); this.d = D; let k = 1; const q = (k) => V.add(V.add(this.pv, V.mul(r, sd)), V.mul(f, -D * k)); p = q(1); const gy = G.land.at(p[0], p[2]) + .38; if (p[1] < gy) p[1] = gy; for (const c of G.props.col) { if (c.length !== 3 || c[2] < 1.2) continue; for (let n = 0; n < 6 && Math.hypot(p[0] - c[0], p[2] - c[1]) < c[2] + .3 && k > .3; n++) { k -= .14; p = q(k); } } l = V.add(V.add(this.pv, V.mul(r, sd)), V.mul(f, 8)); fov = h ? mix(58, 71, clamp((P.h?.v || 0) / 13)) : P.chg ? 54 : P.cut ? 62 : 60; }
      fov += this.kk; this.kk *= Math.exp(-rdt * 3);
    }
    if (this.bl) { const b = this.bl; b.t += rdt; const w = sst(0, 1, b.t / b.d); if (w >= 1) this.bl = null; else { p = V.lerp(b.p, p, w); const u0 = V.norm(V.sub(b.l, b.p)), u1 = V.norm(V.sub(l, p)); l = V.add(p, V.norm(V.lerp(u0, u1, w))); fov = mix(b.f, fov, w); } }
    this.lp = p; this.ll = l; this.lf = fov; if (this.sh > .001) { const t = E.t * 1 + performance.now() * .001, a = this.sh * .16; p = V.add(p, [S(t * 71) * a, S(t * 83 + 2) * a, S(t * 67 + 4) * a]); l = V.add(l, [S(t * 59) * a * 2, S(t * 77) * a * 2, 0]); this.sh *= Math.exp(-rdt * 7); }
    this.fov = damp(this.fov, fov, this.cine ? 60 : 7, rdt); c.position.set(...p); c.fov = this.fov; c.updateProjectionMatrix(); c.lookAt(...l); c.updateMatrixWorld(); E.gy = G.land.at(p[0], p[2]); const d = V.norm(V.sub(l, p)); G.au.listen(p, d); P?.rig.hide?.(this.fp && !this.cine);
  }
  project(p) { const v = new THREE.Vector3(...p).project(this.G.E.cam); return [v.x * .5 + .5, .5 - v.y * .5, v.z]; }
}

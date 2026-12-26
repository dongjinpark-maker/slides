// 부딪힘과 바닥 높이. 게임 좌표 (x, y=북) 대신 three 좌표 (x, z=-y) 를 받는다
const LV = { 0: .17, 1: .19, 12: .17, 15: .17, 6: 0, 11: -.24, 13: .12, 14: .10, 16: .02, 18: 0, 40: .12, 255: .02 }, S = 8;
export class Phys {
  constructor(W, G, J) {
    this.W = W; this.g = new Map(); this.B = W.J.col.map(([x, y, w, d, rz, a, b]) => { const r = rz * Math.PI / 180; return { x, z: -y, hw: w / 2, hd: d / 2, c: Math.cos(r), s: Math.sin(r), a, b }; }); for (const b of this.B) this.put(b, Math.abs(b.hw * b.c) + Math.abs(b.hd * b.s), Math.abs(b.hw * b.s) + Math.abs(b.hd * b.c), 0);
    this.T = []; for (let i = 0; i < G.n; i++) { const k = G.R[i * 4]; if (k > 13) continue; const s = G.P[i * 4 + 3], n = G.J.sp[k].n, t = { x: G.P[i * 4], z: G.P[i * 4 + 2], r: n === 'dang' ? .75 * s : /bam|bamb/.test(n) ? .05 : .15 * s, a: G.P[i * 4 + 1], b: G.P[i * 4 + 1] + 4 * s }; this.T.push(t); this.put(t, t.r, t.r, 1); } this.bd = J.bound.map(([x, y]) => [x, -y]); this.dyn = [];
  }
  put(o, ex, ez, k) { for (let i = Math.floor((o.x - ex - .5) / S); i <= Math.floor((o.x + ex + .5) / S); i++) for (let j = Math.floor((o.z - ez - .5) / S); j <= Math.floor((o.z + ez + .5) / S); j++) { const q = i * 4096 + j; let c = this.g.get(q); if (!c) this.g.set(q, c = [[], []]); c[k].push(o); } }
  cell(x, z) { return this.g.get(Math.floor(x / S) * 4096 + Math.floor(z / S)); }
  ground(x, z) { const k = this.W.kind(x, z), l = LV[k]; return this.W.h(x, z) + (l === undefined ? .12 : l); }
  loc(b, x, z) { const dx = x - b.x, dy = -(z - b.z); return [dx * b.c + dy * b.s, -dx * b.s + dy * b.c]; }
  // 발밑 높이: 땅과, 올라설 수 있는 높이 이하의 윗면 가운데 가장 높은 것
  floor(x, z, y, step = .48, r = .16) { let h = this.ground(x, z); const c = this.cell(x, z); if (c) for (const b of c[0]) { if (b.b > y + step || b.b <= h) continue; const [u, v] = this.loc(b, x, z); if (Math.abs(u) < b.hw + r && Math.abs(v) < b.hd + r) h = b.b; } return h; }
  push(p, r, hgt = 1.7, step = .48) {
    let hit = false; for (let n = 0; n < 3; n++) { const c = this.cell(p[0], p[2]); let any = false; const solve = (b, a0, b0) => { if (b0 <= p[1] + step || a0 >= p[1] + hgt) return; const [u, v] = this.loc(b, p[0], p[2]); const cu = Math.max(-b.hw, Math.min(b.hw, u)), cv = Math.max(-b.hd, Math.min(b.hd, v)); let dx = u - cu, dy = v - cv; const d = Math.hypot(dx, dy); let mx, my; if (d > 1e-6) { if (d >= r) return; mx = dx / d * (r - d); my = dy / d * (r - d); } else { const eu = b.hw - Math.abs(u), ev = b.hd - Math.abs(v); if (eu < ev) { mx = (u < 0 ? -1 : 1) * (eu + r); my = 0; } else { mx = 0; my = (v < 0 ? -1 : 1) * (ev + r); } } p[0] += mx * b.c - my * b.s; p[2] -= mx * b.s + my * b.c; any = true; };
      if (c) { for (const b of c[0]) solve(b, b.a, b.b); for (const t of c[1]) { if (t.b < p[1] || t.a > p[1] + hgt) continue; const dx = p[0] - t.x, dz = p[2] - t.z, d = Math.hypot(dx, dz), m = t.r + r; if (d < m) { const k = d > 1e-5 ? (m - d) / d : 1; p[0] += dx * k; p[2] += dz * k; any = true; } } } for (const b of this.dyn) solve(b, b.a, b.b); if (!any) break; hit = true; } return hit;
  }
  ceil(x, z, y) { let h = 1e9; const c = this.cell(x, z); if (c) for (const b of c[0]) { if (b.a < y || b.a >= h) continue; const [u, v] = this.loc(b, x, z); if (Math.abs(u) < b.hw && Math.abs(v) < b.hd) h = b.a; } return h; }
  inside(x, z) { const P = this.bd; let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
  // 단지 바깥으로 나가면 경계선 위로 되돌린다
  clamp(p) { if (this.inside(p[0], p[2])) return false; const P = this.bd; let bd = 1e9, bx = 0, bz = 0; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const ax = P[j][0], az = P[j][1], dx = P[i][0] - ax, dz = P[i][1] - az, t = Math.max(0, Math.min(1, ((p[0] - ax) * dx + (p[2] - az) * dz) / (dx * dx + dz * dz))), x = ax + dx * t, z = az + dz * t, d = Math.hypot(p[0] - x, p[2] - z); if (d < bd) { bd = d; bx = x; bz = z; } } p[0] = bx; p[2] = bz; return true; }
  // 카메라: 상자에 막히는 거리
  ray(o, d, max) { for (let t = .3; t < max; t += .14) { const x = o[0] + d[0] * t, y = o[1] + d[1] * t, z = o[2] + d[2] * t; if (y < this.ground(x, z) + .22) return Math.max(.25, t - .14); const c = this.cell(x, z); if (c) for (const b of c[0]) { if (y < b.a - .15 || y > b.b + .15 || b.b - b.a < .25 && b.hw < .4) continue; const [u, v] = this.loc(b, x, z); if (Math.abs(u) < b.hw + .18 && Math.abs(v) < b.hd + .18) return Math.max(.25, t - .2); } } return max; }
}

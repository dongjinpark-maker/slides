import * as THREE from 'three';
import { Engine } from './gfx/engine.js'; import { Land } from './gfx/land.js'; import { loadEnv, Props, Flags, Fires } from './gfx/props.js'; import { loadKit } from './gfx/kit.js'; import { Rig } from './gfx/rig.js'; import { Fx } from './gfx/fx.js'; import { Q, V } from './gfx/m.js';
const q = new URLSearchParams(location.search), W = +q.get('w') || 1600, H = +q.get('h') || 900;
window.__ready = (async () => {
  const E = (window.E = new Engine(document.getElementById('cv'), './', q.get('q') || 'high')); E.size(W, H); const land = new Land(), [env, K] = await Promise.all([loadEnv(E), loadKit(E)]); land.build(E, env); const props = new Props(E, env, land), flags = new Flags(E, K, env, K.men), fires = new Fires(E), fx = new Fx(E, K, land); Object.assign(window, { THREE, Q, V, land, K, props, flags, fires, fx, Rig, men: K.men, horses: K.horses });
  window.view = (p, l, f = 50) => { E.cam.position.set(...p); E.cam.fov = f; E.cam.updateProjectionMatrix(); E.cam.lookAt(...l); };
  window.step = (n = 1, dt = 1 / 60) => { for (let i = 0; i < n; i++) { K.men.tick(dt); K.horses.tick(dt); for (const r of K.rigs) r.update(dt); fx.tick(dt); E.t += dt; } };
  window.shot = async (name) => { E.render(0); const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(E.cv, 0, 0, W, H); await post({ scene: name, png: c.toDataURL('image/jpeg', .9) }); };
})();
// 동작 펼쳐 보기: sheet(이름, 인물 만드는 함수, 동작 목록, 칸 수, 보는 방향)
window.sheet = async (name, mk, clips, n = 7, az = 2.2, o = {}) => {
  const cw = o.cw || 230, ch = o.ch || 260, c = document.createElement('canvas'); c.width = cw * n; c.height = ch * clips.length; const g = c.getContext('2d'), a = await mk(); g.font = '14px sans-serif';
  for (let j = 0; j < clips.length; j++) { const L = a.len(clips[j]); for (let i = 0; i < n; i++) { const t = L * i / (n - 1) * .999; a.pose(clips[j], t); const p = a.p, d = o.d || 4.2; view([p[0] + Math.sin(az) * d, p[1] + (o.h ?? 1.5), p[2] + Math.cos(az) * d], [p[0], p[1] + (o.t ?? 1.0), p[2]], o.f || 42); E.cam.aspect = cw / ch; E.cam.updateProjectionMatrix(); E.render(0); g.drawImage(E.cv, 0, 0, E.rw, E.rh, i * cw, j * ch, cw, ch); g.fillStyle = '#fff'; g.fillText(clips[j] + ' ' + t.toFixed(2), i * cw + 4, j * ch + 14); } } E.cam.aspect = W / H; await post({ scene: name, png: c.toDataURL('image/jpeg', .88) });
};
window.hero = (n, w, two = 1, o = {}) => async () => { const r = new Rig(K, n, { anim: 'p_stand', cape: { c: [.62, .60, .56] }, ...o }); r.two = two; r.ground = (x, z) => land.at(x, z); r.p = [0, land.at(0, 0), 0]; if (w) r.attach(w); return { p: r.p, r, len: (c) => K.clips[c].len, pose: (c, t) => { r.base = []; r.act = null; r.play(c, { fade: 0, t }); for (let k = 0; k < 14; k++) { r.base[0].t = t; r.update(1 / 60); E.t += 1 / 60; } r.base[0].t = t; r.update(0); } }; };

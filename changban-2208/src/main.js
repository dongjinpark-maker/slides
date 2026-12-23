// 시작점
import { Engine } from './gfx/engine.js';
import { loadCity, prefetch } from './gfx/world.js';
import { loadChars } from './gfx/chars.js';
import { Audio } from './game/audio.js';
import { Input } from './game/input.js';
import { Game } from './game/game.js';
import { warm } from './game/warm.js';
import LINES from './data/lines.json';
const $ = (s) => document.querySelector(s), P = new URLSearchParams(location.search), cv = $('#cv'), base = './';
const bar = (k, t) => { $('#load .bar i').style.transform = `scaleX(${k})`; if (t) $('#lt').textContent = t; }, fail = (t) => { const l = $('#load'); l.hidden = false; l.classList.remove('off'); $('#lt').textContent = '실행하지 못했습니다'; $('#ln').textContent = t; };
let G = null; addEventListener('error', (e) => { if (!G) fail(e.message); console.error(e.error || e.message); });
const breathe = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); });
const TL = (window.__tl = []), mark = (n) => TL.push([n, Math.round(performance.now())]);
async function boot() {
  const t = document.createElement('canvas').getContext('webgl2'); if (!t) return fail('이 브라우저에서는 WebGL2를 쓸 수 없습니다. 최신 Chrome, Edge, Firefox에서 그래픽 가속을 켜고 다시 열어 주세요.'); t.getExtension('WEBGL_lose_context')?.loseContext(); if (matchMedia('(pointer:coarse)').matches && !matchMedia('(any-pointer:fine)').matches && !P.has('force')) return fail('키보드와 마우스가 있는 컴퓨터에서 열어 주세요.');
  const fonts = Promise.all(['400 20px Head', '500 20px Body', '400 20px Num', '700 20px SealK'].map((f) => document.fonts.load(f, '장판 2208 封趙').catch(() => {}))); const TOT = 47e6; let got = 0; const on = (n) => { got += n; bar(Math.min(.86, got / TOT * .86), `도시와 인물을 내려받는 중 · ${(got / 1048576).toFixed(0)} MB`); };
  const E = new Engine(cv), au = new Audio(), size = () => E.resize(innerWidth * Math.min(devicePixelRatio, 1.5) | 0, innerHeight * Math.min(devicePixelRatio, 1.5) | 0); E.setQ(P.get('q') || 'high'); size(); for (const f of ['chars.json', 'chars.bin', 'anim.json', 'anim.bin', 'tex/char_a.ktx2', 'tex/char_n.ktx2']) prefetch(base + 'assets/' + f, on); const snd = au.preload(base).catch((e) => console.warn(e)); const [C] = await Promise.all([loadCity(E.gl, base, on), fonts]); mark('도시 받음'); bar(.88, '도시를 세우는 중'); await breathe(); E.build(C); mark('도시 세움'); E.precompile(); const K = await loadChars(E, C, base, on); mark('인물'); await breathe(); bar(.9, '반사를 계산하는 중'); for (const k of E.probes()) { bar(.9 + k * .07); await breathe(); } mark('반사'); await snd; mark('소리'); bar(.98, '준비하는 중'); await breathe();
  const I = new Input(cv); G = new Game(E, C, K, au, I); window.__G = G; G.lineOf = (id) => LINES[id]; addEventListener('resize', size);
  const gpu = (() => { const g = E.gl.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); return x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : ''; })(), weak = /intel|uhd|iris|mali|adreno|swiftshader|llvmpipe|basic render/i.test(gpu) && !/arc/i.test(gpu); let lad = 0; const LAD = weak ? [['low', 1.12], ['low', 1], ['low', .86], ['low', .74]] : [['high', 1], ['high', .86], ['mid', 1], ['mid', .86], ['low', 1], ['low', .82]]; const setL = () => { const [q, d] = LAD[lad]; E.dyn = d; E.setQ(q); }; G.onQ = (q) => { if (P.has('q')) { E.setQ(P.get('q')); return; } if (q === 'auto') setL(); else { E.dyn = 1; E.setQ(q); } }; G.onQ(G.opt.q); I.onUnlock = () => { if (G.mode === 'play' && !G.choosing) G.pause(); }; cv.addEventListener('click', () => { if (G.mode === 'play' && !G.choosing) I.lock(); }); document.addEventListener('visibilitychange', () => { if (document.hidden && G.mode === 'play') G.pause(); });
  // 첫 그림을 두 번 그려 셰이더를 모두 준비한다
  mark('게임 만듦'); await E.precompile(); mark('셰이더');
  await warm(G, (k) => bar(.985 + k * .015)); mark('첫 그림'); bar(1, '준비했습니다'); const fts = []; let last = performance.now(), acc = 0, n = 0, slow = 0, ft = 0; G.toTitle();
  const loop = (t) => { requestAnimationFrame(loop); if (G.hold) return; let dt = Math.max(0, (t - last) / 1000); last = t; if (dt > .25) dt = .25; const r = dt; dt = Math.min(dt, .05); I.poll(dt); G.mxS = (G.mxS || 0) * .5 + I.mx * .5; G.myS = (G.myS || 0) * .5 + I.my * .5; const s = dt > .034 ? 2 : 1; for (let i = 0; i < s; i++) { G.step(dt / s); if (i === 0) { I.hit = {}; I.up = {}; I.mx = I.my = 0; I.wheel = 0; } } G.frame(dt); I.end(); acc += r; n++; fts.push(r); if (acc > 1.5) { fts.sort((a, b) => a - b); ft = acc / n; const md = fts[fts.length >> 1]; fts.length = 0; if (G.opt.fpsOn) $('#fps').textContent = `${Math.round(1 / ft)} fps · ${E.rw}×${E.rh} · ${E.qn}`; if (G.opt.q === 'auto' && !P.has('q') && G.mode === 'play' && !document.hidden) { slow = md > .0205 && G.stat.t > 5 ? slow + 1 : 0;   // 한 번의 멈칫이 아니라 보통 때의 속도로 판정한다
  if (slow >= 3 && lad < LAD.length - 1) { lad++; slow = 0; setL(); } } acc = n = 0; } }; requestAnimationFrame(loop);
  // 소리는 사용자가 한 번 누른 뒤에만 낼 수 있다
  const start = $('#ln'); start.innerHTML = '<button class="b" id="go">들어가기</button><br>소리가 나옵니다. 헤드폰을 쓰면 적의 방향을 듣기 쉽습니다.'; $('#go').onclick = async () => { $('#go').disabled = true; $('#load').classList.add('off'); setTimeout(() => ($('#load').hidden = true), 900); try { await au.start(base); } catch (e) { console.warn('소리를 켜지 못함', e); } }; $('#go').focus(); mark('끝'); window.__booted = true;
}
boot().catch((e) => { console.error(e); fail(e.message || String(e)); });

'use strict';
/* ============ audio.js — Web Audio로 합성하는 효과음 (외부 파일 없음) ============ */

const SND = { ctx: null, on: true, master: null, noise: null, last: {} };

function sndInit() {
  if (SND.ctx) { if (SND.ctx.state === 'suspended') SND.ctx.resume().catch(() => {}); return; }
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const c = (SND.ctx = new AC());
    SND.master = c.createGain(); SND.master.gain.value = 0.5;
    const comp = c.createDynamicsCompressor();
    SND.master.connect(comp); comp.connect(c.destination);
    const n = c.sampleRate, buf = c.createBuffer(1, n, n), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    SND.noise = buf;
  } catch (e) { SND.ctx = null; }
}
function tone(type, f0, f1, dur, vol, delay) {
  const c = SND.ctx, t = c.currentTime + (delay || 0);
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(SND.master); o.start(t); o.stop(t + dur + 0.03);
}
function noise(dur, vol, type, f0, f1, delay) {
  const c = SND.ctx, t = c.currentTime + (delay || 0);
  const s = c.createBufferSource(); s.buffer = SND.noise; s.loop = true;
  const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  const g = c.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(SND.master); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.03);
}
// [최소 간격(초), 재생 함수(v = 음량 배율)]
const SFX = {
  shot:    [0.05, (v) => { noise(0.06, 0.16 * v, 'bandpass', 2200, 900); tone('square', 820, 260, 0.05, 0.05 * v); }],
  melee:   [0.07, (v) => { noise(0.05, 0.12 * v, 'highpass', 1800, 1800); tone('square', 210, 95, 0.07, 0.07 * v); }],
  missile: [0.09, (v) => { noise(0.28, 0.1 * v, 'bandpass', 500, 2400); }],
  cannon:  [0.08, (v) => { noise(0.14, 0.22 * v, 'lowpass', 1400, 300); tone('sine', 170, 55, 0.16, 0.22 * v); }],
  shell:   [0.1,  (v) => { noise(0.2, 0.2 * v, 'lowpass', 900, 200); tone('sine', 120, 45, 0.22, 0.28 * v); }],
  pop:     [0.06, (v) => { noise(0.18, 0.2 * v, 'lowpass', 1500, 250); }],
  boom:    [0.08, (v) => { noise(0.45, 0.34 * v, 'lowpass', 1000, 90); tone('sine', 95, 34, 0.4, 0.3 * v); }],
  bigboom: [0.15, (v) => { noise(0.9, 0.42 * v, 'lowpass', 900, 60); tone('sine', 80, 26, 0.8, 0.4 * v); noise(0.3, 0.2 * v, 'bandpass', 1800, 400, 0.12); }],
  place:   [0.1,  (v) => { tone('sine', 300, 190, 0.11, 0.14 * v); noise(0.07, 0.08 * v, 'lowpass', 700, 300); }],
  ready:   [0.2,  (v) => { tone('triangle', 740, 740, 0.07, 0.09 * v); tone('triangle', 990, 990, 0.09, 0.08 * v, 0.07); }],
  done:    [0.3,  (v) => { tone('triangle', 520, 520, 0.09, 0.1 * v); tone('triangle', 780, 780, 0.09, 0.1 * v, 0.09); tone('triangle', 1040, 1040, 0.14, 0.09 * v, 0.18); }],
  research:[0.3,  (v) => { [520, 660, 780, 1040].forEach((f, i) => tone('sine', f, f, 0.12, 0.09 * v, i * 0.08)); }],
  select:  [0.04, (v) => { tone('sine', 660, 880, 0.05, 0.05 * v); }],
  order:   [0.06, (v) => { tone('triangle', 500, 640, 0.07, 0.06 * v); }],
  click:   [0.03, (v) => { tone('square', 440, 440, 0.03, 0.03 * v); }],
  error:   [0.15, (v) => { tone('square', 170, 150, 0.13, 0.06 * v); }],
  alert:   [1.0,  (v) => { [0, 0.16, 0.32].forEach((d) => tone('square', 880, 880, 0.09, 0.07 * v, d)); }],
  win:     [1.0,  (v) => { [523, 659, 784, 1047, 1319].forEach((f, i) => tone('triangle', f, f, 0.3, 0.12 * v, i * 0.13)); }],
  lose:    [1.0,  (v) => { [392, 330, 262, 196].forEach((f, i) => tone('sawtooth', f, f * 0.97, 0.4, 0.07 * v, i * 0.2)); }],
};
function play(name, vol) {
  if (!SND.ctx || !SND.on || vol <= 0.02) return;
  const d = SFX[name]; if (!d) return;
  const now = SND.ctx.currentTime;
  if (now - (SND.last[name] || -9) < d[0]) return;
  SND.last[name] = now;
  try { d[1](vol); } catch (e) { /* 오디오 실패는 무시 */ }
}
// 월드 좌표에서 나는 소리: 화면 밖이면 거리에 따라 줄어든다
function sfx(name, x, y, team) {
  if (UI.screen !== 'game' || !SND.ctx || !SND.on) return;
  if (team !== undefined) { if (team === P) play(name, 1); return; }
  if (G.fogOn && !G.vis[cellIdx(clamp(x, 0, WORLD_W - 1), clamp(y, 0, WORLD_H - 1))]) return;
  // 화면에 보이는 범위(카메라 거리의 절반쯤) 안이면 제 크기, 멀어질수록 작게. 멀리서 내려다볼수록 전체가 조금 작아진다
  const d = Math.max(0, hyp(x - cam.x, y - cam.y) - cam.dist * 0.5);
  play(name, (1 - d / 560) * clamp(1.3 - cam.dist / 2400, 0.6, 1));
}
function uiSfx(name) { if (UI.screen === 'game') play(name, 1); }

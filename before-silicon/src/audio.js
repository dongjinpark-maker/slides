'use strict';
/* audio.js — 효과음만. 배경음은 없다. 파일 없이 WebAudio로 만든다: 타자 소리, 장면이 바뀔 때의 짧은 바람 소리, 통과/실패 신호. M 으로 끈다. */
const Sound = (() => {
  let ac = null, master = null, wet = null, noiseBuf = null, lastKey = 0;
  const S = { muted: false };
  function start() {
    if (ac) return;
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ac.createGain(); master.gain.value = S.muted ? 0 : 0.5;
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4;
    master.connect(comp); comp.connect(ac.destination);
    // 아주 짧은 잔향 하나(소리가 마른 느낌만 덜어 준다)
    wet = ac.createGain(); wet.gain.value = 0.16;
    const d = ac.createDelay(0.5); d.delayTime.value = 0.11;
    const fb = ac.createGain(); fb.gain.value = 0.22;
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
    wet.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(master);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const ch = noiseBuf.getChannelData(0); for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
  }
  function env(g, t, a, d, peak) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  function tone(f, dur, peak, type = 'sine', when = 0, sendWet = 0.4) {
    if (!ac) return;
    const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f; env(g, t, 0.005, dur, peak);
    o.connect(g); g.connect(master); if (sendWet) { const w = ac.createGain(); w.gain.value = sendWet; g.connect(w); w.connect(wet); }
    o.start(t); o.stop(t + dur + 0.1);
  }
  function noise(dur, peak, f0, f1, q = 1, when = 0) {
    if (!ac) return;
    const t = ac.currentTime + when, s = ac.createBufferSource(), g = ac.createGain(), bp = ac.createBiquadFilter();
    s.buffer = noiseBuf; s.loop = true; bp.type = 'bandpass'; bp.Q.value = q;
    bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + dur * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(bp); bp.connect(g); g.connect(master);
    s.start(t); s.stop(t + dur + 0.05);
  }
  return {
    get muted() { return S.muted; },
    start,
    mute(v) { S.muted = v; if (master) master.gain.setTargetAtTime(v ? 0 : 0.5, ac.currentTime, 0.05); },
    key() { if (!ac) return; const n = ac.currentTime; if (n - lastKey < 0.03) return; lastKey = n; noise(0.03, 0.03, 2600 + Math.random() * 1600, 1700, 2); },
    beat() { tone(660, 0.09, 0.03, 'sine', 0, 0.5); },
    scene() { noise(0.45, 0.04, 700, 3000, 0.8); },                       // 장면 전환: 짧고 밝은 바람 소리
    char() { tone(880 + Math.random() * 40, 0.07, 0.04, 'square', 0, 0.2); },
    step() { tone(1320, 0.03, 0.012, 'sine', 0, 0.1); },
    pass() { tone(659.25, 0.16, 0.06, 'triangle'); tone(987.77, 0.3, 0.06, 'triangle', 0.09); },
    fail() { tone(329.63, 0.16, 0.06, 'triangle'); tone(246.94, 0.3, 0.06, 'triangle', 0.11); },   // 내려가는 두 음
    freeze() { noise(0.35, 0.06, 2600, 500, 1.4); tone(523.25, 0.25, 0.04, 'sine'); },
    rise() { [0, 4, 7, 12, 16].forEach((s, i) => tone(293.66 * Math.pow(2, s / 12), 0.7, 0.05, 'triangle', i * 0.1, 0.6)); },
    land() { tone(196, 0.35, 0.07, 'sine'); noise(0.3, 0.04, 1200, 300, 0.9); },
  };
})();

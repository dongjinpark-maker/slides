// Sound, generated in the browser (no files).
// Continuous instruments follow the scene: a counter that clicks once per event, a drone whose chord changes with
// the act, a pulse whose tempo follows the tension, sparse notes from the scene's scale, and an endlessly rising tone.
// One-shot cues mark what happens on screen.
(function () {
  'use strict';
  var A = window.AU = { ctx: null, on: true, rate: 0, hum: 0, shep: 0 };
  var master, wet, noise, clicks = [], humG, humLP, sub, V = [], shG, shO = [], shPhase = 0, pad = null, nextClick = 0, nextBeat = 0, nextNote = 0, timer = null;
  var KEY = { root: 73.42, chord: [1, 1.4983, 2], bpm: 0, pl: 0, motif: 0, scale: [1, 1.189, 1.335, 1.498, 1.782, 2], clock: 0 };

  A.init = function (muted) {
    if (A.ctx) return;
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    var ctx = A.ctx = new AC(); A.on = !muted;
    master = ctx.createGain(); master.gain.value = A.on ? .55 : 0;
    var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; master.connect(comp); comp.connect(ctx.destination);
    // room
    var len = Math.floor(ctx.sampleRate * 2.8), buf = ctx.createBuffer(2, len, ctx.sampleRate), ch, i, d;
    for (ch = 0; ch < 2; ch++) { d = buf.getChannelData(ch); for (i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8); }
    var conv = ctx.createConvolver(); conv.buffer = buf; wet = ctx.createGain(); wet.gain.value = .5; wet.connect(conv); conv.connect(master);
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); d = noise.getChannelData(0); for (i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // counter clicks: a few variants of a 5 ms tick
    for (var v = 0; v < 4; v++) {
      var n = Math.floor(ctx.sampleRate * .006), b = ctx.createBuffer(1, n, ctx.sampleRate), x = b.getChannelData(0), f = 1900 + v * 420;
      for (i = 0; i < n; i++) { var t = i / ctx.sampleRate, e = Math.exp(-t * 900); x[i] = (Math.sin(6.2831853 * f * t) * .6 + (Math.random() * 2 - 1) * .5) * e; }
      clicks.push(b);
    }
    // drone: five voices tuned to the scene's chord, each breathing at its own slow rate, plus a sub an octave below
    humG = ctx.createGain(); humG.gain.value = 0; humLP = ctx.createBiquadFilter(); humLP.type = 'lowpass'; humLP.frequency.value = 160; humLP.Q.value = .8; humLP.connect(humG); out(humG, .85, .5);
    for (i = 0; i < 5; i++) {
      var vg = ctx.createGain(); vg.gain.value = 0; vg.connect(humLP); var os = [];
      [['sawtooth', -6], ['triangle', 5]].forEach(function (w) { var o = ctx.createOscillator(); o.type = w[0]; o.detune.value = w[1]; o.frequency.value = 73.42; o.connect(vg); o.start(); os.push(o); });
      V.push({ g: vg, o: os, rate: .05 + i * .037, ph: i * 1.7 });
    }
    sub = ctx.createOscillator(); sub.type = 'sine'; sub.frequency.value = 36.7; var sg0 = ctx.createGain(); sg0.gain.value = .8; sub.connect(sg0); sg0.connect(humLP); sub.start();
    // endless rise: octave-spaced partials that fade in at the bottom and out at the top
    shG = ctx.createGain(); shG.gain.value = 0; out(shG, .7, .6);
    for (i = 0; i < 6; i++) { var so = ctx.createOscillator(), sg = ctx.createGain(); so.type = 'sine'; sg.gain.value = 0; so.connect(sg); sg.connect(shG); so.start(); shO.push({ o: so, g: sg }); }
    nextClick = nextBeat = ctx.currentTime + .1; nextNote = ctx.currentTime + 2;
    timer = setInterval(pump, 40);
  };
  function out(node, dry, w) { var g = A.ctx.createGain(); g.gain.value = dry; node.connect(g); g.connect(master); var x = A.ctx.createGain(); x.gain.value = w; node.connect(x); x.connect(wet); }

  function click(when, gain) {
    var ctx = A.ctx, s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = clicks[(Math.random() * clicks.length) | 0]; s.playbackRate.value = .85 + Math.random() * .4;
    g.gain.value = gain;
    if (ctx.createStereoPanner) { var p = ctx.createStereoPanner(); p.pan.value = Math.random() * 1.4 - .7; s.connect(g); g.connect(p); p.connect(master); } else { s.connect(g); g.connect(master); }
    s.start(when);
  }
  function pump() {
    var ctx = A.ctx, now = ctx.currentTime, horizon = now + .12, r = A.rate;
    // counter: a Poisson stream at the current rate
    if (r <= .01) nextClick = Math.max(nextClick, now + .05);
    else {
      if (nextClick < now) nextClick = now + Math.random() / r;
      var g = .16 / Math.sqrt(Math.max(1, r / 14)), guard = 0;
      while (nextClick < horizon && guard++ < 40) { click(nextClick, g * (.6 + Math.random() * .6)); nextClick += -Math.log(1 - Math.random() * .9999) / r; }
    }
    // drone
    var lvl = A.hum, k = KEY;
    humG.gain.setTargetAtTime(lvl * .15, now, .25);
    humLP.frequency.setTargetAtTime(150 + lvl * lvl * 1100 + 140 * Math.sin(now * .13) * lvl, now, .3);
    sub.frequency.setTargetAtTime(k.root / 2, now, 1.2);
    for (var v = 0; v < V.length; v++) { var ratio = k.chord[v] || 0, vo = V[v], breath = .55 + .45 * Math.sin(now * vo.rate * 6.2831853 + vo.ph);
      vo.g.gain.setTargetAtTime(ratio ? (v ? .34 : .5) * breath : 0, now, .4);
      if (ratio) { vo.o[0].frequency.setTargetAtTime(k.root * ratio, now, 1.2); vo.o[1].frequency.setTargetAtTime(k.root * ratio, now, 1.2); } }
    // pulse: a heartbeat whose tempo belongs to the scene (or a clock tick once a second)
    var gate = Math.min(1, lvl * 3);
    if (k.clock) { if (nextBeat < now) nextBeat = Math.ceil(now); while (nextBeat < horizon) { click(nextBeat, .22); nextBeat += 1; } }
    else if (k.bpm > 0 && gate > .02) {
      var beat = 60 / k.bpm; if (nextBeat < now) nextBeat = now + .02;
      while (nextBeat < horizon) { thump(nextBeat, .30 * k.pl * gate, 62); thump(nextBeat + beat * .3, .17 * k.pl * gate, 52); nextBeat += beat; }
    } else nextBeat = now;
    // sparse notes from the scene's scale
    if (k.motif > 0 && gate > .02) {
      if (now >= nextNote) { var sc = k.scale, f = k.root * 4 * sc[(Math.random() * sc.length) | 0] * (Math.random() < .3 ? 2 : 1);
        pluck(f, .034 * gate, 0); if (Math.random() < .45) pluck(f * (Math.random() < .5 ? 1.4983 : .75), .02 * gate, .32 + Math.random() * .2);
        nextNote = now + (1.6 + Math.random() * 3.6) / k.motif; }
    } else nextNote = now + 1.5;
    // endless rise
    shG.gain.setTargetAtTime(A.shep * .045 * (.75 + .25 * Math.sin(now * 1.9)), now, .3);
    shPhase = (shPhase + .04 * (.03 + A.shep * .22)) % 1;
    for (var i = 0; i < 6; i++) { var pos = (i + shPhase) % 6, amp = Math.pow(Math.sin(Math.PI * pos / 6), 2); shO[i].o.frequency.setTargetAtTime(48 * Math.pow(2, pos), now, .02); shO[i].g.gain.setTargetAtTime(amp * .5, now, .03); }
  }
  function thump(when, vol, f) { var ctx = A.ctx, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f, when); o.frequency.exponentialRampToValueAtTime(f * .6, when + .16);
    g.gain.setValueAtTime(.0001, when); g.gain.linearRampToValueAtTime(vol, when + .012); g.gain.exponentialRampToValueAtTime(.0008, when + .26); o.connect(g); g.connect(master); o.start(when); o.stop(when + .3); }
  function pluck(f, vol, delay) { var ctx = A.ctx, t = ctx.currentTime + .03 + delay, o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o2.type = 'triangle'; o.frequency.value = f; o2.frequency.value = f * 2.001;
    var g2 = ctx.createGain(); g2.gain.value = .18; o2.connect(g2); g2.connect(g); o.connect(g);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.0006, t + 2.6); out(g, .5, 1); o.start(t); o2.start(t); o.stop(t + 2.7); o2.stop(t + 2.7); }
  A.set = function (rate, hum, shep) { A.rate = rate; A.hum = hum; A.shep = shep; };
  // the scene's harmony and pulse: { root, chord:[ratios], bpm, pl, motif, scale:[ratios], clock }
  A.key = function (k) { k = k || {}; KEY = { root: k.root || 73.42, chord: k.chord || [1, 1.4983, 2], bpm: k.bpm || 0, pl: k.pl === undefined ? .6 : k.pl, motif: k.motif || 0, scale: k.scale || [1, 1.189, 1.335, 1.498, 1.782, 2], clock: k.clock || 0 }; };
  A.toggle = function () { A.on = !A.on; if (master) master.gain.linearRampToValueAtTime(A.on ? .55 : 0, A.ctx.currentTime + .3); return A.on; };

  A.pad = function (notes) {
    if (!A.ctx) return; var ctx = A.ctx, now = ctx.currentTime;
    if (pad) { pad.g.gain.cancelScheduledValues(now); pad.g.gain.setValueAtTime(pad.g.gain.value, now); pad.g.gain.linearRampToValueAtTime(0, now + 2.5); pad.o.forEach(function (o) { o.stop(now + 2.7); }); pad = null; }
    if (!notes) return;
    var g = ctx.createGain(); g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(.13, now + 3);
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(g); out(g, .6, .9);
    var os = []; notes.forEach(function (f, i) { [-4, 5].forEach(function (det) { var o = ctx.createOscillator(), og = ctx.createGain(); o.type = i ? 'triangle' : 'sine'; o.frequency.value = f; o.detune.value = det; og.gain.value = i ? .22 : .5; o.connect(og); og.connect(lp); o.start(); os.push(o); }); });
    pad = { g: g, o: os };
  };

  function tone(type, f0, f1, dur, vol, dry, w, at) {
    var ctx = A.ctx, now = ctx.currentTime + (at || 0), o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, now); if (f1) o.frequency.exponentialRampToValueAtTime(f1, now + dur);
    g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(.0008, now + dur); o.connect(g); out(g, dry, w); o.start(now); o.stop(now + dur + .05);
  }
  function burst(f0, f1, dur, vol, q) {
    var ctx = A.ctx, now = ctx.currentTime, s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; s.loop = true;
    bp.type = 'bandpass'; bp.Q.value = q || 1; bp.frequency.setValueAtTime(f0, now); bp.frequency.exponentialRampToValueAtTime(f1, now + dur);
    g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(.0008, now + dur); s.connect(bp); bp.connect(g); out(g, .8, .7); s.start(now); s.stop(now + dur + .05);
  }
  var CUES = {
    click: function () { click(A.ctx.currentTime + .01, .3); },
    thud: function () { tone('sine', 96, 30, 1.4, .34, .9, .6); },
    boom: function () { tone('sine', 120, 24, 2.2, .5, .9, .8); burst(900, 80, 1.2, .12, .7); },
    crack: function () { burst(5200, 500, .5, .22, 2.5); burst(1400, 160, 1.1, .16, .8); tone('sine', 80, 34, 1.2, .3, .9, .6);
      [1730, 2590, 3410].forEach(function (f, i) { tone('sine', f, f * .985, 1.6, .035, .5, 1, i * .03); }); },
    warn: function () { [0, .22].forEach(function (d) { tone('square', 620, 0, .13, .035, .7, .5, d); }); },
    alarm: function () { for (var i = 0; i < 3; i++) { tone('sawtooth', 392, 0, .34, .05, .7, .5, i * .8); tone('sawtooth', 311, 0, .34, .05, .7, .5, i * .8 + .38); } },
    bell: function (f) { f = f || 660; tone('sine', f, f * .998, 3.2, .09, .6, 1); tone('sine', f * 2.76, 0, 1.4, .025, .5, 1); },
    tick: function () { tone('triangle', 1250, 0, .12, .05, .7, .5); },
    gen: function (n) { var f = 220 * Math.pow(2, (n || 0) / 6); tone('triangle', f, 0, .32, .06, .6, .9); },
    whoosh: function (dur) { var ctx = A.ctx, now = ctx.currentTime, s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain(); dur = dur || 2; s.buffer = noise; s.loop = true;
      bp.type = 'bandpass'; bp.Q.value = 1.1; bp.frequency.setValueAtTime(160, now); bp.frequency.exponentialRampToValueAtTime(2200, now + dur * .55); bp.frequency.exponentialRampToValueAtTime(240, now + dur);
      g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(.085, now + dur * .5); g.gain.linearRampToValueAtTime(0, now + dur); s.connect(bp); bp.connect(g); out(g, .8, .6); s.start(now); s.stop(now + dur + .1); }
  };
  A.cue = function (name, arg) { if (!A.ctx) return; var f = CUES[name]; if (f) f(arg); };
})();

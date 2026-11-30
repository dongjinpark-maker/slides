// Sound, generated in the browser (no files).
// Three continuous instruments follow the scene: a counter that clicks once per event, the hum of the core,
// and an endlessly rising tone. One-shot cues mark what happens on screen.
(function () {
  'use strict';
  var A = window.AU = { ctx: null, on: true, rate: 0, hum: 0, shep: 0 };
  var master, wet, noise, clicks = [], humG, humLP, humO = [], shG, shO = [], shPhase = 0, pad = null, nextClick = 0, timer = null;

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
    // hum of the core
    humG = ctx.createGain(); humG.gain.value = 0; humLP = ctx.createBiquadFilter(); humLP.type = 'lowpass'; humLP.frequency.value = 140; humLP.Q.value = .7; humLP.connect(humG); out(humG, .9, .35);
    [[55, 'sawtooth', .5, -5], [55, 'sawtooth', .5, 6], [27.5, 'sine', .9, 0], [110.4, 'triangle', .25, 0]].forEach(function (h) {
      var o = ctx.createOscillator(), g = ctx.createGain(); o.type = h[1]; o.frequency.value = h[0]; o.detune.value = h[3]; g.gain.value = h[2]; o.connect(g); g.connect(humLP); o.start(); humO.push(o);
    });
    // endless rise: octave-spaced partials that fade in at the bottom and out at the top
    shG = ctx.createGain(); shG.gain.value = 0; out(shG, .7, .6);
    for (i = 0; i < 6; i++) { var so = ctx.createOscillator(), sg = ctx.createGain(); so.type = 'sine'; sg.gain.value = 0; so.connect(sg); sg.connect(shG); so.start(); shO.push({ o: so, g: sg }); }
    nextClick = ctx.currentTime + .1;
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
    // hum
    humG.gain.setTargetAtTime(A.hum * .16, now, .25); humLP.frequency.setTargetAtTime(110 + A.hum * A.hum * 900, now, .3);
    var bend = 1 + A.hum * .5; humO[0].frequency.setTargetAtTime(55 * bend, now, .5); humO[1].frequency.setTargetAtTime(55 * bend, now, .5); humO[2].frequency.setTargetAtTime(27.5 * bend, now, .5); humO[3].frequency.setTargetAtTime(110.4 * bend, now, .5);
    // endless rise
    shG.gain.setTargetAtTime(A.shep * .07, now, .3);
    shPhase = (shPhase + .04 * (.03 + A.shep * .22)) % 1;
    for (var i = 0; i < 6; i++) { var pos = (i + shPhase) % 6, amp = Math.pow(Math.sin(Math.PI * pos / 6), 2); shO[i].o.frequency.setTargetAtTime(48 * Math.pow(2, pos), now, .02); shO[i].g.gain.setTargetAtTime(amp * .5, now, .03); }
  }
  A.set = function (rate, hum, shep) { A.rate = rate; A.hum = hum; A.shep = shep; };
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

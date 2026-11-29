#!/usr/bin/env node
// Builds a single self-contained index.html from src/project (deck.json, deck.css, slides/*.html).
// No dependencies. Usage: node build.js
const fs = require('fs');
const path = require('path');

const root = __dirname;
const src = path.join(root, 'src', 'project');
const deck = JSON.parse(fs.readFileSync(path.join(src, 'deck.json'), 'utf8'));
const deckCss = fs.readFileSync(path.join(src, 'deck.css'), 'utf8');
const slides = deck.order
  .map((id) => fs.readFileSync(path.join(src, 'slides', id + '.html'), 'utf8').trim())
  .join('\n');
const fonts = Object.values(deck.faces || {})
  .filter((f) => f.href)
  .map((f) => `<link rel="stylesheet" href="${f.href}">`)
  .join('\n');

const playerCss = `
* { margin: 0 }
html, body { height: 100%; background: #000; overflow: hidden }
body { font: 32px/1.2 sans-serif; -webkit-font-smoothing: antialiased }
#stage { position: absolute; left: 50%; top: 50%; width: 1920px; height: 1080px; transform-origin: center center; background: #000 }
#stage > section { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: hidden; box-sizing: border-box; isolation: isolate; display: none }
#stage > section.on { display: flex }
#stage aside { display: none }
h1 { font-size: 96px; font-weight: 600 }
h2 { font-size: 64px; font-weight: 600 }
h3 { font-size: 44px; font-weight: 600 }
p, li, h1, h2, h3, td, th { overflow-wrap: break-word; word-break: keep-all; text-wrap: pretty }
x-icon { display: block }
x-icon svg { display: block; width: 100%; height: 100% }
.embed-slot { pointer-events: none }
.embed-slot iframe { display: block; width: 100%; height: 100%; border: 0; background: transparent }
.body, .row, .acts, .rows2 { min-height: 0 }
#hint { position: fixed; left: 50%; bottom: 28px; transform: translateX(-50%); padding: 8px 18px; border-radius: 20px; background: rgba(13,19,27,.85); color: #A3B1B9; font: 14px/1.4 'Noto Sans KR', sans-serif; letter-spacing: .5px; transition: opacity .8s; pointer-events: none }
#bar { position: fixed; left: 0; bottom: 0; height: 2px; width: 0; background: #FF6B2C; opacity: .7; transition: width .4s }
body.idle { cursor: none }
body.still *, body.still *::before, body.still *::after { animation: none !important; transition: none !important }
`;

// Overrides that replace features the Slides page provides natively.
const overrideCss = `
.c::after { content: attr(data-page) }
`;

const runtime = String.raw`
(function () {
  var stage = document.getElementById('stage');
  var slides = Array.prototype.slice.call(stage.children).filter(function (el) { return el.tagName === 'SECTION'; });
  var params = new URLSearchParams(location.search);
  var still = params.has('still');
  if (still) document.body.classList.add('still');
  var ICONS = {
    Database: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
    Key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8"/><path d="M16 7l3 3"/><path d="M14 9l2 2"/>',
    Verified: '<path d="M12 3l7 3v5c0 4.6-2.9 8.3-7 10-4.1-1.7-7-5.4-7-10V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    Cloud: '<path d="M7 18a4 4 0 0 1-.6-7.95A6 6 0 0 1 18 9.5 4.25 4.25 0 0 1 17.5 18z"/>'
  };
  var embeds = new Map();

  slides.forEach(function (sec, i) {
    sec.setAttribute('data-page', String(i + 1));
    // live embeds become sandboxed frames that exist only while their slide is on stage
    Array.prototype.slice.call(sec.querySelectorAll('x-embed')).forEach(function (x) {
      var slot = document.createElement('div');
      slot.className = 'embed-slot';
      slot.setAttribute('style', x.getAttribute('style') || '');
      embeds.set(slot, x.innerHTML);
      x.parentNode.replaceChild(slot, x);
    });
    Array.prototype.slice.call(sec.querySelectorAll('x-icon')).forEach(function (x) {
      var d = ICONS[x.getAttribute('name')] || '<circle cx="12" cy="12" r="8"/>';
      x.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
    });
    // pinned children listed before the first flow child sit behind the flow content
    var kids = Array.prototype.slice.call(sec.children);
    for (var k = 0; k < kids.length; k++) {
      var pos = getComputedStyleSafe(kids[k]);
      if (pos !== 'absolute') break;
      kids[k].style.zIndex = '-1';
    }
    // click steps: indexed fragments first (lowest first), then the rest in file order
    var frags = Array.prototype.slice.call(sec.querySelectorAll('.fragment'));
    var groups = {};
    var plain = [];
    frags.forEach(function (f) {
      var ix = f.getAttribute('data-fragment-index');
      if (ix === null) plain.push([f]); else (groups[ix] = groups[ix] || []).push(f);
    });
    sec._steps = Object.keys(groups).map(Number).sort(function (a, b) { return a - b; }).map(function (n) { return groups[n]; }).concat(plain);
    sec._step = 0;
  });

  function getComputedStyleSafe(el) {
    // sections are display:none until shown, so read the position from the class rules via a temporary show
    var sec = el.parentNode;
    var was = sec.classList.contains('on');
    if (!was) sec.classList.add('on');
    var p = getComputedStyle(el).position;
    if (!was) sec.classList.remove('on');
    return p;
  }

  function fit() {
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = 'translate(-50%,-50%) scale(' + s + ')';
  }
  window.addEventListener('resize', fit);
  fit();

  function mountEmbeds(sec) {
    Array.prototype.slice.call(sec.querySelectorAll('.embed-slot')).forEach(function (slot) {
      if (slot.firstChild || still) return;
      var f = document.createElement('iframe');
      f.setAttribute('sandbox', 'allow-scripts');
      f.setAttribute('aria-hidden', 'true');
      f.setAttribute('tabindex', '-1');
      f.srcdoc = embeds.get(slot);
      slot.appendChild(f);
    });
  }
  function unmountEmbeds(sec) {
    Array.prototype.slice.call(sec.querySelectorAll('.embed-slot')).forEach(function (slot) { slot.innerHTML = ''; });
  }
  function setStep(sec, n) {
    sec._step = n;
    sec._steps.forEach(function (group, i) {
      group.forEach(function (f) { f.classList.toggle('visible', i < n); });
    });
  }
  function countUp(scope) {
    if (still) return;
    Array.prototype.slice.call(scope.querySelectorAll('.n')).forEach(function (el) {
      var full = el.getAttribute('data-full') || el.textContent;
      el.setAttribute('data-full', full);
      var m = full.match(/^(\d+)(.*)$/);
      if (!m) return;
      var target = +m[1], t0 = performance.now();
      (function tick(now) {
        var u = Math.min(1, (now - t0) / 1200), e = 1 - Math.pow(1 - u, 3);
        el.textContent = Math.round(target * e) + m[2];
        if (u < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }

  var cur = -1, busy = false;
  function rectOf(el) { return { l: el.offsetLeft, t: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }; }

  function show(i, opts) {
    opts = opts || {};
    if (i < 0 || i >= slides.length || i === cur || busy) return;
    var prev = slides[cur], next = slides[i], forward = i > cur;
    var kind = (!still && prev && forward && i === cur + 1) ? (prev.getAttribute('data-transition') || 'fade') : (prev && !still ? 'fade' : 'none');
    next.style.zIndex = '1';
    next.classList.add('on');
    setStep(next, opts.atEnd ? next._steps.length : 0);
    mountEmbeds(next);
    countUp(next);
    cur = i;
    history.replaceState(null, '', '#slide-' + (i + 1));
    document.getElementById('bar').style.width = ((i + 1) / slides.length * 100) + '%';
    if (!prev) return;
    var done = function () {
      prev.classList.remove('on');
      prev.style.zIndex = '';
      prev.style.opacity = '';
      prev.style.transform = '';
      next.style.transform = '';
      unmountEmbeds(prev);
      busy = false;
    };
    if (kind === 'none') { done(); return; }
    busy = true;
    prev.style.zIndex = '2';
    if (kind === 'push') {
      var ease = 'cubic-bezier(.7,0,.2,1)';
      next.animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], { duration: 800, easing: ease });
      prev.animate([{ transform: 'none' }, { transform: 'translateX(-100%)' }], { duration: 800, easing: ease, fill: 'forwards' }).onfinish = done;
      return;
    }
    var a = prev.querySelector('#spark'), b = next.querySelector('#spark');
    if (kind === 'magic' && a && b) {
      // one object travels between the two slides
      var ra = rectOf(a), rb = rectOf(b), ca = getComputedStyle(a), cb = getComputedStyle(b);
      var fly = document.createElement('div');
      fly.style.cssText = 'position:absolute;z-index:5;pointer-events:none';
      stage.appendChild(fly);
      a.style.visibility = 'hidden';
      b.style.visibility = 'hidden';
      var frames = [
        { left: ra.l + 'px', top: ra.t + 'px', width: ra.w + 'px', height: ra.h + 'px', borderRadius: ca.borderTopLeftRadius, backgroundColor: ca.backgroundColor, boxShadow: ca.boxShadow },
        { left: rb.l + 'px', top: rb.t + 'px', width: rb.w + 'px', height: rb.h + 'px', borderRadius: cb.borderTopLeftRadius, backgroundColor: cb.backgroundColor, boxShadow: cb.boxShadow === 'none' ? '0 0 0 0 rgba(255,107,44,0)' : cb.boxShadow }
      ];
      fly.animate(frames, { duration: 1000, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' }).onfinish = function () {
        b.style.visibility = '';
        a.style.visibility = '';
        stage.removeChild(fly);
        done();
      };
      prev.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: 'ease-out', fill: 'forwards' });
      return;
    }
    prev.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: 'ease-out', fill: 'forwards' }).onfinish = function () {
      prev.getAnimations().forEach(function (an) { if (an.effect && an.effect.getKeyframes && an.playState === 'finished') an.cancel(); });
      done();
    };
  }

  function nextStep() {
    var sec = slides[cur];
    if (busy) return;
    if (sec._step < sec._steps.length) {
      var group = sec._steps[sec._step];
      setStep(sec, sec._step + 1);
      group.forEach(function (f) { countUp(f); });
    } else show(cur + 1);
  }
  function prevStep() {
    var sec = slides[cur];
    if (busy) return;
    if (sec._step > 0) setStep(sec, sec._step - 1); else show(cur - 1, { atEnd: true });
  }

  window.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter' || k === 'ArrowDown') { e.preventDefault(); nextStep(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace' || k === 'ArrowUp') { e.preventDefault(); prevStep(); }
    else if (k === 'Home') show(0);
    else if (k === 'End') show(slides.length - 1, { atEnd: true });
    else if (k === 'f' || k === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }
  });
  window.addEventListener('click', function (e) { if (e.clientX < window.innerWidth * 0.3) prevStep(); else nextStep(); });
  var tx = null;
  window.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  window.addEventListener('touchend', function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 40) { if (dx < 0) nextStep(); else prevStep(); }
  }, { passive: true });
  var idle;
  window.addEventListener('mousemove', function () {
    document.body.classList.remove('idle');
    clearTimeout(idle);
    idle = setTimeout(function () { document.body.classList.add('idle'); }, 2500);
  });
  window.addEventListener('hashchange', function () {
    var m = location.hash.match(/^#slide-(\d+)$/);
    if (m && +m[1] - 1 !== cur) show(+m[1] - 1);
  });

  var m0 = location.hash.match(/^#slide-(\d+)$/);
  show(m0 ? Math.max(0, Math.min(slides.length - 1, +m0[1] - 1)) : 0, { atEnd: still });
  setTimeout(function () { document.getElementById('hint').style.opacity = '0'; }, 4000);
})();
`;

const html = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${deck.title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${fonts}
<style>${playerCss}</style>
<style>${deckCss}</style>
<style>${overrideCss}</style>
</head>
<body>
<div id="stage">
${slides}
</div>
<div id="bar"></div>
<div id="hint">→ 다음 · ← 이전 · F 전체 화면</div>
<script>${runtime}</script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('built index.html', (Buffer.byteLength(html) / 1024).toFixed(0) + ' KB,', deck.order.length, 'slides');

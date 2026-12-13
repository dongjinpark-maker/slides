'use strict';
/* deck.js — 진행: 장면과 박자(beat), 화면 글자, 명령줄 띠, 입력, 자동 진행.
   키 한 번 = 박자 하나. 박자마다 장면이 풀의 새 배열을 적고, 인스턴스가 그 자리로 날아간다. */
const Deck = (() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  let gl, canvas, sceneT = null, W = 0, H = 0, dpr = 1;
  const S = { si: -1, bi: 0, T: 0, st: 0, bt: 0, dt: 0.016, auto: false, autoT: 0, started: false, notes: false, help: false, quality: 1 };
  const fx = { threshold: 0.62, ca: 0.0015, vignette: 0.42, grain: 0.035, freeze: 0, fade: 0, bloom: 0.65, exposure: 1.05, flash: 0 };
  const gfx = { ca: 0.0015, freeze: 0, fade: 1, bloom: 0.65, exposure: 1.05 };
  const scenes = [];
  const secs = [];
  let labels = [];

  function add(sc) {
    if (sc.bmap) {   // 박자를 줄인 장면: 새 박자 번호 → 원래 박자 번호. 장면 코드는 원래 번호로 남겨 둔다
      const M = sc.bmap;
      ['form', 'cam', 'env', 'fx', 'cmd', 'src', 'beat'].forEach((k) => { const f = sc[k]; if (typeof f === 'function') sc[k] = (b, ...r) => f(M[b], ...r); });
      if (sc.draw) { const d = sc.draw; sc.draw = (S0) => { const o = Object.create(S0); o.bi = M[S0.bi]; d(o); }; }
      if (sc.notes) sc.notes = M.map((i) => sc.notes[i]);
      if (sc.hold) sc.hold = M.map((i) => sc.hold[i]);
      sc.beats = M.length;
    }
    scenes.push(sc);
  }
  function order(ids) { scenes.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id)); }

  /* ---------- 화면 글자 ---------- */
  function kin(el) {      // 글자 단위로 쪼개 차례로 나타나게
    let i = 0;
    const walk = (node) => {
      for (const ch of Array.from(node.childNodes)) {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          for (const word of ch.textContent.split(/(\s+)/)) {
            if (!word) continue;
            if (/^\s+$/.test(word)) { frag.appendChild(document.createTextNode(' ')); continue; }
            const w = document.createElement('span'); w.className = 'wd';
            for (const c of Array.from(word)) { const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i++); s.textContent = c; w.appendChild(s); }
            frag.appendChild(w);
          }
          node.replaceChild(frag, ch);
        } else if (ch.nodeType === 1 && ch.tagName !== 'BR') walk(ch);
      }
    };
    walk(el);
  }
  function mount() {
    const host = $('#scenes');
    scenes.forEach((sc, i) => {
      const s = document.createElement('section');
      s.className = 'sc'; s.dataset.i = i; s.id = 'sc-' + sc.id;
      s.innerHTML = sc.html || '';
      $$('.kin', s).forEach(kin);
      host.appendChild(s); secs.push(s);
      sc.el = s;
      if (sc.mount) sc.mount(s);
    });
  }
  function showBeat(sc, b) {
    if (sc.bmap) b = sc.bmap[b];
    $$('[data-b]', sc.el).forEach((el) => {
      const v = el.dataset.b; let on;
      if (v.includes('-')) { const [a, z] = v.split('-').map(Number); on = b >= a && b <= z; }
      else on = b >= Number(v);
      el.classList.toggle('on', on);
    });
    labels = $$('.lb', sc.el).map((el) => ({ el, at: el.dataset.at.split(',').map(Number) }));
  }

  /* ---------- 명령줄 띠: 덱 전체를 꿰는 모티프 ---------- */
  const Cmd = {
    shown: '', goal: '', base: 0, t: 0, el: null,
    set(str) { if (str === this.goal) return; this.goal = str || ''; let k = 0; while (k < this.shown.length && k < this.goal.length && this.shown[k] === this.goal[k]) k++; this.base = k; },
    tick(dt) {
      this.t += dt;
      const rate = 0.014;
      while (this.t > rate) {
        this.t -= rate;
        if (this.shown.length > this.base && !this.goal.startsWith(this.shown)) { this.shown = this.shown.slice(0, Math.max(this.base, this.shown.length - 3)); this.paint(); }
        else if (this.shown.length < this.goal.length) { this.shown = this.goal.slice(0, this.shown.length + 1); this.paint(); if (S.started) Sound.key(); }
        else break;
      }
    },
    paint() {
      const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
      const tok = (s) => esc(s).replace(/[^ ]+/g, (t) => '<span class="tk">' + t + '</span>');   // 옵션 중간(하이픈)에서 줄이 바뀌지 않게
      const old = tok(this.shown.slice(0, this.base)), neu = tok(this.shown.slice(this.base));
      this.el.innerHTML = (this.shown ? '<i>$</i> ' : '') + '<span class="old">' + old + '</span><span class="new">' + neu + '</span><b class="caret"></b>';
      this.el.parentElement.classList.toggle('on', !!this.goal);
    },
  };

  /* ---------- 장면·박자 이동 ---------- */
  function apply(first, dir) {
    const sc = scenes[S.si], b = S.bi, now = S.T;
    showBeat(sc, b);
    // 배열을 적는다
    World.boxes.begin(); World.glyphs.begin(); World.lines.begin();
    F.d = 0;
    const opt = sc.form ? (sc.form(b, first) || {}) : {};
    const dur = opt.dur || (first ? 1.9 : 1.3);
    World.boxes.commit(now, dur, opt.arcBox || 0, opt.spawn);
    World.glyphs.commit(now, dur, opt.arc === undefined ? 0.5 : opt.arc, opt.spawn);
    World.lines.commit(now, dur * 0.8, 0, opt.spawn);
    // 카메라, 환경, 후처리
    const pose = sc.cam ? sc.cam(b) : { p: [0, 0, 14], t: [0, 0, 0] };
    Cam.set(pose, false);
    const e = Object.assign({ wafer: 0, wc: [9, 0.6, -6], wr: 2.3, wtilt: 1.25, wboot: 0, wirid: 0.55, wfog: 0.0022, wgain: 1, grid: 0.5, floor: -3.4, dust: 1, bgK: 1 }, sc.env ? sc.env(b) : {});
    const g = World.genv, cur = World.env;
    if (cur.wafer < 0.03) { cur.wc = e.wc.slice(); cur.wr = e.wr; cur.wtilt = e.wtilt; cur.wirid = e.wirid; cur.wfog = e.wfog; cur.wboot = e.wboot; cur.wgain = e.wgain; }   // 안 보일 때는 자리를 바로 옮긴다
    for (const k in e) g[k] = Array.isArray(e[k]) ? e[k].slice() : e[k];
    const f = Object.assign({ ca: 0.0015, freeze: 0, bloom: 0.65, exposure: 1.05 }, sc.fx ? sc.fx(b) : {});
    Object.assign(gfx, f);
    // 머리띠
    const src = typeof sc.src === 'function' ? sc.src(b) : sc.src;
    $('#hud-src').textContent = src || '';
    $('#hud-act').textContent = sc.act || '';
    $('#hud-no').textContent = String(S.si + 1).padStart(2, '0');
    $('#hud-of').textContent = String(scenes.length).padStart(2, '0');
    $('#hud-pips').innerHTML = Array.from({ length: sc.beats }, (_, i) => '<i class="' + (i <= b ? 'on' : '') + '"></i>').join('');
    $('#hud-bar i').style.width = ((S.si + (b + 1) / sc.beats) / scenes.length * 100).toFixed(2) + '%';
    Cmd.set(sc.cmd ? sc.cmd(b) : '');
    const n = sc.notes && (sc.notes[b] || sc.notes[sc.notes.length - 1]);
    $('#notes-body').textContent = n || '';
    $('#notes-head').textContent = (S.si + 1) + ' · ' + (sc.title || '') + ' — ' + (b + 1) + '/' + sc.beats;
    if (sc.beat) sc.beat(b, dir);
    S.bt = 0; S.autoT = 0;
    try { history.replaceState(null, '', '#' + (S.si + 1) + (b ? '-' + (b + 1) : '')); } catch (e) { /* 샌드박스 프레임에서는 주소를 못 바꿀 수 있다 */ }
    if (S.started) (first ? Sound.scene(S.si) : Sound.beat(b));
  }
  function go(si, bi, dir = 1) {
    si = clamp(si, 0, scenes.length - 1);
    const sc = scenes[si];
    bi = clamp(bi, 0, sc.beats - 1);
    const first = si !== S.si;
    if (first) {
      if (S.si >= 0) { secs[S.si].classList.remove('active'); const o = scenes[S.si]; if (o.leave) o.leave(); }
      secs[si].classList.add('active');
      S.si = si; S.st = 0;
      if (sc.enter) sc.enter(dir);
    }
    S.bi = bi;
    apply(first, dir);
  }
  function next() { const sc = scenes[S.si]; if (S.bi < sc.beats - 1) go(S.si, S.bi + 1, 1); else if (S.si < scenes.length - 1) go(S.si + 1, 0, 1); }
  function prev() { if (S.bi > 0) go(S.si, S.bi - 1, -1); else if (S.si > 0) go(S.si - 1, scenes[S.si - 1].beats - 1, -1); }

  /* ---------- 프레임 ---------- */
  let stageX = 0, stageY = 0;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2) * S.quality;
    const px = innerWidth * innerHeight * dpr * dpr, cap = 2560 * 1440;
    if (px > cap) dpr *= Math.sqrt(cap / px);     // 내부 해상도 상한
    const w = Math.max(2, Math.floor(innerWidth * dpr)), h = Math.max(2, Math.floor(innerHeight * dpr));
    if (w === W && h === H) return;
    W = w; H = h; canvas.width = W; canvas.height = H;
    GLX.free(sceneT);
    sceneT = GLX.target(W, H, { depth: true, msaa: W * H <= 2304000 ? 4 : 2 });
    GLX.Post.resize(W, H);
    // 16:9 안전 영역
    const sw = Math.min(innerWidth, innerHeight * 16 / 9), sh = sw * 9 / 16;
    const st = $('#stage'); st.style.width = sw + 'px'; st.style.height = sh + 'px';
    stageX = (innerWidth - sw) / 2; stageY = (innerHeight - sh) / 2;   // 이름표는 무대 기준으로 놓이므로(무대에 transform 이 있다) 이만큼 뺀다
    document.documentElement.style.setProperty('--u', (sw / 100) + 'px');
  }
  function step(dt) {
    S.dt = dt; S.T += dt; S.st += dt; S.bt += dt;
    const sc = scenes[S.si];
    for (const k in gfx) fx[k] += (gfx[k] - fx[k]) * Math.min(1, dt * (k === 'fade' ? 1.6 : 3));
    fx.flash *= Math.exp(-dt * 5);
    Cam.update(dt, S.T, W / H);
    World.step(dt);
    World.imBox.begin(); World.imGly.begin(); World.imLin.begin();
    if (sc && sc.draw) sc.draw(S);
    Cmd.tick(dt);
    if (S.auto && S.started) {
      S.autoT += dt;
      const hold = (sc.hold && sc.hold[S.bi]) || 7;
      $('#hud-auto i').style.width = clamp(S.autoT / hold) * 100 + '%';
      if (S.autoT > hold) { if (S.si === scenes.length - 1 && S.bi === sc.beats - 1) setAuto(false); else next(); }
    }
  }
  function paint() {
    gl.bindFramebuffer(gl.FRAMEBUFFER, sceneT.draw);
    gl.viewport(0, 0, W, H);
    gl.clearColor(0, 0, 0, 1); gl.clearDepth(1); gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    World.render(S.T, S.dt, W, H);
    GLX.resolve(sceneT);
    GLX.Post.run(sceneT, fx, S.T);
    // 세계에 붙은 이름표
    for (const l of labels) {
      const p = Cam.project(l.at[0], l.at[1], l.at[2]);
      if (!p) { l.el.style.opacity = 0; continue; }
      l.el.style.opacity = '';
      l.el.style.transform = 'translate(' + (p[0] * innerWidth - stageX).toFixed(1) + 'px,' + (p[1] * innerHeight - stageY).toFixed(1) + 'px)';
    }
  }
  let last = 0, slow = 0, fast = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    const raw = (t - last) / 1000; last = t;
    const dt = Math.min(0.05, Math.max(0.001, raw));
    resize();
    step(dt);
    paint();
    // 느린 기기에서는 내부 해상도를 낮춘다
    if (S.started && !S.fixed) {
      if (raw > 0.034) { slow++; fast = 0; } else if (raw < 0.02) { fast++; slow = Math.max(0, slow - 1); }
      if (slow > 50 && S.quality > 0.55) { S.quality = Math.max(0.55, S.quality - 0.15); slow = 0; }
      if (fast > 600 && S.quality < 1) { S.quality = Math.min(1, S.quality + 0.15); fast = 0; }
    }
  }

  function setAuto(v) { S.auto = v; S.autoT = 0; $('#hud-auto').classList.toggle('on', v); }
  function toggle(id, key) { S[key] = !S[key]; $(id).classList.toggle('on', S[key]); }
  function start() {
    if (S.started) return;
    S.started = true; $('#start').classList.add('gone'); gfx.fade = 1; Sound.start(); Sound.scene(S.si);
  }

  function input() {
    addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      if (!S.started) { if (k !== 'Tab' && k !== 'Shift') { start(); e.preventDefault(); } return; }
      const sc = scenes[S.si];
      if (sc.key && sc.key(k, S)) { e.preventDefault(); return; }
      if (k === 'ArrowRight' || k === ' ' || k === 'Enter' || k === 'PageDown') { next(); e.preventDefault(); }
      else if (k === 'ArrowLeft' || k === 'Backspace' || k === 'PageUp') { prev(); e.preventDefault(); }
      else if (k === 'ArrowDown') { if (S.si < scenes.length - 1) go(S.si + 1, 0, 1); e.preventDefault(); }
      else if (k === 'ArrowUp') { if (S.bi > 0) go(S.si, 0, -1); else if (S.si > 0) go(S.si - 1, 0, -1); e.preventDefault(); }
      else if (k === 'Home') go(0, 0, -1);
      else if (k === 'End') go(scenes.length - 1, 0, 1);
      else if (k === 'f' || k === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); }
      else if (k === 'm' || k === 'M') { Sound.mute(!Sound.muted); $('#hud-mute').classList.toggle('on', Sound.muted); }
      else if (k === 'a' || k === 'A') setAuto(!S.auto);
      else if (k === 'n' || k === 'N') toggle('#notes', 'notes');
      else if (k === 'h' || k === 'H' || k === '?') toggle('#help', 'help');
      else if (k === 'r' || k === 'R') { const b = S.bi; S.si = -1; go(scenes.indexOf(sc), b, 1); }
      else if (k === 'Escape') { if (S.help) toggle('#help', 'help'); if (S.notes) toggle('#notes', 'notes'); }
    });
    const app = $('#app');
    $('#start').addEventListener('click', start);
    app.addEventListener('click', (e) => {
      if (!S.started) { start(); return; }
      if (e.target.closest('a, button, .hit, #notes, #help')) return;
      if (e.clientX < innerWidth * 0.22) prev(); else next();
    });
    let tx = null;
    app.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
    app.addEventListener('touchend', (e) => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 50) { if (dx < 0) next(); else prev(); e.preventDefault(); } });
    addEventListener('pointermove', (e) => { Cam.px = e.clientX / innerWidth * 2 - 1; Cam.py = e.clientY / innerHeight * 2 - 1; });
    addEventListener('hashchange', () => { const h = parseHash(); if (h && (h[0] !== S.si || h[1] !== S.bi)) go(h[0], h[1], 1); });
  }
  function parseHash() {
    const m = /^#(\d+)(?:[-.](\d+))?/.exec(location.hash);
    return m ? [parseInt(m[1], 10) - 1, m[2] ? parseInt(m[2], 10) - 1 : 0] : null;
  }
  function fail(e) {
    const el = $('#err'); el.textContent = (e && e.message) || String(e); el.classList.add('on');
    console.error(e);
  }

  function boot() {
    try {
      canvas = $('#gl');
      gl = GLX.init(canvas);
      GLX.Post.build();
      World.build(gl);
      Atlas.build(gl);
      Cmd.el = $('#cmd-line');
      const check = Emu.selftest();
      window.__emu = check;
      mount();
      input();
      resize();
      const q = new URLSearchParams(location.search);
      if (q.has('mute')) { Sound.mute(true); $('#hud-mute').classList.add('on'); }
      const h = parseHash() || [0, 0];
      go(h[0], h[1], 1);
      Cam.set(scenes[S.si].cam ? scenes[S.si].cam(S.bi) : { p: [0, 0, 14], t: [0, 0, 0] }, true);
      if (q.has('auto')) setAuto(true);
      if (q.has('still')) { document.body.classList.add('still'); S.started = true; S.fixed = true; $('#start').classList.add('gone'); gfx.fade = 1; fx.fade = 1; Sound.mute(true); }
      // 글꼴이 늦게 오면 아틀라스를 다시 굽는다
      if (document.fonts && document.fonts.load) {
        Promise.race([document.fonts.load('500 100px "JetBrains Mono"'), new Promise((r) => setTimeout(r, 2500))]).then(() => Atlas.build(gl)).catch(() => {});
      }
      requestAnimationFrame((t) => { last = t; requestAnimationFrame(frame); });
    } catch (e) { fail(e); }
  }
  /* 시험용: 시간을 앞으로 돌린다(그리지 않고 상태만) */
  function warp(sec, dt = 1 / 30) { for (let t = 0; t < sec; t += dt) step(dt); paint(); }

  return { add, order, boot, go, next, prev, warp, S, fx, gfx, scenes, $, $$ };
})();
window.__deck = Deck;

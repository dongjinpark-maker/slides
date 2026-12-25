{
const $ = (i) => document.getElementById(i), KS = Object.keys(SUBS), WS = Object.keys(WAYS), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fresh = () => ({ sub: 'disp', small: false, zebu: 1, base: JSON.parse(JSON.stringify(BASE)), eff: JSON.parse(JSON.stringify(EFF)), way: 'rp', wk: 12 });
let S = fresh();
const merge = (o) => { if (!o || !SUBS[o.sub]) return; S = { ...fresh(), ...o, base: {}, eff: {} }; for (const k of KS) S.base[k] = { ...BASE[k], ...((o.base || {})[k] || {}) }; for (const k of Object.keys(EFF)) S.eff[k] = { ...EFF[k], ...((o.eff || {})[k] || {}) }; };
try { merge(JSON.parse(localStorage.getItem('msoc-sub-flagship') || 'null')); } catch (e) { /* 저장소를 못 쓰면 처음 값으로 */ }
const save = () => { try { localStorage.setItem('msoc-sub-flagship', JSON.stringify(S)); } catch (e) { /* 저장 없이 계속 */ } };

// ---- 계산 ----
function times(k, small = S.small) {
  const b = S.base[k], j = small ? { ...SMALL[k], khz: (SMALL[k].khz * b.khz) / BASE[k].khz } : b, rtl = j.cyc / (j.khz * 1000), link = (l) => j.acc * l.acc + j.mb * l.mb;
  return { model: j.model, rp: rtl + link(LINK.rp), qbox: rtl + link(LINK.qbox), zebu: j.cyc / (S.zebu * 1e6), rtl };
}
const n1 = (x) => (x >= 10 ? Math.round(x) : Math.round(x * 10) / 10);
function dur(s) {
  if (s < 0.0095) return '0.01초 미만'; if (s < 1) return (s < 0.1 ? s.toFixed(2) : s.toFixed(1)) + '초'; if (s < 60) return n1(s) + '초';
  if (s < 3570) { if (s >= 600) return Math.round(s / 60) + '분'; const m = Math.floor(s / 60), r = Math.round(s % 60); return r === 60 ? m + 1 + '분' : m + '분' + (r ? ' ' + r + '초' : ''); }
  if (s < 86400) { const q = Math.round(s / 60), h = Math.floor(q / 60), m = q % 60; return h + '시간' + (m ? ' ' + m + '분' : ''); } const d = Math.floor(s / 86400), h = Math.round((s % 86400) / 3600); return d + '일' + (h ? ' ' + h + '시간' : '');
}
const about = (s) => (s < 60 ? `약 ${n1(s)}초` : s < 3600 ? `약 ${Math.round(s / 60)}분` : `약 ${dur(s)}`);
const words = (k) => { const f = times(k, false), s = times(k, true), mb = S.base[k].mb; return { mF: about(f.model), rpF: about(f.rp), rpS: about(s.rp), qF: about(f.qbox), z60: about(f.zebu * 60), mR: about(mb * LINK.rp.mb), mQ: about(mb * LINK.qbox.mb) }; };
const say = (x, w) => (typeof x === 'function' ? x(w) : x);

// ---- 첫 화면 ----
$('tabs').innerHTML = KS.map((k) => `<button data-k="${k}">${SUBS[k].name}</button>`).join('');
$('four').innerHTML = WS.map((w) => `<article class="card ${w}" data-w="${w}"><header><h3>${WAYS[w]}</h3><span class="v"></span></header><p class="where">${WHERE[w]}</p><canvas role="img" aria-label="${WAYS[w]} 구성 그림"></canvas><p class="t"></p><p class="pg"><i></i><span></span></p><p class="say"><b>장점</b><span></span></p><p class="say bad"><b>단점</b><span></span></p></article>`).join('');
const card = Object.fromEntries([...$('four').children].map((e) => [e.dataset.w, { e, v: e.querySelector('.v'), cv: e.querySelector('canvas'), t: e.querySelector('.t'), i: e.querySelector('.pg i'), s: e.querySelector('.pg span'), good: e.querySelector('.say span'), bad: e.querySelector('.bad span') }]));
let T = times(S.sub), t0 = performance.now();
const board = new Board();

function pick2() { const b = SUBS[S.sub][S.way], w = words(S.sub); $('pick2').innerHTML = `<h3>${SUBS[S.sub].name}, ${WAYS[S.way]}</h3><p class="where">${WHERE[S.way]}</p><p class="say"><b>장점</b>${say(b.good, w)}</p><p class="say bad"><b>단점</b>${say(b.bad, w)}</p>`; for (const k of WS) card[k].e.classList.toggle('sel', k === S.way); }
function paint(restart = true) {
  const s = SUBS[S.sub], w = words(S.sub); T = times(S.sub); if (restart) t0 = performance.now();
  for (const b of $('tabs').children) b.setAttribute('aria-pressed', b.dataset.k === S.sub);
  $('full').setAttribute('aria-pressed', !S.small); $('small').setAttribute('aria-pressed', S.small); $('job').textContent = S.small ? s.small : s.job;
  for (const k of WS) { const c = card[k]; c.v.className = 'v ' + s[k].v[1]; c.v.textContent = s[k].v[0]; c.t.textContent = dur(T[k]); c.good.textContent = say(s[k].good, w); c.bad.textContent = say(s[k].bad, w); }
  pick2(); matrix(); spec(); reverse(); gantt(); calc(); speed(); save(); tick(true);
}
const clock = (ms) => { const d = new Date(ms), n = new Date(), h = d.getHours(), day = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); return (day === 0 ? '' : day === 1 ? '내일 ' : day + '일 뒤 ') + (h < 12 ? '오전 ' : '오후 ') + (h % 12 || 12) + '시 ' + String(d.getMinutes()).padStart(2, '0') + '분'; };
function state(k, el) { const t = T[k], n = Math.floor(el / t), hold = Math.min(2.2, Math.max(0.9, t * 0.3)), cyc = t < 0.6 ? 0 : t + hold; if (!cyc) return { p: 1, n }; const m = el % cyc; return { p: Math.min(1, m / t), n: Math.floor(el / cyc) + (m >= t ? 1 : 0) }; }
let lastTxt = 0;
function tick(force) {
  const now = performance.now(), el = (now - t0) / 1000;
  if (force || now - lastTxt > 200) { lastTxt = now; $('since').textContent = `경과 시간 ${el < 1 ? '0초' : dur(Math.floor(el))}`;
    for (const k of WS) { const x = state(k, el), c = card[k]; c.i.style.setProperty('--p', x.p.toFixed(4)); const left = T[k] - el;
      c.s.textContent = T[k] < 0.6 ? `완료 ${x.n.toLocaleString()}회` : x.n ? `완료 ${x.n}회` : T[k] > 40 ? `${(x.p * 100).toFixed(x.p < 0.1 ? 2 : 1)}%, ${clock(Date.now() + left * 1000)} 완료 예정` : `${Math.floor(x.p * 100)}%`; if (k === 'zebu' && S.small) c.s.textContent = 'emulator 예약과 compile 시간은 제외한 값입니다'; } }
}
const PERIOD = { model: 0.5, rp: 1.86, qbox: 0.74, zebu: 1.2 }, RATE = { model: 0, rp: 3, qbox: 3, zebu: 14 };
let seen = true, last = 0; new IntersectionObserver((e) => (seen = e[0].isIntersecting)).observe($('four'));
function frame(now) { requestAnimationFrame(frame); if (!seen || document.hidden || now - last < (still ? 900 : 30)) return; last = now; const el = (now - t0) / 1000; tick(); for (const k of WS) board.draw(card[k].cv, k, { kind: S.sub, p: state(k, Math.max(0, el)).p, t: still ? 0 : now / 1000, link: PERIOD[k], rate: RATE[k], still }); }
const choose = (k) => { S.sub = k; try { history.replaceState(null, '', '#' + k); } catch (x) { /* 주소를 못 바꿔도 계속 */ } paint(); };
$('tabs').onclick = (e) => { const b = e.target.closest('button'); if (b) choose(b.dataset.k); };
$('full').onclick = () => { S.small = false; paint(); }; $('small').onclick = () => { S.small = true; paint(); }; $('again').onclick = () => paint();
$('four').onclick = (e) => { const c = e.target.closest('.card'); if (c) { S.way = c.dataset.w; pick2(); save(); } };

// ---- 한눈에 보는 표 ----
function matrix() {
  $('mx').tBodies[0].innerHTML = KS.map((k) => { const t = times(k, false); return `<tr class="${k === S.sub ? 'cur' : ''}"><th class="name" scope="row">${SUBS[k].name}</th>${WS.map((w) => `<td><button class="${SUBS[k][w].v[1]}" data-k="${k}" data-w="${w}">${SUBS[k][w].v[0]}<small>${dur(t[w])}</small></button></td>`).join('')}</tr>`; }).join('');
}
$('mx').onclick = (e) => { const b = e.target.closest('td button'); if (!b) return; S.way = b.dataset.w; S.small = false; choose(b.dataset.k); $('race').scrollIntoView({ block: 'start' }); };

// ---- 경계 그림 ----
{ const h = [...$('hw').querySelectorAll('span')]; let i = 0; h[0].classList.add('on'); if (!still) setInterval(() => { h[i].classList.remove('on'); i = (i + 1) % 3; h[i].classList.add('on'); }, 1600); else h.forEach((x) => x.classList.add('on')); }

// ---- 일정 ----
const NM = { sk: 'register model', fn: 'C model 역생성', use: 'SW 개발', rp: 'RTL 단위 시험', pi: '', zb: 'ZeBu Hybrid' }, pc = (w) => (w / 24) * 100;
const done = (k) => { const e = S.eff[k]; return Math.min(24, EFF[k].s + Math.max(1, Math.ceil((e.n * e.d) / e.p / 5)) + EFF[k].it); }, ready = () => Math.max(...Object.keys(EFF).map(done)) + 2;
function gantt() {
  const w = ready(), late = w > 12; $('ph').textContent = late ? `SW 팀 사용 시작: ${w > 24 ? '24주 차 이후' : w + '주 차'}(3개월 초과)` : `3개월 계획: ${w}주 차에 SW 팀 사용 시작`;
  $('gantt').innerHTML = PLAN.map(([k, sk, name, b]) => { const f = done(k), a = [['sk', sk, EFF[k].s], ['fn', EFF[k].s, f, name], ...(f < 24 ? [['use', f, 24]] : [])];
    return `<b>${k === 'ext' ? '외부 장치' : SUBS[k].name}</b><div class="trk">${[[a, 'a'], [b, 'b']].map(([l, c]) => l.map(([t, s, e, n]) => `<s class="${c} ${t}" style="left:${pc(s)}%;width:${pc(e - s)}%"${NM[t] && e - s >= 3 ? '' : ` title="${NM[t] || 'ZeBu pilot'}"`}>${e - s >= 3 ? n || NM[t] : ''}</s>`).join('')).join('')}</div>`; }).join('') + `<div class="ax">${[1, 2, 3, 4, 5, 6].map((m) => `<em class="${m === 3 ? 'm' : ''}" style="left:${pc(m * 4)}%">${m}<small>개월</small></em>`).join('')}<u style="left:${pc(Math.min(24, w))}%"></u><u class="hd" id="hd" style="left:calc(${pc(S.wk)}% - 2px)"></u></div>`;
}
gantt();
$('extn').textContent = EFF.ext.n + '개'; $('extw').textContent = done('ext') + '주 차'; $('extp').textContent = Object.values(EFF).reduce((a, e) => a + e.p, 0) + '명';
$('gantt').insertAdjacentHTML('afterend', `<div class="key">${[['register model', '--line'], ['C functional model', '--dim'], ['SW 개발', '--key'], ['RTL 단위 시험(Remote Port)', '--soft'], ['ZeBu Hybrid', '--red']].map(([t, c]) => `<span style="--c:var(${c})">${t}</span>`).join('')}<span style="--c:repeating-linear-gradient(135deg,var(--red) 0 4px,var(--soft) 4px 7px)">ZeBu pilot</span></div>`);
function week(m) { m = Math.max(1, m); S.wk = m; $('wk').value = m; $('wk').setAttribute('aria-valuetext', m + '주 차'); $('hd').style.left = `calc(${pc(m)}% - 2px)`; const x = WEEKS.find((r) => m <= r[0]); $('now').innerHTML = `<div><strong>${x[1]}</strong><p>${x[2]}</p></div><div><h3>SW 개발</h3><p>${x[3]}</p></div><div><h3>model과 RTL</h3><p>${x[4]}</p></div>`; }
let auto = 0; const stop = () => { clearInterval(auto); auto = 0; $('run').textContent = '1주부터 재생'; };
$('wk').oninput = (e) => { stop(); week(+e.target.value); save(); };
$('run').onclick = () => { if (auto) return stop(); $('run').textContent = '정지'; let i = 0; week(WEEKS[0][0]); auto = setInterval(() => { if (++i >= WEEKS.length) return stop(); week(WEEKS[i][0]); }, 2600); };

// ---- 가정 ----
const LG = (a, b) => ({ to: (v) => Math.round((Math.log10(v / a) / Math.log10(b / a)) * 1000), of: (x) => a * Math.pow(b / a, x / 1000) });
const SL = [['khz', 'full RTL의 Verilator 속도', LG(0.01, 10000), (v) => (v < 1 ? v.toFixed(2) : v < 10 ? v.toFixed(1) : Math.round(v).toLocaleString()) + ' kHz'], ['cyc', '작업당 cycle 수', LG(1e4, 1e9), (v) => (v < 1e6 ? Math.round(v / 1e3) + 'K' : (v / 1e6).toFixed(v < 1e7 ? 1 : 0) + 'M')], ['mb', 'DMA 전송량', LG(0.1, 10000), (v) => (v < 10 ? v.toFixed(1) : Math.round(v)) + ' MB'], ['acc', 'register 접근 횟수', LG(10, 1e6), (v) => Math.round(v).toLocaleString() + '회'], ['zebu', 'ZeBu 속도', LG(0.1, 20), (v) => v.toFixed(1) + ' MHz'], ['model', 'QEMU model 처리 시간', LG(0.001, 100), (v) => dur(v)], ['n', '역생성 단위 수', LG(1, 200), (v) => Math.round(v) + '개', 1], ['d', '단위당 근무일', LG(0.5, 20), (v) => (v < 10 ? +v.toFixed(1) : Math.round(v)) + '일', 1], ['p', '병렬 담당자', LG(1, 20), (v) => Math.round(v) + '명', 1]];
$('sl').innerHTML = SL.map(([id, n]) => `<label for="s-${id}">${n}<output id="o-${id}"></output><input type="range" id="s-${id}" min="0" max="1000"></label>`).join('');
const isEff = (id) => id === 'n' || id === 'd' || id === 'p', val = (id) => (id === 'zebu' ? S.zebu : isEff(id) ? S.eff[S.sub][id] : S.base[S.sub][id]);
function calc() { $('cname').textContent = SUBS[S.sub].name; for (const [id, , g, f] of SL) { const e = $('s-' + id); if (document.activeElement !== e) e.value = g.to(val(id)); $('o-' + id).textContent = f(val(id)); e.setAttribute('aria-valuetext', f(val(id))); } const t = times(S.sub, false); $('cres').textContent = `${SUBS[S.sub].job}: ${WS.map((w) => WAYS[w] + ' ' + dur(t[w])).join(', ')}. 역생성 완료 ${done(S.sub)}주 차, SW 팀 사용 시점 ${ready()}주 차`; }
for (const [id, , g] of SL) $('s-' + id).oninput = (e) => { const v = g.of(+e.target.value); if (id === 'zebu') S.zebu = v; else if (isEff(id)) S.eff[S.sub][id] = id === 'd' ? Math.round(v * 2) / 2 : Math.round(v); else S.base[S.sub][id] = v; paint(!isEff(id)); };
$('reset').onclick = () => { S.base = fresh().base; S.eff = fresh().eff; S.zebu = 1; if (document.activeElement) document.activeElement.blur(); paint(); };

// ---- 속도 축 ----
function speed() {
  const W = Math.max(240, $('speed').clientWidth - 68), LO = Math.log10(0.1), HI = 4, X = (k) => ((Math.log10(k) - LO) / (HI - LO)) * 100, small = W < 640;
  const line = (title, a, red) => { const rows = []; return `<div class="ln"><b>${title}</b>${a.slice().sort((p, q) => p[1] - q[1]).map(([n, k]) => { const x = Math.max(0, Math.min(100, X(k))), px = (x / 100) * W, wd = Math.max(n.length * (small ? 11 : 12), 40); let r = 0; while (rows[r] !== undefined && px - wd / 2 < rows[r]) r++; rows[r] = px + wd / 2 + 6; return `<i class="${red ? 'r' : ''}" style="left:${x}%"></i><span style="left:${x}%;bottom:${10 + r * 17}px">${n}</span>`; }).join('')}</div>`; };
  $('speed').innerHTML = line('측정', SPEED.filter((s) => s[2] === 'me')) + line('GSIM', SPEED.filter((s) => s[2] === 'pub')) + line('가정', KS.map((k) => [SUBS[k].name, S.base[k].khz]), true) + `<div class="tk">${[0.1, 1, 10, 100, 1000, 10000].map((k) => `<em style="left:${X(k)}%">${k.toLocaleString()}${small ? '' : ' kHz'}</em>`).join('')}</div>`;
}
const sro = new ResizeObserver(() => speed()); sro.observe($('speed').parentElement);

// ---- 표 ----
const big = (m) => (m >= 100 ? (m / 100).toFixed(1).replace('.0', '') + '억' : (m * 100).toLocaleString() + '만') + ' gate';
function spec() { $('spec').tBodies[0].innerHTML = SPEC.map(([k, t, u]) => `<tr><td>${SUBS[k].name}</td><td>${t}</td><td>${big(BASE[k].mg)}</td><td>${S.base[k].khz < 10 ? +S.base[k].khz.toFixed(2) : Math.round(S.base[k].khz)} kHz</td><td>${u}(${big(SMALL[k].mg)})</td></tr>`).join(''); label($('spec')); }
function reverse() {   // 비교 1,000회의 시간: 축소 입력의 cycle 수 / Verilator 속도. QEMU를 거치지 않고 RTL만 실행하는 경우
  $('rev').tBodies[0].innerHTML = REV.map(([k, how, scope]) => { const e = S.eff[k]; return `<tr><td>${SUBS[k].name}</td><td>${how}</td><td>${scope}</td><td>${e.u} ${e.n}개 × ${e.d}일 ÷ ${e.p}명</td><td><nobr>${done(k)}주 차</nobr></td><td>${k === 'gpu' ? '-' : dur((SMALL[k].cyc / ((SMALL[k].khz * S.base[k].khz) / BASE[k].khz * 1000)) * 1000)}</td></tr>`; }).join('');
  label($('rev'));
}
const label = (t) => { for (const r of t.tBodies[0].rows) [...r.cells].forEach((c, i) => (c.dataset.l = t.tHead.rows[0].cells[i].textContent)); };
$('extt').tBodies[0].innerHTML = EXT.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('');
$('parts').tBodies[0].innerHTML = PARTS.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('');
document.querySelectorAll('table.stack').forEach(label);

const retheme = () => board.theme(); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', retheme); const tmo = new MutationObserver(retheme); tmo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
const route = () => { const h = location.hash.slice(1); if (SUBS[h] && h !== S.sub) { S.sub = h; paint(); } }; addEventListener('hashchange', route);
const start = (d) => { if (d && d.S) merge(d.S); const h = location.hash.slice(1); if (SUBS[h]) S.sub = h; week(S.wk); paint(); requestAnimationFrame(frame); };
window.claude?.hot?.snapshot(() => ({ S })); window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
}

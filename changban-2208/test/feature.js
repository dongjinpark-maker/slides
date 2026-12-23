// 자동 진행이 다루지 않는 기능을 하나씩 확인한다. test/snap.js 뒤에 붙여 실행
const R = []; const ok = (n, c, d) => R.push([c ? '통과' : '실패', n, d ?? '']); const key = (a, s = .034) => { I.hit[a] = true; I.k[a] = true; G.step(s); I.hit = {}; I.k = {}; I.up = {}; }; const clr = () => { for (const f of [...G.foes]) f.dispose(); }; const base = (w = 'spear') => { go(5); G.main = null; G.scene(false); G.ui.sub(); clr(); G.noLose = false; Pl.use(w); run(1, () => at(31, 47, 31, 40)); };
const hold = (f) => { f.scr = (x, dt) => { x.halt(dt); x.gait('guard', dt); }; return f; };
// 전술망
base(); for (const [k, n] of [['n1', '시야 차단'], ['n2', '과부하'], ['n3', '무기 잠금']]) { clr(); const f = G.foe('grunt', 31, 41, 0, { group: 'q' }); Pl.net = Pl.maxNet; run(.1, () => at(31, 47, 31, 41)); const h0 = f.hp, n0 = Pl.net; key('net'); run(.2, () => at(31, 47, 31, 41)); const open = G.netOpen, T = G.hackT?.name; key(k); run(.5); if (G.netOpen) key('net'); run(.3); ok('전술망 ' + n, open && T && Pl.net < n0 && (f.st === 'blind' || f.st === 'stun' || f.jam > 0 || f.hp < h0), `${T} 상태 ${f.st} 잠금 ${f.jam.toFixed(1)} 체력 ${h0}→${f.hp | 0} 망 ${n0}→${Pl.net.toFixed(1)}`); }
// 카메라와 장치
go(2); G.main = null; G.scene(false); clr(); const c = G.cams.find((x) => x.ok(G)); Pl.net = Pl.maxNet; run(.3, () => at(c.p[0] + 1, c.p[2] - 7, c.p[0], c.p[2], .28)); key('net'); run(.15, () => at(c.p[0] + 1, c.p[2] - 7, c.p[0], c.p[2], .28)); const nm = G.hackT?.name; key('n1'); run(.2); if (G.netOpen) key('net'); ok('감시 카메라 끄기', !c.on, nm);
// 연노
base('xbow'); { const f = hold(G.foe('grunt', 31, 40, 0, { group: 'q' })); const m0 = Pl.mag; let n = 0; while (!f.dead && n++ < 14) { run(.45, () => { at(31, 47, f.p[0], f.p[2], -.045); I.k.blk = true; I.k.atk = true; }); } ok('연노로 쓰러뜨리기', f.dead, `쏜 횟수 ${G.stat.shots}, 탄창 ${m0}→${Pl.mag}`); Pl.mag = 0; const b0 = Pl.bolts; key('reload'); run(1.6); ok('장전', Pl.mag > 0 && Pl.bolts < b0, `${Pl.mag} / ${Pl.bolts}`); }
// 몰래 제압
base(); { const f = G.foe('grunt', 31, 42, Math.PI, { group: 'q' }); Pl.cr = true; run(.5, () => { at(31, 43.4, 31, 42); }); const p = G.prompt?.t; key('use'); run(1.2); ok('뒤에서 제압', f.dead && !!p, p + ' 들킴 ' + f.m.toFixed(2)); }
// 쳐내기
base(); { const f = G.foe('grunt', 31, 44.6, 0, { group: 'q' }); f.alert(Pl.p, 1); const p0 = G.stat.parry; for (let i = 0; i < 900 && G.stat.parry === p0; i++) { const A = f.st === 'atk' ? f.A : null; if (A && !A.red && A.wind - f.t < .10 && A.wind - f.t > -.2) I.k.blk = true; Pl.hp = Pl.maxHp; Pl.st = 100; Pl.yaw = Math.atan2(f.p[0] - Pl.p[0], f.p[2] - Pl.p[2]); G.step(1 / 30); I.k = {}; I.hit = {}; } ok('쳐내기', G.stat.parry > p0); }
// 약, 달래기
base(); Pl.hp = 40; const he = Pl.heals; key('heal'); run(1.4); ok('약 쓰기', Pl.hp > 75 && Pl.heals === he - 1, Pl.hp | 0); Pl.baby.calm = 20; Pl.baby.cry = true; run(3, () => { I.k.soothe = true; at(31, 47, 31, 40); }); ok('아두 달래기', !Pl.baby.cry, Pl.baby.calm | 0);
// 회피
base(); { const p = [...Pl.p]; I.k.run = true; I.hit.run = true; I.k.l = true; G.step(.05); I.hit = {}; I.k = { l: true }; I.up.run = true; G.step(.03); I.up = {}; const inv = Pl.inv > 0; run(.35); ok('회피', inv && Math.hypot(Pl.p[0] - p[0], Pl.p[2] - p[2]) > 1, Math.hypot(Pl.p[0] - p[0], Pl.p[2] - p[2]).toFixed(1) + 'm'); }
// 폭발·상점·저장
go(1); G.main = null; G.scene(false); Pl.coins = 200; G.shop('시술소'); const bt = [...document.querySelectorAll('#menu .shop button')]; const mh = Pl.maxHp, co = Pl.coins; bt[0].click(); ok('강화 구매', Pl.maxHp > mh && Pl.coins < co, `최대 체력 ${mh}→${Pl.maxHp}`); G.closeShop(); ok('상점 닫기', G.mode === 'play');
G.S = { jy: 1, mz: 1 }; G.save(3); const sv = G.saved(); ok('저장', sv && sv.act === 3 && sv.S.mz === 1 && sv.p.coins === Pl.coins, JSON.stringify(sv?.p).slice(0, 120)); G.toTitle(); G.ui.open('title'); const b1 = document.querySelector('#menu button'); ok('이어서 하기 단추', /이어서/.test(b1.textContent), b1.textContent); b1.click(); ok('이어서 시작', G.act === 3 && G.mode === 'play' && G.S.mz === 1 && Pl.maxHp > mh);
// 죽음과 다시 시작, 멈춤
run(.5); Pl.hp = 1; Pl.inv = 0; G.lockIn = false; Pl.hurt(50, null, { red: 1 }); for (let i = 0; i < 200 && G.mode === 'play'; i++) G.step(.033); ok('쓰러짐 화면', G.mode === 'dead' && /쓰러/.test(document.querySelector('#menu').textContent)); document.querySelector('#menu button').click(); ok('다시 시작', G.mode === 'play' && Pl.hp > 50 && G.act === 3); G.pause(); ok('멈춤', G.mode !== 'play' && /멈춤/.test(document.querySelector('#menu').textContent), G.mode); G.resume(); ok('계속하기', G.mode === 'play');
// 멈춘 채로 나가도 소리가 돌아오는지
if (!G.au.C) { document.querySelector('#go')?.click(); await sl(1500); } const run1 = async () => { for (let i = 0; i < 60 && G.au.C.state !== 'running'; i++) await sl(50); return G.au.C.state; }; G.pause(); await sl(400); G.retry(); ok('멈춤 뒤 저장 지점부터: 소리', (await run1()) === 'running', G.au.C.state); G.pause(); await sl(400); G.toTitle(); ok('멈춤 뒤 처음 화면: 소리', (await run1()) === 'running', G.au.C.state);
// 붙잡힌 이 풀어 주기 → 세 번째 결말 조건
for (const e of Object.keys(G.opt)) void e; const bad = R.filter((r) => r[0] === '실패'); await post({ 합계: `${R.length - bad.length}/${R.length}` }); for (const r of R) await post({ r });

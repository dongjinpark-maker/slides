// 불러오는 동안 화면 글자를 가림막 뒤에서 한 번씩 그려 둔다. 크롬은 처음 그리는 글자·막대에서 잠깐 멈추기 때문이다
import { FOES } from './boss.js';
const tick = () => new Promise((r) => { let d = 0; const f = () => { if (!d) { d = 1; r(); } }; requestAnimationFrame(() => requestAnimationFrame(f)); setTimeout(f, 300); });
export async function warm(G, prog) {
  const ui = G.ui, load = document.querySelector('#load'), h = G.hero, foe = { D: FOES.xiahou, hp: 100, hpM: 100, po: 0 }, q = document.querySelector.bind(document); load.style.background = 'rgba(11,7,5,.985)'; const t0 = G.gt; h.hasSword = true;
  ui.hud(true); ui.bars(false); ui.foe(foe); ui.goal('기수를 쓰러뜨리십시오'); const step = async (i) => {
    foe.hp = 100 - i * 6; foe.po = i * 7; h.hp = 100 - i * 6; h.cmdN = i % 5; h.cuts = i % 2; h.sword = i % 3 === 0; G.cnt[0] = 3000 - i * 13; G.cnt[1] = 5200 - i * 31; ui.mark([i * 3 - 10, 4, -60 - i * 9]); ui.combo(3 + i * 4); if (i % 3 === 0) ui.gap(1.5);
    if (i % 4 === 0) { ui.hint([['W A S D', '이동'], ['왼쪽 버튼', '베기'], ['F', '돌격 명령']], 9); ui.line('조운', '전군, 나를 따르라!', 3); ui.toast('방패 줄은 정면으로 뚫리지 않습니다', 3); } if (i % 4 === 1) { ui.toast('돌격!', 3, 'big'); ui.danger(); ui.hurt(.9, [1, 0]); ui.pulse('cut'); ui.pulse('cmd'); } if (i % 4 === 2) { if (i === 6) ui.banner('박망성을 빼앗았다', '성루에 劉曹 깃발이 걸렸습니다', 4, 'low'); else ui.banner('기수를 쓰러뜨렸다', '부대가 흩어집니다', 2); ui.boss(FOES.guan); ui.line('하후은', '이 검이 청강검이다', 3); } if (i % 4 === 3) { ui.item('青釭', '청강검', '쇠를 진흙처럼 벤다'); ui.place('건안 십삼년 가을', '박망 벌판'); ui.bars(i % 8 === 3); }
    ui.c = {}; ui.tick(.05); await tick(); prog?.(i / 16); };
  for (let i = 0; i < 14; i++) await step(i); ui.bars(false); ui.mapBase(2, 0, 'M868 350Q900 270 1030 220'); await tick(); ui.stamp('박망', '劉'); await tick(); ui.$map.hidden = true; ui.$map.innerHTML = ''; q('#title').hidden = false; q('#title').classList.add('on'); q('#title .neon').style.opacity = 1; await tick(); q('#title').classList.remove('on'); q('#title').hidden = true; q('#title .neon').style.opacity = 0;
  for (const k in ui.tm) clearTimeout(ui.tm[k]); ui.$combo.style.opacity = 0; ui.c = {}; ui.fb = null; G.gt = t0; ui.reset(); load.style.background = '';
}

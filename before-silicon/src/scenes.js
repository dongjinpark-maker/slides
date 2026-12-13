'use strict';
/* scenes.js — 장면 1~7. 각 장면은 박자 b 에 대한 함수다: form(b) 는 풀의 배열을, cam(b) 는 카메라를, html 은 화면 글자를 정한다. */
const SC = {
  dieOff(at = [0, -3.2, 0]) { Die.hide(at); Die.hide(at); },
  lb(at, html, cls = '', b = '0') { return `<div class="lb ${cls}" data-at="${at.map((v) => v.toFixed(2)).join(',')}" data-b="${b}"><span>${html}</span></div>`; },
  FULL: 'qemu-system-aarch64 -M virt,secure=on,virtualization=on,mte=on,gic-version=3 -cpu max -smp 4 -m 2G',
  dieCol: (bl) => (bl.kind === 'sec' ? C.sec : bl.kind === 'ana' ? mixc(C.model, C.dim, 0.6) : C.model),
};
(() => {
  const { dieOff, lb } = SC;

  /* ============ 1. 서막: 부팅 로그 ============ */
  (() => {
    const L = DATA.boot.filter((l) => l.length < 100);
    const iModel = L.findIndex((l) => l.includes('Machine model'));
    const X0 = -5.4, Y0 = 3.55, LH = 0.305, SZ = 0.24;
    const yOf = (i) => Y0 - (i + 2.6) * LH;
    Deck.add({
      id: 'boot', title: '부팅 로그', act: '서막', beats: 3,
      src: (b) => (b < 2 ? '실측: QEMU 11.1.0, TCG, x86-64 호스트 · 콘솔 출력에서 고른 줄(원문 그대로) · evidence/boot.log' : '18개월은 설명을 위한 예시입니다. 과제마다 다릅니다.'),
      notes: [
        '로그부터 보여 드립니다. arm64 리눅스 커널이 부팅하는 로그입니다. 커널만 올렸고 루트 파일 시스템은 없습니다. 낯익은 줄들입니다. 메모리 오류를 잡아 주는 MTE 같은 보안 기능이 켜지고, CPU 코어 네 개가 올라오고, 2초쯤에 하이퍼바이저인 pKVM이 준비됩니다.',
        '그런데 둘째 줄을 보십시오. Machine model: linux,dummy-virt. 이 로그를 찍은 하드웨어는 없습니다. 노트북에서 도는 QEMU 프로세스가 이 머신을 에뮬레이션했습니다.',
        '다음 SoC도 지금은 실리콘이 없습니다. 첫 실리콘까지의 기간을 여기서는 18개월로 놓았습니다. 지금 가진 이전 세대 보드에는 다음 SoC의 새 IP가 없어서, 바뀐 동작을 시험할 수 없습니다. 그동안 BSP는 무엇 위에서 개발합니까? 이 발표는 그 질문에 대한 답입니다.',
      ],
      hold: [9, 9, 9],
      html: `
        <div class="blk ct" style="top:calc(var(--u)*2.2)"><div class="sub" data-b="0-0" style="--d:5s;margin-top:0;font-size:calc(var(--u)*1.2);color:var(--dim)">Android BSP에서 다루는 arm64 리눅스 커널의 실제 부팅 로그</div></div>
        <div class="blk ct" style="top:calc(var(--u)*27)">
          <div class="h kin" data-b="1-1">이 로그를 찍은 칩은 <em>없습니다.</em></div>
          <div class="sub" data-b="1-1" style="--d:2.1s">커널 로그의 둘째 줄 — <code>Machine model: linux,dummy-virt</code></div>
        </div>
        <div class="blk tl" style="top:calc(var(--u)*5.5)">
          <div class="h kin" data-b="2" style="white-space:nowrap">첫 실리콘까지 <em class="si">18개월</em>이라고 합시다.</div>
          <div class="sub" data-b="2" style="--d:2.2s">이전 세대 보드에는 다음 SoC의 새 IP가 없습니다. 그때까지 BSP는 무엇 위에서 개발합니까?</div>
        </div>
        ${lb([-9.4, -2.75, 0], '<span class="cy">오늘</span><small>소프트웨어는 이미 부팅한다</small>', 'l dn', '2')}
        ${lb([8.2, -2.75, 0], '<span class="am">첫 실리콘</span><small>T + 18개월 (예시)</small>', 'r dn', '2')}`,
      form(b) {
        dieOff([0, -3, 0]);
        const wide = b === 2;
        const sz = wide ? 0.105 : SZ, lh = wide ? 0.15 : LH, x0 = wide ? -9.4 : X0, y0 = wide ? 2.2 : Y0;
        const cmd1 = '$ qemu-system-aarch64 -M virt,secure=on,virtualization=on,mte=on,gic-version=3 \\';
        const cmd2 = '      -cpu max -smp 4 -m 2G -kernel Image -append "kvm-arm.mode=protected"';
        F.d = 0.1; F.text(cmd1, x0, y0, 0, sz, C.sw, b === 1 ? 0.1 : 1, { dd: 0.012 });
        F.d = 1.1; F.text(cmd2, x0, y0 - lh, 0, sz, C.sw, b === 1 ? 0.1 : 1, { dd: 0.012 });
        L.forEach((l, i) => {
          F.d = b === 0 ? 2.3 + i * 0.16 : i * 0.02;
          const hot = i === iModel;
          const col = hot && b >= 1 ? C.si : /Protected|MTE|Memory Tagging|EL2/.test(l) ? C.model : mixc(C.dim, C.sw, 0.55);
          const a = b === 1 ? (hot ? 1 : i < iModel ? 0.12 : 0) : (wide ? 0.8 : 0.95);
          F.text(l, x0, y0 - (i + 2.6) * lh, 0, sz, col, a);
        });
        if (wide) {   // 시간 축: 오늘 → 첫 실리콘
          F.d = 0.6; F.line(-9.4, -2.3, 0, 8.2, -2.3, 0, C.dim, 0.9, 1.4, 1, 0);
          for (let m = 0; m <= 18; m++) { const x = -9.4 + m * (17.6 / 18); F.d = 0.7 + m * 0.04; F.line(x, -2.3, 0, x, -2.3 + (m % 6 === 0 ? 0.28 : 0.14), 0, m === 18 ? C.si : C.dim, 0.9, 1.2); }
          F.d = 1.5; F.text('T+0', -9.4, -1.8, 0, 0.2, C.model, 0.9, { al: 'l' }); F.text('T+6', -9.4 + 17.6 / 3, -1.8, 0, 0.2, C.dim, 0.9, { al: 'c' });
          F.text('T+12', -9.4 + 17.6 * 2 / 3, -1.8, 0, 0.2, C.dim, 0.9, { al: 'c' }); F.text('T+18', 8.2, -1.8, 0, 0.2, C.si, 1, { al: 'r' });
        }
        return { dur: b === 0 ? 0.5 : 1.6, arc: wide ? 0.25 : 0 };
      },
      cam(b) {
        if (b === 0) return { p: [0, 0.35, 13.2], t: [0, 0.35, 0] };
        if (b === 1) return { p: [X0 + 3.3, yOf(iModel) - 0.55, 6.6], t: [X0 + 3.3, yOf(iModel) - 0.55, 0], omega: 2.2 };
        return { p: [0, 0.4, 19.5], t: [0, 0.2, 0], omega: 1.9 };
      },
      env: (b) => ({ wafer: b === 2 ? 1 : 0, wc: [8.2, 0.9, -1.5], wr: 2.25, wtilt: 1.22, grid: b === 2 ? 0.35 : 0, bgK: b === 2 ? 1 : 0.4, dust: b === 2 ? 1 : 0.3 }),
      fx: (b) => ({ bloom: b === 1 ? 0.9 : 0.6 }),
    });
  })();

  /* ============ 2. 제목 ============ */
  const DIE2 = { c: [3.2, -1.9, 0.6], S: 7.4 };
  Deck.add({
    id: 'title', title: '제목', act: '', beats: 2,
    notes: ['제목입니다. 실리콘보다 먼저. 앞으로 화면에서 청록색은 모델, 곧 소프트웨어로 만든 가짜 칩이고, 호박색은 진짜 실리콘입니다. 흰색은 그 위에서 도는 우리 소프트웨어입니다. 흰색은 두 세계에서 똑같아야 합니다.',
      '오늘 답할 질문은 셋입니다. 첫 실리콘 전에 드라이버와 하드웨어 스펙의 불일치를 찾을 수 있는가. 그러려면 소프트웨어 개발자는 하드웨어를 어디까지 알아야 하는가. AI는 이 일의 어디를 줄여 주는가. 범위부터 말씀드립니다. AP 전체를 모델로 만들자는 이야기가 아닙니다. arm64 커널과 TF-A, TEE, 하이퍼바이저의 공통 코드는 공개된 virt 머신에서 지금 돕니다. 클록, 전원, 핀, DRAM 초기화 같은 SoC 의존 코드는 모델이 없으면 돌지 않고, 대부분 FPGA와 실리콘에서 확인합니다. 오늘 다루는 것은 셋째, 새 IP의 드라이버입니다. 그 IP의 모델이 필요하고, 그 모델은 소프트웨어 담당자가 쓰고 유지합니다.'],
    hold: [8, 18],
    html: `
      <div class="blk tl" style="top:calc(var(--u)*10)">
        <div class="eyebrow" data-b="0-0" style="--d:1.2s">QEMU · 소프트웨어로 만든 SoC</div>
        <div class="h kin" data-b="0-0" style="font-size:calc(var(--u)*6.6);--d:1.5s">실리콘보다 먼저</div>
        <div class="sub" data-b="0-0" style="--d:2.6s;max-width:calc(var(--u)*33)">칩이 나오기 전에 하드웨어와 소프트웨어가 함께 일하는 방법.<br>Android system · security 개발자와 리더를 위한 안내.</div>
        <div class="chips" data-b="0-0" style="--d:3.2s"><span class="chip">모델 — 청록</span><span class="chip w">실리콘 — 호박</span><span class="chip" style="color:#eef4ff;border-color:rgba(255,255,255,.4);background:rgba(255,255,255,.05)">소프트웨어 — 흰색</span></div>
      </div>
      <div class="blk tl" style="top:calc(var(--u)*5.2);width:calc(var(--u)*56)">
        <div class="h m kin" data-b="1">오늘 답할 질문 셋.</div>
        <div class="rows big" data-b="1" style="--d:1.6s">
          <div class="row" style="grid-template-columns:calc(var(--u)*3) 1fr"><i>①</i><span>첫 실리콘 전에 드라이버와 HW 스펙의 <b>불일치</b>를 찾을 수 있는가</span></div>
          <div class="row" style="grid-template-columns:calc(var(--u)*3) 1fr"><i>②</i><span>그러려면 SW 개발자는 <b>HW를 어디까지</b> 알아야 하는가</span></div>
          <div class="row" style="grid-template-columns:calc(var(--u)*3) 1fr"><i>③</i><span><b>AI</b>는 이 일의 어디를 줄여 주는가</span></div>
        </div>
        <div class="sub" data-b="1" style="--d:3s">AP 전체를 모델로 만들자는 이야기가 아닙니다. 범위는 이렇습니다.</div>
        <div class="rows" data-b="1" style="--d:3.4s;margin-top:calc(var(--u)*.9)">
          <div class="row" style="grid-template-columns:calc(var(--u)*13) 1fr"><i>공통 코드</i><span>arm64 커널 · TF-A · TEE의 공통부. 공개 <code>virt</code> 머신에서 지금 돈다</span></div>
          <div class="row" style="grid-template-columns:calc(var(--u)*13) 1fr"><i class="w">SoC 의존 코드</i><span>클록 · 전원 · 핀 · DRAM 초기화. 모델이 없으면 돌지 않는다</span></div>
          <div class="row" style="grid-template-columns:calc(var(--u)*13) 1fr"><i>새 IP의 드라이버</i><span>오늘의 주제. 모델은 <b>SW 담당이 쓰고 유지한다</b></span></div>
        </div>
      </div>`,
    form() {
      const o = DIE2;
      Die.write({ c: o.c, S: o.S, hs: 1.5, style: 0.5, col: SC.dieCol, glow: (b, c) => (c.s > 0.93 ? 0.9 : 0.05), delay: (b, c) => 0.3 + (c.x + c.z) * 0.9 });
      Die.hide([o.c[0], o.c[1], o.c[2]]);
      // 다이 앞뒤에 적힌 기계어: hello 프로그램의 실제 바이트
      const hex = Emu.HELLO.code.map((w) => w.toString(16).padStart(8, '0')).join(' ');
      const x0 = o.c[0] - o.S / 2;
      F.d = 1.4; F.text(hex.slice(0, 44), x0, o.c[1] + 0.02, o.c[2] - o.S / 2 - 0.35, 0.26, C.sw, 0.55, { or: 1, dd: 0.01 });
      F.d = 1.8; F.text(hex.slice(45), x0, o.c[1] + 0.02, o.c[2] + o.S / 2 + 0.4, 0.26, C.sw, 0.55, { or: 1, dd: 0.01 });
      return { dur: 2.2, arc: 1.2 };
    },
    cam: (b) => (b === 1 ? { p: [-5.2, 3.6, 13.8], t: [-4.0, 2.3, 0], omega: 1.6 } : { p: [-1.6, 2.6, 12.6], t: [0.9, -0.9, 0], omega: 2.0 }),
    env: () => ({ wafer: 0.95, wc: [15.5, -0.6, -30], wr: 4.6, wtilt: 1.38, grid: 0.6, floor: -1.92 }),
  });

  /* ============ 3. 소프트웨어가 보는 하드웨어 ============ */
  (() => {
    const o = { c: [1.6, -1.9, 0.4], S: 7.0 };
    const MAP = [
      ['0x0000_0000', 'FLASH', '부트 ROM · 펌웨어 이미지'],
      ['0x0800_0000', 'GIC', '인터럽트 컨트롤러'],
      ['0x0900_0000', 'UART  pl011', '직렬 콘솔'],
      ['0x0901_0000', 'RTC   pl031', '시계'],
      ['0x0903_0000', 'GPIO  pl061', '전원 버튼'],
      ['0x0a00_0000', 'VIRTIO-MMIO', '디스크 · 네트워크 · 입력 (32칸)'],
      ['0x0e00_0000', 'SECURE RAM', 'secure=on일 때'],
      ['0x1000_0000', 'PCIE', 'PCIe 장치 창'],
      ['0x4000_0000', 'RAM', '메인 메모리'],
    ];
    const MX0 = 1.0, MX1 = 5.4, RY = (i) => -2.85 + i * 0.7, RH = 0.54;
    const names = { cpu0: 'CPU big', cpu1: 'CPU mid', cpu2: 'CPU little', npu: 'NPU', gpu: 'GPU', modem: 'MODEM', isp: 'ISP', sec: '보안 블록 · TRNG · OTP · 암호 가속기', ufs: 'UFS', ddr: 'DRAM 제어', gic: 'GIC', uart: 'UART', tmr: 'TIMER', pmu: 'PMU · PLL · PHY' };
    Deck.add({
      id: 'view', title: '소프트웨어가 보는 하드웨어', act: '1막 · QEMU는 무엇인가', beats: 3,
      src: (b) => (b === 0 ? '배치는 설명을 위한 예시이며 특정 제품의 것이 아닙니다.' : 'QEMU virt 머신의 메모리 맵(hw/arm/virt.c, QEMU 11.1). 칸의 높이는 크기에 비례하지 않습니다.'),
      cmd: (b) => (b === 0 ? '' : 'qemu-system-aarch64 -M virt'),
      notes: [
        '하드웨어 설계자가 보는 SoC는 이렇습니다. CPU 클러스터, GPU, NPU, 모뎀, 그리고 우리가 관심 있는 보안 블록. 트랜지스터 수십억 개가 들어 있습니다.',
        '그런데 소프트웨어는 이것을 이렇게 보지 않습니다. 부트로더와 커널, TEE가 보는 것은 주소 공간입니다. 이것은 QEMU의 virt 머신이 제공하는 실제 메모리 맵입니다. 0x0900_0000에 UART가, 0x4000_0000부터 RAM이 있습니다. 방금 본 로그의 earlycon 주소가 바로 이것입니다.',
        '소프트웨어가 하드웨어에 의존하는 지점은 세 가지 인터페이스입니다. 레지스터의 동작, 메모리 맵, 인터럽트. device tree의 reg와 interrupts가 기술하는 바로 그것입니다. 단순한 MMIO 장치에서는 이 셋부터 맞춥니다. 캐시나 전원 상태처럼 여기에 잡히지 않는 것은 뒤에서 한계로 다룹니다. DMA는 버퍼 공유와 IOMMU까지 모델과 시험이 따로 필요해서 오늘 범위에서 뺐습니다. -M virt 는 이 메모리 맵 하나를 고르는 옵션입니다.',
      ],
      hold: [8, 10, 11],
      html: `
        <div class="blk tl">
          <div class="h kin" data-b="0-0">하드웨어는 이렇게 생겼습니다.</div>
          <div class="sub" data-b="0-0" style="--d:1.9s">블록 수십 개, 트랜지스터 수십억 개.</div>
        </div>
        <div class="blk tl" style="width:calc(var(--u)*36)">
          <div class="h kin" data-b="1-1">소프트웨어는<br>이렇게 봅니다.</div>
          <div class="sub" data-b="1-1" style="--d:2.2s">부트로더 · 커널 · TEE가 접근하는 것은 <b>메모리 맵</b>입니다.<br>device tree의 <code>reg</code>가 가리키는 주소입니다.</div>
        </div>
        <div class="blk tl" style="width:calc(var(--u)*37)">
          <div class="h m kin" data-b="2">MMIO 장치에서<br>먼저 맞출 것은<br><em>이 세 가지</em>입니다.</div>
          <div class="rows" data-b="2" style="--d:2.4s;grid-template-columns:1fr">
            <div class="row" style="grid-template-columns:calc(var(--u)*8) 1fr"><i>레지스터</i><span>이 오프셋에 쓰면 이렇게 동작한다</span></div>
            <div class="row" style="grid-template-columns:calc(var(--u)*8) 1fr"><i>메모리 맵</i><span>어느 주소에 무엇이 있다 <small>DT의 reg</small></span></div>
            <div class="row" style="grid-template-columns:calc(var(--u)*8) 1fr"><i class="v">인터럽트</i><span>어느 IRQ로 알린다 <small>DT의 interrupts</small></span></div>
          </div>
          <div class="sub" data-b="2" style="--d:3.4s">구현하는 쪽이 꼭 실리콘일 필요는 없습니다. <small>캐시 · 전원 상태는 뒤의 한계에서 다룹니다. DMA는 오늘 범위 밖입니다.</small></div>
        </div>
        ${Object.keys(names).map((id) => { const p = Die.pos(o, id); const big = /cpu|gpu|npu|modem|isp|sec/.test(id); return lb([p[0], p[1] + (big ? 0.75 : 0.5), p[2]], names[id], 'pill ' + (id === 'sec' ? 'vi ' : '') + (big ? '' : 'tiny'), '0-0'); }).join('')}
        ${MAP.map((m, i) => lb([MX1 + 0.35, RY(i), 0], m[2], 'l tiny', '1')).join('')}`,
      form(b) {
        if (b === 0) {
          Die.write({ c: o.c, S: o.S, style: 0.5, col: SC.dieCol, glow: (bl, c) => (c.s > 0.95 ? 0.8 : 0.04), delay: (bl, c) => c.s * 0.4 });
          Die.hide(o.c);
          Die.blocks.forEach((bl, i) => {   // 블록 테두리
            const x0 = o.c[0] - o.S / 2 + bl.x * o.S, z0 = o.c[2] - o.S / 2 + bl.z * o.S, x1 = x0 + bl.w * o.S, z1 = z0 + bl.d * o.S, y = o.c[1] + 0.01;
            const c = bl.kind === 'sec' ? C.sec : C.model; F.d = 0.5 + i * 0.05;
            F.line(x0, y, z0, x1, y, z0, c, 0.5, 1); F.line(x1, y, z0, x1, y, z1, c, 0.5, 1); F.line(x1, y, z1, x0, y, z1, c, 0.5, 1); F.line(x0, y, z1, x0, y, z0, c, 0.5, 1);
          });
          return { dur: 1.8, arc: 0.8 };
        }
        // 주소 지도: 다이의 상자들이 벽돌이 되어 칸을 채운다
        const N = Die.n, per = Math.floor(N / MAP.length), cols = 62, rows = Math.ceil(per / cols);
        const bw = (MX1 - MX0) / cols, bh = RH / rows;
        const base = F.d;
        for (let k = 0; k < N; k++) {
          const r = Math.min(MAP.length - 1, Math.floor(k / per)), j = k - r * per, cx = j % cols, cy = Math.floor(j / cols);
          const hot = b === 2 && (r === 2 || r === 1);
          const c = r === 6 ? C.sec : r === 1 && b === 2 ? C.sec : r === 8 ? mixc(C.model, C.sw, 0.25) : C.model;
          F.d = base + r * 0.07 + Die.cells[k].s * 0.5;
          const a = cy < rows ? (b === 2 ? (hot ? 1 : 0.3) : 0.9) : 0;
          F.box(MX0 + (cx + 0.5) * bw, RY(r) - RH / 2 + (cy + 0.5) * bh, 0, bw * 0.78, bh * 0.74, 0.22, c, a, hot ? 0.3 : 0.0, 0.5, 0);
        }
        F.d = base; Die.hide([2.8, 0, 0]);
        MAP.forEach((m, i) => {
          const dim = b === 2 && i !== 2 && i !== 1;
          F.d = 0.9 + i * 0.08;
          F.text(m[0], MX0 - 0.3, RY(i), 0, 0.3, i === 6 ? C.sec : C.model, dim ? 0.3 : 1, { al: 'r' });
          F.text(m[1], MX0 + 0.16, RY(i), 0.22, 0.27, C.sw, dim ? 0.35 : 1);
        });
        if (b === 2) {   // CPU 와 세 가지 약속
          F.d = 0.5; F.box(-4.9, -2.25, 0, 1.4, 1.4, 0.5, C.sw, 0.9, 0.12, 0, 0);
          F.text('CPU', -4.9, -2.25, 0.3, 0.4, C.sw, 1, { al: 'c' });
          F.d = 0.9; F.line(-4.2, -2.0, 0, MX0 - 2.4, RY(2), 0, C.sw, 0.95, 2.2, 1, 0.9);
          F.text('str w2,[x0]', -3.9, -1.5, 0, 0.2, C.sw, 0.9);
          F.d = 1.3; F.line(MX0 - 2.4, RY(1), 0, -4.2, -2.5, 0, C.sec, 0.95, 2.2, 1, 0.7);
          F.text('IRQ', -3.0, -2.8, 0, 0.2, C.sec, 0.9);
        }
        return { dur: 1.9, arc: 0.4, arcBox: b === 1 ? 2.2 : 0 };
      },
      cam: (b) => (b === 0 ? { p: [0.4, 7.4, 9.6], t: [1.0, -1.5, 0.3] } : { p: [0, 0.1, 14], t: [0, 0.1, 0] }),
      env: (b) => ({ grid: b === 0 ? 0.6 : 0.18, floor: b === 0 ? -1.92 : -3.6 }),
    });
  })();

  /* ============ 번역(TCG) ============ */
  (() => {
    const G = ['40080008  38401422  ldrb w2, [x1], #1', '4008000c  34000062  cbz  w2, 40080018'];
    const OPS = DATA.ops.filter((l) => !l.startsWith('----'));
    const HOST = DATA.host.slice(4, 21).map((h) => h[1].replace('QWORD PTR ', '').replace('*1]', ']'));
    const nHost = DATA.host.length - 4;   // 끝의 정렬용 nop 4개는 뺀다
    const GX = -8.0, OX = -3.9, HX = 2.6, TOP = 2.2, TY0 = 1.35;
    const LHO = 0.262, LHH = 0.3, GS = 0.275, GA = Atlas.adv * GS;
    const iTlb = [7, 8];                  // HOST 안에서: cmp/jne — 이 주소가 RAM인가
    // 같은 일을 하는 줄끼리 같은 색: 읽기 / 하나 늘리기 / 0이면 분기
    const KC = { load: C.sw, inc: C.ok, br: C.sec };
    const opKind = (l) => (/^qemu_ld/.test(l) ? 'load' : /^add_i64 loc2,loc2/.test(l) ? 'inc' : /^brcond_i64/.test(l) ? 'br' : '');
    const hostKind = (i) => (i === 10 ? 'load' : i === 12 ? 'inc' : i === 15 || i === 16 ? 'br' : '');
    const jit = DATA.jit.join(' ');
    const TBN = (/TB count\s+(\d+)/.exec(jit) || [0, '0'])[1], EXP = (/expansion ratio: ([\d.]+)/.exec(jit) || [0, '0'])[1];
    let run = { i: 0, t: 0, n: 0 };
    Deck.add({
      id: 'tcg', title: '번역', act: '3막 · 어떻게 움직이는가', beats: 2, bmap: [0],
      src: (b) => (b === 1 ? '실측: QEMU 11.1.0 -d in_asm,op,out_asm · evidence/tcg.log · 통계는 모니터의 info jit(리눅스 커널을 16초쯤 부팅시킨 뒤) · evidence/monitor.txt' : '실측: QEMU 11.1.0 -d in_asm,op,out_asm · 블록 0x40080008의 주요 줄 · 전체는 evidence/tcg.log (호스트 기계어는 objdump로 풀었습니다)'),
      cmd: () => 'qemu-system-aarch64 -M virt -cpu max -kernel hello.elf -d in_asm,op,out_asm',
      notes: [
        '번역의 실제 결과를 한 번만 봅니다. hello 프로그램의 A64 명령 두 개가 TCG op라는 아키텍처 중립 IR 스무 개가 되고, 호스트의 x86-64 명령 마흔네 개가 됩니다. 화면에는 주요 연산만 골랐습니다. ldrb가 qemu_ld가 되고, movzx가 됩니다. 같은 색이 같은 연산입니다. 화면에서 뺀 줄은 게스트 레지스터를 싣고 내리는 코드와 주소 변환입니다. 번역한 블록은 캐시에 남고, 이 블록은 한 번 번역되어 열한 번 실행됐습니다.',
        '번역은 한 번입니다. TB는 캐시에 남고, 같은 조건으로 다시 오면 그대로 실행됩니다. 이 TB는 한 번 번역되고 열한 번 실행됐습니다. 호박색 두 줄은 softmmu TLB 조회입니다. 적중하면 호스트 메모리를 바로 읽고, 아니면 slow path로 가서 페이지 테이블을 걷거나 MMIO 콜백을 부릅니다.',
      ],
      hold: [16, 13],
      html: `
        <div class="blk tl" style="top:calc(var(--u)*5.2);width:calc(var(--u)*86)">
          <div class="h m kin" data-b="0-0" style="white-space:nowrap">A64 → <em>TCG IR</em> → 호스트 기계어로 번역합니다.</div>
          <div class="h m kin" data-b="1" style="position:absolute;top:0;left:0;white-space:nowrap">번역은 <em>한 번</em>. 이후는 TB 캐시에서 실행합니다.</div>
        </div>
        <div class="blk bl" style="width:calc(var(--u)*88);bottom:calc(var(--u)*8.5)">
          <div class="sub" data-b="0-0" style="--d:1.8s;position:absolute;bottom:0">A64 명령 <b>2개</b> → TCG op <b>${OPS.length}개</b> → x86-64 명령 <b>${nHost}개</b>. 주요 연산만 보였습니다. 같은 색이 같은 연산입니다.<br><span style="color:#eef4ff">●</span> 바이트 load　<span style="color:var(--ok)">●</span> 포인터 +1　<span style="color:var(--sec)">●</span> 0이면 분기　　번역한 블록은 캐시에 남습니다. 이 블록은 번역 1회, 실행 11회.</div>
          <div class="sub" data-b="1" style="--d:1.6s;position:absolute;bottom:0">번역 <b>1</b>회 · 실행 <b id="tcg-n">0</b>회<br><span style="color:var(--si)">호박색 두 줄</span> — softmmu TLB 조회. 적중하면 RAM 직접 접근, 아니면 slow path<br><small>리눅스 부팅 16초 시점에 TB ${Number(TBN).toLocaleString('en-US')}개. 호스트 코드는 게스트의 평균 ${EXP}배.</small></div>
        </div>
        ${lb([GX, TY0 + 0.75, 0], '<span class="cy">게스트</span> · A64 명령 2개', 'l', '0')}
        ${lb([OX, TY0 + 0.75, 0], '<span class="cy">TCG IR</span> · op ' + OPS.length + '개 가운데 3개', 'l', '0')}
        ${lb([HX, TY0 + 0.75, 0], '<span class="cy">호스트</span> · x86-64 ' + nHost + '개 가운데 4개', 'l', '0')}`,
      form() {
        dieOff();
        // 주요 연산만, 크게. 같은 일을 하는 줄끼리 같은 색
        const SZ = 0.33, LH = 0.66, adv = Atlas.adv * SZ;
        F.d = 0.2; F.text('ldrb w2, [x1]', GX, TY0, 0, SZ, KC.load, 1); F.text(', #1', GX + 13 * adv, TY0, 0, SZ, KC.inc, 1);
        F.d = 0.35; F.text('cbz  w2, 40080018', GX, TY0 - LH * 2, 0, SZ, KC.br, 1);
        const row = { load: 0, inc: 1, br: 2 };
        OPS.filter(opKind).forEach((l, i) => { const k = opKind(l); F.d = 0.5 + i * 0.1; F.text(l.length > 30 ? l.slice(0, 29) + '…' : l, OX, TY0 - row[k] * LH, 0, 0.29, KC[k], 1); });
        HOST.forEach((l, i) => { const k = hostKind(i); if (!k) return; F.d = 0.8 + i * 0.03; F.text(l, HX, TY0 - (i === 16 ? 3 : row[k]) * LH, 0, SZ, KC[k], 1); });
        F.d = 0.6;
        [0, 1, 2].forEach((r) => { F.line(GX + 19 * adv, TY0 - (r === 2 ? 2 : r === 1 ? 0.5 : 0) * LH, 0, OX - 0.3, TY0 - r * LH, 0, C.dim, 0.5, 1.2); F.line(OX + 31 * Atlas.adv * 0.29, TY0 - r * LH, 0, HX - 0.3, TY0 - r * LH, 0, C.dim, 0.5, 1.2); });
        return { dur: 1.5, arc: 0.6, spawn: [GX + 2.5, TY0, 0] };
      },
      beat() { run = { i: 0, t: 0, n: 0 }; const e = document.getElementById('tcg-n'); if (e) e.textContent = '0'; },
      draw(S) {
        if (S.bi !== 1 || S.bt < 1.6) return;
        // 실행 커서: 캐시에 있는 호스트 블록을 열한 번 돈다 ("Hello, SoC\n" 열한 글자)
        run.t += S.dt;
        const per = 0.05;
        while (run.t > per && run.n < 11) { run.t -= per; run.i++; if (run.i >= HOST.length) { run.i = 0; run.n++; document.getElementById('tcg-n').textContent = run.n; Sound.step(); } }
        if (run.n < 11) {
          const y = TOP - run.i * LHH;
          IM.box(HX + 2.4, y, -0.05, 5.4, LHH * 0.92, 0.02, C.sw, 0.5, 0.5, 0, 0);
          IM.text('▶', HX - 0.5, y, 0, 0.25, C.sw, 1);
        }
      },
      cam: () => ({ p: [0, 0.75, 14.2], t: [0, 0.75, 0] }),
      env: () => ({ grid: 0.15, floor: -3.7 }),
      fx: () => ({ bloom: 0.4 }),
    });
  })();

  /* ============ 5. 장치는 함수다 ============ */
  (() => {
    const H = Emu.HELLO;
    const LX = -8.0, LY = 2.05, LH = 0.37;
    const RAMY = 1.5, UARTY = -0.5, SX0 = 1.2, SX1 = 4.9, BX = -0.2;
    let m = null, out = '', acc = 0, wait = 0, lastMmio = 0, lastRam = 0;
    const reset = () => { out = ''; m = Emu.hello((c) => { out += c; Sound.char(); }); acc = 0; wait = 0; };
    Deck.add({
      id: 'device', title: '장치 모델은 콜백이다', act: '1막 · QEMU는 무엇인가', beats: 3,
      src: (b) => (b === 2 ? '설명을 위해 줄인 코드입니다. QEMU 11.1의 실제 hw/char/pl011.c는 729줄입니다.' : '이 페이지가 실행 중: aarch64-linux-gnu-gcc로 어셈블한 기계어 8개(32바이트) · 같은 바이너리가 QEMU 11.1에서 같은 글자를 냅니다 · evidence/hello.S'),
      cmd: () => 'qemu-system-aarch64 -M virt -cpu max -kernel hello.elf -serial stdio',
      notes: [
        '장치 모델이 무엇인지 프로그램 하나로 봅니다. 명령 여덟 개, 32바이트. 문자열을 한 글자씩 읽어 0x0900_0000번지에 씁니다. 이 화면은 그림이 아닙니다. 이 페이지 안의 작은 인터프리터가 진짜 기계어를 실행합니다.',
        '실행합니다. ldrb는 주소가 RAM이라 메모리에서 바로 읽습니다. str이 0x0900_0000에 쓰는 순간은 다릅니다. 그 주소는 MMIO 영역이라 pl011의 write 콜백이 불리고, 콜백이 문자를 터미널로 내보냅니다.',
        '그 함수가 이것입니다. 장치 모델의 본체는 읽기 콜백과 쓰기 콜백입니다. 오프셋 0에 쓰면 글자를 내보낸다. 레지스터 정의를 읽기 · 쓰기 콜백과 상태 전이로 구현합니다. 물론 진짜 PL011 모델은 FIFO와 인터럽트, 보레이트 레지스터까지 729줄입니다. 정리하면 이 실행에서 QEMU가 하는 일은 두 가지입니다. TCG로 CPU 명령을 번역해 실행하고, 장치 모델로 MMIO를 처리합니다.',
      ],
      hold: [9, 12, 14],
      html: `
        <div class="blk tl" style="top:calc(var(--u)*5.2);width:calc(var(--u)*86)">
          <div class="h m kin" data-b="0-0" style="white-space:nowrap">베어메탈 코드 8줄을 이 페이지가 <em>직접 실행</em>합니다.</div>
          <div class="h m kin" data-b="1-1" style="position:absolute;top:0;left:0;white-space:nowrap"><code>0x0900_0000</code>에 쓰는 순간, <em>함수</em>가 불립니다.</div>
          <div class="h m kin" data-b="2-2" style="position:absolute;top:0;left:0;white-space:nowrap">레지스터 맵을 콜백으로 구현하면, 그것이 <em>장치 모델</em>입니다.</div>
        </div>
        <div class="blk" style="left:calc(var(--u)*6);top:calc(var(--u)*10.2);width:calc(var(--u)*86)">
          <div class="sub" data-b="0-0" style="position:absolute;--d:2.2s;margin-top:0">문자열을 한 바이트씩 PL011의 데이터 레지스터에 씁니다.</div>
          <div class="sub" data-b="1-1" style="position:absolute;--d:2.2s;margin-top:0"><code>ldrb</code>는 RAM이라 호스트 메모리를 읽습니다. <code>str</code>은 MMIO 영역이라 pl011의 write 콜백으로 갑니다.</div>
          <div class="sub" data-b="2-2" style="position:absolute;--d:2.2s;margin-top:0">레지스터 정의를 읽기 · 쓰기 콜백과 상태 전이로 구현합니다. 이 실행에서 QEMU는 TCG로 CPU 명령을 번역하고, 이런 장치 모델로 MMIO를 처리합니다.</div>
        </div>
        <div class="panel" data-b="2-2" style="right:calc(var(--u)*4);top:calc(var(--u)*14.5);--d:.7s;font-size:calc(var(--u)*1.28)"><span class="t">예시: 장치 모델의 뼈대 (줄임)</span><span class="c">/* 게스트가 이 장치의 레지스터에 쓸 때 불린다 */</span>
<span class="k">static void</span> uart_write(<span class="k">void</span> *opaque, hwaddr off,
                       uint64_t val, <span class="k">unsigned</span> size)
{
    <span class="k">if</span> (off == <span class="w">0x00</span>)              <span class="c">/* UARTDR */</span>
        <span class="hi">qemu_chr_fe_write_all(&amp;s-&gt;chr, &amp;ch, 1);</span>
}
<span class="k">static const</span> MemoryRegionOps uart_ops = {
    .read = uart_read, .write = uart_write,
};</div>
        ${lb([SX1 + 0.3, RAMY, 0], 'RAM<small>호스트 메모리를 그대로 읽고 쓴다</small>', 'l', '0-1')}
        ${lb([SX1 + 0.3, UARTY, 0], '<span class="cy">UART</span><small>MMIO → write 콜백</small>', 'l', '1-1')}
        ${lb([SX0 - 0.35, -2.1, 0], '터미널', 'r tiny', '1-1')}`,
      enter() { reset(); },
      beat(b) { if (b <= 1) reset(); },
      form(b) {
        dieOff();
        const side = b === 2;
        H.asm.forEach((l, i) => {
          F.d = 0.15 + i * 0.07;
          F.text((H.base + i * 4).toString(16), LX, LY - i * LH, 0, 0.24, C.dim, 0.8);
          F.text(H.code[i].toString(16).padStart(8, '0'), LX + 1.25, LY - i * LH, 0, 0.24, C.model, 0.55);
          F.text(l, LX + 2.55, LY - i * LH, 0, 0.27, C.sw, 0.82);
        });
        // 주소 공간의 두 칸
        F.d = 0.5;
        F.box((SX0 + SX1) / 2, RAMY, 0, SX1 - SX0, 0.8, 0.3, C.model, side ? 0 : 0.9, 0.06, 0, 0);
        F.text('0x4008_0020', SX0 + 0.15, RAMY, 0.2, 0.23, C.model, side ? 0 : 1);
        F.text('"Hello, SoC"', SX0 + 1.7, RAMY, 0.2, 0.23, C.sw, side ? 0 : 0.9);
        F.d = 0.7;
        F.box((SX0 + SX1) / 2, UARTY, 0, SX1 - SX0, 0.8, 0.3, mixc(C.model, C.sw, 0.55), side ? 0 : (b >= 1 ? 0.95 : 0.35), b >= 1 ? 0.2 : 0.03, 0, 0);
        F.text('0x0900_0000', SX0 + 0.15, UARTY, 0.2, 0.23, mixc(C.model, C.sw, 0.55), side ? 0 : (b >= 1 ? 1 : 0.4));
        F.text('pl011', SX0 + 1.7, UARTY, 0.2, 0.23, C.sw, side ? 0 : (b >= 1 ? 0.9 : 0.4));
        // 버스
        F.d = 0.9;
        const la = side ? 0.12 : 0.7;
        F.line(LX + 6.2, 0.5, 0, BX, 0.5, 0, C.dim, la, 1.4);
        F.line(BX, 0.5, 0, BX, RAMY, 0, C.dim, la, 1.4); F.line(BX, RAMY, 0, SX0, RAMY, 0, C.dim, la, 1.4);
        F.line(BX, 0.5, 0, BX, UARTY, 0, C.dim, la, 1.4); F.line(BX, UARTY, 0, SX0, UARTY, 0, C.dim, la, 1.4);
        if (b >= 1) { F.d = 1.0; F.line((SX0 + SX1) / 2, UARTY - 0.4, 0, (SX0 + SX1) / 2, -1.6, 0, mixc(C.model, C.sw, 0.55), side ? 0 : 0.9, 1.6, 1, 1.2); }
        return { dur: 1.5, arc: 0.7 };
      },
      draw(S) {
        if (!m) return;
        const b = S.bi;
        lastMmio = Math.max(0, lastMmio - S.dt * 2.2); lastRam = Math.max(0, lastRam - S.dt * 2.2);
        if (b >= 1 && S.bt > 1.2) {
          if (m.halted) { wait += S.dt; if (wait > 2.6) reset(); }
          else {
            acc += S.dt;
            const per = b === 1 ? 0.16 : 0.1;
            while (acc > per && !m.halted) {
              acc -= per; const r = m.step();
              if (r.mmio) lastMmio = 1; else if (r.txt === 'ldrb') lastRam = 1;
              Sound.step();
            }
          }
        }
        if (S.bt < 0.9) return;
        // PC 표시
        const i = clamp(Math.round((m.pc - H.base) / 4), 0, 7), y = LY - i * LH;
        IM.box(LX + 2.9, y, -0.06, 6.2, LH * 0.86, 0.02, C.model, 0.55, 0.35, 0, 0);
        IM.text('▶', LX - 0.35, y, 0, 0.26, C.sw, 1);
        // 레지스터
        const hx = (v) => '0x' + (v >>> 0).toString(16).padStart(8, '0');
        const w2 = m.x[2] & 255;
        IM.text('x0 ' + hx(m.x[0]), LX, -1.45, 0, 0.24, C.model, 0.9);
        IM.text('x1 ' + hx(m.x[1]), LX, -1.78, 0, 0.24, C.model, 0.9);
        IM.text('w2 ' + hx(m.x[2]) + (w2 >= 32 && w2 < 127 ? "  '" + String.fromCharCode(w2) + "'" : ''), LX, -2.11, 0, 0.24, C.sw, 0.95);
        if (b === 2) return;
        // 버스 위의 접근
        if (lastRam > 0) { IM.line(BX, RAMY, 0, SX0, RAMY, 0, C.model, lastRam, 3.2); IM.box((SX0 + SX1) / 2, RAMY, 0, SX1 - SX0, 0.8, 0.3, C.model, lastRam * 0.7, 0.8, 0, 0); }
        if (lastMmio > 0) { IM.line(BX, UARTY, 0, SX0, UARTY, 0, C.sw, lastMmio, 3.6); IM.box((SX0 + SX1) / 2, UARTY, 0, SX1 - SX0, 0.8, 0.3, mixc(C.model, C.sw, 0.55), lastMmio, 1.3, 0, 0); }
        // 터미널 출력
        if (b >= 1) {
          const txt = out.replace('\n', '');
          IM.text(txt, SX0, -2.1, 0, 0.6, C.sw, 1);
          if (!m.halted || (S.T * 2) % 1 < 0.5) IM.text('█', SX0 + txt.length * Atlas.adv * 0.6, -2.1, 0, 0.6, C.sw, 0.9);
        }
      },
      cam: () => ({ p: [-0.6, 0.55, 13.6], t: [-0.6, 0.55, 0] }),
      env: () => ({ grid: 0.15, floor: -3.7 }),
    });
  })();

  /* ============ 6·7. EL 타워 ============ */
  const NX = -0.2, SX = 4.35, TW = 4.15;                   // normal / secure 열의 중심과 너비
  const EY = [2.45, 1.2, -0.05, -1.4], EH = 1.02;        // EL0..EL3 의 높이
  const FLOORS = [
    { k: 'n0', x: NX, y: EY[0], w: TW, tag: 'EL0', role: 'apps', name: 'Android userspace', c: C.model },
    { k: 'n1', x: NX, y: EY[1], w: TW, tag: 'EL1', role: 'kernel', name: 'Linux GKI', c: C.model },
    { k: 'n2', x: NX, y: EY[2], w: TW, tag: 'EL2', role: 'hypervisor', name: 'pKVM', c: C.model },
    { k: 's0', x: SX, y: EY[0], w: TW, tag: 'S-EL0', role: 'trusted apps', name: 'Trusted Apps', c: C.sec },
    { k: 's1', x: SX, y: EY[1], w: TW, tag: 'S-EL1', role: 'TEE OS', name: 'Trusty / OP-TEE', c: C.sec },
    { k: 's2', x: SX, y: EY[2], w: TW, tag: 'S-EL2', role: 'SPMC', name: 'Hafnium', c: C.sec },
    { k: 'e3', x: (NX + SX) / 2, y: EY[3], w: TW * 2 + (SX - NX - TW), tag: 'EL3', role: 'secure monitor', name: 'TF-A  BL31', c: C.sw },
  ];
  /* lit: 켜진 층의 집합, named: 제품 이름을 보일지 */
  function tower(lit, named, dim = 1) {
    FLOORS.forEach((f, i) => {
      const on = lit.includes(f.k);
      F.d = 0.2 + i * 0.07;
      F.box(f.x, f.y, 0, f.w, EH, 0.9, f.c, (on ? 0.95 : 0.16) * dim, on ? 0.12 : 0, 0, 0);
      F.text(f.tag, f.x - f.w / 2 + 0.22, f.y + 0.2, 0.48, 0.22, f.c, (on ? 0.95 : 0.3) * dim);
      F.text(named && on ? f.name : f.role, f.x - f.w / 2 + 0.22, f.y - 0.17, 0.48, named && on ? 0.31 : 0.27, C.sw, (on ? 1 : 0.22) * dim);
    });
    F.d = 0.3;
    F.text('NORMAL WORLD', NX, EY[0] + 0.85, 0, 0.2, C.model, 0.7 * dim, { al: 'c', tr: 1.3 });
    F.text('SECURE WORLD', SX, EY[0] + 0.85, 0, 0.2, C.sec, (lit.includes('s1') ? 0.8 : 0.25) * dim, { al: 'c', tr: 1.3 });
  }
  SC.tower = tower; SC.FLOORS = FLOORS; SC.EY = EY; SC.NX = NX; SC.SX = SX; SC.TW = TW;

  (() => {
    const LIT = [['n0', 'n1'], ['n0', 'n1', 'n2'], ['n0', 'n1', 'n2', 's0', 's1', 's2', 'e3'], ['n0', 'n1', 'n2', 's0', 's1', 's2', 'e3'], ['n0', 'n1', 'n2', 's0', 's1', 's2', 'e3']];
    const strip = (l) => l.replace(/^\[[^\]]*\]\[[^\]]*\] /, '');
    const pick = (re) => strip(DATA.boot.find((l) => re.test(l)) || '');
    const LOG = [/Branch Target/, /Memory Tagging Extension/, /MTE: enabled/, /started at EL2/, /Guarded Control/, /detected: Protected KVM/, /SME2/, /Protected hVHE/].map(pick);
    const CMD = [
      'qemu-system-aarch64 -M virt -cpu max',
      'qemu-system-aarch64 -M virt,virtualization=on -cpu max',
      'qemu-system-aarch64 -M virt,virtualization=on,secure=on -cpu max',
      'qemu-system-aarch64 -M virt,virtualization=on,secure=on,mte=on,gic-version=3 -cpu max -kernel Image -append kvm-arm.mode=protected',
      'qemu-system-aarch64 -M virt,virtualization=on,secure=on,mte=on,gic-version=3 -cpu max -smp 4 -m 2G -kernel Image -append kvm-arm.mode=protected',
    ];
    Deck.add({
      id: 'stack', title: '옵션이 층을 더한다', act: '4막 · 만들고 돌리기', beats: 5, bmap: [2, 3, 4],
      src: (b) => [
        'QEMU 문서 system/arm/virt: secure, virtualization, mte 옵션은 기본이 꺼짐입니다.',
        'QEMU 문서 system/arm/virt · 실측 로그 "CPU: All CPU(s) started at EL2"',
        'QEMU 문서 system/arm/virt: secure, virtualization, mte 옵션은 기본이 꺼짐입니다. secure=on 은 secure UART · secure flash · 16MB secure RAM을 더합니다 · 실측 로그 "CPU: All CPU(s) started at EL2"',
        '실측: 서막의 로그(시각 열 생략) · QEMU 문서 system/arm/cpu-features(max), system/arm/virt(mte) · 리눅스 문서 admin-guide/kernel-parameters(kvm-arm.mode)',
        'TF-A plat/qemu 문서 · Trusty 빌드 문서(qemu-generic-arm64-test-debug) · OP-TEE qemu_v8 문서(Hafnium 구성) · Cuttlefish vm_manager.cc · 실측 로그(pKVM)',
      ][b],
      cmd: (b) => CMD[b],
      notes: [
        '이제 이 명령줄로 우리 소프트웨어 스택을 올립니다. 그림은 exception level입니다. -M virt 와 -cpu max 만 주면 EL1과 EL0만 있는 머신입니다. EL2도 EL3도 없습니다.',
        'virtualization=on 을 붙이면 EL2가 생깁니다. 커널이 EL2에서 시작하고, 하이퍼바이저를 올릴 수 있습니다. pKVM도 여기에 올라갑니다.',
        '이제 이 명령줄로 우리 소프트웨어 스택이 올라갈 층을 만듭니다. 그림은 exception level입니다. -M virt 만 주면 EL1과 EL0뿐입니다. virtualization=on 을 붙이면 EL2가 생겨서 커널이 EL2에서 시작하고 pKVM을 올릴 수 있습니다. secure=on 을 붙이면 EL3와 secure world, 그리고 secure world만 보는 RAM과 UART가 생깁니다. 옵션은 층을 만들 뿐입니다. EL3에서 돌 TF-A와 TEE 이미지는 따로 빌드해서 올립니다.',
        '서막의 로그에서 본 MTE와 pKVM은 성격이 다릅니다. MTE는 CPU 기능입니다. TCG가 구현한 CPU 기능을 폭넓게 켠 -cpu max 와 머신 옵션 mte=on 으로 켭니다. pKVM은 커널 기능입니다. QEMU는 EL2를 제공할 뿐이고, 커널을 kvm-arm.mode=protected 로 부팅해야 합니다. 요점은 CPU 기능과 커널 기능을 같은 머신에서 함께 시험할 수 있다는 것입니다.',
        '그리고 이 층에 올라가는 프로젝트마다 QEMU 지원 구성이 이미 있습니다. TF-A는 QEMU 플랫폼이 있고, Trusty와 OP-TEE는 QEMU용 빌드 타깃과 테스트가 있고, Cuttlefish는 QEMU를 VMM으로 고를 수 있습니다. 프로젝트별 구성이고, 이 층들을 한 번에 올려 본 것은 아닙니다. 서막의 로그에서 실측한 것은 커널과 pKVM까지입니다. 우리 구성으로 묶는 통합은 우리가 할 일입니다.',
      ],
      hold: [8, 8, 14, 12, 13],
      html: `
        <div class="blk tl" style="width:calc(var(--u)*33)">
          <div style="position:relative;height:calc(var(--u)*12.5)">
            <div class="h m kin" data-b="0-0" style="position:absolute"><code>-M virt</code> 만으로는<br>EL1 · EL0뿐입니다.</div>
            <div class="h m kin" data-b="1-1" style="position:absolute"><code>virtualization=on</code><br><em>EL2</em>가 생깁니다.</div>
            <div class="h m kin" data-b="2-2" style="position:absolute">옵션이<br><em>exception level</em>을<br>더합니다.</div>
            <div class="h m kin" data-b="3-3" style="position:absolute">CPU 기능과<br>커널 기능을<br><em>함께</em> 시험합니다.</div>
            <div class="h m kin" data-b="4" style="position:absolute">프로젝트마다<br>QEMU 지원 구성이<br><em>이미</em> 있습니다.</div>
          </div>
          <div style="position:relative">
            <div class="sub" data-b="0-0" style="position:absolute;--d:2s">기본 구성에는 EL2도 EL3도 없습니다. 커널이 EL1에서 시작합니다.</div>
            <div class="sub" data-b="1-1" style="position:absolute;--d:2s">커널이 EL2에서 시작합니다. KVM · pKVM을 올릴 수 있습니다.</div>
            <div class="rows" data-b="2-2" style="position:absolute;--d:2s;width:calc(var(--u)*33.5)">
              <div class="row" style="grid-template-columns:calc(var(--u)*14.5) 1fr"><i>-M virt</i><span>EL1 · EL0뿐이다</span></div>
              <div class="row" style="grid-template-columns:calc(var(--u)*14.5) 1fr"><i>virtualization=on</i><span><b>EL2</b>. 커널이 EL2에서 시작한다</span></div>
              <div class="row" style="grid-template-columns:calc(var(--u)*14.5) 1fr"><i class="v">secure=on</i><span><b>EL3와 secure world</b></span></div>
              <div class="row" style="grid-template-columns:calc(var(--u)*14.5) 1fr"><i class="w">이미지</i><span>TF-A · TEE 이미지는 따로 빌드해 올린다</span></div>
            </div>
            <div data-b="3-3" style="position:absolute;--d:1.6s">
              <div class="rows" style="margin-top:0;width:calc(var(--u)*33.5)">
                <div class="row" style="grid-template-columns:calc(var(--u)*6.5) 1fr"><i>MTE</i><span><b>CPU 기능.</b> <code>-cpu max</code>와 머신 옵션 <code>mte=on</code></span></div>
                <div class="row" style="grid-template-columns:calc(var(--u)*6.5) 1fr"><i class="w">pKVM</i><span><b>커널 기능.</b> QEMU는 EL2를 준다. 커널을 <code>kvm-arm.mode=protected</code>로 부팅한다</span></div>
              </div>
              <div class="panel sm" style="position:relative;margin-top:calc(var(--u)*1.2);font-size:calc(var(--u)*.98);width:max-content"><span class="t">실측: 서막의 콘솔 출력에서</span>${LOG.filter((l) => /MTE: |EL2|Protected hVHE/.test(l)).join('\n')}</div>
            </div>
            <div class="rows" data-b="4" style="position:absolute;--d:2s;width:calc(var(--u)*33)">
              <div class="row" style="grid-template-columns:calc(var(--u)*7.5) 1fr"><i>TF-A</i><span>QEMU 플랫폼. BL1+FIP를 flash.bin으로 묶어 <code>-bios</code>로</span></div>
              <div class="row" style="grid-template-columns:calc(var(--u)*7.5) 1fr"><i class="v">Trusty</i><span>QEMU 빌드 타깃. 빌드하면 테스트까지 돈다</span></div>
              <div class="row" style="grid-template-columns:calc(var(--u)*7.5) 1fr"><i>pKVM</i><span>실측: <small>Protected hVHE mode initialized successfully</small></span></div>
              <div class="row" style="grid-template-columns:calc(var(--u)*7.5) 1fr"><i>Cuttlefish</i><span>VMM으로 QEMU를 고를 수 있다 <small style="white-space:nowrap">--vm_manager=qemu_cli</small></span></div>
              <div class="row" style="grid-template-columns:calc(var(--u)*7.5) 1fr"><i class="w">통합</i><span>프로젝트별 구성이다. 한 번에 올려 본 것이 아니다. 묶는 일은 우리가 한다</span></div>
            </div>
          </div>
        </div>
        ${lb([(NX + SX) / 2, EY[0] + 1.25, 0], '프로젝트별 QEMU 지원 구성', 'up', '4')}`,
      form(b) {
        dieOff();
        tower(LIT[b], b === 4);
        return { dur: 1.4, arc: 0.5 };
      },
      cam: (b) => ({ p: [b === 4 ? -1.2 : -0.9, 0.4, 14.3], t: [-0.9, 0.4, 0] }),
      env: () => ({ grid: 0.25, floor: -2.3 }),
      fx: (b) => ({ bloom: b === 4 ? 0.8 : 0.65 }),
    });
  })();

  /* ============ 7. 멈춘다, 되감는다 ============ */
  (() => {
    const ALL = ['n0', 'n1', 'n2', 's0', 's1', 's2', 'e3'];
    const lanes = [];
    const r = rng(77);
    for (let i = 0; i < 14; i++) lanes.push({ x: (i < 7 ? NX : SX) + 0.35 + (i % 7) * (TW / 2 - 0.6) / 6, ph: r() * 10, sp: 0.6 + r() * 0.8, w: Emu.HELLO.code[i % 8] });
    let flow = 0, speed = 1, tgt = 1;
    Deck.add({
      id: 'time', title: '멈춘다, 되감는다', act: '5막 · 실리콘에서는 못 하는 것', beats: 4, bmap: [1, 2],
      src: (b) => [
        'QEMU 문서 system/gdb: -s 는 TCP 1234에서 gdb를 기다리고, -S 는 gdb가 계속하라고 할 때까지 게스트를 세워 둡니다.',
        '실측: QEMU 11.1.0 -M virt,secure=on -cpu max -S -gdb. 값은 gdb 원격 프로토콜로 읽은 그대로이고, 화면은 gdb 형식으로 옮겨 적었습니다(evidence/rsp.py, 원본 출력은 gdb_el3.txt).',
        '실측: -icount shift=auto,rr=replay,rrsnapshot=… 에서 reverse-step 패킷(bs)을 보낸 결과. QEMU 문서 system/replay.',
        'QEMU 문서 system/replay · devel/tcg-plugins(4.2부터) · devel/tracing',
      ][b],
      cmd: (b) => 'qemu-system-aarch64 -M virt,secure=on -cpu max -kernel hello.elf' + (b >= 2 ? ' -icount shift=auto,rr=replay,rrfile=hello.rr,rrsnapshot=init -drive file=snap.qcow2,if=none,id=rr' : '') + (b >= 1 ? ' -s -S' : ''),
      notes: [
        '여기서부터는 실리콘에서는 하기 어려운 일들입니다. 첫째는 시간입니다. 실제 보드에서 EL3나 secure world 안을 들여다보려면 JTAG 장비가 필요하고, 양산에 가까운 보드일수록 secure 디버그는 막혀 있습니다.',
        '여기서부터는 실리콘에서는 하기 어려운 일들입니다. 첫째는 디버깅입니다. 보드에서 EL3나 secure world 안을 보려면 JTAG 장비가 필요하고, 양산에 가까운 보드일수록 secure 디버그는 막혀 있습니다. 모델에서는 -s -S 옵션을 주면 첫 명령어 앞에서 서고 gdb가 붙습니다. 이것은 실제로 읽은 값입니다. CPSR은 EL3h이고, SCR_EL3도 읽힙니다. 이 구성에서 gdb에 보이는 시스템 레지스터가 307개입니다.',
        '그리고 거꾸로 갑니다. 실행을 녹화해 두면 재생할 때 뒤로도 갈 수 있습니다. str 명령에서 멈춘 다음 reverse-stepi를 두 번 했더니 x1이 한 칸 돌아가고 x2가 읽기 전의 0으로 돌아갔습니다. 이것도 실측입니다. 다만 조건이 있습니다. 미리 기록 모드로 녹화해야 하고, 시작 스냅샷을 담을 드라이브가 필요하며, 기록 모드에서는 vCPU가 단일 스레드로 돕니다. 그래서 전부가 아니라 필요한 실행에 켭니다.',
        '정리하면, 기록 모드로 돌린 실행은 몇 번이든 같은 순서로 replay할 수 있고, 부팅 3분 뒤 상태를 스냅샷으로 저장해 거기서 시작하고, 명령어와 메모리 접근을 전부 trace할 수 있습니다.',
      ],
      hold: [9, 14, 13, 10],
      html: `
        <div class="blk tl" style="width:calc(var(--u)*33)">
          <div style="position:relative;height:calc(var(--u)*12.5)">
            <div class="h m kin" data-b="0-0" style="position:absolute">보드에서는 EL3 · secure world를<br>디버깅하기 어렵습니다.</div>
            <div class="h m kin" data-b="1-1" style="position:absolute"><code>-s -S</code><br>첫 명령어 앞에서<br><em>멈춥니다.</em></div>
            <div class="h m kin" data-b="2-2" style="position:absolute">그리고<br><em>거꾸로</em> 갑니다.</div>
            <div class="h m kin" data-b="3" style="position:absolute">기록한 실행은<br>몇 번이든 재생됩니다.</div>
          </div>
          <div style="position:relative">
            <div class="sub" data-b="0-0" style="position:absolute;--d:2s">JTAG 장비가 필요하고, 양산에 가까운 보드일수록 secure debug는 막혀 있습니다.</div>
            <div class="panel sm" data-b="1-1" style="--d:1.4s;top:0;left:0;font-size:calc(var(--u)*1.25)"><span class="t">실측: EL3에서 멈춘 hello.elf에 gdb를 붙였다</span><span class="c">(gdb)</span> target remote :1234
<span class="c">(gdb)</span> info registers pc cpsr
pc     <span class="k">0x40080000</span>
cpsr   <span class="k">0x400003cd</span>        <span class="c">← EL3h</span>
<span class="c">(gdb)</span> p/x $SCR_EL3
$1 = <span class="k">0x30</span>
<span class="c">gdb에 보이는 시스템 레지스터: 307개</span></div>
            <div class="sub" data-b="1-1" style="position:absolute;top:calc(var(--u)*20.6);--d:2.4s;margin-top:0">보드에서는 JTAG 장비가 필요하고, 양산에 가까울수록 secure debug가 막혀 있습니다.</div>
            <div class="panel sm" data-b="2-2" style="--d:1.4s;top:0;left:0;font-size:calc(var(--u)*1.15)"><span class="t">실측: 녹화한 실행을 뒤로</span><span class="c">(gdb)</span> break *0x40080010     <span class="c"># str w2,[x0]</span>
<span class="c">(gdb)</span> continue
pc <span class="k">0x40080010</span>  x1 <span class="k">0x40080021</span>  x2 <span class="k">0x48</span>
<span class="c">(gdb)</span> <span class="w">reverse-stepi</span>
pc <span class="k">0x4008000c</span>  x1 <span class="k">0x40080021</span>  x2 <span class="k">0x48</span>
<span class="c">(gdb)</span> <span class="w">reverse-stepi</span>
pc <span class="k">0x40080008</span>  x1 <span class="w">0x40080020</span>  x2 <span class="w">0x0</span>
<span class="c">글자를 읽기 전으로 돌아갔다</span></div>
            <div class="sub" data-b="2-2" style="position:absolute;top:calc(var(--u)*20.6);--d:2.4s;margin-top:0">먼저 기록 모드로 녹화합니다. 스냅샷용 드라이브가 필요하고, 필요한 실행에만 켭니다.</div>
            <div class="rows" data-b="3" style="position:absolute;--d:2s;width:calc(var(--u)*33)">
              <div class="row" style="grid-template-columns:calc(var(--u)*7) 1fr"><i>replay</i><span>기록 모드(icount)로 돌린 실행은 <b>같은 순서</b>로 다시 실행된다</span></div>
              <div class="row" style="grid-template-columns:calc(var(--u)*7) 1fr"><i>스냅샷</i><span>부팅 3분 뒤의 상태를 저장해 두고 거기서 시작한다</span></div>
              <div class="row" style="grid-template-columns:calc(var(--u)*7) 1fr"><i>추적</i><span>명령어와 메모리 접근을 전부 기록한다 <small>(-d, TCG 플러그인)</small></span></div>
              <div class="row" style="grid-template-columns:calc(var(--u)*7) 1fr"><i>권한</i><span>JTAG도, 디버그 인증서도 필요 없다</span></div>
            </div>
          </div>
        </div>
        ${lb([(NX + SX) / 2, EY[3] - 0.62, 0.45], '이 실측에서 돈 것은 EL3의 <span class="cy">hello.elf</span>뿐입니다. 위의 층은 구성 예시입니다', 'dn tiny', '1-2')}`,
      enter() { speed = 1; tgt = 1; },
      beat(b) { tgt = [1, 0, -1.5, 0.45][b]; if (b === 1) { Deck.fx.flash = 0.22; Sound.freeze(); } if (b === 2) Sound.freeze(); },
      form(b) { dieOff(); tower(b === 1 || b === 2 ? ['e3'] : ALL, !(b === 1 || b === 2)); return { dur: 1.3, arc: 0.3 }; },
      draw(S) {
        speed += (tgt - speed) * Math.min(1, S.dt * (S.bi === 1 ? 7 : 2.5));
        flow += speed * S.dt;
        const y0 = EY[3] - 0.5, y1 = EY[0] + 0.5, span = y1 - y0;
        const back = speed < -0.05;
        for (const l of lanes) {
          for (let k = 0; k < 4; k++) {
            const u = (((flow * l.sp + l.ph + k * 0.25) % 1) + 1) % 1;
            const y = y0 + u * span;
            const a = Math.sin(u * Math.PI) * 0.85;
            const w = ((l.w >>> (k * 8)) & 255).toString(16).padStart(2, '0');
            IM.text(w, l.x, y, 0.55, 0.17, back ? C.si : C.sw, a, { al: 'c' });
          }
        }
      },
      cam: (b) => (b === 0 ? { p: [-0.9, 0.4, 14.3], t: [-0.9, 0.4, 0] } : b === 3 ? { p: [-1.6, 1.4, 14.6], t: [-0.9, 0.3, 0] } : { p: [0.6, -0.5, 13.6], t: [-1.0, 0.3, 0], omega: 2.2 }),
      env: () => ({ grid: 0.25, floor: -2.3 }),
      fx: (b) => ({ freeze: b === 1 ? 1 : b === 2 ? 0.45 : 0, ca: b === 1 || b === 2 ? 0.0026 : 0.0015, bloom: 0.55 }),
    });
  })();
})();

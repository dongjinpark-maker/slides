'use strict';
/* scenes0.js — QEMU 자체를 설명하는 장면 넷: 프로그램 하나(what), 한 바퀴(loop), 만들기(made), 돌리기(run).
   순서는 맨 아래의 Deck.order 가 정한다. */
(() => {
  const { dieOff, lb } = SC;
  const R2 = (a) => `grid-template-columns:calc(var(--u)*${a}) 1fr`;
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

  /* 벽돌(다이 상자 한 벌)을 주어진 자리로 보낸다. fn(k) → {x,y,z,sx,sy,sz,c,a,glow,d} */
  SC.bricks = (fn) => {
    const base = F.d;
    for (let k = 0; k < Die.n; k++) { const o = fn(k); F.d = base + (o.d || 0); F.box(o.x, o.y, o.z || 0, o.sx, o.sy, o.sz || 0.2, o.c, o.a, o.glow || 0, 0.5, 0); }
    F.d = base;
  };
  /* 주소 지도의 칸들. rows: [[주소, 이름], …], g: {x0, x1, ry(i), rh}, f(i) → {a, glow, d, c} */
  SC.slabs = (rows, g, f) => {
    const N = Die.n, per = Math.floor(N / rows.length), cols = 62, nr = Math.ceil(per / cols);
    const bw = (g.x1 - g.x0) / cols, bh = g.rh / nr;
    SC.bricks((k) => {
      const r = Math.min(rows.length - 1, Math.floor(k / per)), j = k - r * per, cx = j % cols, cy = Math.floor(j / cols), o = f(r);
      return { x: g.x0 + (cx + 0.5) * bw, y: g.ry(r) - g.rh / 2 + (cy + 0.5) * bh, sx: bw * 0.78, sy: bh * 0.74, sz: 0.22, c: o.c, a: cy < nr ? o.a : 0, glow: o.glow, d: o.d + Die.cells[k].s * 0.3 };
    });
    Die.hide([g.x0 + 2, 0, 0]);
    const base = F.d;
    rows.forEach((m, i) => {
      const o = f(i); F.d = base + o.d + 0.2;
      F.text(m[0], g.x0 - 0.3, g.ry(i), 0, 0.27, o.c, o.a > 0 ? 1 : 0, { al: 'r' });
      F.text(m[1], g.x0 + 0.16, g.ry(i), 0.22, 0.24, C.sw, o.a > 0 ? 1 : 0);
    });
    F.d = base;
  };

  /* ============ QEMU는 프로그램 하나 ============ */
  (() => {
    const FX0 = -1.0, FX1 = 7.7, FY0 = -2.8, FY1 = 2.5;
    const TH = DATA.threads, TY = (i) => 1.95 - i * 0.6;
    const DEV = ['gic', 'pl011', 'pl031', 'pl061', 'virtio', 'pcie', 'flash'];
    Deck.add({
      id: 'what', title: 'QEMU는 프로그램 하나', act: '1막 · QEMU는 무엇인가', beats: 3, bmap: [0, 1],
      src: (b) => [
        '',
        '실측: QEMU 11.1.0 -M virt -cpu max -smp 4 -m 2G 를 띄우고 ps -T 와 /proc/<pid>/maps 를 본 결과 · evidence/process.txt',
        'QEMU 1.0 공지(LWN, 2011) · QEMU 문서 about/license, about/emulation · QEMU 11.1.0 릴리스 공지(2026-08-11) · 장치 모델 수는 aarch64-softmmu 빌드의 -device help',
      ][b],
      notes: [
        'QEMU가 무엇인지부터 정리합니다. QEMU는 머신 에뮬레이터입니다. CPU의 명령어와 장치의 레지스터 동작을 소프트웨어로 구현해서, 그 머신용으로 빌드한 부트로더와 커널, TEE 바이너리를 그대로 실행합니다. QEMU가 도는 개발 PC를 호스트, 에뮬레이션되는 머신을 게스트라고 부릅니다. GPLv2 오픈 소스라서 우리 SoC에만 있는 IP의 모델을 우리가 직접 추가할 수 있습니다.',
        '호스트에서 보면 유저 공간 프로세스 하나입니다. -smp 4 로 띄우면 스레드가 여섯 개입니다. 이 실행에서는 vCPU 네 개가 스레드 네 개로 돌고(멀티스레드 TCG), 메인 루프 스레드가 타이머와 chardev, 모니터 이벤트를 처리합니다. 게스트 RAM 2GiB는 호스트의 익명 mmap 하나입니다.',
        '그리고 QEMU는 GPLv2 오픈 소스입니다. 2003년에 시작됐고 지금은 릴리스마다 수백 명이 기여합니다. 소스가 열려 있으므로 우리 SoC에만 있는 IP의 모델을 우리가 직접 추가할 수 있습니다.',
      ],
      hold: [11, 13, 10],
      html: `
        <div class="blk tl" style="width:calc(var(--u)*37)">
          <div style="position:relative;height:calc(var(--u)*12)">
            <div class="h m kin" data-b="0-0" style="position:absolute">QEMU는 머신 에뮬레이터,<br>호스트 <em>프로세스 하나</em>입니다.</div>
            <div class="h m kin" data-b="1-1" style="position:absolute">안에는 vCPU 스레드와<br>게스트 RAM이 있습니다.</div>
            <div class="h m kin" data-b="2" style="position:absolute">GPLv2 <em>오픈 소스</em>입니다.<br>우리 IP도 넣을 수 있습니다.</div>
          </div>
          <div style="position:relative">
            <div data-b="0-0" style="position:absolute;--d:2s">
              <div class="sub" style="margin-top:0">CPU 명령어와 장치 레지스터의 동작을 소프트웨어로 구현합니다. 그 머신용으로 빌드한 부트로더 · 커널 · TEE 바이너리가 그대로 실행됩니다. GPLv2 오픈 소스라 우리 IP의 모델을 직접 추가할 수 있습니다.</div>
              <div class="gloss"><span><b>호스트</b>QEMU가 도는 개발 PC · 서버</span><span><b>게스트</b>에뮬레이션되는 머신과 그 위의 SW</span></div>
            </div>
            <div data-b="1-1" style="position:absolute;--d:1.6s">
              <div class="panel sm" style="position:relative"><span class="t">돌고 있는 QEMU의 스레드</span><span class="c">$</span> ps -T -p &lt;pid&gt; -o comm
qemu-system-aar   <span class="c">← 메인 루프: 타이머 · chardev · 모니터</span>
call_rcu          <span class="c">← RCU 콜백</span>
<span class="k">CPU 0/TCG</span>         <span class="c">← vCPU 0</span>
<span class="k">CPU 1/TCG</span>
<span class="k">CPU 2/TCG</span>
<span class="k">CPU 3/TCG</span></div>
              <div class="sub" style="margin-top:calc(var(--u)*1.1)">vCPU 4개가 스레드 4개로 돕니다. 게스트 RAM 2GiB는 호스트의 익명 mmap입니다.</div>
            </div>
            <div class="rows" data-b="2" style="position:absolute;--d:1.6s;margin-top:0">
              <div class="row" style="${R2(7.5)}"><i>GPLv2</i><span>소스를 받아 고치고 장치 모델을 추가할 수 있다</span></div>
              <div class="row" style="${R2(7.5)}"><i>400개+</i><span>aarch64 빌드 하나에 들어 있는 장치 모델</span></div>
            </div>
          </div>
        </div>
        ${lb([3.35, -1.95, 0.3], '<span class="cy">게스트 머신 전체</span>가 이 프로세스 안에 있다', 'dn', '0-0')}
        ${lb([5.55, -0.72, 0.3], '게스트 RAM<small>익명 mmap 2GiB</small>', 'dn', '1-1')}
        ${lb([-0.85, -1.68, 0], '장치 모델', 'l tiny', '1-1')}`,
      form(b) {
        dieOff();
        F.d = 0.2; F.rect(FX0, FY0, FX1, FY1, 0, b === 0 ? C.dim : C.model, 0.85, 1.4);
        F.text(b === 0 ? 'HOST PC    x86-64    linux' : 'qemu-system-aarch64    one process', FX0 + 0.1, FY1 + 0.3, 0, 0.22, b === 0 ? C.dim : C.model, 0.95, { tr: 1.1 });
        if (b === 0) {
          ['bash', 'editor', 'browser', 'sshd'].forEach((n, i) => { F.d = 0.4 + i * 0.1; F.box(0.3 + i * 2.05, 1.45, 0, 1.7, 0.8, 0.3, C.dim, 0.7, 0, 0, 0); F.text(n, 0.3 + i * 2.05, 1.45, 0.2, 0.24, C.dim, 0.9, { al: 'c' }); });
          F.d = 0.9; F.box(3.35, -0.7, 0, 6.2, 2.0, 0.5, C.model, 1, 0.14, 0, 0);
          F.text('qemu-system-aarch64', 3.35, -0.45, 0.3, 0.38, C.sw, 1, { al: 'c' });
          F.text('one process', 3.35, -1.05, 0.3, 0.22, C.model, 0.9, { al: 'c', tr: 1.2 });
          return { dur: 1.5, arc: 0.6 };
        }
        const dim = b === 2 ? 0.35 : 1;
        TH.forEach((n, i) => {
          const cpu = i >= 2; F.d = 0.3 + i * 0.09;
          F.box(1.1, TY(i), 0, 3.8, 0.46, 0.25, cpu ? C.model : i === 0 ? C.sw : C.dim, 0.9 * dim, cpu ? 0.08 : 0, 0, 0);
          F.text(n, -0.6, TY(i), 0.2, 0.25, cpu ? C.model : C.sw, (i === 1 ? 0.6 : 1) * dim);
        });
        F.d = 0.8; F.box(5.55, 0.8, 0, 3.5, 2.7, 0.4, mixc(C.model, C.sw, 0.4), 0.9 * dim, 0.05, 0, 0);
        F.text('GUEST RAM', 5.55, 1.6, 0.3, 0.3, C.sw, dim, { al: 'c', tr: 1.1 });
        F.text('2 GiB', 5.55, 0.85, 0.3, 0.62, C.sw, dim, { al: 'c' });
        F.text('anonymous mmap  rw-p', 5.55, 0.05, 0.3, 0.17, C.model, 0.9 * dim, { al: 'c' });
        DEV.forEach((n, i) => { F.d = 1.1 + i * 0.06; F.box(-0.3 + i * 1.19, -2.2, 0, 1.05, 0.5, 0.25, C.sec, 0.85 * dim, 0.03, 0, 0); F.text(n, -0.3 + i * 1.19, -2.2, 0.2, 0.2, C.sw, 0.9 * dim, { al: 'c' }); });
        return { dur: 1.5, arc: 0.6 };
      },
      draw(S) {
        if (S.bi !== 1 || S.bt < 1.4) return;
        // 일하는 스레드: CPU 스레드는 쉬지 않고, 메인 루프는 가끔 깬다
        for (let i = 2; i < 6; i++) { const u = (S.T * (0.55 + i * 0.13) + i * 0.37) % 1; IM.box(1.1 - 1.75 + u * 3.5, TY(i), 0.02, 0.5, 0.4, 0.25, C.sw, 0.9, 0.9, 0, 0); }
        const k = Math.max(0, 1 - ((S.T * 0.8) % 1) * 5); if (k > 0) IM.box(1.1, TY(0), 0.02, 3.8, 0.46, 0.25, C.sw, k, 0.8, 0, 0);
      },
      cam: () => ({ p: [-0.6, 0.15, 14.2], t: [-0.6, 0.15, 0] }),
      env: () => ({ grid: 0.2, floor: -3.5 }),
    });
  })();

  /* ============ 한 바퀴 ============ */
  (() => {
    const CX = 2.7, CY = 0.05, RX = 3.7, RYY = 2.6, D2R = Math.PI / 180;
    const P = (deg) => [CX + RX * Math.cos(deg * D2R), CY + RYY * Math.sin(deg * D2R)];
    const ST = {
      pc: { p: [CX, CY + 1.95], n: '1 PC', from: 0 }, cache: { p: [CX + 3.7, CY + 0.1], n: '2 CACHE ?', from: 1 }, tr: { p: [CX + 3.2, CY - 1.7], n: 'TRANSLATE', from: 1 },
      run: { p: [CX, CY - 1.8], n: '3 RUN', from: 0 }, ram: { p: [CX - 1.5, CY - 2.95], n: 'RAM', from: 2 },
      dev: { p: [CX + 1.5, CY - 2.95], n: 'DEVICE fn()', from: 2 }, irq: { p: [CX - 3.7, CY + 0.1], n: '4 IRQ ?', from: 3 },
    };
    const TRACE = DATA.trace, MISS = new Set([0, 1, 2, 3, 4, TRACE.length - 1]);
    const kind = (c) => (c === 16 ? 'dev' : c === 0 || c === 8 ? 'ram' : '');
    let lap = 0, lt = 0, nTr = 0, nRun = 0, out = 0, rest = 0;
    const reset = () => { lap = 0; lt = 0; nTr = 0; nRun = 0; out = 0; rest = 0; };
    const seg = (a, b, c, al, w, pulse) => F.line(a[0], a[1], -0.1, b[0], b[1], -0.1, c, al, w, 1, pulse || 0);
    Deck.add({
      id: 'loop', title: '실행 루프', act: '3막 · 어떻게 움직이는가', beats: 5, bmap: [1, 2, 3],
      src: (b) => [
        'QEMU 문서 devel/tcg: 번역 블록(TB), 블록 캐시, 블록 연결',
        '실측: QEMU 11.1.0 -d exec,nochain 으로 본 hello 프로그램. 번역 6회, 실행 46회. 그림의 순서가 그 기록입니다. 관찰하려고 TB 직접 연결(chaining)을 껐습니다. 평소에는 번역된 블록끼리 바로 이어집니다 · evidence/monitor.txt',
        'QEMU 문서 devel/memory: RAM 영역은 호스트 메모리로, MMIO 영역은 장치의 콜백으로',
        '예시 경로: hello 프로그램에는 IRQ가 없습니다. IRQ를 쓰는 장치에서 타는 경로입니다 · QEMU 문서 devel/multi-thread-tcg(vCPU 스레드, 메인 루프)',
        'QEMU 문서 system/introduction: 가속기 목록, "the default is TCG, which is purely emulated"',
      ][b],
      cmd: (b) => 'qemu-system-aarch64 -M virt -cpu max -kernel hello.elf' + (b === 4 ? ' -accel tcg' : ' -d exec,nochain'),
      notes: [
        '이제 내부 동작입니다. vCPU 스레드는 이 루프를 돕니다. 현재 PC에 해당하는 블록을 찾고, 실행하고, 다음 PC로 갑니다. QEMU 소스에서는 cpu_exec() 입니다.',
        '이제 내부 동작입니다. vCPU 스레드는 이 루프를 돕니다. 현재 PC의 블록을 찾고, 실행하고, 다음 PC로 갑니다. QEMU 소스에서는 cpu_exec() 입니다. 게스트 코드는 A64이고 호스트는 x86-64라서, QEMU는 게스트 코드를 블록 단위로 호스트 기계어로 번역합니다. 이 블록을 TB라고 부릅니다. 번역 결과는 PC와 CPU 상태 플래그를 키로 캐시하고, 같은 조건으로 다시 오면 캐시된 코드를 실행합니다. 화면의 숫자는 실제 로그입니다. hello 프로그램을 돌리는 동안 번역은 6회, 실행은 46회였습니다. 다만 관찰하려고 블록 직접 연결을 껐습니다. 평소에는 번역된 블록끼리 바로 이어집니다. KVM을 지원하는 arm64 호스트에서는 KVM 가속을 골라 CPU 명령을 직접 실행할 수 있고, 장치 모델은 같은 것을 씁니다.',
        '번역된 블록을 실행하는 중에 load와 store가 나오면 두 경로로 갈립니다. 주소가 RAM이면 호스트 메모리를 직접 읽고 씁니다. MMIO 영역이면 그 영역에 등록된 장치 모델의 read, write 콜백을 부릅니다. 여기서는 PL011의 write 콜백이 문자를 터미널로 내보냅니다.',
        '장치에서 CPU로 가는 방향은 IRQ입니다. 타이머 만료나 chardev 입력은 메인 루프 스레드가 받습니다. 장치 모델이 qemu_set_irq()로 GIC 모델의 입력을 올리고, vCPU 스레드는 인터럽트를 받을 수 있는 조건인지 확인한 뒤 예외 벡터로 진입합니다. hello 프로그램에는 인터럽트가 없습니다. 이 경로는 4막의 TRNG처럼 IRQ를 쓰는 장치에서 탑니다.',
        '번역이 유일한 방법은 아닙니다. 호스트도 arm64면 KVM으로 호스트 CPU가 게스트 코드를 직접 실행합니다. 훨씬 빠르고, 장치 모델은 TCG와 같은 것을 씁니다. x86 개발 PC와 CI 서버에서는 TCG를 쓰게 됩니다.',
      ],
      hold: [11, 13, 12, 12, 12],
      html: `
        <div class="blk tl" style="width:calc(var(--u)*35)">
          <div style="position:relative;height:calc(var(--u)*12)">
            <div class="h m kin" data-b="0-0" style="position:absolute">vCPU 스레드는<br>이 <em>실행 루프</em>를 돕니다.</div>
            <div class="h m kin" data-b="1-1" style="position:absolute">vCPU 스레드의 실행 루프.<br>번역한 블록은 <em>재사용</em>.</div>
            <div class="h m kin" data-b="2-2" style="position:absolute">실행 중의 load · store:<br>RAM 아니면 <em>MMIO</em>.</div>
            <div class="h m kin" data-b="3-3" style="position:absolute">장치 → CPU 방향은<br><em>IRQ</em>입니다.</div>
            <div class="h m kin" data-b="4" style="position:absolute">번역 대신<br>직접 실행할 수도 있습니다.</div>
          </div>
          <div style="position:relative">
            <div class="sub" data-b="0-0" style="position:absolute;--d:2s;margin-top:0">PC에 해당하는 블록을 찾는다 → 실행한다 → 다음 PC. QEMU 소스의 <code>cpu_exec()</code>가 하는 일입니다.</div>
            <div data-b="1-1" style="position:absolute;--d:2s">
              <div class="sub" style="margin-top:0">PC의 블록(TB)을 찾아 실행하고 다음 PC로 갑니다(<code>cpu_exec()</code>). 처음 보는 블록만 호스트 기계어로 번역하고, PC와 CPU 상태 플래그를 키로 캐시합니다.</div>
              <div class="gloss"><span><b>TCG</b>Tiny Code Generator. QEMU의 JIT</span><span><b>TB</b>translation block. 한 번에 번역해 캐시하는 게스트 명령어 묶음</span><span><b>KVM</b>KVM을 지원하는 arm64 호스트에서는 가속을 골라 직접 실행. 장치 모델은 같다</span></div>
            </div>
            <div class="rows" data-b="2-2" style="position:absolute;--d:1.8s;margin-top:0">
              <div class="row" style="${R2(6)}"><i>RAM</i><span>호스트 메모리를 직접 읽고 쓴다 <small>softmmu TLB 적중</small></span></div>
              <div class="row" style="${R2(6)}"><i class="w">MMIO</i><span>그 영역에 등록된 장치 모델의 <b>read/write 콜백</b>을 부른다</span></div>
            </div>
            <div class="rows" data-b="3-3" style="position:absolute;--d:1.8s;margin-top:0;width:calc(var(--u)*31.5)">
              <div class="row" style="${R2(2)}"><i>1</i><span>타이머 만료 · chardev 입력 <small>메인 루프 스레드가 받는다</small></span></div>
              <div class="row" style="${R2(2)}"><i>2</i><span>장치 모델이 <code>qemu_set_irq()</code>로 GIC 입력을 올린다</span></div>
              <div class="row" style="${R2(2)}"><i>3</i><span>vCPU가 인터럽트 수용 조건을 확인하고 예외 벡터로 진입한다</span></div>
              <div class="row" style="${R2(2)}"><i class="w">·</i><span><small>예시 경로입니다. hello 프로그램에는 IRQ가 없고, 4막의 TRNG가 이 경로를 씁니다</small></span></div>
            </div>
          </div>
        </div>
        <div class="cards" data-b="4" style="--d:1.2s;left:calc(var(--u)*43);right:calc(var(--u)*5);top:calc(var(--u)*15)">
          <div class="card"><b class="cy">TCG</b><span class="mono">-accel tcg</span><p>게스트 코드를 호스트 기계어로 <b>번역</b>한다.</p><p>A64 게스트를 x86-64 호스트에서. 호스트 아키텍처와 무관하다.</p><p class="dimp">느리다. 기능 검증용.</p></div>
          <div class="card"><b class="am">KVM</b><span class="mono">-accel kvm</span><p>호스트 CPU가 게스트 코드를 <b>직접 실행</b>한다.</p><p>호스트도 arm64여야 한다.</p><p class="dimp">빠르다. 장치 모델은 TCG와 같은 것을 쓴다.</p></div>
        </div>
        <div class="blk" data-b="4" style="--d:2.2s;left:calc(var(--u)*43);right:calc(var(--u)*5);top:calc(var(--u)*37)"><div class="sub" style="margin-top:0">x86 개발 PC와 CI 서버에서는 TCG를 씁니다. 앞으로의 장면은 모두 TCG입니다.</div></div>
        ${lb([ST.pc.p[0], ST.pc.p[1] + 0.6, 0], '현재 PC', 'up', '0-3')}
        ${lb([ST.run.p[0] - 1.25, ST.run.p[1], 0], 'TB 실행', 'r', '0-3')}
        ${lb([ST.cache.p[0], ST.cache.p[1] + 0.6, 0], 'TB 캐시 조회', 'up', '1-3')}
        ${lb([ST.tr.p[0] + 0.75, ST.tr.p[1] - 0.5, 0], '미스면 번역 <span class="cy">JIT</span>', 'dn tiny', '1-3')}
        ${lb([ST.ram.p[0] - 1.25, ST.ram.p[1], 0], '실행 중의 load · store', 'r tiny', '2-3')}
        ${lb([ST.irq.p[0], ST.irq.p[1] - 0.58, 0], '대기 중인 IRQ 확인', 'dn', '3-3')}
        ${lb([CX - 0.95, CY - 0.5, 0], 'TB 번역 · 실행 횟수<small>-d exec,nochain 로그 그대로</small>', 'l tiny', '1-3')}`,
      enter: reset,
      beat(b) { if (b <= 1) reset(); },
      form(b) {
        dieOff();
        const off = b === 4;
        Object.keys(ST).forEach((k, i) => {
          const s = ST[k], on = !off && b >= s.from;
          const c = k === 'dev' || k === 'irq' ? mixc(C.model, C.sw, 0.45) : k === 'tr' ? C.sw : C.model;
          F.d = 0.2 + i * 0.07;
          F.box(s.p[0], s.p[1], 0, k === 'dev' ? 2.5 : 2.05, 0.76, 0.3, c, off ? 0 : on ? 0.95 : 0.14, on && !off ? 0.1 : 0, 0, 0);
          F.text(s.n, s.p[0], s.p[1], 0.2, 0.29, on ? C.sw : c, off ? 0 : on ? 1 : 0.25, { al: 'c' });
        });
        const A = (k) => ST[k].p, la = (n) => (off ? 0 : b >= n ? 0.8 : 0.15);
        F.d = 0.7;
        seg(A('pc'), A('cache'), C.model, la(0), 1.5, 0.7); seg(A('cache'), A('run'), C.model, la(0), 1.5, 0.7);
        seg(A('run'), A('irq'), C.model, la(0), 1.5, 0.7); seg(A('irq'), A('pc'), C.model, la(0), 1.5, 0.7);
        seg(A('cache'), A('tr'), C.sw, la(1) * 0.8, 1.2); seg(A('tr'), A('run'), C.sw, la(1) * 0.8, 1.2);
        seg(A('run'), A('ram'), C.model, la(2) * 0.8, 1.2); seg(A('run'), A('dev'), C.sw, la(2) * 0.8, 1.2);
        seg(A('dev'), A('irq'), C.sw, b === 3 ? 0.9 : 0, 1.8, -0.9);
        return { dur: 1.4, arc: 0.5 };
      },
      draw(S) {
        const b = S.bi;
        if (b === 4 || S.bt < 1.3) return;
        const A = (k) => ST[k].p;
        if (lap >= TRACE.length) { rest += S.dt; if (rest > 2.5) reset(); }
        else {
          const code = TRACE[lap], miss = b >= 1 && MISS.has(lap), kd = b >= 2 ? kind(code) : '';
          const path = [A('pc'), A('cache')]; if (miss) path.push(A('tr')); path.push(A('run')); if (kd) path.push(A(kd), A('run')); path.push(A('irq'), A('pc'));
          const dur = (miss ? 1.5 : 0.75) + (kd ? 0.35 : 0);
          lt += S.dt;
          const u = clamp(lt / dur) * (path.length - 1), i = Math.min(path.length - 2, Math.floor(u)), f = u - i;
          const x = lerp(path[i][0], path[i + 1][0], f), y = lerp(path[i][1], path[i + 1][1], f);
          const tc = miss ? C.sw : kd === 'dev' ? mixc(C.model, C.sw, 0.6) : C.model;
          IM.box(x, y, 0.3, 0.22, 0.22, 0.22, tc, 1, 1.2, 0, S.T * 2);
          IM.line(path[i][0], path[i][1], 0.3, x, y, 0.3, tc, 0.9, 2.6);
          if (lt >= dur) { lt = 0; nRun++; if (miss) { nTr++; Sound.step(); } if (kd === 'dev' && lap > 1 && TRACE[lap - 1] === 16) { out++; Sound.char(); } lap++; }
        }
        if (b >= 1) {
          IM.text('translate ' + String(nTr).padStart(2, ' '), CX - 0.95, CY + 0.48, 0.2, 0.3, C.sw, 1);
          IM.text('run       ' + String(nRun).padStart(2, ' '), CX - 0.95, CY + 0.1, 0.2, 0.3, C.model, 1);
        }
        if (b >= 2 && out > 0) IM.text('Hello, SoC'.slice(0, out), ST.dev.p[0] + 1.45, ST.dev.p[1], 0.2, 0.28, C.sw, 1);
      },
      cam: () => ({ p: [-0.9, 0.1, 14.2], t: [-0.9, 0.1, 0] }),
      env: () => ({ grid: 0.2, floor: -3.5 }),
      fx: () => ({ bloom: 0.45 }),
    });
  })();

  /* ============ 만들기: 소스, 빌드, 머신 조립 ============ */
  (() => {
    const BARS = [
      { n: 'target/', k: 1244, x: -0.5, c: C.model, t: '<b>target/</b> 93만 줄<small>CPU 19종의 디코더 · 시스템 레지스터</small>' },
      { n: 'hw/', k: 1132, x: 1.45, c: C.sec, t: '<b>hw/</b> 85만 줄<small>장치 모델과 보드</small>' },
      { n: 'tcg/', k: 72, x: 3.4, c: C.sw, t: '<b>tcg/</b> 5만 줄<small>IR · 호스트 백엔드</small>', ly: -1.55 },
      { n: 'accel/ system/', k: 62, x: 4.85, c: mixc(C.sw, C.model, 0.5), t: '<b>accel/ · system/</b> 5만 줄<small>실행 루프 · 메모리 · 메인 루프</small>', ly: -0.35 },
      { n: 'block/ net/ ui/', k: 249, x: 6.25, c: C.dim, t: '<b>block/ · net/ · ui/</b> 19만 줄<small>호스트 쪽 백엔드: 디스크 · 네트워크 · 화면</small>', ly: -1.15 },
    ];
    const BW = 0.08, BCOLS = 20, BY0 = -2.6;
    const ROWS = [['0x0000_0000', 'FLASH'], ['0x0800_0000', 'GIC'], ['0x0900_0000', 'UART  pl011'], ['0x0901_0000', 'RTC   pl031'], ['0x0903_0000', 'GPIO  pl061'],
      ['0x090d_0000', 'TRNG  ours'], ['0x0a00_0000', 'VIRTIO-MMIO'], ['0x0e00_0000', 'SECURE RAM'], ['0x1000_0000', 'PCIE'], ['0x4000_0000', 'RAM']];
    const G = { x0: 2.2, x1: 6.2, ry: (i) => -2.75 + i * 0.6, rh: 0.46 };
    const ORD = [0, 9, 1, 2, 7, 3, 8, 4, 6];          // machvirt_init 이 만드는 순서대로의 칸 번호
    const STEP = 0.55;
    const CALLS = [
      ['virt_flash_map(vms, sysmem, …);', '플래시'], ['memory_region_add_subregion(sysmem, …[VIRT_MEM]…);', 'RAM'], ['create_gic(vms, sysmem);', '인터럽트 컨트롤러'],
      ['create_uart(vms, VIRT_UART0, sysmem, …);', '직렬 콘솔'], ['create_secure_ram(vms, secure_sysmem, …);', 'secure=on 일 때'], ['create_rtc(vms);', '시계'],
      ['create_pcie(vms);', 'PCIe'], ['create_gpio_devices(vms, VIRT_GPIO, sysmem);', 'GPIO'], ['create_virtio_devices(vms);', '디스크 · 네트워크'],
    ];
    const barTop = (B) => BY0 + Math.ceil(B.k / BCOLS) * BW;
    Deck.add({
      id: 'made', title: 'QEMU는 이렇게 만들어진다', act: '4막 · 만들고 돌리기', beats: 7, bmap: [1, 2],
      src: (b) => [
        '실측: QEMU 11.1 소스 트리에서 .c · .h 등의 줄 수를 센 어림값입니다. 막대의 칸 하나가 약 750줄.',
        'QEMU README의 빌드 절차(mkdir build; cd build; ../configure; make) · --target-list 는 configure의 옵션',
        'QEMU 11.1 hw/arm/virt.c 의 machvirt_init() 과 virt_firmware_init() 에서 호출 순서대로 고른 줄입니다(인자는 줄임). DTB는 create_fdt() 가 만듭니다.',
        '실측: upstream QEMU 11.1.0에 이 변경을 넣어 빌드했습니다(aarch64-softmmu, 20코어에서 3분 26초). trng-demo는 이 발표용으로 만든 예시 장치이고 QEMU에는 없습니다 · evidence/trng_demo.c, trng_demo.patch',
        '실측: 위에서 빌드한 QEMU 11.1.0으로 베어메탈 드라이버 테스트를 돌린 출력입니다. 둘째 줄은 5초 뒤 timeout이 끝냈습니다 · evidence/test_trng.S, trng_qemu.txt',
        '사실: 모델과 테스트는 AI 코딩 에이전트가 작성하고 직접 빌드·실행했습니다. 결함은 다른 AI 모델에게 맡긴 독립 리뷰에서 나왔고, HW 담당자의 검토는 받지 않았습니다. 빌드 3분 26초는 QEMU 전체 빌드 시간입니다 · evidence/trng_qemu.txt',
        'QEMU 11.1 hw/arm/virt.c 의 create_rtc() 에서 고른 줄입니다(인자 일부 줄임). TRNG 예시에는 이 단계를 하지 않았습니다.',
      ][b],
      cmd: (b) => (b === 1 ? '../configure --target-list=aarch64-softmmu && make' : b >= 4 ? 'qemu-system-aarch64 -M virt -cpu max -global trng-demo.ready-bit=4 -kernel test_trng.elf' : b >= 2 ? 'qemu-system-aarch64 -M virt' : ''),
      notes: [
        'QEMU의 소스 구성입니다. 줄 수로 보면 target과 hw가 대부분입니다. target은 아키텍처별 명령어 디코더와 시스템 레지스터, 예외 처리이고, hw는 장치 모델과 보드 코드입니다. 번역 엔진인 tcg는 5만 줄입니다. 즉 QEMU 코드의 대부분은 CPU 모델과 장치 모델입니다.',
        '여기까지가 QEMU가 실행되는 원리입니다. 이제 우리가 손댈 두 곳, 장치 모델과 머신 초기화 코드를 봅니다. 먼저 빌드입니다. 빌드는 configure와 make입니다. 내부는 Meson과 Ninja입니다. --target-list 로 aarch64-softmmu 하나만 고르면 빌드가 빠릅니다. 결과물은 qemu-system-aarch64 실행 파일이고, CPU 모델과 장치 모델, 번역 엔진이 여기에 함께 링크됩니다.',
        '보드는 QEMU에서 머신이라고 부릅니다. virt 머신의 초기화 함수에서 호출 순서대로 고른 줄입니다. 플래시, RAM, GIC, UART 순으로 장치 객체를 만들어 메모리 맵에 올립니다. 앞에서 본 메모리 맵은 이 함수의 결과입니다. virt 머신은 DTB도 여기서 생성해 커널에 넘깁니다. 우리 IP도 이 함수에 줄을 더해 넣습니다.',
        '우리 IP를 추가하는 일도 같은 구조입니다. 앞에서 본 TRNG를 실제 QEMU 11.1에 넣었습니다. 장치 모델 파일 하나 121줄, meson.build에 한 줄, 머신 init 함수에 한 줄입니다. 다시 빌드하면 모니터의 메모리 맵에 trng-demo가 올라옵니다.',
        '그리고 앞에서 페이지 안에서 돌렸던 드라이버 테스트를 실제 QEMU에서 돌렸습니다. 스펙 v0.3에서는 통과합니다. 장치의 READY를 bit 4로 옮기면 출력이 없고, 5초 뒤 timeout이 끝냅니다. 드라이버를 고치면 다시 통과합니다. 페이지에서 본 것과 같은 결과입니다.',
        '한 가지 더 말씀드립니다. 이 모델은 사람이 쓰지 않았습니다. AI 코딩 에이전트에게 레지스터 맵 표와 드라이버 코드를 주었고, 에이전트가 모델 121줄과 테스트를 쓰고 직접 빌드해서 돌렸습니다. 첫 빌드에 통과했습니다. 그런데 독립 리뷰를 시켰더니 구멍이 나왔습니다. READY 전에 DATA를 읽어도 값이 나왔고, 테스트는 그것을 잡지 못했습니다. 그래서 READY를 기다리지 않는 잘못된 드라이버도 PASS였습니다. 모델과 테스트를 같은 손이 쓰면 같은 오해가 양쪽에 들어갑니다. 스펙에 동작을 정하고, 모델을 열 줄 고치고, 오류 테스트를 추가했습니다. 이제 같은 드라이버가 FAIL입니다. AI는 초안과 반복을 맡고, 동작의 확정은 하드웨어 담당자가 합니다.',
        '그리고 여기까지는 폴링 방식의 베어메탈 예시입니다. 우리 일은 커널 드라이버입니다. 플랫폼 드라이버의 probe가 장치를 찾으려면 DT 노드가 있어야 하고, 인터럽트를 쓰려면 IRQ 선이 GIC에 연결돼야 합니다. virt 머신의 RTC가 그 예입니다. 장치를 만드는 함수에서 IRQ를 연결하고 compatible, reg, interrupts를 가진 DT 노드를 같이 만듭니다. 우리 IP도 이 형태로 넣으면 기존 드라이버의 probe 경로를 그대로 탈 수 있습니다.',
      ],
      hold: [13, 11, 13, 13, 14, 17, 13],
      html: `
        <div class="blk tl" style="width:calc(var(--u)*35)">
          <div style="position:relative;height:calc(var(--u)*12)">
            <div class="h m kin" data-b="0-0" style="position:absolute">소스의 대부분은<br><em>CPU · 장치 모델</em>입니다.</div>
            <div class="h m kin" data-b="1-1" style="position:absolute">AArch64 시스템 에뮬레이터를<br><em>빌드</em>합니다.</div>
            <div class="h m kin" data-b="2-2" style="position:absolute">virt 머신의 초기화 코드가<br>CPU와 장치를 <em>연결</em>합니다.</div>
            <div class="h m kin" data-b="3-3" style="position:absolute">폴링 방식 장치 하나:<br>파일 하나와 <em>두 줄.</em></div>
            <div class="h m kin" data-b="4-4" style="position:absolute">같은 드라이버 테스트를<br><em>실제 QEMU</em>에서 돌립니다.</div>
            <div class="h m kin" data-b="5-5" style="position:absolute">이 모델은<br><em>AI 에이전트</em>가 썼습니다.</div>
            <div class="h m kin" data-b="6" style="position:absolute">커널 드라이버까지 가려면<br><em>DT 노드와 IRQ</em>를 더합니다.</div>
          </div>
          <div style="position:relative">
            <div class="sub" data-b="0-0" style="position:absolute;--d:2s;margin-top:0"><code>target/</code>은 아키텍처별 디코더 · 시스템 레지스터, <code>hw/</code>는 장치 모델과 보드 코드입니다. 번역 엔진 <code>tcg/</code>는 5만 줄입니다.</div>
            <div data-b="1-1" style="position:absolute;--d:1.4s">
              <div class="panel sm" style="position:relative;font-size:calc(var(--u)*1.4);width:max-content"><span class="t">빌드 (QEMU 11.1.0 소스에서)</span><span class="c">$</span> mkdir build &amp;&amp; cd build
<span class="c">$</span> ../configure <span class="k">--target-list=aarch64-softmmu</span>
<span class="c">$</span> make -j$(nproc)</div>
              <div class="sub" style="margin-top:calc(var(--u)*1.1)">결과는 <code>qemu-system-aarch64</code> 실행 파일입니다. 타깃을 <code>aarch64-softmmu</code> 하나로 좁히면 빌드가 빠릅니다.</div>
            </div>
            <div data-b="2-2" style="position:absolute;--d:.6s">
              <div class="panel sm seq" style="position:relative;font-size:calc(var(--u)*1.0);width:max-content"><span class="t">hw/arm/virt.c — virt 머신의 init 함수</span><span class="k">static void</span> machvirt_init(MachineState *machine)
{
${CALLS.map((c, i) => `<span class="ln" style="--t:${(0.9 + i * STEP).toFixed(2)}">    ${esc(c[0])}</span>`).join('\n')}
    arm_load_kernel(…);   <span class="c">/* -kernel 이미지를 싣는다 */</span>
}</div>
              <div class="sub" style="margin-top:calc(var(--u)*1)">호출 하나가 장치 하나를 메모리 맵에 올립니다. DTB도 여기서 생성해 커널에 넘깁니다.</div>
            </div>
            <div data-b="3-3" style="position:absolute;--d:1s">
              <div class="panel sm" style="position:relative;font-size:calc(var(--u)*.84)"><span class="t">실측: QEMU 11.1.0에 TRNG 모델 넣기</span><span class="c">① 장치 모델 — 레지스터 read/write 콜백 (처음 121줄)</span>
<span class="g">+ hw/misc/trng_demo.c</span>
<span class="c">② 빌드 목록에 한 줄 (hw/misc/meson.build)</span>
<span class="g">+ system_ss.add(files('trng_demo.c'))</span>
<span class="c">③ 머신 init 함수에 한 줄 (hw/arm/virt.c)</span>
<span class="g">+ sysbus_create_simple("trng-demo", 0x090d0000, NULL);</span>
<span class="c">다시 빌드한 뒤 (qemu) info mtree -f</span>
<span class="k">00000000090d0000-00000000090d0fff (prio 0, i/o): trng-demo</span></div>
              <div class="sub" style="margin-top:calc(var(--u)*1)">빌드 3분 26초. 메모리 맵에 우리 장치가 올라왔습니다.</div>
            </div>
            <div data-b="4-4" style="position:absolute;--d:1s">
              <div class="panel sm" style="position:relative;font-size:calc(var(--u)*.92)"><span class="t">실측 명령 발췌 (각각 timeout 5초)</span><span class="c">$</span> qemu-system-aarch64 -M virt -cpu max -kernel test_v03.elf
<span class="g">PASS 0xf4e71ec6</span>
<span class="c">$</span> … <span class="k">-global trng-demo.ready-bit=4</span> -kernel test_v03.elf
<span class="r">(출력 없음. 5초 뒤 timeout)</span>
<span class="c">$</span> … <span class="k">-global trng-demo.ready-bit=4</span> -kernel test_v04.elf
<span class="g">PASS 0xf4e71ec6</span></div>
              <div class="sub" style="margin-top:calc(var(--u)*1)">READY 비트가 어긋나면 드라이버가 돌아오지 않습니다. 고치면 DATA 읽기까지 끝냅니다. 페이지에서 본 결과와 같습니다.</div>
            </div>
            <div data-b="6" style="position:absolute;--d:1s">
              <div class="panel sm" style="position:relative;font-size:calc(var(--u)*.84)"><span class="t">QEMU 11.1 hw/arm/virt.c — create_rtc() 에서</span>sysbus_create_simple("pl031", base,
        <span class="k">qdev_get_gpio_in(vms->gic, irq)</span>);
nodename = g_strdup_printf("/pl031@%" PRIx64, base);
qemu_fdt_add_subnode(ms->fdt, nodename);
qemu_fdt_setprop(…, <span class="k">"compatible"</span>, compat, …);
qemu_fdt_setprop_sized_cells(…, <span class="k">"reg"</span>, 2, base, 2, size);
qemu_fdt_setprop_cells(…, <span class="k">"interrupts"</span>, …, irq, …);</div>
              <div class="sub" style="margin-top:calc(var(--u)*1)">플랫폼 드라이버의 probe가 장치를 찾으려면 DT의 <code>compatible · reg · interrupts</code>가 필요합니다. <small>TRNG 예시는 폴링 방식 베어메탈까지만 했습니다.</small></div>
            </div>
          </div>
        </div>
        <div class="blk" data-b="5-5" style="--d:1.2s;left:calc(var(--u)*6);top:calc(var(--u)*17.5);width:calc(var(--u)*47)">
          <div class="rows" style="margin-top:0">
            <div class="row" style="${R2(8)}"><i>입력 → 출력</i><span>레지스터 맵 표와 드라이버 → 장치 모델 <b>121줄</b>과 테스트. 첫 빌드에 통과</span></div>
            <div class="row" style="${R2(8)}"><i class="r">리뷰에서 걸림</i><span>READY 전에 DATA를 읽어도 값이 나왔고, 테스트는 그것을 못 잡았다. <b>READY를 안 기다리는 드라이버도 PASS</b></span></div>
            <div class="row" style="${R2(8)}"><i>고침</i><span>스펙에 동작을 정했다(0을 돌려주고 STATUS.ERR). 모델 +10줄, 오류 테스트 추가</span></div>
            <div class="row" style="${R2(8)}"><i class="w">사람 몫</i><span>표에 없던 동작 네 가지의 확정은 <b>HW 담당자</b>가 한다</span></div>
          </div>
          <div class="panel sm" style="position:relative;margin-top:calc(var(--u)*1.1);font-size:calc(var(--u)*.92);width:max-content"><span class="t">실측: 같은 잘못된 드라이버, 고치기 전과 후</span><span class="c">$</span> … -kernel test_nowait.elf     <span class="c"># 고치기 전</span>
<span class="r">PASS 0xf4e71ec6</span>
<span class="c">$</span> … -kernel test_nowait.elf     <span class="c"># 고친 뒤</span>
<span class="g">FAIL: DATA read before READY (STATUS.ERR)</span></div>
        </div>
        ${BARS.map((B) => lb([B.x, (B.ly !== undefined ? B.ly : barTop(B) + 0.42), 0], B.t, 'up', '0-0')).join('')}
        ${lb([3.3, -1.45, 0], '<span class="cy">CPU 모델</span> · <span class="vi">장치 모델</span> · TCG가 실행 파일 하나에 링크된다', 'dn', '1-1')}
        ${CALLS.map((c, i) => lb([G.x1 + 0.3, G.ry(ORD[i]), 0], c[1], 'l tiny', '2')).join('')}
        ${lb([G.x1 + 0.3, G.ry(5), 0], '<span class="gn">trng-demo</span>', 'l', '3')}`,
      form(b) {
        if (b === 0) {
          const start = []; let acc = 0; BARS.forEach((B) => { start.push(acc); acc += B.k; });
          SC.bricks((k) => {
            let bi = BARS.length - 1; while (bi > 0 && k < start[bi]) bi--;
            const B = BARS[bi], j = k - start[bi], on = j < B.k;
            return { x: B.x - (BCOLS * BW) / 2 + ((j % BCOLS) + 0.5) * BW, y: BY0 + (Math.floor(j / BCOLS) + 0.5) * BW, sx: BW * 0.8, sy: BW * 0.8, sz: 0.3, c: B.c, a: on ? 1 : 0, glow: bi === 2 ? 0.7 : 0.02, d: 0.2 + bi * 0.15 + Math.floor(j / BCOLS) * 0.012 };
          });
          Die.hide([3, 0, 0]);
          BARS.forEach((B, i) => {
            F.d = 0.6 + i * 0.15; F.text(B.n, B.x, BY0 - 0.3, 0, 0.19, B.c, 0.95, { al: 'c' });
            if (B.ly !== undefined) F.line(B.x, barTop(B) + 0.06, 0, B.x, B.ly + 0.12, 0, B.c, 0.5, 1);
          });
          return { dur: 1.8, arc: 0, arcBox: 1.2 };
        }
        if (b === 1) {
          const cols = 73, w = 4.2 / cols;
          SC.bricks((k) => ({ x: 1.2 + ((k % cols) + 0.5) * w, y: -1.0 + (Math.floor(k / cols) + 0.5) * w, sx: w * 0.8, sy: w * 0.8, sz: 0.3, c: k < 1244 ? C.model : k < 2376 ? C.sec : k < 2448 ? C.sw : C.dim, a: 1, glow: 0.04, d: 0.2 + Die.cells[k].s * 0.8 }));
          Die.hide([3, 0, 0]);
          F.d = 1.2; F.rect(1.05, -1.15, 5.55, 1.33, 0.2, C.model, 0.9, 1.6);
          F.text('qemu-system-aarch64', 3.3, 1.75, 0, 0.36, C.sw, 1, { al: 'c' });
          return { dur: 1.8, arc: 0, arcBox: 1.6 };
        }
        // 조립: 함수가 부르는 순서대로 칸이 생긴다
        const seq = {}; ORD.forEach((r, i) => { seq[r] = i; });
        SC.slabs(ROWS, G, (r) => {
          if (r === 5) return { a: b >= 3 ? (b === 5 ? 0.5 : 1) : 0, glow: 0.45, d: b === 3 ? 1.0 : 0, c: C.ok };
          return { a: b === 5 ? 0.16 : b >= 3 ? 0.45 : 0.9, glow: 0, d: b === 2 ? 0.9 + seq[r] * STEP : 0, c: r === 7 ? C.sec : C.model };
        });
        return { dur: 1.0, arc: 0.4, arcBox: 0.8 };
      },
      cam: () => ({ p: [-0.6, 0.15, 14.2], t: [-0.6, 0.15, 0] }),
      env: () => ({ grid: 0.2, floor: -3.6 }),
      fx: () => ({ bloom: 0.7 }),
    });

    /* ============ 우리 IP를 넣는다: 실제 QEMU 와 실제 리눅스에서 ============ */
    const T5 = (a, b) => `<div class="trow kr"><span>${a}</span><span>${b}</span><span><b class="gn">통과</b></span><span><b class="rd">아직</b></span></div>`;
    const T4 = (a, b, c, cls) => `<div class="trow ${cls || ''}"><span>${a}</span><span class="mono">${b}</span><span class="mono">${c}</span></div>`;
    Deck.add({
      id: 'ourip', title: '우리 IP를 넣는다', act: '4막 · 만들고 돌리기', beats: 4,
      src: (b) => [
        '실측: upstream QEMU 11.1.0에 이 변경을 넣어 빌드했습니다(aarch64-softmmu, 20코어에서 3분 26초). trng-demo는 이 발표용으로 만든 가상의 IP이고 QEMU에는 없습니다 · evidence/trng_demo_v1.c, trng_qemu.txt',
        '실측: run_trng_tests.sh. 3초 안에 끝나지 않으면 모니터로 PC와 STATUS를 읽고 124로 칩니다. DATA 값은 고정 시드(-seed 7)의 값이고 난수 품질은 시험하지 않습니다 · evidence/test_trng.S, hang_probe.py, trng_qemu.txt',
        '실측: Linux 6.12(arm64 defconfig)에 드라이버를 넣고, DT 노드와 IRQ를 더한 QEMU에서 initramfs까지 부팅한 콘솔 발췌. 예제 드라이버이며 비차단 읽기와 복구 경로는 다루지 않습니다 · evidence/trng_demo_linux.c, trng_demo.patch, run_linux_tests.sh',
        '실측: evidence/qtest_trng.py(확인 38개, 1초 안쪽). 기대값은 이 발표를 만들며 정한 것이고 HW 담당자의 검토는 받지 않았습니다 · evidence/trng_qemu.txt',
      ][b],
      cmd: (b) => [
        'qemu-system-aarch64 -M virt -nographic',
        'qemu-system-aarch64 -M virt -cpu max -seed 7 -icount shift=7 -semihosting-config enable=on,target=native -kernel test_trng_read.elf',
        'qemu-system-aarch64 -M virt -cpu max -smp 2 -m 1G -kernel Image -initrd initramfs.cpio.gz -append console=ttyAMA0',
        'qemu-system-aarch64 -M virt -accel qtest -qtest stdio',
      ][b],
      notes: [
        '우리 IP를 추가하는 일도 같은 구조입니다. 2막의 TRNG를 실제 QEMU 11.1에 넣었습니다. 처음에는 폴링 방식으로 넣었습니다. 장치 모델 파일 하나 121줄, meson.build에 한 줄, 머신 초기화 함수에 한 줄입니다. 다시 빌드하면 모니터의 메모리 맵에 trng-demo가 올라옵니다.',
        '2막에서 페이지 안에서 돌렸던 드라이버 테스트를 실제 QEMU에서 돌렸습니다. 여기부터는 고친 모델입니다. READY는 START 뒤 가상 시간 200마이크로초에 서고, READY 전에 DATA를 읽으면 ERR 비트로 남습니다. 판정은 종료 코드와 콘솔 출력 두 가지를 기대값과 비교합니다. 정상이면 0입니다. 스펙만 바뀌면 드라이버가 돌아오지 않습니다. 이때는 3초 뒤에 모니터에서 PC와 STATUS를 읽어, trng_read 안에서 STATUS가 0x10인 채로 멈췄다고 적습니다. 드라이버를 고치면 다시 0입니다. 넷째 줄은 READY를 기다리지 않는 잘못된 드라이버입니다. 테스트가 ERR 비트를 보고 2로 끝냅니다. 가상 시간은 실행한 명령 수로 흐르게 했습니다. 호스트가 느려도 START와 DATA 접근 사이의 가상 시간은 같습니다. 멈췄다는 판정만 호스트 시간 3초를 씁니다. 난수의 품질을 시험하는 것은 아닙니다.',
        '우리 일은 베어메탈이 아니라 커널 드라이버입니다. 그래서 2막에서 본 리눅스 결과까지 갔습니다. QEMU 쪽에는 함수 하나를 더했습니다. 장치를 만들고, IRQ 선을 GIC에 연결하고, DT 노드를 만듭니다. 첫 줄이 QEMU가 커널에 넘긴 DT의 노드입니다. 리눅스 쪽에는 플랫폼 드라이버 132줄을 넣었습니다. compatible이 맞아 probe가 불리고, IRQ를 기다려 첫 값을 읽은 뒤 hwrng로 등록합니다. 둘째 줄이 그 등록 로그이고, 셋째 줄은 유저스페이스 프로그램이 /dev/hwrng에서 읽은 값입니다. DT에 적은 SPI 11과 로그의 irq 16이 다른 것은, 리눅스가 인터럽트에 자기 번호를 새로 붙이기 때문입니다.',
        '2막에서 본 질문들이 어떻게 됐는지 정리합니다. 모델을 쓰려면 답을 정해야 했습니다. 다섯 가지를 정했고, 다섯 모두 시험으로 확인했습니다. QEMU의 qtest를 썼습니다. 게스트 CPU 없이 시험이 레지스터를 직접 읽고 쓰고 가상 시계를 움직입니다. START 뒤 199마이크로초에는 READY가 없고 200마이크로초에 선다는 것까지 확인합니다. 그런데 이 통과가 뜻하는 것은 모델이 이 표대로 움직인다는 것뿐입니다. 표가 맞는지는 하드웨어 담당자가 정합니다. 다섯 가운데 확정된 것은 아직 없습니다. 이 표가 하드웨어 담당자에게 가져갈 질문 목록입니다.',
      ],
      hold: [13, 16, 16, 15],
      html: `
        <div class="blk tl" style="width:calc(var(--u)*40)">
          <div class="h m kin" data-b="0-0">폴링 방식 장치 하나:<br>파일 하나와 <em>두 줄.</em></div>
          <div data-b="0-0" style="--d:1s;margin-top:calc(var(--u)*1.6)">
            <div class="panel sm" style="position:relative;font-size:calc(var(--u)*1.1);width:max-content"><span class="t">실측: QEMU 11.1.0에 TRNG 모델 넣기</span><span class="c">① 장치 모델 — 레지스터 read/write 콜백 (121줄)</span>
<span class="g">+ hw/misc/trng_demo.c</span>
<span class="c">② 빌드 목록에 한 줄 (hw/misc/meson.build)</span>
<span class="g">+ system_ss.add(files('trng_demo.c'))</span>
<span class="c">③ 머신 init 함수에 한 줄 (hw/arm/virt.c)</span>
<span class="g">+ sysbus_create_simple("trng-demo", 0x090d0000, NULL);</span>
<span class="c">다시 빌드한 뒤 (qemu) info mtree -f</span>
<span class="k">00000000090d0000-00000000090d0fff (prio 0, i/o): trng-demo</span></div>
            <div class="sub" style="margin-top:calc(var(--u)*1)">QEMU 전체 빌드 3분 26초. <code>-nographic</code>으로 띄우고 <code>Ctrl-A C</code>로 모니터에 들어가면 <code>info mtree</code>에 우리 장치가 있습니다.</div>
          </div>
        </div>
        ${lb([G.x1 + 0.3, G.ry(5), 0], '<span class="gn">trng-demo</span>', 'l', '0-0')}
        <div class="blk tl" style="top:calc(var(--u)*5.2);width:calc(var(--u)*88)">
          <div class="h m kin" data-b="1-1" style="position:absolute;top:0;left:0;white-space:nowrap">베어메탈 테스트: <em>종료 코드와 출력</em>을 기대값과 비교합니다.</div>
          <div class="h m kin" data-b="2-2" style="position:absolute;top:0;left:0;white-space:nowrap">DT 노드와 IRQ를 더하면, <em>리눅스 드라이버</em>가 올라옵니다.</div>
          <div class="h m kin" data-b="3" style="position:absolute;top:0;left:0;white-space:nowrap">모델을 쓰며 정한 동작: 시험은 <em style="color:var(--ok)">통과</em>, 확정은 <em class="bad">아직</em>.</div>
        </div>
        <div class="blk" style="left:calc(var(--u)*6);top:calc(var(--u)*10.2);width:calc(var(--u)*88)">
          <div class="sub" data-b="1-1" style="position:absolute;--d:1.8s;margin-top:0">여기부터는 고친 모델(159줄)입니다. READY는 START 뒤 가상 시간 200µs에 서고, READY 전의 DATA 읽기는 ERR로 남습니다. <code>-icount</code>로 START와 DATA 접근 사이의 가상 시간을 일정하게 했습니다. 멈춤 판정만 호스트 시간 3초를 씁니다.</div>
          <div class="sub" data-b="2-2" style="position:absolute;--d:1.8s;margin-top:0">Linux 6.12 defconfig에 플랫폼 드라이버 132줄. probe가 IRQ를 기다려 첫 값을 읽고 hwrng로 등록합니다. 유저스페이스가 <code>/dev/hwrng</code>를 읽습니다.</div>
          <div class="sub" data-b="3" style="position:absolute;--d:1.8s;margin-top:0">게스트 없이 레지스터 접근과 가상 시계를 시험이 직접 움직여(qtest) 확인했습니다. 통과는 모델이 이 표대로 움직인다는 뜻일 뿐입니다. <b>표가 맞는지는 HW 담당자가 정합니다.</b></div>
        </div>
        <div class="tbl" data-b="1-1" style="--d:1s;left:calc(var(--u)*6);top:calc(var(--u)*18.5);grid-template-columns:calc(var(--u)*30) calc(var(--u)*45) calc(var(--u)*13)">
          <div class="trow th"><span>경우</span><span>콘솔 출력</span><span>종료 코드</span></div>
          ${T4('스펙 v0.3 + 드라이버 v0.3', '<b class="gn">PASS 0xf4e71ec6 0x2578082a</b>', '<b class="gn">0</b>')}
          ${T4('스펙 v0.4 + 드라이버 v0.3', '<b class="rd">HANG: in trng_read, STATUS=0x00000010</b>', '<b class="rd">124</b> <small>3초 초과</small>')}
          ${T4('스펙 v0.4 + 드라이버 v0.4', '<b class="gn">PASS 0xf4e71ec6 0x2578082a</b>', '<b class="gn">0</b>')}
          ${T4('READY를 안 기다리는 드라이버', '<b class="rd">FAIL: DATA read before READY<br>(STATUS.ERR=1), driver got 0x00000000</b>', '<b class="rd">2</b>')}
        </div>
        <div class="blk" data-b="1-1" style="--d:2s;left:calc(var(--u)*6);top:calc(var(--u)*43.2);width:calc(var(--u)*88)"><div class="sub" style="margin-top:0">멈추면 모니터에서 PC와 STATUS를 읽어 어디서 멈췄는지 적습니다. 네 경우 모두 기대와 같으면 <code>run_trng_tests.sh</code>가 0으로 끝나고, CI는 그 값만 봅니다.</div></div>
        <div class="big3" data-b="2-2" style="--d:1s;left:calc(var(--u)*6);top:calc(var(--u)*17.6)">
          <div><span>DT 노드</span><i>→</i><span class="mono">compatible = "demo,trng" · SPI 11 · level-high</span></div>
          <div><span>리눅스</span><i>→</i><b class="gn mono">registered: irq 16, READY bit 0</b></div>
          <div><span>유저스페이스</span><i>→</i><b class="gn mono">/dev/hwrng read 0xca0b5ba8 0xca3b39d3</b></div>
        </div>
        <div class="blk" data-b="2-2" style="--d:1.6s;left:calc(var(--u)*6);top:calc(var(--u)*31.6);width:calc(var(--u)*88)">
          <div class="rows" style="margin-top:0">
            <div class="row" style="${R2(8)}"><i>QEMU</i><span><code>hw/arm/virt.c</code>에 21줄: 장치 생성, GIC SPI 11 연결, DT 노드 생성</span></div>
            <div class="row" style="${R2(8)}"><i class="w">리눅스</i><span><code>compatible</code>로 probe, IRQ를 기다려 DATA를 읽고 hwrng로 등록</span></div>
            <div class="row" style="${R2(8)}"><i>IRQ 번호</i><span>DT의 SPI 11과 리눅스가 붙인 번호 16은 서로 다르다</span></div>
          </div>
        </div>
        <div class="blk" data-b="2-2" style="--d:2.2s;left:calc(var(--u)*6);top:calc(var(--u)*44.4);width:calc(var(--u)*88)"><div class="sub" style="margin-top:0">네 번의 부팅(정상 · 스펙 변경 · 드라이버 수정 · IRQ 끊김)에서 등록 · 실패 로그와 <code>/dev/hwrng</code> 읽기를 자동 판정합니다. 10초 안쪽입니다.</div></div>
        <div class="tbl" data-b="3" style="--d:1s;left:calc(var(--u)*6);top:calc(var(--u)*18.5);grid-template-columns:calc(var(--u)*26) calc(var(--u)*36) calc(var(--u)*14) calc(var(--u)*12)">
          <div class="trow th"><span>질문</span><span>모델이 정한 답</span><span>모델 시험</span><span>HW 확정</span></div>
          ${T5('READY는 언제 내려가나', 'DATA를 읽을 때')}
          ${T5('READY 전에 DATA를 읽으면', '0을 돌려주고 STATUS.ERR = 1')}
          ${T5('IRQ는 언제 서고 내려가나', 'READY · IE일 때 선다. DATA를 읽거나 IE를 내리면 내려간다')}
          ${T5('busy 중에 START를 다시 쓰면', '처음부터 다시 센다')}
          ${T5('리셋이 들어오면', '진행 중인 요청을 버린다')}
        </div>`,
      form(b) {
        if (b === 0) SC.slabs(ROWS, G, (r) => (r === 5 ? { a: 1, glow: 0.45, d: 0.9, c: C.ok } : { a: 0.45, glow: 0, d: 0, c: r === 7 ? C.sec : C.model }));
        else dieOff();
        return { dur: 1.1, arc: 0.4, arcBox: 0.8 };
      },
      cam: () => ({ p: [-0.6, 0.15, 14.2], t: [-0.6, 0.15, 0] }),
      env: () => ({ grid: 0.2, floor: -3.6 }),
      fx: () => ({ bloom: 0.7 }),
    });
  })();

  /* ============ 돌리기: 명령줄, Enter 뒤의 다섯 단계, 모니터 ============ */
  (() => {
    const TOK = [
      ['qemu-system-aarch64', 'AArch64 시스템<br>에뮬레이터'], ['-M virt', '머신(보드)'], ['-cpu max', 'CPU 모델'], ['-smp 4', '코어 4개'],
      ['-m 2G', 'RAM 2GB'], ['-kernel Image', '직접 로드할 이미지<small>펌웨어부터면 -bios</small>'], ['-nographic', '화면 없이<small>시리얼을 이 터미널로</small>'],
    ];
    const SZ = 0.36, ADV = 0.469 * SZ, X0 = -6.3, TYY = 0.45;
    let off = 0; const TX = TOK.map((t) => { const x = X0 + off * ADV; off += t[0].length + 1; return [x, x + t[0].length * ADV]; });
    const NX = [-6.2, -2.4, 1.4, 5.6, 5.6], NY = [0.75, 0.75, 0.75, 1.5, 0.0], NN = ['1 MACHINE', '2 IMAGE', '3 RESET', '4 vCPU THREADS', '4 MAIN LOOP'];
    const NK = ['머신 구성<small>CPU · RAM · 장치 객체</small><small>vCPU 스레드도 이때</small>', '이미지 · DTB 준비<small>-kernel은 RAM에</small><small>-bios는 플래시에</small>',
      '리셋<small>CPU · 장치를 리셋</small><small>리눅스 Image면 부트 스텁에서</small>', 'vCPU 스레드<small>코어마다 실행 루프</small>', '메인 루프<small>타이머 · chardev · 모니터</small>'];
    Deck.add({
      id: 'run', title: 'QEMU는 이렇게 실행한다', act: '4막 · 만들고 돌리기', beats: 3, bmap: [0, 1],
      src: (b) => [
        'QEMU 문서 system/invocation · system/arm/virt(기본 CPU는 cortex-a15 이므로 AArch64에서는 -cpu 를 꼭 준다)',
        'QEMU 11.1 소스: hw/arm/virt.c(머신 초기화), hw/arm/boot.c(이미지 로드와 부트 스텁), target/arm/cpu.c(CPU 실현 때 vCPU 스레드 생성) · QEMU 문서 devel/multi-thread-tcg',
        '실측: QEMU 11.1.0 모니터의 info mtree -f 에서 고른 줄 · evidence/monitor.txt',
      ][b],
      cmd: (b) => (b === 0 ? '' : 'qemu-system-aarch64 -M virt -cpu max -smp 4 -m 2G -kernel Image -nographic'),
      notes: [
        '실행 방법입니다. 명령줄 옵션이 머신 구성입니다. 머신 종류, CPU 모델, 코어 수, RAM 크기, 로드할 이미지를 옵션으로 줍니다. 코어 수나 RAM, EL2와 EL3의 유무를 바꾸려면 옵션만 고치면 됩니다. -nographic 으로 띄웠을 때 끝내려면 Ctrl-A 다음에 X, 실행 중인 머신의 상태를 보는 모니터는 Ctrl-A 다음에 C입니다.',
        '실행하면 네 단계가 진행됩니다. 머신 초기화 함수가 CPU와 RAM, 장치를 만듭니다. vCPU 스레드도 이때 만들어집니다. 다음으로 -kernel 이미지는 게스트 RAM에 싣고, -bios 펌웨어는 플래시 영역에 두고, DTB를 만듭니다. 그리고 리셋입니다. 리눅스 Image를 직접 로드했다면 첫 CPU는 RAM 시작에 QEMU가 넣어 둔 작은 부트 스텁에서 출발해 커널로 점프합니다. 앞에서 본 hello.elf 같은 ELF는 스텁 없이 ELF의 진입점에서 시작합니다. 그 뒤로는 vCPU 스레드의 실행 루프와, 타이머와 chardev, 모니터 이벤트를 처리하는 메인 루프가 함께 돕니다.',
        '실행 중인 머신의 상태는 모니터에서 봅니다. info mtree 는 메모리 맵을 보여 줍니다. 앞에서 본 pl011과 RAM이 그대로 있습니다. 모니터는 Ctrl-A 다음에 C로 열고, 종료는 Ctrl-A 다음에 X입니다.',
      ],
      hold: [12, 13, 13],
      html: `
        <div class="blk tl" style="top:calc(var(--u)*5.2);width:calc(var(--u)*88)">
          <div class="h m kin" data-b="0-0" style="white-space:nowrap">명령줄 옵션이 <em>머신 구성</em>입니다.</div>
          <div class="h m kin" data-b="1-1" style="position:absolute;top:0;left:0;white-space:nowrap">실행하면 <em>네 단계</em>가 진행됩니다.</div>
          <div class="h m kin" data-b="2" style="position:absolute;top:0;left:0;white-space:nowrap">실행 중인 상태는 <em>모니터</em>로 봅니다.</div>
        </div>
        <div class="blk" style="left:calc(var(--u)*6);top:calc(var(--u)*10.2);width:calc(var(--u)*80)">
          <div class="sub" data-b="0-0" style="position:absolute;--d:2s;margin-top:0">코어 수 · RAM · EL2/EL3 유무를 바꾸려면 옵션만 고칩니다. <code>-nographic</code>에서 끝낼 때는 <code>Ctrl-A X</code>, 모니터는 <code>Ctrl-A C</code>입니다.</div>
          <div class="sub" data-b="1-1" style="position:absolute;--d:2s;margin-top:0">리셋 뒤에는 vCPU 스레드와 메인 루프가 함께 돕니다.</div>
          <div class="sub" data-b="2" style="position:absolute;--d:2s;margin-top:0">HMP 모니터의 <code>info mtree</code> 입니다. 1막에서 본 메모리 맵이 그대로 나옵니다.</div>
        </div>
        ${TOK.map((t, i) => lb([(TX[i][0] + TX[i][1]) / 2, i % 2 ? -2.2 : -1.0, 0], t[1], 'dn', '0-0')).join('')}
        ${NK.map((t, i) => lb([NX[i], i === 3 ? NY[i] + 0.62 : i === 4 ? NY[i] - 1.2 : -0.45, 0], t, i === 3 ? 'up' : 'dn', '1-1')).join('')}
        <div class="panel" data-b="2" style="--d:.8s;left:calc(var(--u)*6);top:calc(var(--u)*16);font-size:calc(var(--u)*1.26)"><span class="t">실측: 메모리 맵 (고른 줄)</span><span class="c">(qemu)</span> info mtree -f
${DATA.mtree.map((l) => (/pl011|mach-virt/.test(l) ? '<span class="k">' + l + '</span>' : l)).join('\n')}</div>
        <div class="blk" data-b="2" style="--d:2s;left:calc(var(--u)*63);top:calc(var(--u)*17);width:calc(var(--u)*32)">
          <div class="rows" style="margin-top:0">
            <div class="row" style="${R2(8)}"><i>Ctrl-A C</i><span>모니터를 연다</span></div>
            <div class="row" style="${R2(8)}"><i>Ctrl-A X</i><span>QEMU를 끝낸다</span></div>
            <div class="row" style="${R2(8)}"><i>-s -S</i><span>gdb를 붙인다 <small>뒤에서 봅니다</small></span></div>
          </div>
        </div>`,
      form(b) {
        dieOff();
        if (b === 0) {
          TOK.forEach((t, i) => {
            F.d = 0.3 + i * 0.12;
            F.text(t[0], TX[i][0], TYY, 0, SZ, i === 0 ? C.sw : C.model, 1, { dd: 0.01 });
            const mx = (TX[i][0] + TX[i][1]) / 2, ly = i % 2 ? -2.0 : -0.8;
            F.line(TX[i][0] + 0.03, TYY - 0.34, 0, TX[i][1] + 0.03, TYY - 0.34, 0, i === 0 ? C.sw : C.model, 0.7, 1.4);
            F.line(mx, TYY - 0.34, 0, mx, ly, 0, C.dim, 0.7, 1.1);
          });
          F.d = 0.2; F.text('$', X0 - 0.3, TYY, 0, SZ, C.dim, 0.9);
          return { dur: 1.5, arc: 0.5 };
        }
        const dim = b === 2 ? 0 : 1;
        NN.forEach((n, i) => {
          F.d = 0.3 + i * 0.14;
          F.box(NX[i], NY[i], 0, 2.9, 0.95, 0.4, i >= 3 ? C.model : C.sw, 0.9 * dim, 0.06, 0, 0);
          F.text(n, NX[i], NY[i], 0.3, 0.28, C.sw, dim, { al: 'c' });
          if (i < 2) F.line(NX[i] + 1.5, 0.75, 0, NX[i + 1] - 1.5, 0.75, 0, C.model, 0.8 * dim, 1.6, 1, 0.9);
          if (i >= 3) F.line(NX[2] + 1.5, 0.75, 0, NX[i] - 1.5, NY[i], 0, C.model, 0.8 * dim, 1.6, 1, 0.9);
        });
        return { dur: 1.4, arc: 0.6 };
      },
      draw(S) {
        if (S.bi !== 1 || S.bt < 1.6) return;
        // 1→2→3 은 한 번, 4·5 는 계속
        const t = S.bt - 1.6, k = Math.min(3, Math.floor(t / 0.9));
        for (let i = 0; i < 5; i++) {
          const st = Math.min(i, 3); if (st > k) continue;
          const live = i >= 3 ? 0.5 + 0.3 * Math.sin(S.T * (i === 3 ? 9 : 3)) : clamp(1 - (t - i * 0.9) / 1.2);
          if (live > 0.02) IM.box(NX[i], NY[i], 0.02, 2.9, 0.95, 0.4, i >= 3 ? C.model : C.sw, live, 0.6, 0, 0);
        }
      },
      cam: () => ({ p: [0, 0.2, 14.4], t: [0, 0.2, 0] }),
      env: () => ({ grid: 0.2, floor: -3.5 }),
    });
  })();

  /* 장면 순서 */
  Deck.order(['boot', 'title', 'what', 'view', 'device', 'contract', 'loop', 'tcg', 'made', 'ourip', 'run', 'stack', 'time', 'fleet', 'fault', 'bodies', 'calendar', 'limits', 'day1']);
})();

'use strict';
/* scenes2.js — 장면 8~14 */
(() => {
  const { dieOff, lb } = SC;
  const R2 = (a, b) => `grid-template-columns:calc(var(--u)*${a}) 1fr` + (b ? ';' + b : '');

  /* ============ 8. 천 대 ============ */
  (() => {
    const GX = 40, GZ = 25, P = 0.62, N = GX * GZ;
    const pos = (i) => { const cx = i % GX, cz = (i / GX) | 0; return [(cx - (GX - 1) / 2) * P, (cz - (GZ - 1) / 2) * P - 6.2]; };
    const FAIL = [137, 288, 451, 590, 613, 802, 944];
    const dist = new Float32Array(N);
    for (let i = 0; i < N; i++) { const p = pos(i); dist[i] = Math.hypot(p[0], p[1] + 6.2); }
    Deck.add({
      id: 'fleet', title: 'CI에서 병렬로', act: '5막 · 실리콘에서는 못 하는 것', beats: 4, bmap: [3],
      src: (b) => (b < 3 ? '보드 5장과 머신 1,000대는 설명을 위한 예시입니다.' : 'TF-A 메일링 리스트(2022-11) · OP-TEE optee_os ci.yml · 그림의 보드와 인스턴스 수는 예시입니다.'),
      cmd: () => '',
      notes: [
        '둘째는 수량입니다. 개발 보드는 늘 모자랍니다. 첫 실리콘 직후에는 더합니다. 몇 장 안 되는 보드를 팀 전체가 나눠 씁니다.',
        '둘째는 수량입니다. 개발 보드는 늘 모자라고, 첫 실리콘 직후에는 더합니다. 모델은 파일입니다. 복사하면 됩니다. 커밋 하나마다 천 대를 띄워 부팅시킬 수 있습니다. 필요한 것은 서버 시간뿐입니다.',
        '천 대 가운데 일곱 대가 실패했다고 합시다. 보드라면 다시 해 보면 안 나오는 버그일 겁니다. record/replay를 켜고 돌린 실행이라면 그 일곱 대를 같은 순서로 재생해 조사할 수 있습니다. 기록 모드는 느리고 지원 장치에 제한이 있어서, 전부가 아니라 필요한 작업에 켭니다.',
        '둘째는 수량입니다. 개발 보드는 수가 한정되고, 첫 실리콘 직후에는 더합니다. 모델은 실행 파일이라서 CI가 서버 자원 범위에서 병렬로 띄웁니다. 공개 프로젝트들은 이미 이렇게 합니다. TF-A는 2022년에 QEMU 부팅 시험을 일일 CI에 넣었고, OP-TEE의 CI에는 QEMUv8 시험 구성이 열일곱 가지 있습니다.',
      ],
      hold: [8, 9, 10, 14],
      html: `
        <div class="blk tl" style="width:calc(var(--u)*60)">
          <div style="position:relative;height:calc(var(--u)*5)">
            <div class="h m kin" data-b="0-0" style="position:absolute;white-space:nowrap">개발 보드는 늘 모자랍니다.</div>
            <div class="h m kin" data-b="1-1" style="position:absolute;white-space:nowrap">모델은 <em>복사</em>합니다.</div>
            <div class="h m kin" data-b="2-2" style="position:absolute;white-space:nowrap">기록해 둔 <em class="bad">실패</em>는 같은 순서로 재생됩니다.</div>
            <div class="h m kin" data-b="3" style="position:absolute;white-space:nowrap">공개 프로젝트의 CI도 QEMU를 씁니다.</div>
          </div>
          <div style="position:relative">
            <div class="sub" data-b="0-0" style="position:absolute;--d:2s;margin-top:0">첫 실리콘 직후에는 몇 장을 팀 전체가 나눠 씁니다.</div>
            <div class="sub" data-b="1-1" style="position:absolute;--d:2s;margin-top:0">개발 보드는 늘 모자랍니다. 모델은 실행 파일이라 CI가 서버 자원 범위에서 필요한 만큼 띄웁니다.</div>
            <div class="sub" data-b="2-2" style="position:absolute;--d:2s;margin-top:0">record/replay를 켜고 돌린 실행에 한합니다. "다시 해 보니 안 나와요"가 줄어듭니다.</div>
            <div class="rows" data-b="3" style="position:absolute;--d:1.6s;width:calc(var(--u)*58);margin-top:0">
              <div class="row" style="${R2(8)}"><i class="w">보드와 모델</i><span>개발 보드는 수가 한정된다. 모델은 실행 파일이라 CI가 서버 자원 범위에서 <b>병렬로</b> 띄운다</span></div>
              <div class="row" style="${R2(8)}"><i>TF-A</i><span>2022년에 QEMU 부팅 시험을 <b>일일 CI</b>에 넣었다</span></div>
              <div class="row" style="${R2(8)}"><i class="v">OP-TEE</i><span>CI의 QEMUv8 작업에 시험 구성 <b>17가지</b> <small>BTI+MTE+PAC, SPMC를 EL1·EL2·EL3에 두는 구성 등</small></span></div>
            </div>
          </div>
        </div>
        ${lb([-4.4, -1.6, 3.2], '<span class="am">보드 5장</span>', 'up', '0-0')}
        ${lb([0, -0.2, 3.0], '<span class="cy">모델 1개</span>', 'up', '0-0')}`,
      form(b) {
        dieOff();
        // 실물 보드 다섯 장
        for (let i = 0; i < 5; i++) { F.d = 0.2 + i * 0.08; F.box(-5.6 + i * 0.6, -2.0, 3.2, 0.46, 0.08, 0.7, C.si, b === 3 ? 0.7 : 1, 0.5, 1, 0); }
        for (let i = 0; i < N; i++) {
          const p = pos(i);
          if (b === 0) { F.d = 0; F.box(0, -1.4, 3.0, i === 0 ? 1.3 : 0.01, i === 0 ? 0.8 : 0.01, i === 0 ? 1.3 : 0.01, C.model, i === 0 ? 1 : 0, 0.25, 0.5, 0); continue; }
          const bad = b >= 2 && FAIL.includes(i);
          F.d = 0.1 + dist[i] * 0.07;
          F.box(p[0], -2.05, p[1], 0.4, 0.26, 0.4, C.model, b === 3 ? 0.7 : 1, 0.06, 0.5, 0);
        }
        return { dur: 1.3, arc: 0, arcBox: b === 1 ? 0.6 : 0, spawn: b === 1 ? [0, -1.4, 3.0] : null };
      },
      draw(S) {
        if (S.bi === 0 || S.bi === 3 || S.bt < 2.2) return;
        // 부팅의 물결: 커밋이 들어올 때마다 가운데에서 퍼진다
        const t = (S.bt - 2.2) % 3.2, r0 = t * 9;
        for (let i = 0; i < N; i++) {
          const d = dist[i] - r0; if (d > 0.4 || d < -3.2) continue;
          if (S.bi >= 2 && FAIL.includes(i)) continue;
          const p = pos(i), k = Math.exp(d * 1.3) * (d < 0.4 ? 1 : 0);
          IM.box(p[0], -2.05 + k * 0.1, p[1], 0.4, 0.26 + k * 0.2, 0.4, mixc(C.model, C.sw, 0.35), 1, k * 0.42, 0.5, 0);
        }
      },
      cam: (b) => (b === 0 ? { p: [-2.2, 1.4, 10.5], t: [-2.6, -1.2, 2.5] } : { p: [0, 4.6, 13.6], t: [0, 0.1, -7], omega: 2.2 }),
      env: () => ({ grid: 0.5, floor: -2.2 }),
    });
  })();

  /* ============ 9. 오류 주입: 모델의 IRQ 선을 끊는다 ============ */
  (() => {
    const BY = 1.3, BXS = [-5.4, -0.6, 4.6];
    const X0 = BXS[0] + 1.45, X1 = BXS[1] - 0.85, XM = (X0 + X1) / 2;
    Deck.add({
      id: 'fault', title: '오류 주입', act: '5막 · 실리콘에서는 못 하는 것', beats: 1,
      src: () => '실측: 4막의 QEMU와 Linux 6.12. 모델에 프로퍼티 fault-no-irq 를 넣었습니다(5줄). 콘솔 출력 발췌 · evidence/trng_demo.c, run_linux_tests.sh, trng_qemu.txt · 오른쪽 세 줄은 방법의 예시입니다. QEMU에 글리치 전용 기능이 있는 것은 아닙니다.',
      cmd: () => 'qemu-system-aarch64 -M virt -cpu max -global trng-demo.fault-no-irq=on -kernel Image -initrd initramfs.cpio.gz -append console=ttyAMA0',
      notes: [
        '셋째는 오류 주입입니다. 드라이버와 보안 코드는 에러 경로가 중요합니다. 이 인터럽트가 안 오면 어떻게 되는가. 실리콘에서는 그 조건을 원하는 시점에 만들기 어렵습니다. TRNG 모델에 IRQ를 올리지 않는 프로퍼티를 하나 넣었습니다. 다섯 줄입니다. 그 옵션으로 부팅한 콘솔이 이것입니다. 드라이버가 100밀리초를 기다리다 -ETIMEDOUT으로 probe를 끝냈습니다. 드라이버의 타임아웃 경로가 실제로 도는 것을 확인했습니다. 같은 방식으로 레지스터 비트를 바꾸거나, 원하는 저장 상태로 다시 부팅해 복구 코드를 시험할 수 있습니다. QEMU에 전용 기능이 있는 것은 아니고, 이렇게 직접 만듭니다. 이번에 확인한 것은 IRQ 누락 하나입니다. 스냅샷에서 진행 중인 요청부터 되풀이하려면 장치 상태의 저장과 복원도 모델에 구현해야 합니다.',
      ],
      hold: [16],
      html: `
        <div class="blk tl" style="top:calc(var(--u)*5.2);width:calc(var(--u)*88)">
          <div class="h m kin" data-b="0" style="white-space:nowrap">모델에서는 <em class="bad">오류를 원하는 자리에</em> 넣습니다.</div>
        </div>
        <div class="blk" style="left:calc(var(--u)*6);top:calc(var(--u)*10.2);width:calc(var(--u)*86)">
          <div class="sub" data-b="0" style="--d:1.8s;margin-top:0">"이 IRQ가 안 오면?" 실리콘에서는 원하는 시점에 만들기 어려운 조건입니다. 모델에는 프로퍼티 하나로 넣었습니다.</div>
        </div>
        ${lb([XM, BY + 0.78, 0], '<span class="rd mono">-global trng-demo.fault-no-irq=on</span>', 'up', '0')}
        <div class="panel" data-b="0" style="--d:1.2s;left:calc(var(--u)*6);top:calc(var(--u)*30);font-size:calc(var(--u)*1.32)"><span class="t">실측: IRQ를 끊고 부팅한 Linux 6.12 콘솔 (줄 앞의 'trng_demo 90d0000.trng:' 생략)</span><span class="r">no IRQ within 100 ms</span>
<span class="r">error -ETIMEDOUT: self test failed</span>
<span class="r">probe with driver trng_demo failed with error -110</span>
init: /dev/hwrng read failed: No such device</div>
        <div class="blk" data-b="0" style="--d:2s;left:calc(var(--u)*54);top:calc(var(--u)*30);width:calc(var(--u)*41)">
          <div class="rows" style="margin-top:0">
            <div class="row" style="${R2(8)}"><i class="r">비트 뒤집기</i><span>gdb에서 레지스터 한 비트를 바꾸고, 코드가 그 값을 믿는지 본다</span></div>
            <div class="row" style="${R2(8)}"><i class="r">저장 상태</i><span>원하는 저장 상태로 다시 부팅해 복구 코드를 시험한다. 전원 차단 때의 저장 장치 동작은 따로 본다</span></div>
            <div class="row" style="${R2(8)}"><i class="r">범위</i><span>확인한 것은 IRQ 누락 하나다. 스냅샷 반복에는 모델의 상태 저장 · 복원이 더 필요하다</span></div>
          </div>
        </div>`,
      beat() { Deck.fx.flash = 0.14; Sound.fail(); },
      form() {
        dieOff();
        const box = (x, w, name, c) => { F.box(x, BY, 0, w, 0.9, 0.34, c, 0.95, 0.08, 0, 0); F.text(name, x, BY, 0.25, 0.27, C.sw, 1, { al: 'c' }); };
        F.d = 0.2; box(BXS[0], 2.9, 'trng-demo', C.model);
        F.d = 0.35; box(BXS[1], 1.7, 'GIC', C.model);
        F.d = 0.5; box(BXS[2], 3.6, 'trng_demo driver', C.sw);
        // IRQ 선: 가운데가 끊겼다
        F.d = 0.8; F.line(X0, BY, 0, XM - 0.4, BY, 0, C.sec, 0.95, 2.2);
        F.line(XM + 0.4, BY, 0, X1, BY, 0, C.sec, 0.3, 2.2);
        F.line(BXS[1] + 0.85, BY, 0, BXS[2] - 1.8, BY, 0, C.sec, 0.3, 2.2);
        F.d = 1.0; F.line(XM - 0.22, BY - 0.24, 0.05, XM + 0.22, BY + 0.24, 0.05, C.bad, 1, 2.8); F.line(XM - 0.22, BY + 0.24, 0.05, XM + 0.22, BY - 0.24, 0.05, C.bad, 1, 2.8);
        F.text('irq', X0 + 0.2, BY - 0.32, 0, 0.2, C.sec, 0.9);
        F.d = 1.4; F.text('wait 100 ms  ->  -ETIMEDOUT', BXS[2] - 1.8, BY - 0.95, 0, 0.24, C.bad, 0.95);
        return { dur: 1.2, arc: 0.3 };
      },
      cam: () => ({ p: [0, 0.3, 14], t: [0, 0.3, 0] }),
      env: () => ({ grid: 0.2, floor: -3.6 }),
      fx: () => ({ ca: 0.0018, bloom: 0.5 }),
    });
  })();

  /* ============ 10. 레지스터 맵은 계약이다 ============ */
  (() => {
    const T = Emu.TRNG;
    const SHX = -2.2, SHY = 2.05, DX = 3.3, DY = 2.0, LH = 0.4;
    let m = null, spec = 3, drv = 0, seed = 3, st = { phase: 'idle', acc: 0, wait: 0, res: null, steps: 0, status: 0 };
    const start = () => { seed++; m = Emu.trng(spec, drv, (seed * 2654435761) >>> 0); st = { phase: 'run', acc: 0, wait: 0, res: null, steps: 0, status: 0 }; };
    Deck.add({
      id: 'contract', title: '레지스터 맵은 계약이다', act: '2막 · 하드웨어와 소프트웨어가 함께', beats: 7,
      src: (b) => (b === 4 ? '실측: upstream QEMU 11.1.0에 이 TRNG의 모델을, upstream Linux 6.12(arm64 defconfig)에 플랫폼 드라이버를 넣어 부팅한 콘솔 출력 발췌 · evidence/trng_qemu.txt, run_linux_tests.sh' : b === 5 ? '사실: 이 TRNG 모델을 쓰면서 실제로 나온 질문입니다. 모델이 정한 답과 시험 여부는 4막(10-4)에 있습니다. HW 담당자의 답은 받지 않았습니다 · evidence/trng_qemu.txt' : b === 6 ? '표는 실제 QEMU 모델의 레지스터(HW 검토 전). 예시 RTL은 돌려 본 것이 아닙니다. 핸들러: evidence/trng_demo_linux.c · IE를 내리면 IRQ가 내려가는 것은 모델에서 시험: evidence/qtest_trng.py' : '예시: TRNG는 가상의 IP입니다. 이 화면은 페이지 안의 A64 인터프리터가 evidence/trng.S의 기계어를 돌린 시연입니다(모델은 STATUS 3회 읽기에 READY, 34스텝 제한). 실제 QEMU에서의 결과는 6-5와 4막에 있습니다.'),
      cmd: (b) => (b === 4 ? 'qemu-system-aarch64 -M virt -cpu max -global trng-demo.ready-bit=4 -kernel Image -initrd initramfs.cpio.gz -append console=ttyAMA0' : ''),
      notes: [
        '첫째 질문부터 답합니다. 새 IP 블록 하나를 가정합니다. 난수 발생기입니다. 하드웨어 팀과 소프트웨어 팀 사이에는 이 레지스터 표가 있습니다. 한쪽은 이 표대로 RTL을 쓰고, 다른 쪽은 이 표대로 드라이버를 씁니다. 이 표가 두 팀 사이의 계약입니다.',
        '모델이 있으면 이 계약을 실행해 볼 수 있습니다. 이 화면은 페이지 안의 시연입니다. 왼쪽 표를 옮긴 작은 모델이 있고, 오른쪽은 진짜 드라이버 기계어입니다. START를 쓰고, READY를 기다리고, DATA를 읽습니다. 통과합니다.',
        '스펙이 바뀝니다. 흔한 일입니다. READY가 bit 0에서 bit 4로 옮겨 갔습니다. 하드웨어 쪽이 변경을 확정하고 소프트웨어 담당자가 모델에 반영하는 순간, 기존 드라이버 테스트가 실패합니다. 드라이버는 아직 bit 0을 폴링하고, 테스트는 제한 횟수 안에 끝나지 않아 타임아웃으로 판정합니다.',
        '드라이버의 한 글자를 고치면 다시 통과합니다. 보드 없이 확인했습니다. 다만 여기까지는 이 페이지 안의 시연입니다.',
        '같은 일을 실제로 했습니다. upstream QEMU 11.1에 이 TRNG의 C 모델을 넣고, Linux 6.12에 플랫폼 드라이버를 넣어 부팅했습니다. 스펙 v0.4의 모델에 v0.3 드라이버를 올리면 이렇게 됩니다. 페이지 시연의 드라이버는 폴링이라 멈췄지만, 리눅스 드라이버는 IRQ를 기다리므로 증상이 다릅니다. IRQ는 왔습니다. STATUS는 0x10, 곧 bit 4가 서 있습니다. 드라이버는 bit 0을 확인하므로 probe가 -EIO로 끝납니다. 드라이버가 bit 4를 보게 하면 등록되고, 유저스페이스에서 /dev/hwrng가 읽힙니다. 여기서는 드라이버를 다시 빌드하지 않고 커널 파라미터로 비트 위치를 바꿨습니다. 이 불일치를 놓쳤다면 첫 실리콘 bring-up에서 TRNG가 probe되지 않는다는 증상으로 만났을 것입니다. 이것을 어떻게 만들었는지는 4막에서 봅니다.',
        '반대 방향이 더 중요합니다. 모델을 쓰려고 하면 레지스터 표만으로는 쓸 수 없다는 것을 알게 됩니다. 표에는 비트 위치만 있고 동작이 없습니다. READY는 언제 내려가는가. busy 중에 START를 다시 쓰면 어떻게 되는가. 리셋이 들어오면 진행 중인 요청은 어떻게 되는가. 이 TRNG 모델을 실제로 쓰면서 나온 질문 세 가지입니다. RTL이 굳기 전이므로 스펙을 고칠 수 있습니다.',
        '둘째 질문의 답이 여기 있습니다. 소프트웨어 개발자가 알아야 하는 것은 비트 위치가 아니라 동작입니다. 예를 하나 봅니다. 이 TRNG의 IRQ가 READY와 IE의 AND로 만들어지는 레벨 신호라고 합시다. 왼쪽은 그것을 RTL로 쓴 예시입니다. 그러면 핸들러가 IRQ를 내려야 합니다. 오른쪽이 실측에 쓴 리눅스 드라이버의 핸들러입니다. STATUS를 읽고, CTRL에 0을 써서 IE를 내립니다. 이 줄이 없으면 핸들러를 나가자마자 같은 IRQ가 다시 들어옵니다. 이 정보는 레지스터 표의 비트 위치에는 없습니다. RTL을 직접 쓸 필요는 없습니다. 이런 줄을 읽고, 드라이버가 기대하는 순서와 대조할 수 있으면 됩니다. 리셋 값, 읽으면 지워지는 비트, 상태 전이, 클록 게이팅도 같은 방식으로 확인합니다. HW 팀이 모델을 만들어 주더라도, 드라이버가 어떤 순서로 접근하는지는 SW 팀이 테스트로 정의해야 합니다.',
      ],
      hold: [10, 10, 11, 9, 16, 13, 14],
      html: `
        <div class="blk tl" style="width:calc(var(--u)*33)">
          <div style="position:relative;height:calc(var(--u)*13)">
            <div class="h m kin" data-b="0-0" style="position:absolute">레지스터 맵은<br>두 팀 사이의<br><em>계약</em>입니다.</div>
            <div class="h m kin" data-b="1-1" style="position:absolute">모델이 있으면<br>계약을 <em>실행</em>해<br>볼 수 있습니다.</div>
            <div class="h m kin" data-b="2-2" style="position:absolute">READY가 bit 4로<br>옮겨 가면 드라이버가<br><em class="bad">멈춥니다.</em></div>
            <div class="h m kin" data-b="3-3" style="position:absolute">검사할 비트를 고치면<br>다시 <em style="color:var(--ok)">통과</em>합니다.</div>
            <div class="h m kin" data-b="4-4" style="position:absolute">같은 불일치가<br>실제 리눅스에서는<br><em class="bad">probe 실패</em>입니다.</div>
            <div class="h m kin" data-b="5-5" style="position:absolute">모델을 쓰면<br>스펙의 <em>빈 곳</em>이<br>드러납니다.</div>
            <div class="h m kin" data-b="6" style="position:absolute">알아야 하는 것은<br>비트 위치가 아니라<br><em>동작</em>입니다.</div>
          </div>
          <div style="position:relative;margin-top:calc(var(--u)*1);width:calc(var(--u)*29.5)">
            <div class="sub" data-b="0-0" style="position:absolute;--d:2.4s">새 IP 하나를 가정합니다. TRNG입니다. 하드웨어 팀은 이 레지스터 맵대로 RTL을 쓰고, 소프트웨어 팀은 같은 맵대로 드라이버를 씁니다.</div>
            <div class="sub" data-b="1-1" style="position:absolute;--d:2.4s">드라이버의 A64 기계어를 이 페이지의 인터프리터가 실행합니다. 화면의 모델은 STATUS를 세 번 읽으면 READY가 서도록 단순화했습니다.</div>
            <div class="sub" data-b="2-2" style="position:absolute;--d:2.4s">드라이버는 아직 bit 0을 폴링합니다. 테스트가 제한 횟수 안에 끝나지 않아 타임아웃으로 판정합니다.</div>
            <div class="sub" data-b="3-3" style="position:absolute;--d:2.4s">보드 없이 수정 결과를 확인했습니다. 여기까지는 이 페이지 안의 시연입니다.</div>
            <div class="sub" data-b="4-4" style="position:absolute;--d:2.6s">upstream QEMU 11.1.0에 넣은 C 모델과 Linux 6.12 드라이버의 부팅 결과입니다. 놓쳤다면 첫 실리콘 bring-up에서 만났을 불일치입니다. 모델은 C 파일 하나입니다. 만드는 방법은 4막에서 봅니다.</div>
            <div class="sub" data-b="5-5" style="position:absolute;--d:2s">레지스터 표에는 비트 위치만 있고 동작이 없습니다. 모델을 쓰려면 물어야 합니다. RTL이 굳기 전이라 <b>스펙을 고칠 수 있습니다.</b></div>
            <div class="sub" data-b="6" style="position:absolute;--d:2.6s">IRQ가 언제 내려가는지 알아야 핸들러를 쓸 수 있습니다. RTL을 쓰지는 않습니다. <b>읽고, 드라이버의 순서와 대조</b>합니다.</div>
          </div>
        </div>
        ${lb([SHX, SHY + 0.75, 0], '<span class="cy">스펙</span> · 레지스터 맵', 'l tiny', '0-3')}
        ${lb([DX, DY + 0.75, 0], '소프트웨어 · 드라이버', 'l tiny', '0-3')}
        ${lb([SHX, -1.55, 0], '<span class="cy">페이지 내 시연 모델</span>', 'l tiny', '1-3')}
        ${lb([SHX + 0.1, -0.42, 0], 'STATUS.READY <span class="rd">bit 0 → bit 4</span>', 'l big2', '2-2')}
        ${lb([SHX + 0.1, -0.42, 0], '드라이버 <span class="rd">tbz w2, #0</span> → <span class="gn">tbz w2, #4</span>', 'l big2', '3-3')}
        ${lb([SHX + 0.2, -0.7, 0], 'SW → HW <span class="cy">"READY는 언제 내려갑니까? DATA를 읽을 때, STATUS를 읽을 때?"</span>', 'l', '5-5')}
        ${lb([SHX + 0.2, -1.25, 0], 'SW → HW <span class="cy">"busy 중에 START를 다시 쓰면 어떻게 됩니까?"</span>', 'l', '5-5')}
        ${lb([SHX + 0.2, -1.8, 0], 'SW → HW <span class="cy">"리셋이 들어오면 진행 중인 요청은?"</span>', 'l', '5-5')}
        ${lb([SHX + 0.2, -2.4, 0], 'HW → 스펙 v0.5 <span class="am">RTL이 굳기 전에 고친다</span>', 'l', '5-5')}
        <div class="blk" data-b="6" style="--d:1.2s;left:calc(var(--u)*43);top:calc(var(--u)*31.2);width:calc(var(--u)*53)">
          <div style="display:grid;grid-template-columns:calc(var(--u)*22) calc(var(--u)*29.4);gap:calc(var(--u)*1.6);align-items:start">
            <div class="panel" style="position:relative;font-size:calc(var(--u)*1.28)"><span class="t">예시 RTL (돌려 본 것이 아니다)</span><span class="k">assign</span> irq = <span class="hi">ready &amp; ie</span>;
<span class="c">// 레벨 신호</span></div>
            <div class="panel" style="position:relative;font-size:calc(var(--u)*1.28)"><span class="t">실측에 쓴 리눅스 드라이버의 IRQ 핸들러</span>status = readl(base + STATUS);
<span class="hi">writel(0, base + CTRL);</span>  <span class="c">/* IE ↓ */</span>
complete(&amp;t-&gt;done);</div>
          </div>
          <div class="rows" style="margin-top:calc(var(--u)*1.2)">
            <div class="row" style="${R2(9)}"><i class="r">안 내리면</i><span>핸들러를 나가자마자 같은 IRQ가 다시 들어온다</span></div>
            <div class="row" style="${R2(9)}"><i>같은 식으로</i><span>리셋 값 · 읽으면 지워지는 비트 · 상태 전이 · 클록 게이팅</span></div>
            <div class="row" style="${R2(9)}"><i class="w">모델을 받아도</i><span>드라이버의 접근 순서와 실패 조건은 <b>SW 팀이 테스트로 정의</b>한다</span></div>
          </div>
        </div>
        <div class="big3" data-b="4-4" style="--d:1.2s;left:calc(var(--u)*43);top:calc(var(--u)*24.6)">
          <div><span>IRQ 도착</span><i>→</i><span class="mono">STATUS = 0x10</span></div>
          <div><span class="mono">bit 0</span> 검사<i>→</i><b class="rd">probe 실패 (-EIO)</b></div>
          <div><span class="mono">bit 4</span> 검사<i>→</i><b class="gn">등록 성공 · /dev/hwrng 읽힘</b></div>
        </div>
        <div class="panel" data-b="4-4" style="--d:2s;left:calc(var(--u)*43);top:calc(var(--u)*37.2);font-size:calc(var(--u)*1.1)"><span class="t">실측: Linux 6.12 콘솔 발췌 (접두어 생략)</span><span class="r">IRQ came but READY(bit 0) is not set, STATUS=0x10</span>
<span class="r">probe with driver trng_demo failed with error -5</span>
<span class="c"># 커널 파라미터 trng_demo.ready_bit=4 를 준 뒤</span>
<span class="g">registered: irq 16, READY bit 4, self-test DATA 0xf3678ae7</span></div>`,
      enter() { spec = 3; drv = 0; m = null; },
      beat(b) { spec = b >= 2 ? 4 : 3; drv = b >= 3 ? 4 : 0; if (b >= 1 && b <= 3) start(); else m = null; },
      form(b) {
        dieOff();
        const v4 = b >= 2, small = b >= 4;
        const ch = v4 && b === 2;
        const sy = b === 4 ? 2.85 : small ? 2.3 : SHY, a = 1;
        // 계약서
        F.d = 0.2; F.box(SHX + 2.35, sy - 0.75, -0.2, 5.1, 2.4, 0.12, v4 && b === 2 ? C.bad : C.model, 0.8, 0.02, 0, 0);
        F.d = 0.3; F.text('TRNG  REGISTER MAP    ' + (v4 ? 'v0.4' : 'v0.3'), SHX + 0.1, sy, 0, 0.25, C.model, a);
        // 6-5부터는 실제 QEMU 모델의 레지스터(IE, ERR 포함)를 보인다
        F.text(small ? 'CTRL    [1] IE   [0] START' : '0x00  CTRL    [0]  START', SHX + 0.1, sy - LH * 1.25, 0, 0.27, C.sw, a);
        F.text(small ? 'STATUS  [7] ERR  [4] READY' : '0x04  STATUS  ' + (v4 ? '[4]' : '[0]') + '  READY', SHX + 0.1, sy - LH * 2.25, 0, 0.27, ch ? C.bad : v4 ? C.si : C.sw, a);
        F.text(small ? 'DATA    [31:0]' : '0x08  DATA    [31:0]', SHX + 0.1, sy - LH * 3.25, 0, 0.27, C.sw, a);
        // 드라이버
        const asm = T.asm(b === 3 || b >= 5 ? 4 : 0);   // 고친 박자에서는 bit 4 를 본다. 실제 리눅스 박자(4)는 고치기 전의 드라이버
        asm.forEach((l, i) => {
          F.d = 0.4 + i * 0.06;
          const hot = i === 4;
          F.text(l, DX + 0.1, (b === 4 ? 2.85 : small ? 2.3 : DY) - i * LH * 0.92, 0, 0.25, hot && b === 2 ? C.bad : hot && b === 3 ? C.ok : C.sw, b === 4 ? 0 : small ? 0.35 : 0.9);
        });
        if (b >= 5) {
          F.d = 0.7; F.line(DX - 0.2, 1.0, 0, SHX + 5.0, 1.0, 0, C.model, 0.9, 2, 1, -0.9);
        }
        return { dur: 1.3, arc: 0.4 };
      },
      draw(S) {
        const b = S.bi;
        if (!m || b < 1 || b > 3) return;
        if (S.bt > 1.4) {
          if (st.phase === 'run') {
            st.acc += S.dt;
            while (st.acc > 0.12 && st.phase === 'run') {
              st.acc -= 0.12; const r = m.step(); st.steps++;
              if (r && r.mmio && r.mmio.off === 4) st.status = r.mmio.v;
              Sound.step();
              if (m.halted) { st.phase = 'done'; st.res = { ok: true, v: m.x[0] >>> 0 }; Sound.pass(); }
              else if (st.steps >= 34) { st.phase = 'done'; st.res = { ok: false }; Sound.fail(); }
            }
          } else if (st.phase === 'done') { st.wait += S.dt; if (st.wait > 7) start(); }
        }
        if (S.bt < 1.0) return;
        // 드라이버의 PC
        const i = clamp(Math.round((m.pc - T.base) / 4), 0, 6), y = DY - i * LH * 0.92;
        if (!m.halted) { IM.box(DX + 2.0, y, -0.06, 4.3, LH * 0.8, 0.02, C.sw, 0.5, 0.3, 0, 0); IM.text('▶', DX - 0.25, y, 0, 0.25, C.sw, 1); }
        // 모델의 상태
        const hx = (v) => '0x' + (v >>> 0).toString(16).padStart(8, '0');
        IM.text('STATUS = ' + hx(st.status), SHX + 0.1, -2.0, 0, 0.27, st.status ? C.si : C.model, 0.95);
        IM.text('polls  = ' + m.devs[0].st.reads, SHX + 0.1, -2.38, 0, 0.27, C.model, 0.8);
        // 판정
        if (st.res) {
          if (st.res.ok) IM.text('PASS  ' + hx(st.res.v), DX + 0.1, -1.45, 0, 0.5, C.ok, 1);
          else IM.text('TIMEOUT', DX + 0.1, -1.45, 0, 0.62, C.bad, 1);
        } else IM.text('running...', DX + 0.1, -1.45, 0, 0.3, C.dim, 0.9);
      },
      cam: () => ({ p: [-0.7, 0.35, 14.2], t: [-0.7, 0.35, 0] }),
      env: () => ({ grid: 0.2, floor: -3.4 }),
      fx: (b) => ({ ca: b === 2 ? 0.003 : 0.0015, bloom: 0.55 }),
    });
  })();

  /* ============ 11. 같은 테스트, 네 개의 몸 ============ */
  (() => {
    const XS = [-6.15, -2.05, 2.05, 6.15], FW = 3.5, FY = 0.35, FH = 2.9;
    const NAME = ['QEMU', 'QEMU + RTL', 'FPGA / EMULATOR', 'SILICON'];
    const COL = [C.model, mixc(C.model, C.si, 0.4), mixc(C.model, C.si, 0.75), C.si];
    Deck.add({
      id: 'bodies', title: '같은 시험 항목, 네 가지 플랫폼', act: '6막 · 실리콘까지 가는 길', beats: 4, bmap: [1, 3],
      src: (b) => [
        '',
        'AMD/Xilinx libsystemctlm-soc README · Qualcomm QBox README · 노트의 속도: Linaro QEMU 팀 위키(2024-10, QEMU 9.1 TCG로 Android 부팅 360~380초) · Chipyard 문서(RTL 시뮬레이션 "O(1 KHz)")',
        'AMD/Xilinx libsystemctlm-soc README · Qualcomm QBox README',
        '모델 열은 실측(evidence/qtest_trng.py), 기대값은 HW 검토 전의 초안, RTL 열은 아직 하지 않은 일입니다 · 같은 테스트를 여러 플랫폼에서 돌리는 예: OpenTitan 문서(sw/device/tests), lowRISC 블로그(2025-12-10)',
      ][b],
      notes: [
        '모델은 출발점이지 종점이 아닙니다. 같은 드라이버 테스트가 네 가지 플랫폼을 차례로 지나갑니다. QEMU 모델, RTL을 붙인 QEMU, FPGA나 에뮬레이터, 그리고 실리콘. 오른쪽으로 갈수록 실물에 가깝고 늦게 옵니다.',
        '모델은 출발점이지 종점이 아닙니다. 같은 시험 항목과 기대값을 네 가지 플랫폼에서 재사용합니다. 레지스터에 접근하고 시간을 움직이고 IRQ를 관측하는 방법은 플랫폼마다 바꿔야 합니다. 단계마다 답하는 질문이 다릅니다. QEMU 모델은 부팅과 드라이버 로직을, RTL을 붙인 QEMU는 새 IP의 레지스터 동작을, FPGA와 에뮬레이터는 전체 RTL의 통합을, 실리콘은 실제 타이밍과 전력을 봅니다. 왼쪽에서 시작하는 이유는 속도입니다. 공개 자료 기준으로 RTL 시뮬레이션은 초당 천 사이클 수준이고, QEMU는 Linaro의 측정에서 Android를 6분쯤에 부팅했습니다. 둘째 단계에서는 새로 만드는 IP 하나만 RTL 시뮬레이터에 두고, CPU와 나머지 SoC는 QEMU에 둔 채 둘을 소켓으로 잇습니다. 이 발표의 TRNG는 첫 단계인 QEMU까지만 돌렸습니다.',
        '둘째 단계가 공동 작업의 핵심입니다. CPU와 나머지 SoC는 QEMU에 두고, 새로 만드는 IP 하나만 진짜 RTL로 붙입니다. Xilinx의 공개 라이브러리가 QEMU와 SystemC, RTL을 소켓으로 잇고, Qualcomm도 QEMU를 SystemC 가상 플랫폼에 넣는 프레임워크를 공개했습니다. 드라이버가 진짜 RTL을 상대로 도는 가장 이른 시점입니다.',
        '그러면 완료 기준은 무엇인가. 모델과 RTL의 결과가 서로 같다는 것만으로는 부족합니다. 둘 다 스펙을 잘못 구현했을 수 있습니다. 제안하는 기준은 하드웨어와 소프트웨어 담당자가 합의한 시험을 모델과 RTL이 각각 통과하는 것입니다. 앞의 표에서 두 줄을 가져왔습니다. READY 전에 DATA를 읽으면 0이 나오고 ERR 비트가 선다. 모델은 이 시험을 통과했습니다. busy 중에 START를 다시 쓰면 처음부터 센다. 이것도 모델은 통과했습니다. 두 줄 모두 기대값은 하드웨어 검토 전의 초안이고, RTL에는 아직 돌리지 않았습니다. 이 표를 들고 하드웨어 담당자를 만나는 것이 다음 일입니다. OpenTitan이 같은 테스트를 시뮬레이션과 FPGA, 실리콘에서 돌리는 방식을 쓰고 있습니다.',
      ],
      hold: [9, 15, 12, 15],
      html: `
        <div class="blk tl" style="top:calc(var(--u)*5.2);width:calc(var(--u)*88)">
          <div class="h m kin" data-b="0-0" style="white-space:nowrap">같은 테스트가 <em>네 가지 플랫폼</em>을 지나갑니다.</div>
          <div class="h m kin" data-b="1-1" style="position:absolute;top:0;left:0;white-space:nowrap"><em>네 플랫폼</em>에서 같은 시험 항목과 기대값을 재사용합니다.</div>
          <div class="h m kin" data-b="2-2" style="position:absolute;top:0;left:0;white-space:nowrap">새 IP 하나만 <em class="si">진짜 RTL</em>로 붙입니다.</div>
          <div class="h m kin" data-b="3" style="position:absolute;top:0;left:0;white-space:nowrap">제안하는 완료 기준: 모델과 RTL이 각각 <em>합의한 시험</em>을 통과한다.</div>
        </div>
        ${[
          ['QEMU 모델', '', '부팅과 드라이버 로직'],
          ['QEMU + RTL 코시뮬레이션', '', '새 IP의 레지스터 동작'],
          ['FPGA · 에뮬레이터', '', '전체 RTL 통합'],
          ['실리콘', '', '실제 타이밍 · 전력 · 물리 특성'],
        ].map((d, i) => lb([XS[i], FY - FH / 2 - 0.45, 0], `<b style="color:${['var(--model)', '#9ad9c9', '#d9bf7a', 'var(--si)'][i]}">${d[0]}</b><small>${d[2]}</small>`, 'dn', '0-2') + lb([XS[i], FY - FH / 2 - 0.3, 0], `<b style="color:${['var(--model)', '#9ad9c9', '#d9bf7a', 'var(--si)'][i]}">${d[0]}</b>`, 'dn', '3')).join('')}
        <div class="blk bl" style="width:calc(var(--u)*88);bottom:calc(var(--u)*7)">
          <div class="sub" data-b="2-2" style="position:absolute;bottom:0;--d:1.6s;width:calc(var(--u)*86)">CPU와 나머지 SoC는 QEMU에, 새 IP만 RTL 시뮬레이터에 두고 둘을 소켓으로 잇습니다. 앞의 TRNG 오류 테스트를 그대로 돌리면 모델이 정한 동작과 RTL이 같은지 나옵니다. <small>Xilinx libsystemctlm-soc · Qualcomm QBox</small></div>
          <div class="sub" data-b="1-1" style="position:absolute;bottom:0;--d:1.6s;width:calc(var(--u)*86)">레지스터 접근 · 시간 제어 · IRQ 관측 방법은 플랫폼마다 바꿉니다. 둘째 단계는 새 IP만 RTL 시뮬레이터에 두고 나머지는 QEMU에 둔 채 소켓으로 잇습니다. 이 발표의 TRNG는 첫 단계까지만 돌렸습니다. <small>Xilinx libsystemctlm-soc · Qualcomm QBox</small></div>
        </div>
        <div class="tbl" data-b="3" style="--d:1.2s;left:calc(var(--u)*6);top:calc(var(--u)*33.2);grid-template-columns:calc(var(--u)*29) calc(var(--u)*27) calc(var(--u)*17) calc(var(--u)*14)">
          <div class="trow th"><span>HW에 묻는 것</span><span>기대값 초안 (HW 검토 전)</span><span>QEMU 모델</span><span>RTL</span></div>
          <div class="trow kr"><span>READY 전에 DATA를 읽으면?</span><span>DATA = 0, STATUS.ERR = 1</span><span><b class="gn">통과</b> <small>qtest</small></span><span><b class="dm">시험 예정</b></span></div>
          <div class="trow kr"><span>busy 중에 START를 다시 쓰면?</span><span>처음부터 다시 센다</span><span><b class="gn">통과</b> <small>qtest</small></span><span><b class="dm">시험 예정</b></span></div>
        </div>
        <div class="blk" data-b="3" style="--d:2s;left:calc(var(--u)*6);top:calc(var(--u)*46.2);width:calc(var(--u)*88)">
          <div class="sub" style="margin-top:0">기대값은 HW와 SW가 같이 확정합니다. 모델과 RTL이 서로 같다는 것만으로는 부족합니다. 둘 다 스펙과 다를 수 있습니다.</div>
        </div>`,
      form(b) {
        dieOff();
        XS.forEach((x, i) => {
          const hot = b === 2 ? i === 1 : true;
          F.d = 0.2 + i * 0.15;
          const a = hot ? 1 : 0.3;
          F.rect(x - FW / 2, FY - FH / 2, x + FW / 2, FY + FH / 2, 0, COL[i], 0.8 * a, 1.4);
          F.text(NAME[i], x, FY + FH / 2 + 0.32, 0, 0.24, COL[i], a, { al: 'c', tr: 1.1 });
          // 몸: 왼쪽은 선으로 된 모델, 오른쪽은 꽉 찬 실물
          if (i === 0) F.box(x, FY, 0, 1.9, 1.5, 1.2, C.model, a, 0.08, 0, 0.5);
          if (i === 1) { F.box(x - 0.25, FY, 0, 1.6, 1.5, 1.2, C.model, a, 0.08, 0, 0.5); F.box(x + 0.95, FY - 0.3, 0.2, 0.75, 0.75, 0.75, C.si, a, b === 2 ? 1.2 : 0.5, 1, 0.5); }
          if (i === 2) { for (let k = 0; k < 9; k++) F.box(x - 0.62 + (k % 3) * 0.62, FY - 0.5 + ((k / 3) | 0) * 0.5, 0, 0.5, 0.4, 0.9, mixc(C.si, C.model, 0.2), a, 0.25, 1, 0.5); }
          if (i === 3) F.box(x, FY, 0, 1.9, 1.5, 1.2, C.si, a, 0.9, 1, 0.5);
        });
        if (b === 2) { F.d = 1; F.line(XS[1] - 0.25, FY + 0.95, 0.6, XS[1] + 0.95, FY + 0.95, 0.6, C.sw, 1, 2, 1, 1.4); F.text('socket', XS[1] + 0.35, FY + 1.15, 0.6, 0.17, C.sw, 0.9, { al: 'c' }); }
        return { dur: 1.4, arc: 0.4 };
      },
      draw(S) {
        if (S.bt < 1.6 || S.bi === 2) return;
        // 테스트가 왼쪽에서 오른쪽으로 지나간다
        const T0 = 5.2, t = (S.bt - 1.6) % T0, u = t / (T0 - 1.2);
        const x = lerp(XS[0] - FW / 2 - 1.2, XS[3] + 0.3, clamp(u));
        const ta = clamp((1 - u) * 8);
        if (u < 1) { IM.text('test_trng()', x, FY + 1.05, 0.7, 0.2, C.sw, ta, { al: 'c' }); IM.line(x - 1.6, FY + 0.82, 0.7, x + 0.9, FY + 0.82, 0.7, C.sw, 0.8 * ta, 2); }
        XS.forEach((fx, i) => {
          const d = x - fx;
          if (d > 0.2) { const k = clamp(1 - (d - 0.2) / 6); if (i === 0) IM.text('PASS', fx, FY - 1.12, 0.7, 0.22, C.ok, k, { al: 'c' }); if (d < 1.2) IM.rect(fx - FW / 2, FY - FH / 2, fx + FW / 2, FY + FH / 2, 0, C.ok, 1 - (d - 0.2), 2.4); }
        });
      },
      cam: (b) => (b === 3 ? { p: [0, -1.55, 17.6], t: [0, -1.55, 0] } : { p: [0, -0.15, 14.4], t: [0, -0.15, 0] }),
      env: () => ({ grid: 0.25, floor: -3.4 }),
    });
  })();

  /* ============ 12. 달력이 접힌다 ============ */
  (() => {
    const X = (y, mo) => -6.2 + ((y - 2018) + (mo - 1) / 12) * (13.6 / 9);
    const ROWS = [
      { name: 'MTE', ko: 'Memory Tagging', y: 1.75, ev: [[2018, 9, 'spec', 'Armv8.5-A 발표', '2018-09'], [2020, 8, 'q', 'QEMU 5.1', '2020-08'], [2020, 12, 'sw', 'Linux 5.10', '2020-12'], [2023, 10, 'si', 'Pixel 8', '2023-10']], gap: '38개월' },
      { name: 'CCA', ko: 'Realm · RME', y: 0.45, ev: [[2021, 6, 'spec', 'CCA 사양 공개', '2021-06'], [2023, 8, 'q', 'QEMU 8.1 (실험)', '2023-08'], [2025, 1, 'sw', 'Linux 6.13 게스트', '2025-01'], [2025, 11, 'si', 'Cobalt 200 발표', '2025-11']], gap: '27개월' },
      { name: 'GICv5', ko: '차세대 GIC', y: -1.02, ev: [[2026, 8, 'q', 'QEMU 11.1 (실험)', '2026-08']], gap: '' },
    ];
    const KC = { spec: C.dim, q: C.model, sw: C.sw, si: C.si };
    const KCSS = { spec: '', q: 'cy', sw: '', si: 'am' };
    Deck.add({
      id: 'calendar', title: '제품 공개 전에 QEMU에서', act: '6막 · 실리콘까지 가는 길', beats: 3, bmap: [1],
      src: (b) => [
        'Arm 블로그(2018-09-17) · QEMU 5.1.0 릴리스(2020-08-11) · Linux 5.10(2020-12-13) · Google Project Zero 블로그(2023-11-03, Pixel 8)',
        'Arm 블로그(2018-09-17, Armv8.5-A) · QEMU 5.1.0 릴리스(2020-08-11, MTE) · Pixel 8 출시(2023-10) · Arm 뉴스룸(2021-06-23, CCA) · QEMU 8.1.0(2023-08-22, x-rme 실험) · Microsoft Azure 블로그(2025-11, Cobalt 200)',
        'Linaro 블로그(QEMU 11.1) · LWN, "Supporting 64-bit ARM systems"(2012-07-10) · Linux 3.7(2012-12-10)',
        'Linaro 블로그, "Linaro\'s future development plans for QEMU"',
      ][b],
      notes: [
        '이 방식이 통한다는 증거는 우리가 매일 쓰는 기능들의 역사에 있습니다. MTE입니다. Arm이 2018년에 발표했고, QEMU가 2020년 8월에 구현했고, 넉 달 뒤 리눅스 5.10에 지원이 들어갔습니다. 2021년 6월에도 Arm은 MTE 하드웨어가 아직 없다고 썼습니다. MTE를 켤 수 있는 첫 폰은 2023년 10월의 Pixel 8입니다. QEMU의 MTE 지원은 첫 폰보다 38개월 앞섰고, 커널의 MTE 지원은 그 사이에 들어갔습니다.',
        '참고로 우리가 쓰는 기능들의 연표입니다. MTE는 QEMU가 2020년 8월에 구현했고, MTE를 쓸 수 있는 폰인 Pixel 8은 2023년 10월에 나왔습니다. 38개월 차이입니다. CCA의 RME는 2023년 QEMU 8.1에 실험 기능으로 들어왔고, 구현 칩인 Cobalt 200의 발표는 27개월 뒤였습니다. 제품 공개일 기준이므로 첫 실리콘이 있던 시점이나 실제 BSP 개발 기간을 뜻하지는 않습니다. 말할 수 있는 것은, 이 기능들은 제품이 공개되기 전에 QEMU에서 시험할 수 있었다는 것입니다.',
        '지금도 진행 중입니다. 올해 8월의 QEMU 11.1에는 GICv5가 실험 기능으로 들어왔습니다. 널리 쓰이는 실리콘은 아직 없습니다. 적어도 이 세 기능에서는 QEMU가 먼저였습니다. 남은 것은 우리 SoC 수준에서 같은 일을 하는 것입니다.',
        'QEMU의 Arm 쪽을 맡은 Linaro는 이것을 목적으로 밝혀 두었습니다. 사람들이 QEMU에서 Arm을 쓰는 가장 큰 이유는 하드웨어가 나오기 전에 새 아키텍처 기능용 코드를 개발하려는 것이라고. 적어도 이 세 기능에서는 그랬습니다. 남은 것은 우리 SoC 수준에서 같은 일을 하는 것입니다.',
      ],
      hold: [13, 11, 12],
      html: `
        <div class="blk tl" style="top:calc(var(--u)*5.2);width:calc(var(--u)*88)">
          <div class="h m kin" data-b="0-0" style="white-space:nowrap">MTE: Pixel 8 출시보다 <em>38개월 먼저</em> QEMU에서 시험할 수 있었습니다.</div>
          <div class="h m kin" data-b="1-1" style="position:absolute;top:0;left:0;white-space:nowrap">제품 공개 전에 <em>QEMU에서 시험할 수 있었던</em> Arm 기능들.</div>
          <div class="h m kin" data-b="2" style="position:absolute;top:0;left:0;white-space:nowrap">GICv5도 QEMU 11.1에 <em>먼저</em> 들어왔습니다(실험).</div>
        </div>
        ${ROWS.map((r, ri) => r.ev.map((e, i) => {
          if (e[2] === 'sw') return '';
          if (ri === 2) return lb([X(e[0], e[1]) - 0.25, r.y, 0], `<span class="${KCSS[e[2]]}">${e[3]}</span><small>${e[4]}</small>`, 'r tiny', String(ri));
          const up = ri === 0, off = 0.4 + (i === 2 ? 0.5 : 0);
          return lb([X(e[0], e[1]), r.y + (up ? off : -off), 0], `<span class="${KCSS[e[2]]}">${e[3]}</span><small>${e[4]}</small>`, (up ? 'up' : 'dn'), String(ri));
        }).join('')).join('')}
        ${ROWS.map((r, ri) => lb([-7.58, r.y - 0.36, 0], r.ko, 'l tiny', String(ri))).join('')}
        ${lb([(X(2020, 8) + X(2023, 10)) / 2, ROWS[0].y - 0.3, 0], '<b class="cy">38개월</b>', 'dn big2', '0')}
        ${lb([(X(2023, 8) + X(2025, 11)) / 2, ROWS[1].y + 0.3, 0], '<b class="cy">27개월</b>', 'up big2', '1')}
        ${lb([X(2026, 8) + 0.3, ROWS[2].y + 0.22, 0], '<span class="am">널리 쓰이는 실리콘은 아직</span>', 'up tiny', '2')}
        <div class="blk" style="left:calc(var(--u)*6);top:calc(var(--u)*10.2);width:calc(var(--u)*88)">
          <div class="sub" data-b="1-1" style="--d:1.8s;margin-top:0">MTE는 Pixel 8 출시 <b>38개월</b> 전, 실험적 RME는 Cobalt 200 발표 <b>27개월</b> 전입니다. 제품 공개일 기준이며, 첫 실리콘의 시점이나 BSP 개발 기간을 뜻하지는 않습니다.</div>
        </div>`,
      form(b) {
        dieOff();
        const sh = 0.75;
        F.d = 0.2; F.line(X(2018, 1), -2.35 + sh, 0, X(2027, 1), -2.35 + sh, 0, C.dim, 0.8, 1.3);
        for (let y = 2018; y <= 2027; y++) { F.d = 0.3 + (y - 2018) * 0.05; F.line(X(y, 1), -2.35 + sh, 0, X(y, 1), -2.2 + sh, 0, C.dim, 0.8, 1.2); if (y < 2027) F.text(String(y), X(y, 7), -2.62 + sh, 0, 0.2, C.dim, 0.85, { al: 'c' }); }
        ROWS.forEach((r, ri) => {
          if (ri > b && !(b === 3)) return;
          const dim = 1;
          F.d = 0.5; F.text(r.name, -7.6, r.y, 0, 0.34, C.sw, dim);
          const ev = r.ev, x0 = X(ev[0][0], ev[0][1]), x1 = ev.length > 1 ? X(ev[ev.length - 1][0], ev[ev.length - 1][1]) : X(2027, 1);
          F.d = 0.7; F.line(x0, r.y, 0, x1, r.y, 0, C.dim, 0.7 * dim, 1.2, 1, 0);
          const q = ev.find((e) => e[2] === 'q'), si = ev.find((e) => e[2] === 'si');
          if (q) { F.d = 1.2; F.line(X(q[0], q[1]), r.y, 0.02, si ? X(si[0], si[1]) : X(2027, 1), r.y, 0.02, C.model, 0.95 * dim, 2.6); }
          
          ev.forEach((e, i) => { F.d = 0.8 + i * 0.2; F.box(X(e[0], e[1]), r.y, 0, 0.19, 0.19, 0.19, KC[e[2]], 1, e[2] === 'si' ? 0.45 : e[2] === 'q' ? 0.35 : 0.1, e[2] === 'si' ? 1 : 0, 0.785); });
        });
        return { dur: 1.4, arc: 0.4 };
      },
      cam: () => ({ p: [-0.2, 1.5, 13.4], t: [-0.2, 1.5, 0] }),
      env: () => ({ grid: 0.2, floor: -3.6 }),
      fx: () => ({ bloom: 0.5 }),
    });
  })();

  /* ============ 13. QEMU가 말해 주지 않는 것 ============ */
  (() => {
    const oM = { c: [4.0, 0.5, 0.2], S: 5.4 }, oR = { c: [4.0, -2.5, 0.2], S: 5.4 };
    Deck.add({
      id: 'limits', title: '모델링하지 않는 것', act: '7막 · 한계와 시작', beats: 4, bmap: [0, 3],
      src: (b) => [
        'QEMU 문서 devel/tcg-icount · QEMU 개발자 메일링 리스트, P. Maydell(2016-05-25): "No, we don\'t emulate functional caches." · QEMU 문서 devel/multi-thread-tcg',
        'QEMU 개발자 메일링 리스트, P. Maydell(2016-05-25): "No, we don\'t emulate functional caches." · QEMU 문서 devel/multi-thread-tcg',
        'QEMU 문서 system/target-arm(Arm 머신 목록) · QEMU 문서 system/security',
        'QEMU 문서 system/target-arm(Arm 머신 목록) · 모델의 줄 수: evidence/trng_demo_v1.c(121줄) → trng_demo.c(159줄)',
      ][b],
      notes: [
        '이제 한계입니다. 위가 모델, 아래가 실리콘입니다. 모델은 기능만 구현합니다. QEMU 문서에 명시돼 있습니다. 명령어가 실제 하드웨어에서 얼마나 걸리는지는 에뮬레이션하지 않는다고. 전력과 열, PLL과 PHY 같은 아날로그, DRAM 훈련도 모델에 없습니다. 캐시도 모델링하지 않으므로 실제 캐시 동작에 의존하는 오류는 QEMU에서 놓칠 수 있습니다. 여러 코어 사이의 경쟁은 실리콘과 다른 순서로 나타납니다. 그래서 모델에서는 되는데 실리콘에서 안 되는 일이 반드시 생깁니다.',
        '그래서 모델에서는 되는데 실리콘에서 안 되는 일이 반드시 생깁니다. UART를 초기화하지 않아도 글자가 나옵니다. DRAM 훈련 없이도 메모리가 됩니다. QEMU는 캐시를 모델링하지 않으므로 캐시 관리가 틀려도 통과합니다. 여러 코어 사이의 경쟁은 실리콘과 다른 순서로 나타납니다.',
        '그리고 모델에는 비용이 듭니다. QEMU의 Arm 머신 목록에 요즘 스마트폰 AP는 없습니다. 우리 SoC의 모델은 우리가 만들고 유지해야 합니다.',
        '정리합니다. QEMU는 실리콘을 대신하지 않습니다. 로직 버그, 통합 버그, 오늘의 READY 비트 같은 스펙 불일치를 모델에서 먼저 잡아서, 첫 실리콘에서 처음 만나는 소프트웨어 문제를 줄입니다. DRAM과 클록, 전원, 타이밍은 그대로 실리콘과 FPGA의 일로 남습니다. 비용도 있습니다. QEMU의 Arm 머신 목록에 요즘 스마트폰 AP는 없으므로, 우리 IP의 모델은 우리가 쓰고 유지해야 합니다. 크기의 감을 드리면, 오늘의 TRNG 모델은 159줄이고 세 번 고치는 동안 38줄이 늘었습니다. 그리고 모델이 스펙과 어긋나면 잘못된 동작이 기준이 됩니다. 그래서 기대값을 하드웨어 담당자와 합의하고, 같은 시험을 RTL에도 돌립니다.',
      ],
      hold: [15, 12, 12, 15],
      html: `
        <div class="blk tl" style="width:calc(var(--u)*42)">
          <div style="position:relative;height:calc(var(--u)*9)">
            <div class="h m kin" data-b="0-0" style="position:absolute">QEMU가<br><em class="bad">모델링하지 않는 것.</em></div>
            <div class="h m kin" data-b="1-1" style="position:absolute">"모델에서는<br>됐는데요."</div>
            <div class="h m kin" data-b="2-2" style="position:absolute">그리고 모델에는<br>비용이 듭니다.</div>
            <div class="h m kin" data-b="3" style="position:absolute">실리콘을 대신하지 않습니다.<br>첫 실리콘의 <em>문제를 줄입니다.</em></div>
          </div>
          <div style="position:relative">
            <div class="rows" data-b="0-0" style="position:absolute;--d:1.8s;width:calc(var(--u)*42);margin-top:0">
              <div class="row" style="${R2(8.5)}"><i class="r">타이밍</i><span>"QEMU does not attempt to emulate how long an instruction would take on real hardware." <small>QEMU 문서</small></span></div>
              <div class="row" style="${R2(8.5)}"><i class="r">전력 · 아날로그</i><span>전력 · 열, PLL, PHY, PMIC, DRAM 훈련은 모델에 없다</span></div>
              <div class="row" style="${R2(8.5)}"><i class="r">캐시</i><span>실제 캐시 동작에 의존하는 오류는 놓칠 수 있다 <small>"we don't emulate functional caches" — QEMU Arm 메인테이너</small></span></div>
              <div class="row" style="${R2(8.5)}"><i class="r">코어 간 경쟁</i><span>실리콘과 다른 순서로 나타난다</span></div>
              <div class="row" style="${R2(8.5)}"><i class="r">물리 공격</i><span>부채널과 전압 · 클록 글리치는 실물의 성질이다</span></div>
            </div>
            <div class="rows" data-b="1-1" style="position:absolute;--d:1.8s;width:calc(var(--u)*42);margin-top:0">
              <div class="row" style="${R2(1.5)}"><i class="r">·</i><span>UART를 초기화하지 않아도 글자가 나온다</span></div>
              <div class="row" style="${R2(1.5)}"><i class="r">·</i><span>DRAM 설정 없이도 메모리가 읽히고 쓰인다</span></div>
              <div class="row" style="${R2(1.5)}"><i class="r">·</i><span>캐시 관리가 틀려도 통과한다 <small>"we don't emulate functional caches" — QEMU Arm 메인테이너</small></span></div>
              <div class="row" style="${R2(1.5)}"><i class="r">·</i><span>코어 사이의 경쟁이 실리콘과 다른 순서로 나타난다</span></div>
            </div>
            <div class="rows" data-b="2-2" style="position:absolute;--d:1.8s;width:calc(var(--u)*42);margin-top:0">
              <div class="row" style="${R2(1.5)}"><i class="r">·</i><span>QEMU의 Arm 머신 목록에 <b>요즘 스마트폰 AP는 없다.</b></span></div>
              <div class="row" style="${R2(1.5)}"><i class="r">·</i><span>우리 SoC의 모델은 <b>우리가</b> 만들고 유지한다. 다만 AP 전체가 아니라 <b>검증할 IP부터 하나씩</b></span></div>
              <div class="row" style="${R2(1.5)}"><i class="r">·</i><span>모델이 RTL과 어긋나면 잘못된 동작이 기준이 된다 → 같은 테스트를 RTL에도</span></div>
              <div class="row" style="${R2(1.5)}"><i class="r">·</i><span>TCG는 보안 경계가 아니다. 신뢰할 수 없는 코드를 가두는 용도가 아니다</span></div>
            </div>
            <div class="rows" data-b="3" style="position:absolute;--d:1.8s;width:calc(var(--u)*42);margin-top:0">
              <div class="row" style="${R2(8.5)}"><i>먼저 잡는 것</i><span>로직 · 통합 · 스펙 불일치. 오늘의 READY 비트 같은 것</span></div>
              <div class="row" style="${R2(8.5)}"><i class="w">남는 것</i><span>DRAM · 클록 · 전원 · 타이밍. FPGA와 실리콘에서 확인한다</span></div>
              <div class="row" style="${R2(8.5)}"><i class="r">비용</i><span>우리 IP의 모델은 <b>우리가</b> 쓰고 유지한다. 오늘의 TRNG 모델은 159줄이고, 세 번 고치는 동안 38줄이 늘었다</span></div>
              <div class="row" style="${R2(8.5)}"><i class="r">위험</i><span>모델이 스펙과 어긋나면 잘못된 동작이 기준이 된다. 그래서 기대값을 HW와 합의하고 RTL에도 돌린다</span></div>
            </div>
          </div>
        </div>
        ${lb([oM.c[0] + oM.S / 2 + 0.2, oM.c[1] + 0.1, oM.c[2] + 1.6], '<span class="cy">모델</span><small>기능</small>', 'l', '0')}
        ${lb([oR.c[0] + oR.S / 2 + 0.2, oR.c[1] + 0.3, oR.c[2] + 1.6], '<span class="am">실리콘</span><small>기능 + 시간 · 전력</small>', 'l', '0')}`,
      form(b) {
        // 위: 모델 — 납작한 평면도, 아날로그 블록은 비어 있다. 아래: 실물 — 깊이가 있다.
        const keep = b === 3;
        Die.write({ c: oM.c, S: oM.S, hs: 0.12, style: 0.5, col: SC.dieCol, alpha: (bl) => (bl.kind === 'ana' ? 0 : 1), glow: (bl, c) => (keep ? 0.5 : c.s > 0.9 ? 0.6 : 0.05), delay: (bl, c) => c.s * 0.5 });
        Die.write({ c: oR.c, S: oR.S, hs: 1.5, style: 1, col: (bl) => (bl.kind === 'ana' && b <= 1 ? C.bad : C.si), glow: (bl, c) => (bl.kind === 'ana' ? 0.9 : keep ? 0.15 : c.s > 0.86 ? 0.8 : 0.12), delay: (bl, c) => 0.3 + c.s * 0.5 });
        return { dur: 1.8, arc: 0, arcBox: 1.0 };
      },
      cam: (b) => ({ p: [-3.2, 3.6, 12.2], t: [0.6, -1.0, 0], omega: 2.2 }),
      env: () => ({ grid: 0.45, floor: -2.52 }),
    });
  })();

  /* ============ 14. 첫날 부팅 ============ */
  (() => {
    const S0 = 3.28, WY = -2.0;
    const oR = { c: [0, WY, 0], S: S0 };
    const ORDER = ['ufs', 'ddr', 'sec', 'cpu0', 'gic', 'uart', 'tmr', 'cpu1', 'cpu2', 'gpu', 'npu', 'isp', 'modem', 'pmu'];
    const ord = (bl) => ORDER.indexOf(bl.id);
    /* 마지막 줄의 "README와 evidence/ 폴더"가 어디인지:
       GitHub Pages(<계정>.github.io/<저장소>/<폴더>/)에서 열렸으면 주소에서 저장소 폴더를 알아내 잇는다.
       그 폴더 화면에서 README 가 렌더링되고 evidence/ 가 보인다(Pages 주소에서는 폴더 목록이 404, README.md 는 원문으로 내려온다).
       내려받은 폴더나 다른 곳에서 열렸으면 문구를 그대로 둔다. */
    const refLink = () => {
      const el = document.getElementById('ref-line');
      if (!el || el.dataset.done) return;
      el.dataset.done = '1';
      const gh = /^([^.]+)\.github\.io$/.exec(location.hostname);
      const seg = location.pathname.split('/').filter((x) => x && !/\.html?$/.test(x));
      if (!gh || !seg.length) return;
      const repo = 'github.com/' + gh[1] + '/' + seg[0], dir = seg.slice(1).join('/');
      el.innerHTML = '근거와 재현 방법 · <a href="https://' + repo + '/tree/HEAD/' + dir + '" target="_blank" rel="noopener">' + repo + '</a>' + (dir ? ' 의 <b>' + dir + '</b> 폴더' : '') + ' <small>README · evidence/</small>';
    };
    Deck.add({
      id: 'day1', title: 'AI, 그리고 내일 할 일', act: '7막 · 한계와 시작', beats: 5, bmap: [2, 3, 4],
      src: (b) => (b === 2 ? '사실: evidence/trng_qemu.txt(결함 여덟의 내용, 잰 것과 재지 않은 것) · 참고: DevGen(ACL 2026 Demo)에서는 리눅스 PCI 드라이버 50개 중 최대 34개가 사람의 수정 없이 생성된 QEMU 모델로 초기화를 통과' : b <= 1 ? '장면은 예시입니다.' : ''),
      cmd: () => '',
      notes: [
        '그리고 실리콘이 도착합니다. 아직 전원을 넣기 전입니다. 그 위에 있는 것이 그동안 모델에서 검증해 온 소프트웨어입니다.',
        '정리합니다. QEMU는 실리콘을 대신하지 않습니다. 로직 버그, 통합 버그, 스펙 불일치를 모델에서 먼저 잡아서, 첫 실리콘에서 처음 만나는 소프트웨어 문제를 줄입니다. DRAM과 클록, 전원처럼 실리콘에서만 확인할 문제는 그대로 남습니다. 모델이 놓친 문제도 실리콘에서 나옵니다. 첫날에는 거기에 집중할 수 있게 하자는 것입니다.',
        '셋째 질문의 답입니다. 여기까지 본 장치 모델과 테스트, 리눅스 드라이버는 사람이 쓰지 않았습니다. AI 코딩 에이전트가 레지스터 표와 베어메탈 드라이버를 입력으로 받아 코드를 쓰고, QEMU와 커널을 직접 빌드하고, 부팅해서 로그를 보고 고쳤습니다. 사람이 고친 줄은 없습니다. 잰 것은 한 구간뿐입니다. IRQ와 DT, 리눅스 드라이버를 더한 부분이 시작에서 첫 probe까지 7분 8초였고, 그중 6분 11초가 커널 빌드였습니다. 전체 작업 시간은 재지 않았고, 사람이 했을 때와 비교하지도 않았습니다. 더 중요한 것은 그다음입니다. 다른 AI에게 독립 리뷰를 다섯 번 맡겼고 결함이 여덟 건 나왔습니다. 코드는 처음부터 돌았습니다. 여덟 가운데 여섯은 시험이 무엇을 확인하느냐였습니다. 첫 판에서는 READY를 기다리지 않는 드라이버도 통과했습니다. 그리고 그 리뷰도 AI가 했습니다. 하드웨어 담당자의 검토는 아직 받지 않았습니다. 그래서 결론은 이렇습니다. AI에 구현과 반복을 맡기고, 사람은 기대값을 책임집니다. 동작의 기준을 정하고 확인하는 일은 HW와 SW 담당자에게 남습니다.',
        '내일 아침에 할 일입니다. 크게 벌이지 않습니다. 첫째, 첫 과제는 DMA 없이 MMIO와 IRQ로 동작하는 IP 하나로 정합니다. 클록과 전원은 켜진 것으로 가정하고, 공개된 virt 머신에 올립니다. 둘째, 초기화와 정상 동작, 스펙 불일치, IRQ 누락을 CI에서 재현합니다. 초안은 AI로 시작하고 리뷰는 사람이 합니다. 셋째, 하드웨어와 소프트웨어 담당자가 기대값을 같이 검토하고, 다음 RTL 시험 항목을 정합니다. 넷째, 모델을 쓰고 유지한 공수와 CI 실행 시간, RTL 전에 찾은 불일치 건수를 기록합니다. 이 숫자를 보고 다음 IP에 적용할지 정합니다. 리더가 할 일은 IP마다 HW와 SW 담당자를 정하는 것입니다. 완료 기준은 모델과 RTL이 각각 합의한 시험을 통과하는 것입니다.',
        '칩은 나중에 옵니다. 소프트웨어는 오늘 부팅합니다. 감사합니다.',
      ],
      hold: [9, 11, 20, 15, 10],
      html: `
        <div class="blk tl" style="width:calc(var(--u)*56)">
          <div style="position:relative;height:calc(var(--u)*5)">
            <div class="h kin" data-b="0-0" style="position:absolute;white-space:nowrap">그리고 그날, <em class="si">실리콘이 도착합니다.</em></div>
            <div class="h m kin" data-b="1-1" style="position:absolute;white-space:nowrap">실리콘을 대신하지 않습니다. <em>첫날의 문제</em>를 줄입니다.</div>
            <div class="h m kin" data-b="2-2" style="position:absolute;white-space:nowrap">이 모델과 드라이버는 <em>AI 에이전트</em>가 썼습니다.</div>
            <div class="h m kin" data-b="3-3" style="position:absolute;white-space:nowrap">내일 아침에 할 일.</div>
          </div>
          <div style="position:relative;margin-top:calc(var(--u)*1.4)">
            <div class="sub" data-b="0-0" style="position:absolute;--d:2.2s;margin-top:0">전원을 넣기 전입니다. 올릴 소프트웨어는 모델에서 이미 검증했습니다.</div>
            <div class="sub" data-b="1-1" style="position:absolute;--d:2.4s;margin-top:0;width:calc(var(--u)*84)">로직 · 통합 · 스펙 불일치는 모델에서 먼저 잡습니다. DRAM · 클록 · 전원처럼 <b>실리콘에서만 확인할 문제</b>는 그대로 남습니다.</div>
            <div data-b="2-2" style="position:absolute;--d:1.4s;width:calc(var(--u)*88)">
              <div class="rows mid" style="margin-top:0">
                <div class="row" style="${R2(5)}"><i>입력</i><span>레지스터 표와 베어메탈 드라이버</span></div>
                <div class="row" style="${R2(5)}"><i>구현</i><span>QEMU 모델 159줄 · 리눅스 드라이버 132줄 · 자동 시험. 사람이 고친 줄은 없다</span></div>
                <div class="row" style="${R2(5)}"><i>실행</i><span>직접 빌드하고 부팅해, 로그를 보고 고쳤다 <small>IRQ · DT · 리눅스 드라이버 부분: 첫 probe까지 7분 8초, 커널 빌드가 6분 11초</small></span></div>
                <div class="row" style="${R2(5)}"><i class="r">검토</i><span>다른 AI의 독립 리뷰 5회에서 <b>결함 8건</b>. 6건이 '시험이 무엇을 확인하는가'였다</span></div>
                <div class="row" style="${R2(5)}"><i class="w">남은 일</i><span>HW 담당자와 기대값 확정 · RTL 대조. <b>HW의 독립 검증은 아직 없다</b></span></div>
              </div>
              <div class="vs" style="position:relative;margin:calc(var(--u)*1.3) 0 0 0">
                <div class="v"><span class="t">리뷰 전</span><span class="s rd">잘못된 드라이버를 통과시켰다</span><code>PASS 0xf4e71ec6 · 종료 코드 0</code></div>
                <div class="arrow">→</div>
                <div class="v"><span class="t">리뷰 후</span><span class="s gn">READY 전의 DATA 읽기를 잡는다</span><code>FAIL: DATA read before READY · 종료 코드 2</code></div>
              </div>
              <div class="sub" style="margin-top:calc(var(--u)*1.2);font-size:calc(var(--u)*2.0);color:var(--ink)">AI에 구현과 반복을 맡기고, <b>사람은 기대값을 책임집니다.</b></div>
            </div>
            <div class="rows mid" data-b="3-3" style="position:absolute;--d:1.4s;width:calc(var(--u)*84);margin-top:0">
              <div class="row" style="${R2(3)}"><i>①</i><span>첫 과제는 DMA 없이 MMIO와 IRQ로 동작하는 <b>IP 하나</b>로 정한다 <small>클록 · 전원은 켜진 것으로 가정한다</small></span></div>
              <div class="row" style="${R2(3)}"><i>②</i><span>초기화, 정상 동작, 스펙 불일치, IRQ 누락(타임아웃)을 <b>CI에서 재현</b>한다 <small>초안은 AI로, 리뷰는 사람이</small></span></div>
              <div class="row" style="${R2(3)}"><i>③</i><span>HW · SW 담당자가 <b>기대값</b>을 같이 검토하고, 다음 RTL 시험 항목을 정한다</span></div>
              <div class="row" style="${R2(3)}"><i>④</i><span>모델을 쓰고 유지한 공수, CI 실행 시간, RTL 전에 찾은 불일치 건수를 <b>기록</b>한다 <small>이 숫자로 다음 IP를 정한다</small></span></div>
              <div class="row" style="${R2(3)}"><i class="v">리더</i><span>IP마다 HW · SW 담당자를 정한다. 완료 기준: 모델과 RTL이 각각 합의한 시험을 통과한다</span></div>
            </div>
          </div>
        </div>
        <div class="blk ct" style="top:calc(var(--u)*8.5)">
          <div class="h kin" data-b="4" style="font-size:calc(var(--u)*4.4);--d:1.2s">칩은 나중에 옵니다.<br>소프트웨어는 <em>오늘</em> 부팅합니다.</div>
          <div class="sub" id="ref-line" data-b="4" style="--d:3.6s;font-size:calc(var(--u)*1.3);color:var(--dim)">실리콘보다 먼저 · 근거와 재현 방법은 README와 evidence/ 폴더에 있습니다</div>
        </div>`,
      enter() { refLink(); },
      beat(b) { if (b === 0) Sound.land(); if (b === 1) { Deck.fx.flash = 0.2; Sound.rise(); } },
      form(b) {
        const lit = b >= 1;
        // 모델(소프트웨어를 품은 청록 다이): 내려앉아 사라진다
        Die.write({ c: [0, lit ? WY : -1.28, 0], S: S0, hs: lit ? 1.5 : 0.4, style: 0.5, col: (bl) => mixc(SC.dieCol(bl), C.sw, 0.25), alpha: () => (lit ? 0 : 1), glow: (bl, c) => (c.s > 0.75 ? 0.9 : 0.2), delay: (bl) => (b === 1 ? ord(bl) * 0.22 : 0) });
        // 실물: 부팅 순서대로 켜진다
        Die.write({ c: oR.c, S: S0, hs: 1.5, style: 1, col: (bl, c) => (lit && c.s > 0.7 ? mixc(C.si, C.sw, 0.2) : C.si), glow: (bl, c) => (lit ? (c.s > 0.7 ? 0.5 : 0.06) : 0.0), delay: (bl, c) => (b === 1 ? 0.9 + ord(bl) * 0.22 + c.s * 0.25 : c.s * 0.3) });
        return { dur: b === 1 ? 1.2 : 1.8, arc: 0, arcBox: 0 };
      },
      cam: (b) => [
        { p: [-3.1, -1.2, 3.7], t: [0.3, -1.75, -0.2], omega: 1.5 },
        { p: [-2.7, -0.95, 4.0], t: [0.3, -1.8, -0.2], omega: 1.8 },
        { p: [-6.6, 0.6, 10.4], t: [0.6, 2.6, 0], omega: 1.2 },
        { p: [-4, 14, 34], t: [2, 8.8, 5], omega: 1.4 },
        { p: [0, 22, 58], t: [0, 13.7, 29.2], omega: 1.2 },
      ][b],
      env: (b) => ({ wafer: 1, wc: [0, WY - 0.02, 0], wr: 30, wtilt: 0, wboot: b === 0 ? 0 : b === 1 ? 0.3 : 1, wirid: 0.26, wfog: b >= 3 ? 0.003 : 0.02, wgain: [0.5, 0.62, 0.45, 0.7, 0.7][b], grid: 0, floor: -2.6, dust: 0.8, bgK: 1.2 }),
      fx: (b) => ({ bloom: b >= 1 ? 0.95 : 0.7, exposure: b >= 3 ? 1.15 : 1.05 }),
    });
  })();
})();

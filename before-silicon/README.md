# 실리콘보다 먼저 — QEMU로 하는 선행 개발

QEMU가 무엇인지, 그리고 칩이 나오기 전에 하드웨어와 소프트웨어가 어떻게 함께 일할 수 있는지를 설명하는 발표입니다. 모바일 SoC에서 Android를 개발하는 system · security 개발자와 리더가 대상입니다.

**바로 재생: https://dongjinpark-maker.github.io/slides/before-silicon/**

내려받은 경우에는 `index.html` 하나만 열면 됩니다. 외부 라이브러리는 없고, 글꼴만 Google Fonts에서 받아 옵니다(못 받으면 시스템 글꼴로 나옵니다). 배경음은 없고 짧은 효과음만 납니다(`M`으로 끕니다).

## 조작

키 한 번이 박자 하나입니다. 박자마다 화면의 글자와 장면이 한 단계 나아갑니다.

| 조작 | 키 |
|---|---|
| 다음 박자 | `→` `Space` `Enter`, 화면 클릭 |
| 이전 박자 | `←` `Backspace`, 화면 왼쪽 끝 클릭 |
| 다음 · 이전 장면 | `↓` `↑` |
| 발표자 노트 | `N` |
| 자동 진행 | `A` |
| 소리 켜기 · 끄기 | `M` |
| 전체 화면 | `F` |
| 이 박자 다시 | `R` |
| 도움말 | `H` |

주소 끝에 `#7`이나 `#7-2`처럼 쓰면 그 장면(과 박자)에서 시작합니다. `?mute`를 붙이면 소리 없이, `?auto`를 붙이면 자동 진행으로 시작합니다. 자동 진행은 전체 약 10분입니다(19장면 47박자).

## 표현 방식

- **색에 뜻이 있습니다.** 청록은 모델(소프트웨어로 만든 가짜 칩), 호박색은 실리콘(실물), 흰색은 그 위에서 도는 소프트웨어, 보라는 secure world입니다.
- **같은 물체가 끝까지 갑니다.** 다이를 이루던 상자들이 메모리 맵의 칸이 되고, 글자들이 다음 장면의 글자로 날아갑니다. 서막에서 멀리 보이던 웨이퍼가 마지막 장면에서 도착합니다.
- **명령줄이 자랍니다.** 화면 아래의 `qemu-system-aarch64 …` 한 줄에 장면마다 옵션이 붙고, 붙은 옵션이 그 장면의 변화를 일으킵니다.
- **근거를 화면에 적습니다.** 왼쪽 아래 한 줄에 지금 보이는 내용의 출처가 나옵니다. 실측이면 무엇을 어떻게 받았는지, 지어낸 예시이면 예시라고, 업체의 주장이면 주장이라고 적습니다.
- **그림이 아니라 실행입니다.** 장면 5와 6에서는 이 페이지 안의 작은 AArch64 인터프리터(`src/emu.js`, 명령 9가지)가 실제로 어셈블한 기계어를 실행합니다. 빌드할 때와 페이지를 열 때 자가 점검이 돕니다. 그리고 같은 일을 실제 QEMU 11.1.0과 실제 Linux 6.12에서 해 본 결과를 장면 6, 10, 15에 실었습니다.

## 장면

| # | 막 | 내용 |
|---|---|---|
| 1 | 서막 | 부팅 로그. "이 로그를 찍은 칩은 없습니다." 첫 실리콘은 18개월 뒤(예시) |
| 2 | | 제목, 오늘 답할 질문 셋, 그리고 범위(공통 코드 / SoC 의존 코드 / 새 IP의 드라이버) |
| 3 | 1막 QEMU는 무엇인가 | QEMU는 머신 에뮬레이터이고 호스트의 프로세스 하나. 안에는 vCPU 스레드와 게스트 RAM(mmap) |
| 4 | 1막 | 하드웨어의 모습과 소프트웨어가 보는 모습(메모리 맵). MMIO 장치에서 먼저 맞출 세 가지 |
| 5 | 1막 | 장치 모델은 콜백이다. `0x0900_0000`에 쓰는 순간 불리는 pl011의 write 콜백 |
| 6 | 2막 하드웨어와 소프트웨어가 함께 | 레지스터 맵은 계약이다. READY 비트가 옮겨 가면 드라이버 테스트가 멈춘다. 같은 불일치가 실제 QEMU의 실제 리눅스 드라이버에서는 probe 실패로 나타난다(실측). 모델을 쓰면 스펙의 빈 곳이 드러난다. SW가 알아야 하는 것은 비트 위치가 아니라 동작이다(예시 RTL 한 줄과 리눅스 IRQ 핸들러의 대응) |
| 7 | 3막 어떻게 움직이는가 | vCPU 실행 루프: PC → TB 캐시 → (번역) → 실행 → load/store(RAM/MMIO) → IRQ 확인 |
| 8 | 3막 | 번역의 실제. A64 명령 2개 → TCG op 20개 → x86-64 명령 44개(화면에는 주요 연산만) |
| 9 | 4막 만들고 돌리기 | 빌드, virt 머신의 초기화 함수 |
| 10 | 4막 | 우리 IP를 넣는다: 가상의 TRNG를 실제 QEMU 11.1에 넣기, 종료 코드와 출력으로 판정하는 베어메탈 테스트, DT 노드와 IRQ를 더해 실제 Linux 6.12 드라이버가 등록되고 유저스페이스가 `/dev/hwrng`를 읽는 것, 모델이 정한 동작 다섯 가지(모델 시험은 통과, HW 확정은 아직) |
| 11 | 4막 | 명령줄 옵션 = 머신 구성, 실행 뒤의 네 단계 |
| 12 | 4막 | 옵션이 exception level을 더한다. CPU 기능(MTE)과 커널 기능(pKVM)을 함께 시험, 프로젝트별 QEMU 지원 구성 |
| 13 | 5막 실리콘에서는 못 하는 것 | 멈춘다(EL3에서 gdb), 되감는다(reverse-stepi) |
| 14 | 5막 | CI에서 병렬로. 공개 프로젝트의 CI |
| 15 | 5막 | 오류 주입: 모델의 IRQ 선을 끊으면 리눅스 드라이버가 타임아웃으로 끝난다(실측) |
| 16 | 6막 실리콘까지 가는 길 | 같은 시험 항목과 기대값, 네 가지 플랫폼(접근 · 시간 제어 · IRQ 관측 방법은 플랫폼마다 다르다). 제안하는 완료 기준은 모델과 RTL이 각각 합의한 시험을 통과하는 것(기대값은 아직 HW 검토 전의 초안) |
| 17 | 6막 | 연표. 제품 공개 전에 QEMU에서 시험할 수 있었던 Arm 기능(MTE, RME) |
| 18 | 7막 한계와 시작 | QEMU가 모델링하지 않는 것. 실리콘을 대신하지 않고 첫 실리콘의 문제를 줄인다 |
| 19 | 7막 | 이 모델과 드라이버는 AI 에이전트가 썼다(입력, 구현, 실행, 독립 리뷰에서 나온 결함 여덟, 남은 일). 내일 아침에 할 일 |

문구는 모바일 SoC의 Android BSP 개발자가 쓰는 용어를 기준으로 했습니다. QEMU에만 있는 낱말(호스트·게스트, TCG, TB)은 처음 나오는 자리에서 한 줄로 풀었습니다.

## 실측 자료와 재현

`evidence/` 폴더에 화면에 나오는 실측의 원본이 있습니다. QEMU 11.1.0(TCG, x86-64 호스트)에서 받았습니다.

발표의 마지막 화면은 이 README와 `evidence/` 폴더를 가리킵니다. GitHub Pages 주소로 열면 그 줄이 이 저장소 폴더로 가는 링크가 됩니다(재생 주소 쪽에서는 폴더 목록이 보이지 않고 README도 원문으로만 내려오기 때문입니다). 내려받아 연 경우에는 같은 폴더의 `README.md`와 `evidence/`를 보면 됩니다.

| 파일 | 내용 | 쓰인 곳 |
|---|---|---|
| `hello.S`, `link.ld` | PL011에 문자열을 쓰는 베어메탈 프로그램(명령 8개) | 장면 5, 7, 8 |
| `tcg.log` | `-d in_asm,op,out_asm` 출력 전체 | 장면 8 |
| `boot.log` | 부팅 콘솔 출력에서 고른 21줄(원문 그대로) | 장면 1, 12 |
| `process.txt` | 돌고 있는 QEMU의 스레드 목록과 게스트 RAM 매핑 | 장면 3 |
| `monitor.txt` | 모니터의 `info mtree -f`, `info jit`, 블록 실행 순서(`-d exec,nochain`) | 장면 7 |
| `rsp.py`, `gdb_el3.txt` | gdb 원격 프로토콜로 레지스터를 읽는 스크립트와 그 출력(시스템 레지스터 307개, SCR_EL3 등) | 장면 13 |
| `rr_replay.py`, `replay.txt` | 되감기(reverse-step)를 보내는 스크립트와, 녹화 · 재생 명령 전체 및 출력 | 장면 13 |
| `trng.S` | 가상의 TRNG 드라이버 두 판과, READY를 기다리지 않는 잘못된 드라이버 | 장면 6, 10 |
| `trng_demo_v1.c`, `trng_demo_review_fix.diff` | 처음 쓴 QEMU 장치 모델(121줄, 폴링 전용)과 첫 독립 리뷰 뒤의 수정 | 장면 10, 19 |
| `trng_demo.c`, `trng_demo.patch` | 지금의 장치 모델(159줄: IRQ, 시간 기반 READY, `ready-bit` · `fault-no-irq` 프로퍼티)과 upstream QEMU 11.1.0에 넣는 변경(GIC 연결과 DT 노드, 22줄) | 장면 6, 10, 15 |
| `qtest_trng.py` | 장치 모델의 레지스터 동작 시험. QEMU의 qtest로 게스트 없이 레지스터 접근과 가상 시계를 직접 움직여 READY 시각, ERR, IRQ 선, busy 중 START, 리셋을 확인한다(38개) | 장면 6, 10, 16 |
| `test_trng.S`, `run_trng_tests.sh`, `hang_probe.py` | 베어메탈 드라이버 테스트(실패 원인별 종료 코드)와, 종료 코드 · 출력을 기대값과 비교하는 실행 스크립트. 가상 시계를 명령 수에 묶고(`-icount`), 멈춘 경우에는 모니터에서 PC와 STATUS를 읽어 적는다 | 장면 10 |
| `trng_demo_linux.c` | Linux 6.12용 플랫폼 드라이버(132줄, 예제). probe에서 IRQ로 한 번 읽어 보고 hwrng로 등록한다. 비차단 읽기와 복구 경로는 다루지 않는다 | 장면 6, 10, 15 |
| `trng_init.c`, `run_linux_tests.sh` | initramfs의 `/init`(`/dev/hwrng`를 읽고 전원을 끈다)과, 네 경우를 부팅해 콘솔의 기대 줄(등록 로그와 읽기 성공, 또는 probe 실패와 읽기 실패)을 확인하는 스크립트 | 장면 6, 10, 15 |
| `trng_qemu.txt` | 위 전부의 실행 기록: 테스트 결과, DT 노드, 리눅스 콘솔의 해당 줄, 독립 리뷰에서 나온 결함 여덟, 걸린 시간, 정한 동작과 시험 여부 | 장면 6, 10, 15, 16, 19 |

```sh
# 장면 5·7·8: 프로그램을 만들고, 실행하고, 번역 과정을 받는다
aarch64-linux-gnu-gcc -nostdlib -nostartfiles -Wl,-T,link.ld -Wl,--build-id=none -o hello.elf hello.S
qemu-system-aarch64 -M virt -cpu max -nographic -kernel hello.elf -d in_asm,op,out_asm -D tcg.log
#   → 콘솔에 "Hello, SoC"

# 장면 1·12: EL3·EL2·MTE를 켠 virt 머신에서 arm64 커널을 부팅한다
qemu-system-aarch64 -M virt,secure=on,virtualization=on,mte=on,gic-version=3 -cpu max -smp 4 -m 2G \
    -nographic -kernel Image -append "console=ttyAMA0 earlycon kvm-arm.mode=protected"

# 장면 13: EL3에서 멈춘 SoC의 레지스터를 읽는다
qemu-system-aarch64 -M virt,secure=on -cpu max -display none -kernel hello.elf -S -gdb tcp::12345 &
python3 rsp.py 12345

# 장면 13: 녹화한 실행을 되감는다 (전체 출력은 evidence/replay.txt)
qemu-img create -f qcow2 snap.qcow2 64M
timeout 3 qemu-system-aarch64 -M virt,secure=on -cpu max -display none -kernel hello.elf \
    -drive file=snap.qcow2,if=none,id=rr -icount shift=auto,rr=record,rrfile=hello.rr,rrsnapshot=init
qemu-system-aarch64 -M virt,secure=on -cpu max -display none -kernel hello.elf \
    -drive file=snap.qcow2,if=none,id=rr -icount shift=auto,rr=replay,rrfile=hello.rr,rrsnapshot=init -S -gdb tcp::12377 &
python3 rr_replay.py 12377

# 장면 6·10·15: 가상의 TRNG를 QEMU 11.1.0과 Linux 6.12에 넣는다 (기록은 evidence/trng_qemu.txt)
#   QEMU: v11.1.0 소스에 trng_demo.c 를 hw/misc/ 에 두고 trng_demo.patch 를 적용해 빌드
git clone -b v11.1.0 https://gitlab.com/qemu-project/qemu.git && cd qemu
cp ../trng_demo.c hw/misc/ && git apply ../trng_demo.patch
mkdir build && cd build && ../configure --target-list=aarch64-softmmu && make -j$(nproc)
#   아래 둘은 evidence/ 폴더에서 돌린다. QEMU 에는 위에서 빌드한 실행 파일의 절대 경로를 준다
#   장치 모델의 레지스터 동작 (qtest)
QEMU=/…/qemu/build/qemu-system-aarch64 ./qtest_trng.py
#   베어메탈 테스트 네 경우 (trng.S, test_trng.S, link.ld, hang_probe.py 가 같은 폴더에 있어야 한다)
QEMU=/…/qemu/build/qemu-system-aarch64 ./run_trng_tests.sh
#   리눅스: 6.12 소스의 drivers/misc/ 에 trng_demo_linux.c 를 trng_demo.c 로 두고 Makefile 에 obj-y += trng_demo.o
make ARCH=arm64 CROSS_COMPILE=aarch64-linux-gnu- defconfig Image
aarch64-linux-gnu-gcc -static -O2 -o init trng_init.c
printf 'dir /dev 0755 0 0\nnod /dev/console 0600 0 0 c 5 1\nfile /init init 0755 0 0\n' > spec
usr/gen_init_cpio spec | gzip > initramfs.cpio.gz
QEMU=…/qemu-system-aarch64 KERNEL=arch/arm64/boot/Image INITRD=initramfs.cpio.gz ./run_linux_tests.sh

# 장면 3·7·11: 스레드, 블록 실행 순서, 모니터
ps -T -p $(pidof qemu-system-aarch64) -o spid,comm
qemu-system-aarch64 -M virt -cpu max -display none -kernel hello.elf -d in_asm,exec,nochain -D exec.log
qemu-system-aarch64 -M virt,secure=on -cpu max -display none -kernel hello.elf -monitor stdio   # (qemu) info mtree -f / info jit
```

알아 둘 점:

- 장면 1의 화면에 적힌 명령은 줄인 것입니다. 실제로는 위와 같이 `console=`, `earlycon` 등이 더 붙었습니다. 커널은 KASAN(HW_TAGS)과 pKVM을 켜고 빌드한 6.18 계열 arm64 이미지이고, 커널 버전 줄은 빌드 환경 정보가 들어 있어 뺐습니다. 루트 파일 시스템 없이 부팅해 로그만 받았습니다.
- 장면 8의 호스트 기계어는 QEMU 로그의 바이트를 `objdump -D -b binary -m i386:x86-64 -M intel`로 푼 것입니다. 44개는 끝의 정렬용 `nop` 4개를 뺀 수이고, 화면에는 같은 일을 하는 줄만 골라(TCG op 3개, x86-64 명령 4개) 보입니다. 전체는 `tcg.log`에 있습니다.
- 장면 13의 값(`pc`, `cpsr`, `SCR_EL3`)은 gdb 원격 프로토콜로 읽은 그대로이고, 화면은 gdb의 출력 형식으로 옮겨 적었습니다. 307은 이 구성에서 gdb에 보이는 시스템 레지스터의 수이고, 전부 읽어 본 것은 아닙니다. 원본 출력은 `gdb_el3.txt`에 있습니다. 이 실측에서 돈 것은 EL3의 `hello.elf`뿐이며, 그림의 위쪽 층은 구성 예시입니다. 되감기는 기록 모드로 녹화한 뒤 재생에서 reverse-step 패킷(`bs`)을 보낸 결과이고, 명령 전체와 출력이 `replay.txt`에 있습니다(스냅샷을 담을 빈 qcow2 드라이브가 필요합니다). 화면 아래 명령줄의 `-s`는 `-gdb tcp::1234`의 줄임이고, 실측에서는 다른 포트와 `-display none`을 썼습니다.
- 장면 6과 10의 TRNG 장치와 그 스펙은 지어낸 예시입니다(주소 `0x090d_0000`은 `virt` 지도에서 비어 있는 자리를 골랐습니다). 드라이버는 `trng.S`를 실제로 어셈블한 바이트이고, 스펙 v0.3과 v0.4에 대해 통과·시간 초과·통과가 나오는지는 빌드 때 자가 점검합니다. 같은 시험을 실제 QEMU 11.1.0에서도 돌렸습니다(장면 10, `trng_qemu.txt`). 페이지 안의 모델은 STATUS를 세 번 읽으면 READY가 서고 34스텝 안에 끝나지 않으면 TIMEOUT으로 판정합니다. 실제 모델은 READY가 START 뒤 가상 시계로 200µs에 서고, 멈춘 실행은 3초 뒤에 모니터로 멈춘 곳을 읽고 끝냅니다(이 판정만 호스트 시간을 씁니다). 베어메탈 테스트가 비교하는 DATA 값은 고정 시드(`-seed 7`)에서 모델이 내는 값이며, 난수의 품질은 시험하지 않습니다. 리눅스 콘솔의 DATA 값은 부팅마다 다릅니다.
- 장면 7의 "번역 6회, 실행 46회"와 그림 속 순서는 `-d exec,nochain` 기록 그대로입니다. `nochain`은 번역된 블록끼리 직접 잇는 최적화를 꺼서 블록 하나하나가 로그에 남게 한 것이고, 평소 실행에서는 블록이 바로 이어집니다. 기록에서 `0x40080010` 블록이 글자마다 두 번 나오는 것은, MMIO 쓰기를 만난 블록을 QEMU가 그 명령 하나짜리 블록으로 다시 번역해 실행하기 때문입니다(`cpu_io_recompile`). 번역 6회에는 이 한 번이, 실행 46회에는 글자마다의 이 두 번이 들어 있습니다. 장면 7의 IRQ 박자는 예시 경로입니다(hello 프로그램에는 IRQ가 없습니다). 장면 9의 머신 init 함수의 줄은 `hw/arm/virt.c`의 `machvirt_init()`과 `virt_firmware_init()`에서 호출 순서대로 고른 것입니다. `trng-demo`는 이 발표용으로 만든 가상의 IP이고 QEMU에는 없습니다. 장면 11의 실행 단계는 QEMU 11.1 소스(`hw/arm/virt.c`, `hw/arm/boot.c`, `target/arm/cpu.c`)를 읽고 정리한 것입니다.
- 장면 10과 16의 표에서 모델이 정한 동작과 '기대값 초안'은 이 발표를 만들며 정한 것이고 HW 담당자가 검토하지 않았습니다. '통과'는 모델이 그 기대값대로 움직인다는 뜻입니다(`qtest_trng.py`). RTL에는 돌리지 않았습니다.
- 장면 6의 '예시 RTL' 한 줄은 설명용이며 시뮬레이터에서 돌려 본 것이 아닙니다. 이 PC에는 RTL 시뮬레이터가 없습니다.
- 장면 12의 층 그림에 적힌 TF-A · Trusty · OP-TEE · Hafnium은 각 프로젝트가 따로 제공하는 QEMU 구성이며, 이 층들을 한 번에 올려 본 것은 아닙니다. 실측한 것은 서막의 로그(arm64 커널과 pKVM)까지입니다.

## 사실, 예시, 제안

- **예시인 것**: 서막의 18개월, 다이의 블록 배치, 장면 14의 보드와 인스턴스 수, 장면 6 · 10 · 15의 TRNG(가상의 IP), 장면 19의 웨이퍼. 특정 제품이나 과제의 값이 아닙니다.
- **제안인 것**: "레지스터 맵은 계약", "네 가지 플랫폼"이라는 틀, 장면 2의 범위 구분, 장면 16의 완료 기준, 장면 19의 할 일은 발표자의 의견입니다. 장면 16의 RTL 열은 아직 하지 않은 일입니다(이 발표의 TRNG는 QEMU까지만 돌렸습니다).
- **AI에 관한 것**: 장면 6 · 10 · 15의 장치 모델, 테스트, 리눅스 드라이버, 실행 스크립트는 이 발표를 만든 AI 코딩 에이전트가 레지스터 맵 표와 `trng.S`를 보고 작성했고, upstream QEMU 11.1.0과 upstream Linux 6.12 사본에서 직접 빌드·실행했습니다. 사람이 고친 줄은 없습니다. 독립 리뷰는 다른 AI 모델에게 다섯 번 맡겼고 결함 여덟이 나왔습니다(잘못된 드라이버가 PASS / FAIL인데 종료 코드 0 / 실패 원인을 구분하지 못하고 읽은 값을 확인하지 않음 / 등록 전에 성공 로그를 찍음 / 리눅스 실행 스크립트가 읽기 성공 줄을 요구하지 않음 / 드라이버가 비차단 읽기 인자를 무시함 / 잘못된 드라이버의 시험이 호스트 타이밍에 기댐 / 멈춘 원인을 가리지 못함). 여덟 가운데 여섯이 '시험이 무엇을 확인하는가'에 관한 것이었습니다. 여덟 모두 고쳤고 `trng_qemu.txt`에 적었습니다. 하드웨어 담당자의 검토는 받지 않았습니다. 시간은 벽시계 기준이며 대부분이 빌드 시간입니다(QEMU 전체 206초, 커널 전체 371초, 고친 뒤의 재빌드는 각각 2초와 20초 안팎). 사람이 같은 일을 했을 때와 비교해 재지는 않았습니다. 리눅스 쪽에서 스펙 v0.4에 맞춘 드라이버는 재빌드 대신 부트 파라미터(`trng_demo.ready_bit=4`)로 바꿨습니다. 장면 19의 출처 줄과 발표자 노트에 나오는 "50개 중 최대 34개"는 DevGen 논문의 자체 평가입니다(LLM 하나로 사람 손 없이 성공한 비율이 54~68%, 수동 보정 뒤 74~78%, 세 모델을 합쳐 50개 중 44개. 대상은 리눅스 6.18의 PCI/PCIe 드라이버이고, 성공 기준은 드라이버 초기화 통과이며 실제 하드웨어와의 기능 일치가 아닙니다).
- **QEMU에 없는 것**: 글리치나 비트 뒤집기 전용 기능은 QEMU 문서에 없습니다. 장면 15의 IRQ 끊기는 장치 모델에 프로퍼티(`fault-no-irq`)를 넣어 직접 만든 것이고 실측입니다. 같은 장면의 비트 뒤집기와 저장 상태 두 줄은 방법의 예시이며 해 보지 않았습니다. 이 모델에는 상태 저장 · 복원(VMState)이 없어서, 스냅샷에서 진행 중인 요청을 이어 가는 시험은 지금은 못 합니다.
- **속도**: QEMU TCG의 속도를 실리콘과 견준 믿을 만한 일반 수치는 찾지 못했습니다. 그래서 속도는 화면에 쓰지 않고 장면 16의 발표자 노트에만 둡니다. "Android를 6분쯤에 부팅"은 Linaro의 측정(QEMU 9.1, aarch64 TCG로 360~380초, 같은 글에서 x86 KVM은 30초)이고, RTL 시뮬레이션의 "초당 천 사이클 수준"은 Chipyard 문서의 표현입니다.
- **확인이 약한 것**: Pixel 8, PartEmu, Azure Cobalt 200에 관한 내용은 원문을 요약 도구로 읽어 확인했습니다. CCA를 구현한 칩 가운데 어느 것이 처음인지는 확인하지 못했습니다. 그래서 '첫 구현'이라고 쓰지 않고, 날짜를 확인한 Cobalt 200의 발표를 기준으로 적었습니다. 연표의 개월 수는 '그 기능을 QEMU에서 먼저 시험할 수 있었다'는 뜻이고, 실제 BSP 개발 기간을 뜻하지 않습니다. QEMU 위키의 ChangeLog는 읽지 못해, 기능이 들어온 판은 릴리스 공지와 git 태그로 확인했습니다.

## 출처

화면에서 뺀 내용의 근거도 남겨 두었습니다(`src/`에는 지금 보여 주지 않는 옛 박자의 코드가 남아 있습니다).

QEMU

- [소스 저장소](https://gitlab.com/qemu-project/qemu) · [QEMU 1.0 공지(LWN, 2011)](https://lwn.net/Articles/470341/) · [가속기 소개](https://www.qemu.org/docs/master/system/introduction.html) · [메모리 API](https://www.qemu.org/docs/master/devel/memory.html) · [멀티스레드 TCG](https://www.qemu.org/docs/master/devel/multi-thread-tcg.html)
- 문서: [virt 머신](https://www.qemu.org/docs/master/system/arm/virt.html) · [A-profile 기능 목록](https://www.qemu.org/docs/master/system/arm/emulation.html) · [gdb](https://www.qemu.org/docs/master/system/gdb.html) · [record/replay](https://www.qemu.org/docs/master/system/replay.html) · [TCG](https://www.qemu.org/docs/master/devel/tcg.html) · [icount](https://www.qemu.org/docs/master/devel/tcg-icount.html) · [TCG 플러그인](https://www.qemu.org/docs/master/devel/tcg-plugins.html) · [보안](https://www.qemu.org/docs/master/system/security.html) · [Arm 머신 목록](https://www.qemu.org/docs/master/system/target-arm.html)
- 릴리스 공지: 4.0(2019-04, PAuth·BTI) · [5.1(2020-08, MTE)](https://www.qemu.org/2020/08/11/qemu-5-1-0/) · 6.0(2021-04, S-EL2) · 8.1(2023-08, RME 실험) · 9.0(2024-04, NV2) · [10.1(2025-08, SME2)](https://www.qemu.org/2025/08/26/qemu-10-1-0/) · 10.2(2025-12, GCS) · [11.1(2026-08)](https://www.qemu.org/2026/08/11/qemu-11-1-0/)
- P. Maydell, qemu-devel(2016-05-25), ["No, we don't emulate functional caches."](https://lists.gnu.org/archive/html/qemu-devel/2016-05/msg04450.html)
- Linaro QEMU 팀 위키, [Android 부팅 시간 측정(2024-10)](https://linaro.atlassian.net/wiki/spaces/QEMU/pages/29465968650/)
- Linaro 블로그: [Linaro's future development plans for QEMU](https://www.linaro.org/blog/linaros-future-development-plans-for-qemu/) · [Closing the hardware gap: what QEMU 11.1 brings to Arm developers](https://www.linaro.org/blog/closing-the-hardware-gap-what-qemu-11-1-brings-to-arm-developers/)

Android와 secure world

- [Cuttlefish](https://source.android.com/docs/devices/cuttlefish) · [vm_manager.cc](https://github.com/google/android-cuttlefish/blob/main/base/cvd/cuttlefish/host/commands/assemble_cvd/flags/vm_manager.cc)
- [Trusty 내려받기와 빌드](https://source.android.com/docs/security/features/trusty/download-and-build) · [Trusty build-config](https://android.googlesource.com/trusty/vendor/google/aosp/+/refs/heads/main/scripts/build-config)
- [TF-A QEMU 플랫폼](https://tf-a.docs.trustedfirmware.org/en/latest/plat/qemu.html) · [TF-A 메일링 리스트(2022-11-28)](https://lists.trustedfirmware.org/archives/list/tf-a@lists.trustedfirmware.org/thread/5UV642AARIAF4EODMV4S5I4UDF3HE2DW)
- [OP-TEE QEMU v8](https://optee.readthedocs.io/en/latest/building/devices/qemu.html) · [optee_os ci.yml](https://github.com/OP-TEE/optee_os/blob/master/.github/workflows/ci.yml)
- [pKVM 문서](https://docs.kernel.org/virt/kvm/arm/pkvm.html) · [리눅스 커널 파라미터(`kvm-arm.mode`)](https://www.kernel.org/doc/html/latest/admin-guide/kernel-parameters.html)

달력

- MTE: [Arm 블로그(2018-09-17)](https://developer.arm.com/community/arm-community-blogs/b/architectures-and-processors-blog/posts/arm-a-profile-architecture-2018-developments-armv85a) · [Arm 블로그(2021-06-24)](https://developer.arm.com/community/arm-community-blogs/b/architectures-and-processors-blog/posts/enhanced-security-through-mte) · Linux 5.10(2020-12-13) · [Project Zero(2023-11-03)](https://projectzero.google/2023/11/first-handset-with-mte-on-market.html)
- CCA: [Arm 뉴스룸(2021-06-23)](https://newsroom.arm.com/news/arm-cca-will-put-confidential-compute-in-the-hands-of-every-developer) · Linux 6.13(2025-01-19) · [OpenCCA, arXiv:2506.05129](https://arxiv.org/abs/2506.05129) · [Azure Cobalt 200(2025-11)](https://techcommunity.microsoft.com/blog/azureinfrastructureblog/announcing-cobalt-200-azures-next-cloud-native-cpu/4469807)
- AArch64: [LWN, Supporting 64-bit ARM systems(2012-07-10)](https://lwn.net/Articles/506148/) · [Linux 3.7](https://kernelnewbies.org/Linux_3.7)

함께 일하기

- [AMD/Xilinx libsystemctlm-soc](https://github.com/Xilinx/libsystemctlm-soc) · [Qualcomm QBox](https://github.com/qualcomm/qbox)
- [OpenTitan 칩 수준 테스트](https://opentitan.org/book/sw/device/tests/index.html) · [lowRISC, How we run CI for our open-source silicon projects(2025-12-10)](https://lowrisc.org/news/how-we-run-ci-for-our-open-source-silicon-projects/)
- 속도: [Chipyard 문서](https://chipyard.readthedocs.io/en/latest/simulation/) · [FireSim](https://fires.im/) · [Semiconductor Engineering(2014, 업체 필자)](https://semiengineering.com/the-agony-of-hardware-assisted-development-choices)

AI

- [DevGen — Bridging Kernel Drivers and Virtual Device Models with LLM-Powered Automation (ACL 2026 System Demonstrations)](https://aclanthology.org/2026.acl-demo.24/)

보안 연구(화면에는 쓰지 않음)

- [PartEmu, USENIX Security 2020](https://www.usenix.org/conference/usenixsecurity20/presentation/harrison) · [FirmWire, NDSS 2022](https://github.com/FirmWire/FirmWire) · [LibAFL QEMU](https://github.com/AFLplusplus/LibAFL/tree/main/crates/libafl_qemu)

참고(화면에는 쓰지 않음)

- [Synopsys 보도 자료(2011-07-19)](https://www.eejournal.com/industry_news/20110719-08) · [Intel, Simics 사례(2019 갱신)](https://www.intel.com/content/www/us/en/developer/articles/technical/ecosystem-partners-shift-left-with-intel-for-faster-time-to-market.html)

## 빌드

```sh
node build.js      # src/ 를 index.html 하나로 묶는다. 의존성 없음
```

| 파일 | 내용 |
|---|---|
| `src/gl.js` | WebGL2 바닥층과 후처리(블룸, 색수차, 비네트, 그레인) |
| `src/world.js` | 카메라, 인스턴스 풀(상자 · 글자 · 선), 웨이퍼, 배경, 다이 배치 |
| `src/emu.js` | AArch64 인터프리터와 두 프로그램 |
| `src/data.js` | 실측 로그 |
| `src/audio.js` | 효과음(WebAudio로 합성, 파일 없음, 배경음 없음) |
| `src/deck.js` | 박자 진행, 명령줄 띠, 입력, 자동 진행 |
| `src/scenes.js`, `src/scenes2.js`, `src/scenes0.js` | 장면 19개. 순서는 `scenes0.js` 끝의 `Deck.order`가 정하고, 장면마다 `bmap`이 보여 줄 박자를 고른다(고르지 않은 박자는 코드만 남아 있다) |

화면은 WebGL2가 필요합니다. 느린 기기에서는 내부 해상도를 자동으로 낮춥니다. 발표는 데스크톱 브라우저를 권합니다.

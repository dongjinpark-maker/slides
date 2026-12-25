// 화면의 글과 계산에 쓰는 값. 시간은 app.js의 times()가 이 값으로 계산한다. 글은 합니다체로 쓰고 용어는 풀지 않고 그대로 쓴다.
// cyc: 일 하나에 RTL이 도는 cycle, acc: register 접근 횟수, mb: 경계를 넘는 data(MB), khz: 그 블록 RTL의 Verilator 속도, model: QEMU 모델이 걸리는 초
const BASE = {
  rot:   { cyc: 0.5e6, acc: 2000, mb: 1,  khz: 100, model: 0.005 },
  gpu:   { cyc: 8e6,   acc: 500,  mb: 40, khz: 1,   model: 0.05 },
  npu:   { cyc: 3e6,   acc: 300,  mb: 10, khz: 2,   model: 0.3 },
  isp:   { cyc: 4e6,   acc: 3000, mb: 33, khz: 5,   model: 1 },
  codec: { cyc: 8e6,   acc: 500,  mb: 40, khz: 10,  model: 0.05 },
  disp:  { cyc: 2.6e6, acc: 200,  mb: 10, khz: 30,  model: 0.01 },
};
const SMALL = {
  rot:   { cyc: 2e4, acc: 200, mb: 0,    model: 0.001 },
  gpu:   { cyc: 2e4, acc: 100, mb: 0.05, model: 0.005 },
  npu:   { cyc: 3e4, acc: 50,  mb: 0.1,  model: 0.005 },
  isp:   { cyc: 2.5e4, acc: 800, mb: 0.3, model: 0.01 },
  codec: { cyc: 2.5e4, acc: 150, mb: 0.15, model: 0.002 },
  disp:  { cyc: 6e4, acc: 100, mb: 0.3,  model: 0.002 },
};
// 직접 잰 왕복 비용: register 읽기 1번(초), DMA data 1 MB(초, 64 KB 복사 = 128 KB 이동에서 환산)
const LINK = { rp: { acc: 93e-6, mb: 0.2259 / 0.125 }, qbox: { acc: 37e-6, mb: 0.0881 / 0.125 } };

const WAYS = { model: 'QEMU model', rp: 'Remote Port', qbox: 'QBOX', zebu: 'ZeBu Hybrid' };
const WHERE = { model: 'QEMU 내부 functional model(C)', rp: 'Verilator RTL, 별도 프로세스', qbox: 'Verilator RTL, 동일 프로세스', zebu: 'ZeBu emulator에서 RTL 실행' };

// v: 판단 [글, 종류]. 종류 = base | pick | part | cond | no
const SUBS = {
  rot: { name: 'RoT', job: 'image 서명 검증 1회와 key 생성 1회', small: 'OTP read와 lifecycle 전환 1회',
    model: { v: ['기본 방법', 'base'], good: 'secure boot 절차, key 발급, mailbox driver를 RTL 없이 개발할 수 있습니다. MSOC-QEMU의 always-on sub-system firmware도 이 방식으로 실행됩니다.', bad: 'fuse lock, key ladder, lifecycle 규칙은 규격서 해석에 의존합니다. 해석이 틀리면 model과 driver에 같은 오류가 생깁니다.' },
    rp: { v: ['RTL 적용 1순위', 'pick'], good: (t) => `RTL이 작아 시험 1회가 ${t.rpF}입니다. OTP와 key ladder의 접근 제어를 RTL로 검증할 수 있습니다.`, bad: 'RoT 내부 CPU까지 RTL로 실행하면 firmware 실행이 느려집니다. CPU는 QEMU에서 실행하고 HW 블록만 RTL로 연결합니다.' },
    qbox: { v: ['조건부', 'cond'], good: 'register 접근 지연이 Remote Port의 약 40%입니다. RoT 내부의 RTL 블록 여러 개를 SystemC에서 통합하기 쉽습니다.', bad: 'MSOC 보드 구성을 별도로 유지해야 하며, 이 블록에서 단축되는 시간은 작습니다.' },
    zebu: { v: ['SoC 통합 검증용', 'part'], good: 'full SoC RTL에서 reset, fuse, secure boot의 연동을 검증할 수 있습니다.', bad: '단일 블록 검증만으로는 emulator를 사용할 이유가 작습니다. Remote Port 검증을 먼저 완료하는 것이 적절합니다.' } },
  gpu: { name: 'GPU', job: 'UI frame 1장 렌더링', small: '64×64 tile 1개 렌더링',
    model: { v: ['기본, 범위 제한', 'base'], good: 'kernel driver의 job 제출, GPU MMU, interrupt, power sequence를 개발할 수 있습니다. 화면은 virtio-gpu를 거쳐 host GPU로 렌더링할 수 있습니다.', bad: 'shader ISA까지 model로 구현하는 작업량은 매우 큽니다. user-space driver와 compiler 개발에는 IP 공급사의 model이 필요합니다.' },
    rp: { v: ['부적합', 'no'], good: 'command front-end만 분리하면 단위 시험이 가능합니다.', bad: (t) => `frame 1장의 처리 시간은 ${t.rpF}입니다. 이 크기에서는 RTL compile 시간도 깁니다.` },
    qbox: { v: ['부적합', 'no'], good: 'IP 공급사가 SystemC model을 제공하는 경우에는 연결 작업이 가장 적습니다.', bad: 'RTL 계산 속도는 Remote Port와 같습니다. 전체 시간의 대부분이 RTL 계산이므로 QBOX로 바꿔도 단축되지 않습니다.' },
    zebu: { v: ['full RTL 권장', 'pick'], good: 'GPU RTL로 Android 화면을 렌더링할 수 있습니다. Arm은 GPU만 emulator에 올린 hybrid 구성에서 Android 10을 부팅했습니다.', bad: 'frame buffer 전송량이 커서 DRAM의 위치(host 또는 emulator)가 속도를 결정합니다. 성능 측정은 CPU와 DRAM까지 RTL일 때 유효합니다.' } },
  npu: { name: 'NPU', job: 'network 추론 1회', small: 'operator 1개 실행',
    model: { v: ['기본 방법', 'base'], good: 'RTL에서 역생성한 C functional model을 QEMU device에 연결합니다. operator별로 RTL과 bit-exact를 확인하면 runtime과 driver를 개발할 수 있습니다.', bad: 'latency는 예측할 수 없습니다. 별도의 performance model이 필요합니다.' },
    rp: { v: ['단위 시험용', 'part'], good: 'operator 단위로 RTL을 실행할 수 있습니다. C functional model이 완성되기 전에도 driver를 실제 결과로 시험할 수 있습니다.', bad: (t) => `network 전체의 추론 시간은 1회 ${t.rpF}입니다. 반복 실험에는 적합하지 않습니다.` },
    qbox: { v: ['조건부', 'cond'], good: 'NPU 내부의 DSP나 MCU core를 같은 platform에서 실행할 수 있습니다. QBOX는 Arm, RISC-V, Hexagon을 지원합니다.', bad: 'Android가 부팅되는 MSOC 보드를 SystemC platform으로도 유지해야 합니다.' },
    zebu: { v: ['full RTL 권장', 'pick'], good: '실제 network 전체를 실행하면서 내부 SRAM과 DMA 동작을 확인할 수 있습니다.', bad: 'RTL compile과 emulator 예약이 필요하므로 SW를 수정할 때마다 실행하기 어렵습니다.' } },
  isp: { name: 'ISP', job: '12MP frame 1장 처리', small: '256×256 tile 1개 처리',
    model: { v: ['기본 방법', 'base'], good: '저장된 RAW 파일을 sensor 입력으로 사용하고, RTL에서 stage별로 역생성한 C functional model로 결과를 생성합니다. camera HAL과 3A를 개발할 수 있습니다.', bad: 'sensor timing, line buffer overflow, 실시간 처리 여부는 확인할 수 없습니다.' },
    rp: { v: ['단위 시험용', 'part'], good: 'tile 단위로 register 설정과 RTL 출력을 확인할 수 있습니다. C functional model이 없는 stage의 driver 개발에도 사용합니다.', bad: (t) => `12MP frame 1장의 처리 시간은 ${t.rpF}입니다. 3A처럼 여러 frame이 필요한 시험은 어렵습니다.` },
    qbox: { v: ['조건부', 'cond'], good: '여러 stage의 RTL을 SystemC에서 나누어 연결하고 일부만 C model로 교체할 수 있습니다.', bad: 'RTL을 연결할 때의 처리 시간은 Remote Port와 거의 같습니다.' },
    zebu: { v: ['full RTL 권장', 'pick'], good: '연속 frame을 처리하는 camera 동작을 RTL로 검증할 수 있습니다.', bad: 'RAW와 frame buffer의 전송량이 커서 host와 emulator 사이의 DMA가 병목이 될 수 있습니다.' } },
  codec: { name: 'Codec', job: '4K frame 1장 decode', small: '176×144 frame 1장 decode',
    model: { v: ['기본 방법', 'base'], good: 'host의 decoder library로 결과를 생성하면 V4L2 driver와 Codec2 HAL을 개발할 수 있습니다. 결과는 conformance bitstream으로 검증합니다.', bad: '손상된 bitstream에서 발생하는 HW hang과 error recovery는 확인할 수 없습니다.' },
    rp: { v: ['단위 시험용', 'part'], good: (t) => `176×144 frame 1장의 처리 시간은 ${t.rpS}입니다. 손상된 bitstream과 reset 이후의 recovery를 RTL로 검증하기에 적합합니다.`, bad: (t) => `4K frame 1장의 처리 시간은 ${t.rpF}입니다. 연속 재생 시험은 어렵습니다.` },
    qbox: { v: ['조건부', 'cond'], good: 'driver가 slice 단위로 register에 자주 접근하는 구조에서는 짧은 접근 지연이 유리합니다.', bad: (t) => `4K frame 1장의 처리 시간은 ${t.qF}이며 Remote Port와 큰 차이가 없습니다.` },
    zebu: { v: ['full RTL 권장', 'pick'], good: '4K, 긴 bitstream, multi-stream을 실행할 수 있습니다.', bad: (t) => `실시간 재생은 불가능합니다. 60 frame(1초 분량)의 처리 시간은 ${t.z60}입니다.` } },
  disp: { name: 'Display', job: '1080×2400 frame 1장 출력', small: '320×240 frame 1장 출력',
    model: { v: ['기본 방법', 'base'], good: 'frame buffer를 읽어 host 화면에 표시하면 DRM/KMS driver와 HWC를 개발할 수 있습니다. model의 구현 난도가 낮은 편입니다.', bad: 'DRAM latency로 발생하는 underrun은 재현되지 않습니다.' },
    rp: { v: ['단위 시험 권장', 'pick'], good: (t) => `320×240 frame 1장의 처리 시간은 ${t.rpS}입니다. SysMMU, vsync interrupt, layer 설정을 RTL로 검증할 수 있습니다.`, bad: (t) => `1080×2400 frame 1장의 처리 시간은 ${t.rpF}입니다. animation은 확인하기 어렵습니다.` },
    qbox: { v: ['조건부', 'cond'], good: (t) => `frame buffer DMA 시간이 ${t.mR}에서 ${t.mQ}로 줄어듭니다.`, bad: 'RTL 계산 시간은 같으므로 전체 처리 시간의 단축 폭은 작습니다.' },
    zebu: { v: ['pilot 권장', 'pick'], good: '블록이 작아 ZeBu Hybrid pilot에 적합합니다. 이후 다른 블록을 연결해 출력까지 확인할 수 있습니다.', bad: 'CPU와 DRAM이 model이면 latency가 실제와 다릅니다. underrun은 DRAM controller까지 RTL일 때 판단할 수 있습니다.' } },
};

// 주 단위(24주 = 6개월). 위 줄 = QEMU model, 아래 줄 = RTL. 넷째 값은 기본 이름 대신 쓸 글
// 가정: AI coding agent와 개발 AX가 성숙함, RTL은 1주 차에 모두 제공됨, C reference model은 없음
const PLAN = [
  ['RoT',     [['sk', 0, 1], ['fn', 1, 4], ['use', 4, 24]], [['rp', 1, 20], ['zb', 20, 24]]],
  ['Display', [['sk', 0, 1], ['fn', 1, 5], ['use', 5, 24]], [['rp', 1, 9], ['pi', 9, 12], ['zb', 12, 24]]],
  ['Codec',   [['sk', 1, 2], ['fn', 2, 5, 'decoder library 연결'], ['use', 5, 24]], [['rp', 2, 14], ['zb', 14, 24]]],
  ['NPU',     [['sk', 1, 2], ['fn', 2, 9], ['use', 9, 24]], [['rp', 2, 13], ['zb', 13, 24]]],
  ['ISP',     [['sk', 1, 2], ['fn', 2, 11], ['use', 11, 24]], [['rp', 2, 16], ['zb', 16, 24]]],
  ['GPU',     [['sk', 1, 3], ['fn', 3, 9, 'front-end model'], ['use', 9, 24]], [['zb', 14, 24]]],
];
// [마지막 주, 기간, 제목, SW 개발, model과 RTL]
const WEEKS = [
  [2, '1~2주', 'RTL 분석과 register model', 'driver probe와 interrupt 수신을 확인합니다. 처리 결과는 고정값입니다.', 'RTL에서 register map, interrupt, DMA descriptor를 추출해 driver header와 QEMU register model을 생성합니다. GPU를 제외한 다섯 블록의 Verilator build를 완료해 비교 기준으로 사용합니다. ISP stage 하나를 역생성해 stage당 기간을 측정하고 일정을 다시 산정합니다. ZeBu 제조사에 QEMU 지원 여부를 문의합니다.'],
  [6, '3~6주', 'C functional model 역생성', 'RoT, Display, Codec decode의 driver와 HAL을 통합합니다. NPU와 ISP는 register model과 Remote Port 축소 입력으로 driver를 개발합니다.', '블록마다 AI agent를 배정해 stage와 operator 단위로 C functional model을 생성하고, Verilator 출력과 bit-exact로 비교합니다. 불일치는 log와 waveform을 분석해 수정합니다. Codec decode에는 표준 decoder library를 연결합니다.'],
  [9, '7~9주', 'NPU operator 완료와 ISP 기본 경로', 'Android에서 영상 재생과 NPU 추론을 실행합니다. camera HAL은 완료된 ISP stage부터 통합합니다.', 'NPU는 대상 network에 필요한 operator를 완료합니다. ISP는 preview와 capture의 기본 경로를 우선합니다. RTL coverage로 비교 시험에서 빠진 동작을 확인합니다.'],
  [11, '10~11주', '통합 시험과 ZeBu Hybrid pilot', '여섯 블록을 하나의 Android image로 통합하고 회귀 시험을 실행합니다.', 'Display RTL을 ZeBu에 올려 QEMU의 Android와 연결합니다. 장비가 준비되지 않으면 pilot만 연기하며, SW 일정에는 영향이 없습니다.'],
  [12, '12주', 'SW 팀 사용 시작', '여섯 블록의 model이 포함된 Android 환경을 PC에서 실행합니다. driver, HAL, firmware, app을 실리콘 없이 개발합니다.', 'stage와 operator별 model 수준을 bit-exact, approximate, fixed로 표시해 제공합니다. GPU shader 실행과 성능 수치는 지원 범위에서 제외합니다.'],
  [18, '13~18주', 'model 확장과 full RTL 검증', '같은 Android image와 driver를 계속 사용합니다. model이 수정되면 QEMU만 갱신합니다.', 'ISP의 나머지 stage, NPU의 나머지 operator, Codec encode를 추가합니다. NPU, Codec, GPU, ISP의 full RTL을 순서대로 ZeBu Hybrid에서 실행합니다.'],
  [24, '19~24주', 'multi-IP 통합 시험', 'camera 촬영, encode, display 출력으로 이어지는 use case를 시험합니다.', 'ISP, Codec, Display RTL을 ZeBu에 함께 올립니다. 실리콘 입고 후에는 같은 image와 시험을 실행해 결과를 비교합니다.'],
];
// RTL에서 C functional model을 만드는 방법. [블록 키, 생성 방법, 비교 단위, 12주 차 범위]
const REV = [
  ['rot', 'OTP, key ladder, lifecycle FSM을 RTL에서 생성. 암호 연산은 표준 crypto library 사용', '명령 1회', '전체 기능'],
  ['disp', 'layer 합성, scaling, color 변환을 stage별로 생성', '320×240 frame', '기본 layer 경로'],
  ['codec', 'decode는 표준 decoder library 사용. encode는 RTL의 mode 결정을 역생성', '176×144 frame', 'decode. encode는 13주 차 이후'],
  ['npu', 'operator별 연산과 quantization, rounding, saturation을 생성', 'operator 1개', '대상 network에 필요한 operator'],
  ['isp', 'pipeline stage별로 생성', '256×256 tile', 'preview, capture 기본 경로'],
  ['gpu', '역생성 대상에서 제외. command front-end만 생성하고 화면은 virtio-gpu 사용', '-', 'kernel driver 시험 범위'],
];

const PARTS = [
  ['RoT', 'mailbox, OTP, key ladder의 register와 접근 제어. RoT firmware는 QEMU의 MCU core에서 실행', 'host의 crypto library', 'lock된 fuse의 재기록, key read 시도, lifecycle 역방향 전환의 차단', 'full SoC의 reset sequence와 secure boot'],
  ['GPU', 'job queue, GPU MMU, interrupt, power state. job은 실행하지 않고 완료로 응답', 'virtio-gpu와 host GPU. IP 공급사의 model이 있으면 교체', '전체 RTL은 제외. command front-end를 분리할 수 있는 경우에만 적용', 'user-space driver의 렌더링 결과, page fault recovery'],
  ['NPU', 'command queue, 내부 SRAM, DMA, firmware를 실행하는 MCU core', 'RTL에서 역생성한 C functional model', 'operator별 결과 비교, 경계값과 잘못된 tensor 크기', 'network 전체의 실행 결과와 DMA 순서'],
  ['ISP', '설정 register, line interrupt, DMA. sensor 입력은 저장된 RAW 파일', 'RTL에서 역생성한 C functional model', '256×256 tile 출력의 bit-exact 비교', '연속 frame의 3A와 buffer 교체'],
  ['Codec', 'bitstream과 frame buffer 주소, slice 상태, error interrupt', '표준 decoder library. encode는 RTL에서 역생성', '176×144의 정상·손상 bitstream, 동작 중 reset', '4K, multi-stream, 긴 bitstream'],
  ['Display', 'layer 설정, vsync interrupt, frame buffer 주소, SysMMU 연결', 'RTL에서 역생성한 C functional model. 결과를 host 화면에 표시', '320×240에서 layer 변경과 SysMMU fault', '다른 IP와의 동시 동작. DRAM controller까지 RTL이면 underrun'],
];
// [이름, kHz, 구분] 구분: me = 이 PC에서 측정, pub = 논문
const SPEED = [['PicoRV32 ×1', 8000, 'me'], ['×8', 750, 'me'], ['×32', 160, 'me'], ['×128', 8, 'me'], ['×256', 2.3, 'me'], ['stuCore', 900, 'pub'], ['Rocket', 30, 'pub'], ['BOOM', 9, 'pub'], ['XiangShan', 0.9, 'pub']];

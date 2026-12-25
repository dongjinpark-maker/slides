// 화면의 글과 계산에 쓰는 값. 시간은 app.js의 times()가 이 값으로 계산한다.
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

const WAYS = { model: 'QEMU 모델만', rp: 'Remote Port', qbox: 'QBOX', zebu: 'ZeBu Hybrid' };
const WHERE = { model: 'QEMU 안의 C 모델', rp: 'RTL을 Verilator로, 다른 프로세스', qbox: 'RTL을 Verilator로, 같은 프로세스', zebu: 'RTL을 emulator 장비로' };

// v: 판단 [글, 종류]. 종류 = base | pick | part | cond | no
const SUBS = {
  rot: { name: 'RoT', job: 'image 1개 서명 확인과 키 1개 발급', small: 'OTP 읽기와 lifecycle 전환 1번',
    model: { v: ['기본', 'base'], good: 'secure boot 순서, 키 발급, mailbox driver를 지금 만들 수 있어요. MSOC-QEMU의 다른 sub-system도 이미 이렇게 firmware를 돌려요.', bad: 'fuse 잠금, key ladder, lifecycle은 규격서를 읽은 대로만 움직여요. 잘못 읽으면 모델과 driver가 똑같이 틀려요.' },
    rp: { v: ['첫 RTL로 추천', 'pick'], good: (t) => `RTL이 작아서 확인 한 번이 ${t.rp}예요. 규칙이 회로에 있는 OTP와 key ladder를 그대로 시험해요.`, bad: 'RoT의 CPU까지 RTL로 넣으면 firmware가 느려져요. CPU는 QEMU에 두고 HW 블록만 RTL로 두세요.' },
    qbox: { v: ['조건이 맞을 때', 'cond'], good: 'register 왕복이 2.5배 빨라요. RoT 안의 RTL 블록 여러 개를 SystemC로 묶기 좋아요.', bad: 'MSOC 보드를 한 벌 더 관리해야 하는데, 이 블록에서 줄어드는 시간은 얼마 안 돼요.' },
    zebu: { v: ['통합할 때', 'part'], good: '전체 SoC에서 reset, fuse, secure boot가 이어지는지 확인해요.', bad: '블록 하나를 보려고 장비를 쓸 필요는 없어요. Remote Port에서 먼저 끝내는 편이 나아요.' } },
  gpu: { name: 'GPU', job: 'UI 화면 1장 그리기', small: '64×64 tile 1개 그리기',
    model: { v: ['기본, 범위 정해서', 'base'], good: 'job 제출, GPU MMU, interrupt, 전원 순서까지 kernel driver를 만들 수 있어요. 화면은 host GPU가 대신 그리게 할 수 있어요.', bad: 'shader 명령까지 모델로 만들기에는 일이 너무 커요. user-space driver와 compiler에는 IP 회사의 모델이 필요해요.' },
    rp: { v: ['맞지 않음', 'no'], good: 'command를 읽는 앞부분만 떼면 작은 시험은 할 수 있어요.', bad: (t) => `화면 1장에 ${t.rpF}이 걸려요. 이 크기는 RTL compile부터 부담이에요.` },
    qbox: { v: ['맞지 않음', 'no'], good: 'IP 회사가 RTL 대신 SystemC 모델을 주면 가장 쉽게 붙어요.', bad: 'RTL 계산 속도는 Remote Port와 같아요. 시간의 대부분이 RTL 계산이라 QBOX로 바꿔도 줄지 않아요.' },
    zebu: { v: ['RTL은 여기서', 'pick'], good: 'GPU RTL이 Android 화면을 그리는 첫 단계예요. Arm도 GPU만 emulator에 두고 Android 10을 부팅했어요.', bad: '화면 data가 커서 DRAM을 어느 쪽에 두느냐가 속도를 정해요. 성능 수치는 CPU와 DRAM까지 맞춘 뒤에 봐야 해요.' } },
  npu: { name: 'NPU', job: '중간 크기 network 추론 1번', small: '연산 1개 실행',
    model: { v: ['기본', 'base'], good: 'compiler 팀의 C 모델을 QEMU 장치에 붙이면 결과가 bit까지 같은 추론을 돌려요. runtime과 driver를 끝까지 만들 수 있어요.', bad: '몇 ms가 걸릴지는 알 수 없어요. 시간 예측은 따로 둔 성능 모델로 봐야 해요.' },
    rp: { v: ['작은 시험만', 'part'], good: '연산 1개를 C 모델과 RTL에 똑같이 넣고 결과를 비교하기 좋아요.', bad: (t) => `network 전체는 한 번에 ${t.rpF}이에요. 설정을 바꿔 가며 돌리기 어려워요.` },
    qbox: { v: ['조건이 맞을 때', 'cond'], good: 'NPU 안에 DSP나 MCU가 있으면 그 core도 같은 틀에서 돌려요. QBOX는 Arm, RISC-V, Hexagon을 지원해요.', bad: 'Android가 도는 MSOC 보드를 SystemC 쪽에도 똑같이 유지해야 해요.' },
    zebu: { v: ['전체는 여기서', 'pick'], good: '실제 network를 통째로 돌려 내부 SRAM과 DMA의 움직임을 봐요.', bad: 'RTL compile과 장비 예약이 필요해요. SW를 고칠 때마다 돌리는 용도로는 맞지 않아요.' } },
  isp: { name: 'ISP', job: '12MP 사진 1장 처리', small: '256×256 조각 1개 처리',
    model: { v: ['기본', 'base'], good: '저장해 둔 RAW를 sensor 입력으로 넣고 화질 팀의 C 모델로 결과를 만들어요. camera HAL과 3A를 만들 수 있어요.', bad: 'sensor와의 타이밍, line buffer 부족, 실시간으로 처리되는지는 나오지 않아요.' },
    rp: { v: ['작은 시험만', 'part'], good: '작은 조각으로 register 설정과 결과를 C 모델과 비교해요.', bad: (t) => `12MP 1장에 ${t.rpF}이에요. 3A처럼 여러 장이 이어지는 시험은 못 해요.` },
    qbox: { v: ['조건이 맞을 때', 'cond'], good: '화질 팀이 이미 SystemC 모델을 갖고 있으면 고치지 않고 붙일 수 있어요.', bad: 'RTL을 돌릴 때의 속도는 Remote Port와 거의 같아요.' },
    zebu: { v: ['전체는 여기서', 'pick'], good: '여러 장을 이어서 처리하는 camera 동작을 RTL로 확인해요.', bad: 'RAW와 frame buffer가 커서 host와 장비 사이의 data 이동이 느려질 수 있어요.' } },
  codec: { name: 'Codec', job: '4K 영상 1장 decode', small: '176×144 영상 1장 decode',
    model: { v: ['기본', 'base'], good: 'host의 decoder로 결과를 만들면 V4L2 driver와 Codec2 HAL을 끝까지 만들 수 있어요. 표준 시험 영상이 있어 정답도 분명해요.', bad: '깨진 영상에서 HW가 어떻게 멈추고 복구되는지는 알 수 없어요.' },
    rp: { v: ['작은 영상만', 'part'], good: '작은 영상이면 몇 초예요. 깨진 영상과 reset 뒤 복구를 RTL로 확인하기 좋아요.', bad: (t) => `4K는 1장에 ${t.rpF}이에요. 재생 시험은 못 해요.` },
    qbox: { v: ['조건이 맞을 때', 'cond'], good: 'driver가 slice마다 register를 자주 만지는 구조라면 왕복이 빠른 점이 도움이 돼요.', bad: (t) => `4K 1장에 ${t.qF}이라 Remote Port와 느끼는 차이는 작아요.` },
    zebu: { v: ['전체는 여기서', 'pick'], good: '4K와 긴 영상, 여러 stream을 동시에 돌려요.', bad: (t) => `실시간 재생은 아니에요. 60장(1초 분량)에 ${t.z60} 걸려요.` } },
  disp: { name: 'Display', job: '1080×2400 화면 1장 내보내기', small: '320×240 화면 1장 내보내기',
    model: { v: ['기본', 'base'], good: 'frame buffer를 읽어 창에 띄우면 DRM/KMS driver와 HWC를 만들 수 있어요. 모델을 만들기 쉬운 편이에요.', bad: 'DRAM이 늦을 때 화면이 깨지는 underrun은 나오지 않아요.' },
    rp: { v: ['작은 화면으로 추천', 'pick'], good: '작은 화면이면 몇 초예요. SysMMU, vsync interrupt, layer 설정을 RTL로 확인해요.', bad: (t) => `전체 화면은 1장에 ${t.rpF}이에요. animation은 볼 수 없어요.` },
    qbox: { v: ['조건이 맞을 때', 'cond'], good: 'DRAM을 많이 읽는 블록이라 data 이동이 2.6배 빠른 점이 가장 잘 보여요.', bad: 'RTL이 화면을 계산하는 시간은 그대로라 전체로는 조금만 빨라져요.' },
    zebu: { v: ['첫 연결에 추천', 'pick'], good: '블록이 작아서 ZeBu Hybrid를 처음 붙여 보기 좋아요. 이어서 다른 블록과 화면까지 연결해요.', bad: 'CPU와 DRAM이 모델이면 지연이 실제와 달라요. underrun은 DRAM controller까지 RTL일 때 판단하세요.' } },
};

// 달 단위. 위 줄 = QEMU 모델, 아래 줄 = RTL
const PLAN = [
  ['RoT',     [['sk', 0, 1], ['fn', 1, 3], ['use', 3, 12]], [['rp', 2, 10], ['zb', 10, 12]]],
  ['Display', [['sk', 0, 1], ['fn', 1, 3], ['use', 3, 12]], [['rp', 2, 4], ['pi', 4, 6], ['zb', 6, 12]]],
  ['Codec',   [['sk', 1, 2], ['fn', 2, 4], ['use', 4, 12]], [['rp', 4, 8], ['zb', 8, 12]]],
  ['NPU',     [['sk', 1, 2], ['fn', 2, 5], ['use', 5, 12]], [['rp', 5, 7], ['zb', 7, 12]]],
  ['ISP',     [['sk', 1, 2], ['fn', 2, 6], ['use', 6, 12]], [['rp', 6, 9], ['zb', 9, 12]]],
  ['GPU',     [['sk', 1, 3], ['fn', 3, 6], ['use', 6, 12]], [['zb', 7, 12]]],
];
const MONTHS = [
  [2, '1~2개월', '경계를 정하고 뼈대를 올려요', 'driver가 probe되고 interrupt를 받아요. 결과는 아직 정해진 값이에요.', '여섯 블록의 register, IRQ, DMA, clock·reset 목록을 정해요. register 정의 하나에서 driver header, QEMU 모델 뼈대, RTL 시험을 같이 만들어요.'],
  [4, '3~4개월', '기능 모델과 첫 RTL이 들어와요', 'secure boot와 키 발급, 화면 출력, 영상 재생을 driver부터 HAL까지 붙여요.', 'RoT의 OTP와 key ladder RTL을 Remote Port로 붙여 모델과 같은 시험을 돌려요. NPU와 ISP에는 C 모델을 연결해요. 우리 QEMU를 ZeBu Hybrid에 쓸 수 있는지 ZeBu 제조사에 물어봐요.'],
  [5, '5개월', 'ZeBu Hybrid를 한 블록으로 시험해요', 'NPU 추론까지 Android에서 돌려요. 남은 것은 ISP와 GPU예요.', 'Display RTL 하나만 ZeBu에 올려 QEMU의 Android와 이어 봐요. 여기서 막히면 6개월 뒤의 계획을 바꿀 시간이 남아 있어요.'],
  [6, '6개월', 'SW 팀이 쓰기 시작해요', '여섯 블록이 모두 켜진 Android 한 벌을 PC에서 돌려요. driver, HAL, firmware, app을 실리콘 없이 개발해요.', '매일 밤 같은 시험을 모델과 작은 RTL에 돌려 다른 곳을 찾아요. GPU의 shader 실행과 모든 성능 수치는 아직 없다고 분명히 알려요.'],
  [9, '7~9개월', '큰 RTL을 ZeBu로 옮겨요', '쓰던 Android와 driver를 그대로 써요. 모델이 고쳐지면 새 QEMU만 받아요.', 'GPU, NPU, Codec의 전체 RTL을 ZeBu Hybrid에서 돌려요. 모델과 다르면 RTL과 모델 중 틀린 쪽을 고쳐요.'],
  [12, '10~12개월', '여러 블록을 이어서 돌려요', 'camera로 찍고, 압축하고, 화면에 내보내는 흐름을 한 번에 시험해요.', 'ISP, Codec, Display를 ZeBu에 함께 올려요. 실리콘이 오면 같은 image와 같은 시험을 그대로 올려 비교해요.'],
];

const PARTS = [
  ['RoT', 'mailbox, OTP, key ladder의 register와 잠금 규칙. RoT firmware는 QEMU의 MCU core에서 실제로 실행', '암호 계산은 host의 library', '잠근 fuse 다시 쓰기, 키 읽기 시도, lifecycle 되돌리기가 막히는지', '전체 SoC의 reset 순서와 secure boot'],
  ['GPU', 'job queue, GPU MMU, interrupt, 전원 상태. job은 받으면 끝났다고 답함', '화면은 virtio-gpu로 host가 그림. IP 회사의 모델이 있으면 교체', '전체 RTL은 건너뜀. 앞부분을 떼어 줄 수 있을 때만', 'user-space driver와 실제 화면, page fault 뒤 복구'],
  ['NPU', 'command queue, 내부 SRAM, DMA, firmware가 도는 MCU', 'compiler 팀의 C 모델', '연산 1개씩, 경계값과 크기가 맞지 않는 입력', '실제 network 전체와 DMA 순서'],
  ['ISP', '설정 register, line 단위 interrupt, DMA. sensor는 저장한 RAW 파일', '화질 팀의 C 모델', '256×256 조각의 결과가 C 모델과 bit까지 같은지', '여러 장이 이어질 때의 3A와 buffer 교체'],
  ['Codec', 'bitstream과 frame buffer 주소, slice 상태, error interrupt', 'host의 decoder 또는 표준 참조 decoder', '176×144의 정상 영상과 깨진 영상, 중간 reset', '4K, 여러 stream, 긴 영상'],
  ['Display', 'layer 설정, vsync, frame buffer 주소, SysMMU 연결', 'frame buffer를 읽어 창에 표시', '320×240에서 layer 바꾸기와 SysMMU fault', '다른 블록과 함께 돌릴 때의 화면. DRAM까지 RTL이면 underrun'],
];
// [이름, kHz, 구분] 구분: me = 이 PC, pub = 논문
const SPEED = [['작은 CPU 1개', 8000, 'me'], ['8개', 750, 'me'], ['32개', 160, 'me'], ['128개', 8, 'me'], ['256개', 2.3, 'me'], ['연습용 core', 900, 'pub'], ['Rocket', 30, 'pub'], ['BOOM', 9, 'pub'], ['XiangShan', 0.9, 'pub']];

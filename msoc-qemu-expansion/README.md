# MSOC-QEMU 확장 방법

모바일 SoC를 본뜬 QEMU 보드에 RoT, GPU, NPU, ISP, Codec, Display를 넣을 때 네 가지 방법(QEMU model, Remote Port, QBOX, ZeBu Hybrid)을 비교하는 페이지입니다.

재생: https://dongjinpark-maker.github.io/slides/msoc-qemu-expansion/

- 블록을 선택하면 네 방법의 처리 과정이 계산된 시간대로 동시에 표시됩니다. "축소 입력"은 단위 시험 크기의 입력입니다.
- 주소 뒤에 `#rot` `#gpu` `#npu` `#isp` `#codec` `#disp` 를 붙이면 그 블록으로 열립니다.
- 이어서 AI coding을 전제로 한 3개월 계획(24주 일정), RTL에서 C functional model을 역생성하는 방법과 시험 결과, 외부 장치(camera sensor, OLED, PMIC)의 연동 방법과 일정 영향, 암호화된 RTL로 제공되는 IP의 처리 방법, 제안, 가정값 변경, 상세 비교, 출처가 있습니다.

내려받아 볼 때는 폴더째로 받아 `index.html` 을 엽니다. 빌드 과정은 없습니다.

## 파일

| 파일 | 내용 |
|---|---|
| `index.html`, `style.css` | 고정된 글과 모양 |
| `data.js` | 블록별 가정, 장단점 글, 일정. 값을 고칠 때는 이 파일만 바꾸면 됩니다 |
| `scene.js` | 3D 그림과 블록별 결과 그림 |
| `app.js` | 시간 계산과 조작 |
| `three.min.js` | [three.js](https://threejs.org) r149, MIT License |

## 숫자의 근거

- **직접 잰 값** (2026년 12월, i7-13700H 노트북의 WSL2): register 읽기 1번 Remote Port 93 µs, QBOX 37 µs. DMA RTL로 64 KB 복사 226 ms, 88 ms. PicoRV32를 1, 8, 32, 128, 256개 놓은 RTL의 Verilator 5.054 속도 8,000 / 750 / 160 / 8 / 2.3 kHz (thread 1개).
- **역생성 시험**: [zynqmp_cam_isp_demo](https://github.com/bxinquan/zynqmp_cam_isp_demo)(MIT License)의 BLC, DPC, demosaic, CSC. 8 bit는 Bayer 4종, 10 bit는 2종으로 100 frame씩(256×256) 비교했고, DPC와 demosaic의 frame 가장자리 2~3 pixel은 제외했습니다.
- **외부 장치 시험**: [mipi_csi_receiver_FPGA](https://github.com/circuitvalley/mipi_csi_receiver_FPGA)(CC BY 3.0)의 수신 경로에 C++ sensor model을 PHY 없이 연결했습니다. RTL의 RAW10 하위 bit 순서가 표준과 반대인 것을 확인했고, 순서를 맞춘 후 10 frame에서 불일치가 없었습니다.
- **암호화된 RTL 시험**: 암호화 구간(`pragma protect`)이 있는 예시 RTL을 Verilator 5.054로 build했습니다. 기본 설정은 중단되고, 경고를 무시하면 빈 module이 됩니다. PoC SoC의 mailbox RTL을 `--protect-lib` library로 바꾼 Remote Port 구성에서는 Linux 시험 8개의 결과가 원래 RTL과 같았습니다.
- **가정 기준**: 처리 규격은 2026년 12월 기준 최신 flagship SoC의 발표 규격, RTL 규모는 공개 die shot 추정 면적에서 환산한 값입니다. 계산식은 `data.js` 의 주석에 있습니다.
- **가정**: 블록별 cycle 수, data 양, RTL 속도, QEMU model의 처리 시간, ZeBu 1 MHz, 작업 기간, RTL 제공 시점. ZeBu의 처리 시간에는 host와 emulator 사이의 transaction 지연이 포함되지 않습니다.
- 공개 자료의 출처는 페이지 맨 아래에 있습니다.

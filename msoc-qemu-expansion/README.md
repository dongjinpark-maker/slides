# MSOC-QEMU 확장 방법

모바일 SoC를 본뜬 QEMU 보드에 RoT, GPU, NPU, ISP, Codec, Display를 넣을 때 네 가지 방법(QEMU 모델, Remote Port, QBOX, ZeBu Hybrid)을 비교하는 페이지입니다.

재생: https://dongjinpark-maker.github.io/slides/msoc-qemu-expansion/

- 블록을 고르면 네 방법이 같은 일을 계산된 시간대로 동시에 처리합니다. "작은 시험"을 누르면 입력이 작아집니다.
- 주소 뒤에 `#rot` `#gpu` `#npu` `#isp` `#codec` `#disp` 를 붙이면 그 블록으로 열립니다.
- 뒤쪽에 12개월 일정, 제안, 가정을 바꾸는 조절기, 상세 비교, 출처가 있습니다.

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
- **가정**: 블록별 cycle 수, data 양, RTL 속도, QEMU 모델이 걸리는 시간, ZeBu 1 MHz, RTL이 나오는 달. ZeBu의 시간에는 host와 장비 사이의 왕복 비용이 들어 있지 않습니다.
- 공개 자료의 출처는 페이지 맨 아래에 있습니다.

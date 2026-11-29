# 보안의 미래 — 지능 폭발

AI 능력이 스스로를 가속하는 시대에 공격과 방어가 어떻게 바뀌는지를 다루는 19장짜리 발표입니다. 영화처럼 프롤로그와 3막으로 구성했습니다.

| 구간 | 슬라이드 | 내용 |
|---|---|---|
| 프롤로그 | 1–2 | 표지, I. J. Good의 1965년 문장 |
| 1막 점화 | 3–5 | AI가 혼자 끝내는 작업의 길이, 지능이 지능을 개선하는 고리 |
| 2막 충격파 | 6–12 | 악용까지 걸리는 시간, 취약점 공개 건수, 기계가 찾은 결함, AI가 실행한 작전, 2026년의 침입 두 건, 발견과 패치의 간격 |
| 3막 지평선 너머 | 13–18 | 시나리오, 새 공격 표면, 공방의 균형, 지금 시작할 일 |
| 에필로그 | 19 | Good 문장의 뒷부분 |

2막까지는 출처가 있는 수치이고, 3막은 발표자의 전망입니다. 슬라이드마다 하단에 출처 또는 "전망" 표시가 있습니다.

## 보기

**바로 재생: https://dongjinpark-maker.github.io/slides/intelligence-explosion/**

내려받은 경우에는 `index.html`을 브라우저로 엽니다. 파일 하나에 모든 슬라이드와 재생기가 들어 있습니다. 글꼴만 Google Fonts에서 받아 오며, 오프라인에서는 시스템 글꼴로 표시됩니다.

| 조작 | 키 |
|---|---|
| 다음 | `→` `Space` `Enter` `PageDown`, 화면 오른쪽 클릭, 왼쪽으로 밀기 |
| 이전 | `←` `PageUp` `Backspace`, 화면 왼쪽 클릭, 오른쪽으로 밀기 |
| 처음 / 끝 | `Home` / `End` |
| 전체 화면 | `F` |

주소 끝에 `#slide-7`처럼 쓰면 그 장에서 시작합니다. `?still`을 붙이면 움직임 없이 완성된 화면만 보여 줍니다(인쇄·캡처용).

## 화면 효과

- 표지, 막 카드, 에필로그: 실시간 입자 배경(캔버스), 2.39:1 레터박스, 필름 그레인
- 주황색 점 하나가 표지에서 3막까지 장면을 건너다니며, 3막 시작에서 화면 전체로 번집니다
- 7·9·10·12번: 도착하면 숫자가 하나씩 차례로 나타납니다 (클릭 한 번에 한 장, 추가 클릭 없음)
- 8번: 2026년 막대가 같은 눈금에 담기지 않아 화면 위로 뚫고 나갑니다
- 11번: 사람 팀 2주와 AI 에이전트 10시간을 같은 시계로 빨리 감는 막대 경주 (자동 재생)

## 고치기

원본은 `src/project/`에 있습니다.

```
src/project/deck.json      순서, 제목, 글꼴
src/project/deck.css       공통 스타일과 움직임
src/project/slides/*.html  슬라이드 한 장당 파일 하나 (1920×1080 기준)
build.js                   위 파일들을 index.html 하나로 묶습니다
```

고친 뒤 `node build.js`를 실행하면 `index.html`이 다시 만들어집니다. 의존성은 없습니다.

## 출처

- METR, Q4 2026 capability update (2026-11-20) — 작업 길이 40시간, 배증 3.6개월
- METR, Anthropic AI R&D acceleration assessment (2026-11-05) — 약 1.9배
- Anthropic (2026-06, 2026-09 보도) — 병합 코드의 80% 이상, AI 연구개발의 26%
- Google Mandiant, M-Trends 2026 — 평균 time-to-exploit
- CVE 프로그램 연간 집계, VulnCheck (2026-07) — 취약점 공개 건수
- Anthropic, Claude Mythos Preview · Project Glasswing (2026-04, 2026-05)
- Anthropic, GTG-1002 보고서 (2025-11)
- Hugging Face · OpenAI 공개 (2026-07), Palo Alto Networks Unit 42 (2026-09)
- DARPA, AIxCC 결선 결과 (2025-08, 정정 수치)
- I. J. Good, "Speculations Concerning the First Ultraintelligent Machine" (1965)

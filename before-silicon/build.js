#!/usr/bin/env node
// src/ 를 index.html 하나로 묶는다. 의존성 없음. 사용: node build.js
const fs = require('fs');
const path = require('path');
const src = (f) => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
const title = '실리콘보다 먼저 — QEMU로 하는 선행 개발';
const desc = 'QEMU가 무엇인지, 그리고 칩이 나오기 전에 하드웨어와 소프트웨어가 함께 일하는 방법을 WebGL 장면으로 설명하는 발표. Android system·security 개발자와 리더를 위한 자료.';
const search = 'QEMU가 무엇인지, 그리고 칩이 나오기 전에 하드웨어와 소프트웨어가 함께 일하는 방법을 설명하는 한국어 발표입니다. 화살표 키나 클릭으로 19개 장면을 한 박자씩 넘기고, N 키로 발표자 노트를 봅니다. 어두운 배경에 청록색 선으로 그린 칩과 호박색 웨이퍼가 나오는 WebGL 화면이며, 실제 QEMU 로그와 페이지 안에서 도는 AArch64 인터프리터를 보여 줍니다. 선행 개발(shift-left), 가상 플랫폼, 에뮬레이터를 소개하는 슬라이드 덱입니다.';
const fonts = [
  'family=Noto+Serif+KR:wght@500;600;700',
  'family=IBM+Plex+Sans+KR:wght@400;500;600',
  'family=JetBrains+Mono:wght@400;500;700',
].map((f) => `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${f}&display=swap">`).join('\n');

// 빌드할 때 미니 에뮬레이터가 실제 기계어를 제대로 실행하는지 확인한다
const check = require('./src/emu.js').selftest();
console.log('emu selftest:', JSON.stringify(check.hello), check.steps + ' steps, trng', check.a.ok, check.b.ok, check.c.ok);

const js = ['gl.js', 'world.js', 'emu.js', 'audio.js', 'data.js', 'deck.js', 'scenes.js', 'scenes2.js', 'scenes0.js'].map(src).join('\n');
const html = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="claude:search" content="${search}">
<meta name="description" content="${desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${fonts}
<style>
${src('style.css')}
</style>
</head>
<body>
<div id="app">
<canvas id="gl" aria-label="${title}"></canvas>
<div id="shade"></div>
<div id="stage">
<div id="scenes"></div>
<div id="hud">
<div id="hud-act"></div>
<div id="hud-auto">자동 진행<u><i></i></u></div><div id="hud-mute">소리 꺼짐</div>
<div id="cmdbar"><span id="cmd-line"></span></div>
<div id="hud-src"></div>
<div id="hud-page"><span id="hud-no">01</span> / <span id="hud-of">18</span><div id="hud-pips"></div></div>
</div>
</div>
<div id="hud-bar"><i></i></div>
</div>
<aside id="notes"><div id="notes-head"></div><div id="notes-body"></div></aside>
<div id="help"><div>
<kbd>→ Space Enter</kbd><span>다음 박자</span>
<kbd>←</kbd><span>이전 박자</span>
<kbd>↓ ↑</kbd><span>다음 · 이전 장면</span>
<kbd>N</kbd><span>발표자 노트</span>
<kbd>A</kbd><span>자동 진행</span>
<kbd>M</kbd><span>소리 켜기 · 끄기</span>
<kbd>F</kbd><span>전체 화면</span>
<kbd>R</kbd><span>이 박자 다시</span>
<kbd>H</kbd><span>이 도움말</span>
</div></div>
<div id="start"><b>실리콘보다 먼저</b><span>▶ 클릭하거나 아무 키나 눌러 시작</span><small>→ 다음 · ← 이전 · N 발표자 노트 · A 자동 진행 · M 소리 · F 전체 화면 · H 도움말<br>소리가 납니다</small></div>
<div id="rotate">화면을 가로로 돌리면 크게 보입니다</div>
<pre id="err"></pre>
<script>
${js}
Deck.boot();
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('built index.html', (Buffer.byteLength(html) / 1024).toFixed(0) + ' KB');

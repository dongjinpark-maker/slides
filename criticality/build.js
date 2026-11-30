#!/usr/bin/env node
// Bundles src/ into one self-contained index.html. No dependencies. Usage: node build.js
const fs = require('fs');
const path = require('path');
const src = (f) => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
const title = '임계 — 지능 폭발과 보안';
const fonts = [
  'family=IBM+Plex+Sans+KR:wght@300;400;500;600;700',
  'family=IBM+Plex+Mono:wght@400;500;600',
  'family=Barlow+Condensed:wght@500;700;800',
].map((f) => `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${f}&display=swap">`).join('\n');
const html = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${fonts}
<style>
${src('style.css')}
</style>
</head>
<body>
<div id="frame">
<canvas id="gl" aria-label="${title}"></canvas>
<div id="ui"><div id="hud-chap"></div><div id="hud-epi" class="off"></div><div id="hud-count"><em>계수기</em><u><i id="hud-meter"></i></u></div><div id="hud-no"></div><div id="hud-auto">자동<u><i id="hud-auto-bar"></i></u></div><div id="hud-live"><span>T −</span><small>이 시계가 향하는 날짜는 마지막 장면에</small></div><div id="hud-bar"></div></div>
</div>
<div id="start"><b>임계</b><span>▶ 클릭하거나 아무 키나 눌러 시작</span><small>소리가 납니다 · A 자동 진행 · M 소리 켜기/끄기 · F 전체 화면</small></div>
<div id="hint"></div>
<pre id="err"></pre>
<script>
${src('forms.js')}
${src('audio.js')}
${src('scenes.js')}
${src('engine.js')}
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('built index.html', (Buffer.byteLength(html) / 1024).toFixed(0) + ' KB');

#!/usr/bin/env node
// Bundles src/ into one self-contained index.html. No dependencies. Usage: node build.js
const fs = require('fs');
const path = require('path');
const src = (f) => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
const title = '보안의 미래 — 지능 폭발';
const fonts = [
  'family=Noto+Sans+KR:wght@300..900',
  'family=Noto+Serif+KR:wght@700;900',
  'family=Oswald:wght@300..700',
  'family=JetBrains+Mono:wght@400..600',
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
<div id="ui"></div>
<div class="lb lb-t"></div><div class="lb lb-b"></div>
<div id="hud-no"></div><div id="hud-bar"></div>
</div>
<div id="start"><b>지능 폭발</b><span>클릭하거나 아무 키나 눌러 시작 · <i>M</i> 소리 켜기/끄기 · <i>F</i> 전체 화면</span></div>
<div id="hint"></div>
<pre id="err"></pre>
<script>
${src('glsl.js')}
${src('scenes-1.js')}
${src('scenes-2.js')}
${src('engine.js')}
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('built index.html', (Buffer.byteLength(html) / 1024).toFixed(0) + ' KB');

#!/usr/bin/env node
// Bundles src/ into one self-contained index.html. No dependencies. Usage: node build.js
const fs = require('fs');
const path = require('path');
const src = (f) => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
const title = '실리콘 공성전 — 지능 폭발 시대의 모바일 SoC 보안';
const fonts = [
  'family=Noto+Sans+KR:wght@300..900',
  'family=Black+Han+Sans',
  'family=Rajdhani:wght@500;600;700',
  'family=JetBrains+Mono:wght@400..700',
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
<div class="hc a"></div><div class="hc b"></div><div class="hc c"></div><div class="hc d"></div>
<div id="hud-no"></div><div id="hud-bar"></div>
</div>
<div id="start"><b>실리콘 공성전</b><span>▶ 클릭하거나 아무 키나 눌러 전원 인가</span><small>M 소리 켜기/끄기 · F 전체 화면</small></div>
<div id="hint"></div>
<pre id="err"></pre>
<script>
${src('glsl.js')}
${src('scenes.js')}
${src('engine.js')}
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('built index.html', (Buffer.byteLength(html) / 1024).toFixed(0) + ' KB');

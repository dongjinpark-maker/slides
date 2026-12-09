#!/usr/bin/env node
// Bundles src/ into one self-contained index.html. No dependencies. Usage: node build.js
// src/index.html은 js/*.js를 따로 불러오므로 그대로 열어도 돌아갑니다(개발용).
const fs = require('fs');
const path = require('path');
const src = (f) => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
let n = 0;
const html = src('index.html')
  // 아래 메타 태그는 다른 곳에 올릴 때 쓰던 이름이라 일반 설명 태그로 바꿉니다
  .replace('<meta name="claude:search" ', '<meta name="description" ')
  .replace(/<script src="(js\/[\w.-]+\.js)"><\/script>/g, (m, f) => {
    const code = src(f);
    if (/<\/script/i.test(code)) throw new Error(f + ': "</script"가 들어 있어 인라인할 수 없습니다');
    n++;
    return `<script>\n/* ---- ${f} ---- */\n${code.trimEnd()}\n</script>`;
  });
if (n !== 13) throw new Error(`스크립트 13개를 기대했는데 ${n}개를 찾았습니다`);
if (/<script src=/.test(html)) throw new Error('인라인되지 않은 스크립트가 남았습니다');
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('built index.html', (Buffer.byteLength(html) / 1024).toFixed(0) + ' KB');

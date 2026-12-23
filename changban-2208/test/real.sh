#!/bin/bash
# 실제 속도로 한 판. 인자: 이름 '{"diff":"보통","mz":1,"skip":0}'. 환경변수 LOWP=1, BR=edge, T=제한 초
cd "$(dirname "$0")/.."; mkdir -p "work/real/$1"; rm -f work/real/$1/*.jpg; { echo "window.RP = ${2:-{\}};"; cat test/real.js; } > work/real/$1.js; ROOT=${ROOT:-dist} SUB=/slides/changban-2208/ CDP=${CDP:-9333} PAGE=index.html JS=work/real/$1.js T=${T:-1500} node test/win.mjs work/real/$1 '' ${W:-1600} ${H:-900} auto 2>&1 | stdbuf -oL cut -c1-6000

#!/bin/bash
# 실제 게임을 돌려 찍는다. 인자: "이름|{설정}" ... 결과는 work/play/이름/*.jpg
cd "$(dirname "$0")/.."; p=${P:-9340}; for a in "$@"; do n=${a%%|*}; o=${a#*|}; mkdir -p work/play/$n; rm -f work/play/$n/*.jpg; { echo "window.RP = $o;"; cat test/play.js; } > work/play/$n.js; p=$((p+1)); (CDP=$p PAGE=index.html JS=work/play/$n.js T=${T:-110} node test/win.mjs work/play/$n '' ${W:-1600} ${H:-900} ${Q:-auto} 2>&1 | grep -v '^{"scene"' | grep -v X3595 | cut -c1-${CUT:-900} | sed "s/^/[$n] /") & sleep .4; done; wait

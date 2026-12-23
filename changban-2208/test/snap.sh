#!/bin/bash
# 장면 파일(work/이름.js)마다 창을 하나씩 띄워 함께 찍는다
cd "$(dirname "$0")/.."; mkdir -p work/snap; for n in "$@"; do cat test/snap.js work/$n.js > work/snap/$n.js; (PAGE=index.html JS=work/snap/$n.js T=${T:-80} node test/win.mjs work/snap ''  ${W:-1600} ${H:-900} ${Q:-high} 2>&1 | grep -v '^{"scene"\|^{"warn"' | cut -c1-400 | sed "s/^/[$n] /") & sleep .5; done; wait

#!/bin/bash
# work/v/이름.js 를 하나씩 창을 띄워 함께 찍는다. 결과는 work/v/이름*.jpg
cd "$(dirname "$0")/.."; for n in "$@"; do (T=${T:-70} JS=work/v/$n.js node test/win.mjs work/v '' ${W:-1600} ${H:-900} ${Q:-high} 2>&1 | grep -v '^{"scene"' | sed 's/\\n/\n/g' | grep -E 'ERROR|^\{|> ' | grep -v "Shader Error\|X3595" | cut -c1-500 | awk '!s[$0]++' | head -${L:-30} | sed "s/^/[$n] /") & sleep .4; done; wait

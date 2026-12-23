#!/bin/bash
# 전 배역을 네 묶음으로 나눠 동시에 만든다
cd "$(dirname "$0")/.."; for g in "grunt gunner heavy lady arms" "xiahou zhanghe zhangfei saber spear zspear" "liubei caocao jianyong hwata mizhu" "civ1 civ2 civ3 civ4 civ5 civ6 civ7 serpent qinggang xbow shield rifle pod"; do pipeline/bl.sh pipeline/chars.py $g 2>&1 | grep -E "인물|Error|error|line " | cut -c1-160 & done; wait

#!/bin/bash
# 배역을 네 묶음으로 나눠 동시에 만든다
cd "$(dirname "$0")/.."; for g in "sh sp" "el fl w_zhao w_glaive w_serpent" "zhao liao w_dao w_qing w_scab" "xiahou guan xuchu fei w_greend w_spear w_saber"; do pipeline/bl.sh pipeline/chars.py $g 2>&1 | grep -E "인물|Error|error|line |제거" | cut -c1-200 & done; wait

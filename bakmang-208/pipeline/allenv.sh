#!/bin/bash
cd "$(dirname "$0")/.."; for g in castle "tent bigtent palis watch brazier rack" "leafL leafR drum geoma catapult cart tree1 tree2 rock1 rock2"; do pipeline/bl.sh pipeline/env.py $g 2>&1 | grep -E "면|Error|line " | cut -c1-220 & done; wait; pipeline/bl.sh pipeline/env.py pack 2>&1 | grep -E "env.bin|Error"

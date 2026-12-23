#!/bin/bash
# 기능 시험: test/feature.sh
cd "$(dirname "$0")/.."; mkdir -p work/snap; cat test/snap.js test/feature.js > work/snap/feature_run.js; PAGE=index.html JS=work/snap/feature_run.js T=${T:-60} node test/win.mjs work/snap '' 1280 720 ${Q:-low} 2>&1 | grep -v '^{"warn"'

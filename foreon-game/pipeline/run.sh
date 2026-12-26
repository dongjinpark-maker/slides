#!/bin/bash
# 바닥 평면을 고친 뒤 다시 만드는 순서. 예: ./run.sh terr ground bld veg prop city ao meta pack
cd "$(dirname "$0")"; PY=${PY:-~/claude_work/tools/gamekit/venv/bin/python}; [ -x "$PY" ] || PY=python3; L=../work/log; mkdir -p $L
for s in terr ground; do [[ " $* " == *" $s "* ]] && { $PY $s.py > $L/$s 2>&1 || { tail -5 $L/$s; exit 1; }; }; done
for s in bld veg city; do [[ " $* " == *" $s "* ]] && { $PY $s.py > $L/$s 2>&1 & p="$p $!"; }; done; for q in $p; do wait $q || { tail -n 4 $L/{bld,veg,city}; exit 1; }; done; p=
for s in prop ao; do [[ " $* " == *" $s "* ]] && { $PY $s.py > $L/$s 2>&1 & p="$p $!"; }; done; for q in $p; do wait $q || { tail -n 4 $L/{prop,ao}; exit 1; }; done; p=
for s in meta pack; do [[ " $* " == *" $s "* ]] && { $PY $s.py > $L/$s 2>&1 & p="$p $!"; }; done; for q in $p; do wait $q || { tail -n 4 $L/{meta,pack}; exit 1; }; done; echo 다 됨

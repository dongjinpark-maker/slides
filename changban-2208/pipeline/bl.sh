#!/bin/bash
# Blender 실행: pipeline/bl.sh 스크립트.py [인자]
K=${GAMEKIT:-$HOME/claude_work/tools/gamekit}
export LD_LIBRARY_PATH=/usr/lib/wsl/lib:$LD_LIBRARY_PATH
exec "$K/blender-4.5.18-linux-x64/blender" -b --factory-startup -noaudio -P "$1" -- "${@:2}"

#!/bin/bash
# 빌드하고 work/shots.json 장면을 찍어 work/shot/*.jpg 와 묶음 그림(work/shot.jpg)을 만든다. 인자: 화질
cd "$(dirname "$0")/.."; [ -z "$NB" ] && node build.mjs --dev; rm -f work/shot/*.jpg; SHOTS=${S:-work/shots.json} T=${T:-90} node test/win.mjs work/shot '' ${W:-1600} ${H:-900} ${1:-high} 2>&1 | sed 's/\\n/\n/g' | grep -E 'ERROR|^\{|^> ' | cut -c1-${CUT:-420} | awk '!s[$0]++' | head -${L:-30}
~/claude_work/tools/gamekit/venv/bin/python - <<'P'
from PIL import Image; import glob
f=sorted(glob.glob('work/shot/*.jpg')); n=len(f)
if n: c=2 if n<=8 else 3; w=1000 if c==2 else 760; a=[Image.open(x) for x in f]; h=round(w*a[0].height/a[0].width); im=Image.new('RGB',(c*w,-(-n//c)*h)); [im.paste(x.resize((w,h),Image.LANCZOS),(i%c*w,i//c*h)) for i,x in enumerate(a)]; im.save('work/shot.jpg',quality=90)
P

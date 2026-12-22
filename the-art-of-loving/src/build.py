# src/page.html + src/shots.js 로 ../index.html 을 만든다. 쓰인 글자만 뽑은 글꼴을 페이지에 넣는다.
# 사용: python3 -I build.py <fonttools 폴더> <Noto 원본 글꼴 폴더>
import sys, os, re, base64, io
sys.path.insert(0, sys.argv[1])
from fontTools import subset
from fontTools.ttLib import TTFont

here = os.path.dirname(os.path.abspath(__file__))
fontdir = sys.argv[2]
page = open(os.path.join(here, 'page.html'), encoding='utf-8').read()
data = open(os.path.join(here, 'shots.js'), encoding='utf-8').read()

chars = set(page) | set(data) | set('0123456789:/ ·')
chars = ''.join(sorted(c for c in chars if c >= ' '))
FACES = [('AoL Serif', 700, 'NotoSerifKR-Bold.otf'), ('AoL Serif', 500, 'NotoSerifKR-Medium.otf'),
         ('AoL Sans', 400, 'NotoSansKR-Regular.otf'), ('AoL Sans', 700, 'NotoSansKR-Bold.otf')]
css = []
for fam, weight, fn in FACES:
    opt = subset.Options(); opt.flavor = 'woff'; opt.layout_features = []; opt.notdef_outline = True
    f = TTFont(os.path.join(fontdir, fn))
    s = subset.Subsetter(opt); s.populate(text=chars); s.subset(f)
    buf = io.BytesIO(); f.flavor = 'woff'; f.save(buf)
    have = set(f.getBestCmap())
    miss = [c for c in chars if ord(c) not in have and c.strip()]
    if miss: print(fn, '없는 글자:', ''.join(miss))
    css.append('@font-face{font-family:"%s";font-weight:%d;font-style:normal;font-display:swap;src:url(data:font/woff;base64,%s) format("woff")}'
               % (fam, weight, base64.b64encode(buf.getvalue()).decode()))
    print(fn, len(buf.getvalue()) // 1024, 'KB')
out = page.replace('/*FONTS*/', '\n'.join(css)).replace('/*DATA*/', data)
open(os.path.join(here, '..', 'index.html'), 'w', encoding='utf-8').write(out)
secs = [int(x) for x in re.findall(r'\bs:(\d+)', data)]
print('화면', len(secs), '합계', sum(secs), '초', 'index.html', len(out) // 1024, 'KB')

# 화면에 쓰는 글자만 담은 글꼴 → assets/fonts/*.woff2
import os, glob, subprocess, sys
H=os.path.abspath(os.path.dirname(__file__)+'/..'); S=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit'))+'/src/fonts/'; O=H+'/assets/fonts/'; os.makedirs(O,exist_ok=True)
t=''.join(open(f,encoding='utf8').read() for f in glob.glob(H+'/src/**/*',recursive=True) if f.endswith(('.js','.html','.css','.txt','.json'))); ch=''.join(sorted(set(t)|set(map(chr,range(32,127)))))
open(H+'/work/chars.txt','w',encoding='utf8').write(ch)
for n,f,tx in(('body','NotoSansKR[wght].ttf',ch),('head','SongMyung-Regular.ttf',ch),('num','ChakraPetch-SemiBold.ttf',''.join(map(chr,range(32,127)))),('seal','NotoSerifTC[wght].ttf','封趙長坂張')):
    src=S+f
    if n=='seal':
        w=H+'/work/seal.ttf'; subprocess.run([sys.executable,'-m','fontTools.varLib.instancer',src,'wght=700','-o',w,'-q'],check=True); src=w
    open(H+'/work/_t.txt','w',encoding='utf8').write(tx); subprocess.run([sys.executable,'-m','fontTools.subset',src,'--text-file='+H+'/work/_t.txt','--flavor=woff2','--output-file='+O+n+'.woff2','--layout-features=*','--ignore-missing-unicodes'],check=True); print(n,os.path.getsize(O+n+'.woff2')//1024,'KB')

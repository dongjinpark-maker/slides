# 화면에 쓰는 글자만 담은 글꼴 → assets/fonts/*.woff2
import os, glob, subprocess, sys
H=os.path.abspath(os.path.dirname(__file__)+'/..'); S=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit'))+'/src/fonts2/'; O=H+'/assets/fonts/'; os.makedirs(O,exist_ok=True); os.makedirs(H+'/work',exist_ok=True); D=os.listdir(S); f=lambda k:S+[x for x in D if x.startswith(k)][0]
t=''.join(open(p,encoding='utf8').read() for p in glob.glob(H+'/src/**/*',recursive=True) if p.endswith(('.js','.html','.css','.txt','.json'))); ch=''.join(sorted({c for c in t if ord(c)>126}|set(map(chr,range(32,127))))); han=''.join(c for c in ch if '\u4e00'<=c<='\u9fff')+'0123456789'
for n,p,tx in(('brush',f('EastSeaDokdo'),ch),('han',f('YujiBoku'),han),('head',f('SongMyung'),ch),('body',f('GowunBatang'),ch)):
    open(H+'/work/_t.txt','w',encoding='utf8').write(tx); subprocess.run([sys.executable,'-m','fontTools.subset',p,'--text-file='+H+'/work/_t.txt','--flavor=woff2','--output-file='+O+n+'.woff2','--layout-features=*','--ignore-missing-unicodes'],check=True); print(n,os.path.getsize(O+n+'.woff2')//1024,'KB')

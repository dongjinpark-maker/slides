# 텍스처 압축: 색 1024(기본 압축), 법선 512(고품질 압축) → assets/tex/*.ktx2. 인자: g f leaf herb imp
import sys,os,subprocess as sp; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from geo import H; from PIL import Image; import numpy as np, concurrent.futures as cf
K=os.path.expanduser('~/claude_work/tools/gamekit/KTX-Software-4.4.2-Linux-x86_64'); W=H+'/work/ktx'; O=H+'/assets/tex'; os.makedirs(W,exist_ok=True)
def ktx(o,fs,fmt,enc,arr=True):
    a=[K+'/bin/ktx','create','--format',fmt,'--generate-mipmap',*(['--layers',str(len(fs))] if arr else []),*enc,*fs,o]; r=sp.run(a,env={**os.environ,'LD_LIBRARY_PATH':K+'/lib'},capture_output=True,text=True); print(os.path.basename(o),os.path.getsize(o)//1024 if r.returncode==0 else r.stderr[-400:],'KB',flush=True)
LZ=lambda q:['--encode','basis-lz','--clevel','1','--qlevel',str(q)]; UA=lambda l:['--encode','uastc','--uastc-quality','1','--uastc-rdo','--uastc-rdo-l',str(l),'--zstd','18']
def rs(f,o,s,m='RGBA'): im=Image.open(f).convert(m); im=im if im.size==s else im.resize(s,Image.LANCZOS); im.save(o,compress_level=1); return o
def go(k):
    if k in 'gf': n=16 if k=='g' else 24; A=[rs(f'{H}/work/tx/{k}{i:02d}_a.png',f'{W}/{k}{i:02d}a.png',(1024,1024)) for i in range(n)]; ktx(f'{O}/{k}_a.ktx2',A,'R8G8B8A8_SRGB',LZ(150)); return
    if k in('gn','fn'): c=k[0]; n=16 if c=='g' else 24; N=[rs(f'{H}/work/tx/{c}{i:02d}_n.png',f'{W}/{c}{i:02d}n.png',(512,512)) for i in range(n)]; ktx(f'{O}/{c}_n.ktx2',N,'R8G8B8A8_UNORM',UA(1.5)); return
    if k=='char': import glob; C=H+'/work/tx/ch/'; ktx(O+'/char_a.ktx2',sorted(glob.glob(C+'a*.png')),'R8G8B8A8_SRGB',LZ(170)); return
    if k=='charn': import glob; C=H+'/work/tx/ch/'; ktx(O+'/char_n.ktx2',sorted(glob.glob(C+'n*.png')),'R8G8B8_UNORM',LZ(150)); return
    V=H+'/work/veg/'
    if k=='leaf': ktx(O+'/leaf_a.ktx2',[rs(V+'leaf_a.png',W+'/la.png',(2048,2048))],'R8G8B8A8_SRGB',LZ(200),False); ktx(O+'/leaf_n.ktx2',[rs(V+'leaf_n.png',W+'/ln.png',(1024,1024),'RGB')],'R8G8B8_UNORM',LZ(200),False)
    if k=='herb': w=Image.open(V+'herb_a.png').size; ktx(O+'/herb_a.ktx2',[rs(V+'herb_a.png',W+'/ha.png',(2048,2048*w[1]//w[0]))],'R8G8B8A8_SRGB',LZ(200),False)
    if k=='imp': w=Image.open(V+'imp_a.png').size; ktx(O+'/imp_a.ktx2',[rs(V+'imp_a.png',W+'/ia.png',w)],'R8G8B8A8_SRGB',LZ(180),False); ktx(O+'/imp_n.ktx2',[rs(V+'imp_n.png',W+'/in.png',(w[0]//2,w[1]//2),'RGB')],'R8G8B8_UNORM',LZ(160),False)
if __name__=='__main__':
    with cf.ThreadPoolExecutor(3) as e: list(e.map(go,sys.argv[1:]))

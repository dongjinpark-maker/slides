# 재질 배열 → KTX2. 결과: assets/tex/{city_a,city_n,prop_a,prop_n,signs}.ktx2
import os, sys, json, subprocess, numpy as np, concurrent.futures as cf
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from geo import MATS
H=os.path.abspath(os.path.dirname(__file__)+'/..'); K=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit')); W=H+'/work/tex'; O=H+'/assets/tex'; os.makedirs(W,exist_ok=True); os.makedirs(O,exist_ok=True)
KT=K+'/KTX-Software-4.4.2-Linux-x86_64'; ENV=dict(os.environ,LD_LIBRARY_PATH=KT+'/lib')
lin=lambda a:np.where(a<.04045,a/12.92,((a+.055)/1.055)**2.4); srgb=lambda a:np.where(a<.0031308,a*12.92,1.055*np.clip(a,0,None)**(1/2.4)-.055)
def load(p,s,ch=3):
    im=Image.open(p); im=im.convert('RGB' if ch==3 else 'L')
    if im.size!=(s,s): im=im.resize((s,s),Image.LANCZOS)
    return np.asarray(im).astype('f4')/255
def save(p,a): Image.fromarray((np.clip(a,0,1)*255+.5).astype('uint8')).save(p)
def city(i):
    name,tex,_,paint=MATS[i]; d=K+'/src/ph/tex/'+tex+'/'; s=1024; a=lin(load(d+'diff.jpg',s)); n=load(d+'nor.jpg',s); r=load(d+'rough.jpg',s,1); ao=load(d+'ao.jpg',s,1) if os.path.exists(d+'ao.jpg') else np.ones((s,s),'f4')
    if paint: l=a@np.array([.2126,.7152,.0722]); a=np.repeat((l/l.mean()*.5)[...,None],3,2)
    save(f'{W}/ca{i:02d}.png',srgb(a*(.45+.55*ao)[...,None])); save(f'{W}/cn{i:02d}.png',np.dstack([n[...,0],n[...,1],r]))
def prop(i,l):
    s=512; g=lambda k:l.get(k) if l.get(k) and os.path.exists(l[k]) else None
    a=lin(load(g('diff'),s)) if g('diff') else np.ones((s,s,3))*np.array(l['base']); arm=load(g('arm'),s) if g('arm') else None; r=arm[...,1] if arm is not None else (load(g('rough'),s,1) if g('rough') else np.full((s,s),.5)); ao=arm[...,0] if arm is not None else np.ones((s,s)); n=load(g('nor'),s) if g('nor') else np.ones((s,s,3))*.5
    al=np.ones((s,s))
    if g('diff') and l.get('alpha'):
        im=Image.open(g('diff'))
        if im.mode=='RGBA': al=np.asarray(im.resize((s,s)).getchannel('A'))/255
    save(f'{W}/pa{i:02d}.png',srgb(a*(.4+.6*ao)[...,None])); save(f'{W}/pn{i:02d}.png',np.dstack([n[...,0],n[...,1],r]))
def ktx(out,files,fmt,enc): 
    c=[KT+'/bin/ktx','create','--format',fmt,'--assign-tf','srgb' if 'SRGB' in fmt else 'linear','--generate-mipmap']+(['--layers',str(len(files))] if len(files)>1 else [])+enc+files+[out]; r=subprocess.run(c,env=ENV,capture_output=True,text=True); print(os.path.basename(out),os.path.getsize(out)//1024 if os.path.exists(out) else 0,'KB',(r.stderr or r.stdout).strip()[:300])
if __name__=='__main__':
    L=json.load(open(H+'/work/props.json'))['layers']; what=sys.argv[1:] or ['city','prop','sign']
    LZ=lambda q:['--encode','basis-lz','--clevel','2','--qlevel',str(q)]; UA=lambda l:['--encode','uastc','--uastc-quality','1','--uastc-rdo','--uastc-rdo-l',str(l),'--zstd','18']
    with cf.ThreadPoolExecutor(6) as e:
        if 'city' in what: list(e.map(city,range(len(MATS))))
        if 'prop' in what: list(e.map(lambda t:prop(*t),enumerate(L)))
    J=[]
    if 'city' in what: J+=[(O+'/city_a.ktx2',[f'{W}/ca{i:02d}.png' for i in range(len(MATS))],'R8G8B8_SRGB',LZ(170)),(O+'/city_n.ktx2',[f'{W}/cn{i:02d}.png' for i in range(len(MATS))],'R8G8B8_UNORM',LZ(230))]
    if 'prop' in what: J+=[(O+'/prop_a.ktx2',[f'{W}/pa{i:02d}.png' for i in range(len(L))],'R8G8B8_SRGB',LZ(150)),(O+'/prop_n.ktx2',[f'{W}/pn{i:02d}.png' for i in range(len(L))],'R8G8B8_UNORM',LZ(200))]
    if 'sign' in what: J+=[(O+'/signs.ktx2',[H+'/work/signs.png'],'R8G8B8A8_SRGB',UA(1.0))]
    with cf.ThreadPoolExecutor(3) as e: list(e.map(lambda j:ktx(*j),J))

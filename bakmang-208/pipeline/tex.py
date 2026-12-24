# 하늘(노을), 땅·성벽·나무 재질 배열, 깃발 글씨, 초상, 지도 → assets/tex, assets/img
# python pipeline/tex.py sky | env | flag | img
import os, sys, json, math, subprocess, numpy as np, concurrent.futures as cf
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy import ndimage as ND
H=os.path.abspath(os.path.dirname(__file__)+'/..'); K=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit')); W=H+'/work/tex'; O=H+'/assets/tex'; os.makedirs(W,exist_ok=True)
KT=K+'/KTX-Software-4.4.2-Linux-x86_64'; ENV=dict(os.environ,LD_LIBRARY_PATH=KT+'/lib')
lin=lambda a:np.where(a<.04045,a/12.92,((a+.055)/1.055)**2.4); srgb=lambda a:np.where(a<.0031308,a*12.92,1.055*np.clip(a,0,None)**(1/2.4)-.055)
def ktx(out,files,fmt,enc): c=[KT+'/bin/ktx','create','--format',fmt,'--assign-tf','srgb' if 'SRGB' in fmt else 'linear','--generate-mipmap','--layers',str(len(files))]+enc+files+[out]; r=subprocess.run(c,env=ENV,capture_output=True,text=True); print(os.path.basename(out),os.path.getsize(out)//1024 if os.path.exists(out) else 0,'KB',(r.stderr or r.stdout).strip()[:300],flush=True)
def rgbe(f):
    b=open(f,'rb').read(); i=b.index(b'\n\n')+2; j=b.index(b'\n',i); h,w=int(b[i:j].split()[1]),int(b[i:j].split()[3]); d=np.frombuffer(b,'u1',offset=j+1); o=np.zeros((h,w,4),'u1'); p=0
    for y in range(h):
        p+=4
        for c in range(4):
            x=0
            while x<w:
                n=int(d[p]); p+=1
                if n>128: o[y,x:x+n-128,c]=d[p]; p+=1; x+=n-128
                else: o[y,x:x+n,c]=d[p:p+n]; p+=n; x+=n
    e=o[...,3].astype(int); return (o[...,:3]*np.ldexp(1.,e-136)[...,None]).astype('f4')
SUNX=.6685; SMAX=12.
def sky():
    a=rgbe(K+'/src/ph2/sky.hdr'); h,w=a.shape[:2]; up=a[:h//2].copy(); hh=h//2; xs=np.arange(w)/w
    for x0,x1,y1 in((352,382,415),(1494,1510,410)):          # 가로등 두 개를 지운다
        l,r=int(x0/1600*w),int(x1/1600*w); y0=int((255 if x0<1000 else 340)/800*h); t=np.linspace(0,1,r-l)[None,:,None]; up[y0:,l:r]=up[y0:,l-1:l]*(1-t)+up[y0:,r:r+1]*t
    hor=np.interp(xs,[0,.09,.25,.30,.37,.40,.44,.47,.50,.84,.90,.94,1],[18,18,18,14.5,13.5,13,6,2.5,1.1,1.1,6,13,18]); hor=ND.gaussian_filter1d(hor,w*.008,mode='wrap'); e=90*(1-(np.arange(hh)+.5)/hh)[:,None]; es=hor[None]+e*(90-hor[None])/90; ys=(1-es/90)*hh-.5; out=np.stack([ND.map_coordinates(up[...,c],[ys,np.broadcast_to(np.arange(w)[None],ys.shape)],order=1,mode='nearest') for c in range(3)],-1)
    # 색: 위로 갈수록 어두운 보라, 해 쪽은 주황, 반대쪽 낮은 하늘은 자홍
    l=out@np.array([.2126,.7152,.0722]); L=ND.gaussian_filter(l,(12,12),mode=('nearest','wrap'))[...,None]; out=out*(.55+.45*np.clip(L/1.1,0,1.6)); l=(out@np.array([.2126,.7152,.0722]))[...,None]; out=np.clip(l+(out-l)*1.95,0.0,None)
    az=(xs-SUNX+.5)%1-.5; near=np.exp(-(az/.17)**2)[None,:,None]; el=np.clip(e/90,0,1)[...,None]
    zen=np.array([.17,.15,.40]); mid=np.array([.72,.34,.72]); low=np.array([1.12,.44,.52]); s1=np.clip(el/.10,0,1); s2=np.clip((el-.10)/.45,0,1); s1=s1*s1*(3-2*s1); s2=s2*s2*(3-2*s2); g=(low*(1-s1)+mid*s1)*(1-s2)+zen*s2; warm=np.array([1.15,.62,.36])*(1-np.clip(el/.30,0,1))+g*np.clip(el/.30,0,1); g=g*(1-near)+warm*near; out*=g
    out=np.roll(out*.80,int(round((215/360-SUNX)*w)),1); lum=out.max(-1); print('하늘 밝기',np.percentile(lum,[1,25,50,75,95,99.5]).round(2)); np.save(W+'/sky.npy',out[::4,::4])
    im=np.clip(out/SMAX,0,1)**(1/2.4)*255+np.random.default_rng(1).uniform(-.5,.5,out.shape); im=Image.fromarray(np.clip(im,0,255).round().astype('u1')); im.save(O+'/sky.jpg',quality=88,subsampling=0); print('sky.jpg',im.size,os.path.getsize(O+'/sky.jpg')//1024,'KB')
    # 둘레 빛(구면 조화 2차): 위 절반은 하늘, 아래 절반은 땅이 되비친 빛. 해가 왼쪽 앞에 오게 돌린 좌표에서 계산
    s=ND.zoom(ND.uniform_filter(out,(16,16,0)),(64/hh,256/w,1),order=1); th=(np.arange(128)+.5)/128*math.pi; ph=(np.arange(256)+.5)/256*2*math.pi; full=np.zeros((128,256,3)); full[:64]=s; gnd=np.array([.30,.19,.13])*s[-24:].mean((0,1))*1.0+np.array([.02,.013,.01]); full[64:]=gnd; q=full@np.array([.2126,.7152,.0722]); full=q[...,None]+(full-q[...,None])*.62
    d=np.stack([np.sin(th)[:,None]*np.sin(ph)[None],np.repeat(np.cos(th)[:,None],256,1),np.sin(th)[:,None]*np.cos(ph)[None]],-1); wt=(np.sin(th)*(math.pi/128)*(2*math.pi/256))[:,None]; x,y,z=d[...,0],d[...,1],d[...,2]
    Yb=[.282095+0*x,.488603*y,.488603*z,.488603*x,1.092548*x*y,1.092548*y*z,.315392*(3*z*z-1),1.092548*x*z,.546274*(x*x-y*y)]; A=[math.pi]+[2.094395]*3+[.785398]*5
    sh=[((full*(b*wt)[...,None]).sum((0,1))*k/math.pi).round(5).tolist() for b,k in zip(Yb,A)]; json.dump(dict(sh=sh,sunu=round(215/360,4),smax=SMAX,hz=s[-6:].mean(0)[::8].round(3).tolist()),open(H+'/src/data/sky.json','w')); t=out/(1+out*.35); Image.fromarray((np.clip(srgb(t),0,1)*255).astype('u1')).resize((1600,400)).save(W+'/skyv.jpg')
TER=['withered_grass','brown_mud_dry','dry_mud_field_001','muddy_tracks']
def src(t):
    for d in('ph2','ph'):
        p=f'{K}/src/{d}/tex/{t}/'
        if os.path.exists(p+'diff.jpg'): return p
    raise SystemExit('없음 '+t)
def layer(j):
    i,t,paint,gain=j; s=1024; d=src(t); g=lambda f,m='RGB':np.asarray(Image.open(d+f).convert(m).resize((s,s),Image.LANCZOS)).astype('f4')/255; a=lin(g('diff.jpg')); n=g('nor.jpg'); r=g('rough.jpg','L') if os.path.exists(d+'rough.jpg') else np.full((s,s),.7); ao=g('ao.jpg','L') if os.path.exists(d+'ao.jpg') else np.ones((s,s)); l=a@np.array([.2126,.7152,.0722]); 
    a=np.repeat((l/l.mean()*.5)[...,None],3,2) if paint else a*gain/np.median(l); Image.fromarray((np.clip(srgb(a*(.4+.6*ao)[...,None]),0,1)*255+.5).astype('u1')).save(f'{W}/ea{i:02d}.png'); Image.fromarray((np.clip(np.dstack([n[...,0],n[...,1],r]),0,1)*255+.5).astype('u1')).save(f'{W}/en{i:02d}.png')
def env():
    s=open(H+'/pipeline/env.py').read(); a=s.index('geo.MATS=['); ns={}; exec('MATS='+s[a+9:s.index('\n',a)],ns); M=ns['MATS']; G=dict(rammed=.30,block=.28,slate=.16,gate=.17,bark=.22,plank=.16,log=.2,metal=.30); J=[(i,m[1],m[3],G.get(m[0],.3)) for i,m in enumerate(M)]+[(len(M)+i,t,0,g) for i,(t,g) in enumerate(zip(TER,(.20,.155,.20,.13)))]
    with cf.ThreadPoolExecutor(8) as e: list(e.map(layer,J))
    n=len(J); LZ=lambda q:['--encode','basis-lz','--clevel','1','--qlevel',str(q)]
    with cf.ThreadPoolExecutor(2) as e: list(e.map(lambda j:ktx(*j),[(O+'/env_a.ktx2',[f'{W}/ea{i:02d}.png' for i in range(n)],'R8G8B8_SRGB',LZ(170)),(O+'/env_n.ktx2',[f'{W}/en{i:02d}.png' for i in range(n)],'R8G8B8_UNORM',LZ(190))]))
def flag():                                                # 깃발 글씨 8칸(4x2): R 글씨, G 천 얼룩
    F=K+'/src/fonts2/YujiBoku-Regular.ttf'; C=256; im=Image.new('L',(C*4,C*2),0); d=ImageDraw.Draw(im); T=['漢','劉','曹','趙','張','關','許','夏侯']
    for i,t in enumerate(T):
        x,y=(i%4)*C,(i//4)*C
        if len(t)==1: f=ImageFont.truetype(F,214); b=d.textbbox((0,0),t,font=f); d.text((x+C/2-(b[0]+b[2])/2,y+C/2-(b[1]+b[3])/2),t,font=f,fill=255)
        else:
            f=ImageFont.truetype(F,122)
            for k,c in enumerate(t): b=d.textbbox((0,0),c,font=f); d.text((x+C/2-(b[0]+b[2])/2,y+C*(.27+.46*k)-(b[1]+b[3])/2),c,font=f,fill=255)
    a=np.asarray(im).astype('f4')/255; r=np.random.default_rng(3); n=ND.gaussian_filter(r.normal(size=a.shape),(1,5)); n/=n.std(); a=np.clip(a*(1-.55*np.clip(n-1.0,0,1)),0,1); g=ND.gaussian_filter(r.normal(size=a.shape),(28,28)); g=np.clip(.5+g/g.std()*.18,0,1); Image.fromarray((np.dstack([a,g,a*0])*255).astype('u1')).save(O+'/flags.png',optimize=True); print('flags',os.path.getsize(O+'/flags.png')//1024,'KB')
def img():
    I=H+'/work/img/'; A=H+'/assets/img/'
    for f,n in(('p1',('liu','cao','zhao','liao')),('p2',('xiahou','guan','xuchu','fei'))):
        im=Image.open(I+f+'.png').convert('RGB'); w,h=im.size
        for k,x in enumerate(n): c=im.crop(((k%2)*w//2+4,(k//2)*h//2+4,(k%2+1)*w//2-4,(k//2+1)*h//2-4)).resize((512,512),Image.LANCZOS); c.save(A+x+'.jpg',quality=86)
    Image.open(I+'map.png').convert('RGB').save(A+'map.jpg',quality=86); print('img',sum(os.path.getsize(A+f) for f in os.listdir(A))//1024,'KB')
if __name__=='__main__': [dict(sky=sky,env=env,flag=flag,img=img)[k]() for k in sys.argv[1:]]

# 재질을 모두 식으로 만든다: 바닥 16종(work/tx/g*.png), 외벽·건물 24종(work/tx/f*.png). a=색+높이 또는 유리, n=법선xy+거칠기+그늘
import numpy as np, math, os, sys
from PIL import Image
from scipy import ndimage as ND
from concurrent.futures import ProcessPoolExecutor
H=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/..'); T=H+'/work/tx'; os.makedirs(T,exist_ok=True); S=1024
y,x=np.mgrid[0:S,0:S]/S
_fx=np.fft.fftfreq(S)[None]*S; _fy=np.fft.fftfreq(S)[:,None]*S; _k=np.hypot(_fx,_fy)
def noise(seed,lo,hi=1e9,p=1.6,ax=1.,ay=1.):                     # 이어지는 잡음. lo..hi = 타일당 파동 수, 평균 0 표준편차 1
    r=np.random.default_rng(seed); k=np.hypot(_fx/ax,_fy/ay); a=np.where((k>=lo)&(k<=hi),1/np.maximum(k,1)**p,0); f=np.fft.ifft2(np.fft.fft2(r.normal(size=(S,S)))*a).real; return (f-f.mean())/f.std()
def cells(seed,n,jit=.8,asp=1.):                                 # 이어지는 조각 무늬: 번호, 경계까지 거리(칸 단위)
    r=np.random.default_rng(seed); nx,ny=n,int(n*asp); P=[((i+.5+jit*(r.random()-.5))/nx,(j+.5+jit*(r.random()-.5))/ny) for j in range(ny) for i in range(nx)]; P=np.array(P); from scipy.spatial import cKDTree
    Q=np.concatenate([P+[a,b] for a in(-1,0,1) for b in(-1,0,1)]); I=np.tile(np.arange(len(P)),9); d,i=cKDTree(Q).query(np.stack([x.ravel(),y.ravel()],1),k=3); a,b=Q[i[:,0]],Q[i[:,1]]; e=np.abs(((a+b)/2-np.stack([x.ravel(),y.ravel()],1))*((b-a)/np.linalg.norm(b-a,axis=1,keepdims=True))).sum(1) if 0 else np.einsum('ij,ij->i',((a+b)/2-np.stack([x.ravel(),y.ravel()],1)),(b-a)/np.maximum(np.linalg.norm(b-a,axis=1,keepdims=True),1e-9)); a2,c=Q[i[:,0]],Q[i[:,2]]; e2=np.einsum('ij,ij->i',((a2+c)/2-np.stack([x.ravel(),y.ravel()],1)),(c-a2)/np.maximum(np.linalg.norm(c-a2,axis=1,keepdims=True),1e-9)); return I[i[:,0]].reshape(S,S),np.minimum(e,e2).reshape(S,S)*n
def rnd(seed,idx): r=np.random.default_rng(seed).random(4096); return r[idx%4096]
def ss(a,b,v): t=np.clip((v-a)/(b-a),0,1); return t*t*(3-2*t)
def C(h): return np.array([int(h[i:i+2],16) for i in(0,2,4)])/255.
def mix(a,b,t): t=np.asarray(t); t=t[...,None] if t.ndim==2 else t; return a*(1-t)+b*t
def out(n,col,h,rough,k=1.,ao=1.,alpha=None,scale=2.):            # h 높이(m), scale 타일 크기(m)
    px=scale/S if np.isscalar(scale) else None; sx,sy=(scale,scale) if np.isscalar(scale) else scale; hx=(np.roll(h,-1,1)-np.roll(h,1,1))/(2*sx/S)*k; hy=(np.roll(h,1,0)-np.roll(h,-1,0))/(2*sy/S)*k; nz=1/np.sqrt(1+hx*hx+hy*hy); rg=np.dstack([-hx*nz,-hy*nz])*.5+.5
    if alpha is None: q=ND.gaussian_filter(h,1.,mode='wrap'); alpha=(q-q.min())/max(np.ptp(q),1e-6)
    a=np.dstack([np.clip(col,0,1),np.clip(alpha,0,1)]); b=np.dstack([rg,np.clip(rough,0,1)*np.ones((S,S)),np.clip(ao,0,1)*np.ones((S,S))])
    Image.fromarray((a*255+.5).astype('u1')).save(f'{T}/{n}_a.png'); Image.fromarray((np.clip(b,0,1)*255+.5).astype('u1')).save(f'{T}/{n}_n.png'); return n
def bricks(nx,ny,off=.5,gap=.03,seed=1,asp=None):                  # 줄마다 어긋난 벽돌 무늬: 번호, 틈까지 거리(m 비례)
    v=y*ny; j=np.floor(v).astype(int); u=x*nx+off*(j%2); i=np.floor(u).astype(int); fu,fv=u-i,v-j; idx=(i%nx)+j*nx+seed*131; asp=asp or ny/nx; d=np.minimum(np.minimum(fu,1-fu)*asp,np.minimum(fv,1-fv)); return idx,d,fu,fv
# ---------- 바닥 ----------
def g00():   # 잔디
    b=noise(1,90,420,.6); c=noise(2,2,14,1.4); d=noise(3,20,90,1.); st=noise(4,120,500,.3,ax=.5,ay=1.6); col=mix(C('5f9632'),C('86b848'),ss(-1.6,1.6,b*.7+c*.45+d*.4)); col=mix(col,C('b5c263'),ss(1.3,2.6,st+.3*c)*.45); col=mix(col,C('39651f'),ss(1.,2.4,-b-.2*d)*.6); return out('g00',col,(b*.5+st*.4)*.006,.93,.8,1-.35*ss(.3,2,-b))
def g01():   # 화단 바닥(나무껍질 조각과 흙)
    i,e=cells(11,34,.95); r=rnd(1,i); n=noise(12,30,300,.8); col=mix(C('6b4a33'),C('9a7350'),r); col=mix(col,C('4b3424'),1-ss(.0,.16,e)); col*= (1+.12*n)[...,None]; return out('g01',col,ss(0,.22,e)*.012*(.4+r)+n*.0015,.95,1.,.55+.45*ss(0,.2,e))
def g02():   # 회색 화강 블록 20x10
    i,d,_,_=bricks(10,20,.5); r=rnd(2,i); r2=rnd(3,i); f=noise(21,120,500,.2); s=noise(22,3,30,1.2); j=ss(.02,.07,d); col=mix(C('a9adb0'),C('c9ccce'),r); col=mix(col,C('8f959b'),(r2>.82)*.8); col=col*(1+.07*f+.03*s)[...,None]; col=mix(C('8b8a83'),col,j); return out('g02',col,ss(.0,.10,d)*.004+f*.00025+(r-.5)*.0012,.78+.1*r,1.,.7+.3*j)
def g03():   # 따뜻한 베이지 블록(광장)
    i,d,_,_=bricks(8,16,.5); r=rnd(4,i); r2=rnd(5,i); f=noise(31,120,500,.2); s=noise(32,3,30,1.2); j=ss(.02,.07,d); col=mix(C('d9c8a6'),C('eadfc6'),r); col=mix(col,C('cbb287'),(r2>.75)*.7); col=mix(col,C('d5d2ca'),(r2<.16)*.8); col=col*(1+.06*f+.03*s)[...,None]; col=mix(C('a89a80'),col,j); return out('g03',col,ss(.0,.10,d)*.004+f*.00025+(r-.5)*.0012,.8,1.,.7+.3*j)
def g04():   # 판석(넓은 돌 조각과 밝은 줄눈), 4m
    i,e=cells(41,7,.75); r=rnd(6,i); r2=rnd(7,i); f=noise(42,60,420,.6); s=noise(43,3,40,1.3); w=e+.012*noise(44,12,70,1.1); j=ss(.055,.095,w); col=mix(C('8e9a9a'),C('b4bdb9'),r); col=mix(col,C('9fa79a'),(r2>.7)*.6); col=col*(1+.06*f+.07*s)[...,None]; col=mix(C('d8d3c6')*(1+.05*f)[...,None],col,j); return out('g04',col,ss(.05,.13,w)*.008+j*(s*.0012+f*.0004),.72+.12*r,1.,.8+.2*j,scale=4.)
def g05():   # 큰 화강 판석 60x30, 밝은 회백
    i,d,_,_=bricks(4,8,.5); r=rnd(8,i); f=noise(51,150,500,.1); s=noise(52,2,20,1.2); j=ss(.006,.018,d); col=mix(C('cfd0cd'),C('e0e0dc'),r); sp=ss(1.2,2.2,noise(53,200,500,0.)); col=col*(1+.03*s)[...,None]; col=mix(col,C('8e9092'),sp*.5); col=mix(col,C('ffffff'),ss(1.6,2.6,f)*.4); col=mix(C('8f8f8a'),col,j); return out('g05',col,j*.0035+f*.00012,.68,1.,.8+.2*j,scale=2.4)
def g06():   # 아스팔트
    f=noise(61,160,512,-.1); s=noise(62,2,16,1.3); col=C('5b5d60')*np.ones((S,S,3)); col=mix(col,C('8b8d8f'),ss(.9,2.2,f)*.7); col=mix(col,C('3c3e41'),ss(.8,2.2,-f)*.6); col*=(1+.05*s)[...,None]; return out('g06',col,f*.0009,.92,1.,1-.25*ss(.5,2,-f))
def g07():   # 보도블록(공공 보도) 30x30 회색과 연회색
    n=8; u,v=x*n,y*n; i=np.floor(u).astype(int)+np.floor(v).astype(int)*n; fu,fv=u%1,v%1; d=np.minimum(np.minimum(fu,1-fu),np.minimum(fv,1-fv)); r=rnd(9,i); f=noise(71,120,500,.2); j=ss(.012,.035,d); col=mix(C('b9b7b0'),C('d2cfc6'),r); col*=(1+.07*f+.03*noise(72,2,20,1.2))[...,None]; col=mix(C('85837c'),col,j); return out('g07',col,j*.003+f*.0003,.85,1.,.75+.25*j,scale=2.4)
def g08():   # 나무 데크, 판 12.5cm
    n=16; v=y*n; j=np.floor(v).astype(int); fv=v-j; r=rnd(10,j); u=(x+rnd(11,j))%1; e=np.minimum(np.abs(u-.5),9)*n*1.; d=np.minimum(np.minimum(fv,1-fv),np.abs(u-.5)*16); gr=noise(81,2,500,.75,ax=.12,ay=3.); gr=np.take_along_axis(gr,((np.arange(S)[None]+(r*S).astype(int)))%S,1); g=ss(.03,.08,d); col=mix(C('b98a5c'),C('d3a878'),r); col=mix(col,C('8e6238'),ss(.2,2.2,gr)*.45); col=mix(C('3a2a1c'),col,g); return out('g08',col,ss(.02,.12,d)*.006+gr*.0003,.72,1.,.55+.45*g)
def g09():   # 놀이터 고무칩(색은 꼭짓점 색으로)
    f=noise(91,110,420,-.2); i,e=cells(92,120,.9) if 0 else (None,None); s=noise(93,2,12,1.2); col=.80*np.ones((S,S,3))*(1+.10*f+.02*s)[...,None]; return out('g09',col,f*.0009,.9,1.,1-.2*ss(.6,2,-f))
def g10():   # 운동장 모래
    f=noise(101,140,512,-.1); s=noise(102,1,24,1.5); col=mix(C('dcc39a'),C('ecd9b6'),ss(-1.8,1.8,s)); col*=(1+.05*f)[...,None]; return out('g10',col,f*.0007+s*.003,.95,1.,1.)
def g11():   # 자갈(연못 바닥, 개울)
    i,e=cells(111,26,.9); r=rnd(12,i); r2=rnd(13,i); f=noise(112,60,400,.6); h=np.sqrt(np.clip(e/.42,0,1)); pal=np.array([C('b9ab93'),C('8d8a83'),C('d9d0bf'),C('a08a6d'),C('74777a'),C('c9b79a'),C('e6e0d4'),C('938374')]); col=pal[(r*8).astype(int)%8]*(.86+.25*r2)[...,None]*(1+.05*f)[...,None]; col=mix(C('4f463a'),col,ss(.02,.14,e)); return out('g11',col,h*.028*(.5+r2*.6)+f*.0004,.7,1.,.35+.65*ss(0,.3,e))
def g12():   # 숲 바닥
    n=noise(121,4,60,1.); i,e=cells(122,46,.95); r=rnd(14,i); f=noise(123,100,500,.3); col=mix(C('7a6440'),C('a58a5c'),r); col=mix(col,C('6d8a3c'),ss(-.1,1.1,n)*.8); col=mix(col,C('453722'),(1-ss(0,.14,e))*.7); col*=(1+.1*f)[...,None]; return out('g12',col,ss(0,.2,e)*.012*r+n*.004,.95,1.,.6+.4*ss(0,.2,e))
def g13():   # 인조잔디
    b=noise(131,140,512,.1); st=(np.sin(x*2*np.pi*64)*.5+.5); col=mix(C('3f9a35'),C('63bd45'),ss(-1.8,1.8,b)); col*=(.93+.1*st)[...,None]; return out('g13',col,b*.004,.85,.8,1-.25*ss(.4,2,-b))
def g14():   # 검은 물갈기 석재
    i,d,_,_=bricks(3,6,.5); r=rnd(15,i); f=noise(141,150,512,0.); j=ss(.004,.012,d); col=mix(C('2c2e31'),C('3a3c40'),r); col=mix(col,C('6d7075'),ss(1.7,2.8,f)*.7); col=mix(C('1b1c1e'),col,j); return out('g14',col,j*.002,.22+.05*r,1.,.85+.15*j,scale=2.4)
def g15():   # 낮은 지피식물(맥문동·송악 느낌의 짙은 풀잎)
    b=noise(151,40,220,.5); c=noise(152,3,20,1.3); st=noise(153,90,400,.2,ax=.6,ay=1.4); col=mix(C('3f7326'),C('6ea23c'),ss(-1.6,1.6,b*.8+st*.5+c*.3)); col=mix(col,C('a3c45c'),ss(1.2,2.4,st+.4*b)*.5); col=mix(col,C('24441a'),ss(.5,2,-b)*.8); return out('g15',col,(b*.6+st*.4)*.016,.9,.8,1-.6*ss(.1,1.9,-b))
# ---------- 외벽: 그림판에 네모를 그려 색·깊이·유리를 만든다 ----------
class F:
    def __init__(s,W,Hh,base,seed=0): s.W,s.H=W,Hh; s.c=np.ones((S,S,3))*C(base); s.z=np.zeros((S,S)); s.g=np.zeros((S,S)); s.r=np.full((S,S),.62); s.t=np.zeros((S,S,2)); s.rng=np.random.default_rng(seed)
    def sl(s,x0,y0,x1,y1): a,b=int(round((s.H-y1)/s.H*S)),int(round((s.H-y0)/s.H*S)); c,d=int(round(x0/s.W*S)),int(round(x1/s.W*S)); return slice(max(a,0),min(max(b,a+1),S)),slice(max(c,0),min(max(d,c+1),S))
    def rect(s,x0,y0,x1,y1,col=None,z=None,r=None):
        q=s.sl(x0,y0,x1,y1)
        if col is not None: s.c[q]=C(col) if isinstance(col,str) else col
        if z is not None: s.z[q]=z
        if r is not None: s.r[q]=r
        s.g[q]=0
    def glass(s,x0,y0,x1,y1,tint='5f8f98',z=-.12,cur=None):
        q=s.sl(x0,y0,x1,y1); hh,ww=s.g[q].shape; v=np.linspace(1,0,hh)[:,None]; r=s.rng.random(); k=cur if cur is not None else r
        c=C(tint)*(.55+.18*v[...,None])*np.ones((hh,ww,3))                                  # 안쪽은 어둡고 위로 갈수록 천장이 밝다
        if k<.42:                                                                         # 커튼
            w=int(ww*(.18+.3*s.rng.random())) if k<.3 else ww; cu=C('eee9de')*(.80+.10*np.sin(np.arange(ww)*2*np.pi/max(6,.11/s.W*S))[None,:,None]); m=np.zeros((hh,ww,1)); 
            if k<.15: m[:,:w]=1
            elif k<.3: m[:,-w:]=1
            else: m[:int(hh*(.35+.5*s.rng.random()))]=1
            c=c*(1-m*.62)+cu*m*.62
        s.c[q]=c; s.z[q]=z; s.g[q]=1; s.r[q]=.05; s.t[q]=s.rng.normal(size=2)*.006
    def win(s,x0,y0,x1,y1,n=2,fr='f2f3f2',tint='5f8f98',rec=.12,mid=None,cur=None):
        s.rect(x0-.05,y0-.05,x1+.05,y1+.05,fr,-.02,.45); w=(x1-x0)/n
        for i in range(n): a=x0+i*w; s.rect(a,y0,a+w,y1,fr,-.05,.4); s.glass(a+.045,y0+.05,a+w-.045,y1-.05,tint,-rec,cur)
        if mid: s.rect(x0,y0+mid-.025,x1,y0+mid+.025,fr,-.05,.4)
        s.rect(x0-.06,y0-.10,x1+.06,y0-.05,'c9cbcc',.03,.5)
    def lines(s,step,col='8d9194',w=.018,z=-.012,vert=None):
        for v in np.arange(0,s.H,step): q=s.sl(0,v,s.W,v+w); m=s.g[q]<.5; m&=s.z[q]>-.01; s.c[q][m]=s.c[q][m]*.72; s.z[q]=np.where(m,z,s.z[q])
        if vert:
            for v in np.arange(0,s.W,vert): q=s.sl(v,0,v+w,s.H); m=s.g[q]<.5; m&=s.z[q]>-.01; s.c[q][m]=s.c[q][m]*.78; s.z[q]=np.where(m,z,s.z[q])
    def save(s,n,grain=.018,dirt=.02):
        f=noise(hash(n)%999,120,500,.3); d=noise(hash(n)%777+7,1,10,1.3,ax=1.6,ay=.6); w=1-s.g; c=s.c*(1+(grain*f+dirt*d)*w)[...,None]
        # 창틀 안쪽 그늘: 깊이 차로 만든다
        up=ND.maximum_filter1d(s.z,int(.22/s.H*S),axis=0,origin=int(.22/s.H*S)//2-1,mode='wrap'); sh=np.clip((up-s.z)/.14,0,1); sh=ND.uniform_filter1d(sh,int(.10/s.H*S)+1,axis=0,mode='wrap'); b=ND.gaussian_filter(s.z,(.10/s.H*S,.10/s.W*S),mode='wrap'); ao=np.clip(1-np.clip(b-s.z,0,.2)*3.2-.30*sh,.3,1); c=c*(1-.35*(1-ao))[...,None]
        z=ND.gaussian_filter(s.z,.7,mode='wrap'); hx=(np.roll(z,-1,1)-np.roll(z,1,1))/(2*s.W/S); hy=(np.roll(z,1,0)-np.roll(z,-1,0))/(2*s.H/S); k=np.clip(1/np.maximum(np.hypot(hx,hy),1e-6),0,1.); hx*=np.minimum(1,k); hy*=np.minimum(1,k); hx=np.where(s.g>.5,s.t[...,0],hx); hy=np.where(s.g>.5,s.t[...,1],hy); nz=1/np.sqrt(1+hx*hx+hy*hy)
        a=np.dstack([np.clip(c,0,1),1-s.g]); m=np.dstack([-hx*nz*.5+.5,-hy*nz*.5+.5,np.clip(s.r,0,1),ao]); Image.fromarray((a*255+.5).astype('u1')).save(f'{T}/{n}_a.png'); Image.fromarray((np.clip(m,0,1)*255+.5).astype('u1')).save(f'{T}/{n}_n.png'); return n
FHT=2.9
ST={'A':dict(w='f1f2f1',g='b4bbc0',d='7d8890',a='dfe3e4',t='5d93a3',fr='f8f9f8'),'B':dict(w='eceeef',g='98a2ab',d='66727d',a='cdd3d7',t='5a90a8',fr='f8f9f8'),'C':dict(w='f6f2e8',g='c4c7c2',d='8e9893',a='ebe5d6',t='55a39c',fr='fbfaf6')}
ZC=dict(LightGray=('f3f2ee','c9cdce'),MediumGray=('eceeef','a3abb2'),DarkGray=('e3e6e8','767f88'),Teal=('eaf1f1','4f8792'),Navy=('eceef4','6a71a0'),Red=('f3ece8','9c5a52'),Purple=('f1ecf3','94699a'))
def front(k,n):   # 남쪽 면: 한 세대 15m x 4층
    s=ST[k]; f=F(15.,FHT*4,s['w'],ord(k)+1)
    for j in range(4):
        b=j*FHT; f.rect(0,b,15,b+.42,s['w'],.05); alt=(j+ord(k))%2; B=[(0,4.5,'L'),(4.5,8.1,'B'),(8.1,11.7,'B'),(11.7,15,'S')]
        for x0,x1,t in B:
            pc={'L':s['a'],'B':s['g'] if alt else s['a'],'S':s['d']}[t]; f.rect(x0+.14,b+.42,x1-.14,b+FHT,pc,-.02,.6); f.rect(x0-.0,b,x0+.14,b+FHT,s['w'],.05); f.rect(x1-.14,b,x1,b+FHT,s['w'],.05)
            if t=='L': f.win(x0+.34,b+.50,x1-.34,b+2.72,4,s['fr'],s['t'],.14,mid=.55)
            elif t=='B': f.win(x0+.62,b+.95,x1-.62,b+2.62,2,s['fr'],s['t'],.14)
            else:
                f.win(x0+.35,b+.95,x0+1.75,b+2.62,2,s['fr'],s['t'],.14); q=(x1-1.25,b+.75,x1-.30,b+2.55); f.rect(*q,s['w'],-.01)
                for v in np.arange(q[1]+.06,q[3]-.05,.09): f.rect(q[0]+.05,v,q[2]-.05,v+.045,'b7bcbe',-.05,.5)
    return f.save(n)
def back(k,n):   # 북쪽 면: 작은 창
    s=ST[k]; f=F(15.,FHT*4,s['w'],ord(k)+2)
    for j in range(4):
        b=j*FHT; f.rect(0,b,15,b+FHT,s['a'] if j%2 else s['w'],0); f.rect(0,b,15,b+.36,s['w'],.05); f.rect(4.2,b+.36,7.4,b+FHT,s['g'],-.03)
        f.win(.7,b+1.0,2.5,b+2.5,2,s['fr'],s['t'],.12); f.win(4.7,b+.95,6.9,b+2.55,2,s['fr'],s['t'],.12); f.win(8.3,b+1.35,9.3,b+2.45,1,s['fr'],s['t'],.12); f.win(10.2,b+1.0,11.9,b+2.5,2,s['fr'],s['t'],.12); f.win(13.0,b+1.35,14.0,b+2.45,1,s['fr'],s['t'],.12)
    f.lines(1.45); return f.save(n)
def end(z,n):    # 끝벽: 색 구역의 색을 층마다 가로띠로. 10m x 4층
    w,c=ZC[z]; f=F(10.,FHT*4,w,sum(map(ord,z)))
    for j in range(4):
        b=j*FHT; f.rect(0,b+.62,10,b+FHT,c,-.03); f.rect(0,b+1.72,10,b+1.80,C(c)*.82,-.035); f.win(1.4,b+1.1,2.4,b+2.4,1,'f6f7f6','5d93a3',.12); f.win(7.4,b+1.1,8.7,b+2.4,2,'f6f7f6','5d93a3',.12)
    f.lines(.725); return f.save(n)
def tower(k,n):  # 타워동: 세로로 묶인 창. 12m x 4층
    s=ST[k]; f=F(12.,FHT*4,s['w'],ord(k)+4)
    for j in range(4):
        b=j*FHT; f.rect(0,b,12,b+FHT,s['w'],.03)
        for x0,x1,nn,c in((.5,4.3,4,s['d']),(5.0,7.2,2,s['g']),(8.0,11.5,3,s['a'])): f.rect(x0,b,x1,b+FHT,c,-.05); f.win(x0+.15,b+.62,x1-.15,b+2.62,nn,s['fr'],s['t'],.16,mid=.5)
        f.rect(0,b,12,b+.24,s['w'],.05)
    return f.save(n)
def curtain(n):  # 301~304동: 청록 유리벽. 12m x 4층
    f=F(12.,FHT*4,'c9d2d3',771)
    for j in range(4):
        b=j*FHT
        for i in range(8): f.glass(i*1.5+.04,b+.60,i*1.5+1.46,b+FHT-.04,'5fa9a8',-.05,.9 if (i*7+j*5)%4 else .2); f.glass(i*1.5+.04,b+.04,i*1.5+1.46,b+.54,'78b7b4',-.05,.9)
        for i in(0,4): f.rect(i*1.5-.0,b,i*1.5+.16,b+FHT,'e6eae9',.08,.35)
    return f.save(n)
def misc(n):
    if n==16:  # 저층부 석재 + 창, 15m x 2층
        f=F(15.,5.8,'c9c5bb',161); rg=np.random.default_rng(3)
        for j in range(10):
            for i in range(26): o=.3*(j%2); f.rect(i*.6-o,j*.58,i*.6+.6-o,j*.58+.58,C('c4c0b6')*(.90+.2*rg.random()),0,.5)
        f.lines(.58,w=.012); 
        for b in(0,2.9):
            for a,w in((1,2.6),(5,2.0),(9,2.0),(12.2,1.6)): f.win(a,b+.9,a+w,b+2.5,2,'6b7176','6fa3ad',.18)
        return f.save('f16',.05,.03)
    if n==17:  # 코어 벽(승강기실): 가로 줄눈과 좁은 창, 8m x 4층
        f=F(8.,FHT*4,'d6dadc',171)
        for j in range(4): f.win(3.55,j*FHT+.9,4.45,j*FHT+2.3,1,'f2f3f2','5f8f98',.12); f.rect(0,j*FHT,8,j*FHT+.3,'eceeee',.03)
        f.lines(.483); return f.save('f17')
    if n==18:  # 주황 벽돌과 흰 띠창(학교), 12m x 3.6m
        f=F(12.,3.6,'d9774a',181); rg=np.random.default_rng(4); nb,nr=60,54
        for j in range(nr):
            for i in range(nb+1): o=.1*(j%2); f.rect(i*.2-o,j*.0667,i*.2+.19-o,j*.0667+.058,C('dd7c4e')*(.84+.28*rg.random()),.006,.8)
        f.rect(0,0,12,.35,'f3efe8',.03); 
        for a in(.8,4.8,8.8): f.win(a,1.0,a+2.6,2.9,3,'f8f8f6','6aa0aa',.15); f.rect(a-.2,.8,a+2.8,.95,'f3efe8',.05)
        return f.save('f18',.03,.03)
    if n==19:  # 유리 커튼월(상가·체육관), 12m x 4.2m
        f=F(12.,4.2,'8a9298',191)
        for i in range(8): f.rect(i*1.5,0,i*1.5+1.5,4.2,'f0f2f2',.02,.35); f.glass(i*1.5+.05,.55,i*1.5+1.45,3.4,'6fa9b5',-.06,.9); f.glass(i*1.5+.05,3.46,i*1.5+1.45,4.14,'8fc0c8',-.06,.9); f.glass(i*1.5+.05,.05,i*1.5+1.45,.5,'7fb0ba',-.06,.9)
        return f.save('f19')
    if n==20:  # 흰 도장 벽·천장
        f=F(6.,6.,'f3f2ee',201); f.r[:]=.7; return f.save('f20',.012,.012)
    if n==21:  # 노출 콘크리트
        f=F(6.,6.,'c9c8c4',211); f.lines(1.5,vert=1.5)
        for a in np.arange(.4,6,.75):
            for b in np.arange(.4,6,.75): f.rect(a,b,a+.03,b+.03,'8a8984',-.02)
        return f.save('f21',.04,.05)
    if n==22:  # 옥상 바닥과 태양광판
        f=F(12.,12.,'c4c6c2',221); f.lines(3,vert=3)
        for a in range(6):
            for b in range(4): f.rect(a*2+.15,b*3+.3,a*2+1.95,b*3+1.9,'2f4663',.05,.25); 
            for b in range(4):
                for q in range(1,4): f.rect(a*2+.15+q*.45-.01,b*3+.3,a*2+.15+q*.45+.01,b*3+1.9,'b9c4d0',.05,.3)
        return f.save('f22',.04,.04)
    if n==23:  # 동네 주택 벽(배경)
        f=F(12.,8.7,'e6dccb',231); rg=np.random.default_rng(9)
        for j in range(3):
            b=j*2.9; f.rect(0,b,12,b+.2,'f0ece4',.03)
            for a,w in((.8,2.2),(4.2,1.6),(7.4,2.4),(10.4,1.0)): f.win(a,b+.9,a+w,b+2.3,2 if w>1.2 else 1,'efeeea','6b8f98',.12)
        return f.save('f23',.03,.05)
def run(a): return globals()[a[0]](*a[1:])
if __name__=='__main__':
    ZN=['LightGray','MediumGray','DarkGray','Teal','Navy','Red','Purple']
    J=[(f'g{i:02d}',) for i in range(16)]+[('front',k,f'f{i:02d}') for i,k in enumerate('ABC')]+[('back','A','f03'),('back','B','f04')]+[('end',z,f'f{5+i:02d}') for i,z in enumerate(ZN)]+[('tower',k,f'f{12+i:02d}') for i,k in enumerate('ABC')]+[('curtain','f15')]+[('misc',i) for i in range(16,24)]
    if len(sys.argv)>1: J=[j for j in J if '_'.join(map(str,j)) in sys.argv[1:] or j[0] in sys.argv[1:]]
    with ProcessPoolExecutor(10) as e: print(list(e.map(run,J)))
    im=Image.new('RGB',(8*300,5*300)); 
    for i,n in enumerate([f'g{i:02d}' for i in range(16)]+[f'f{i:02d}' for i in range(24)]): p=f'{T}/{n}_a.png'; os.path.exists(p) and im.paste(Image.open(p).convert('RGB').resize((298,298),Image.LANCZOS),(i%8*300,i//8*300))
    im.save(H+'/work/tx.jpg',quality=88)

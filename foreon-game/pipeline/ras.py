# 작은 정사영 래스터라이저(numba): 삼각형 → 색·투명도·법선·깊이
import numpy as np, numba as nb
from scipy import ndimage as ND
@nb.njit(cache=True,fastmath=True)
def _tri(V,N,C,UV,TX,TI,W,H,col,nrm,dep,cov,cut):
    for t in range(V.shape[0]):
        x0,y0,z0=V[t,0]; x1,y1,z1=V[t,1]; x2,y2,z2=V[t,2]; a=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0)
        if abs(a)<1e-9: continue
        ax=max(int(np.floor(min(x0,x1,x2))),0); bx=min(int(np.ceil(max(x0,x1,x2))),W-1); ay=max(int(np.floor(min(y0,y1,y2))),0); by=min(int(np.ceil(max(y0,y1,y2))),H-1); s=1. if a>0 else -1.
        for y in range(ay,by+1):
            py=y+.5
            for x in range(ax,bx+1):
                px=x+.5; w0=((x1-px)*(y2-py)-(x2-px)*(y1-py))/a; w1=((x2-px)*(y0-py)-(x0-px)*(y2-py))/a; w2=1-w0-w1
                if w0<-1e-6 or w1<-1e-6 or w2<-1e-6: continue
                z=w0*z0+w1*z1+w2*z2
                if z<=dep[y,x]: continue
                r,g,b=C[t,0]*w0+C[t,1]*w1+C[t,2]*w2; nx,ny,nz=N[t,0]*w0+N[t,1]*w1+N[t,2]*w2
                if TI[t]>=0:
                    u=UV[t,0,0]*w0+UV[t,1,0]*w1+UV[t,2,0]*w2; v=UV[t,0,1]*w0+UV[t,1,1]*w1+UV[t,2,1]*w2; h,w=TX.shape[0],TX.shape[1]; i=min(max(int(v*h),0),h-1); j=min(max(int(u*w),0),w-1)
                    if TX[i,j,3]<cut: continue
                    r*=TX[i,j,0]*2; g*=TX[i,j,1]*2; b*=TX[i,j,2]*2
                elif s*nz<0 and True: nx,ny,nz=-nx,-ny,-nz
                dep[y,x]=z; cov[y,x]=1; col[y,x,0]=r; col[y,x,1]=g; col[y,x,2]=b; nrm[y,x,0]=nx; nrm[y,x,1]=ny; nrm[y,x,2]=nz
def raster(V,N,C,W,H,ss=3,UV=None,TX=None,TI=None,cut=.4):       # V: (n,3,3) 픽셀 좌표(아래가 0), z 클수록 앞
    n=len(V); W2,H2=W*ss,H*ss; col=np.zeros((H2,W2,3),'f4'); nr=np.zeros((H2,W2,3),'f4'); d=np.full((H2,W2),-1e9,'f4'); cv=np.zeros((H2,W2),'f4'); v=V.astype('f4').copy(); v[...,:2]*=ss
    UV=np.zeros((n,3,2),'f4') if UV is None else UV.astype('f4'); TI=np.full(n,-1,'i4') if TI is None else TI.astype('i4'); TX=np.zeros((1,1,4),'f4') if TX is None else TX.astype('f4')
    _tri(v,N.astype('f4'),C.astype('f4'),UV,TX,TI,W2,H2,col,nr,d,cv,cut); 
    # 가까운 잎이 뒤 잎에 드리우는 그늘
    f=np.where(cv>0,d,np.nan); base=np.where(cv>0,d,-1e9); mx=ND.gaussian_filter(np.where(cv>0,d,d[cv>0].min() if cv.any() else 0),6*ss/3); occ=np.clip((mx-d),0,None); 
    box=lambda a:a.reshape(H,ss,W,ss,-1).mean((1,3)); a=box(cv)[...,0]; w=np.maximum(a,1e-4)[...,None]; c=box(col*cv[...,None])/w; nn=box(nr*cv[...,None])/w; o=box((occ*cv)[...,None])/w; nn/=np.maximum(np.linalg.norm(nn,axis=2,keepdims=True),1e-6)
    return c[::-1],a[::-1],nn[::-1],o[::-1,...,0]
def bleed(c,a,th=.02):                                            # 투명한 곳에 가까운 색을 채워 테두리가 검게 되지 않게
    m=a>th
    if not m.any() or m.all(): return c
    i=ND.distance_transform_edt(~m,return_distances=False,return_indices=True); return c[i[0],i[1]]

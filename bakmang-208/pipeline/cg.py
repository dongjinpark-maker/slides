# 인물용 형상: 몸 표면에 맞춘 판, 관, 치마, 무기. 좌표는 게임 기준(y 위, +z 앞, 미터)
import numpy as np, math
from mathutils.bvhtree import BVHTree
from skel import BI, BONES
GEN=['lamel','metal','cloth','leather','damask','fiber','grip','lace']; GI={n:i for i,n in enumerate(GEN)}
un=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-12)
class MB:
    def __init__(s): s.p=[];s.n=[];s.uv=[];s.bi=[];s.bw=[];s.m=[];s.t=[];s.f=[];s.i=[];s.c=0
    def add(s,p,n,uv,bi,bw,m,t,f,i): k=len(p); s.p.append(np.asarray(p,float)); s.n.append(np.asarray(n,float)); s.uv.append(np.asarray(uv,float)); s.bi.append(np.asarray(bi)); s.bw.append(np.asarray(bw,float)); s.m.append(np.broadcast_to(np.asarray(m,float),(k,4))); s.t.append(np.broadcast_to(np.asarray(t,float),(k,3))); s.f.append(np.zeros(k,int) if f is None else np.asarray(f)); s.i.append(np.asarray(i).reshape(-1)+s.c); s.c+=k
    def out(s): return {k:np.concatenate(getattr(s,k)) for k in('p','n','uv','bi','bw','m','t','f','i')}
def mat(layer,metal=0.,emis=0.,rough=.5): return (GI[layer] if isinstance(layer,str) else layer,metal,emis,rough)
def rigid(k,b): bi=np.zeros((k,4),int); bi[:,0]=BI[b] if isinstance(b,str) else b; bw=np.zeros((k,4)); bw[:,0]=1; return bi,bw
def gridmesh(mb,P,uv,bi,bw,m,t,th=0.,trim=None,close=False,flip=False,rim=(1,1,1,1)):       # P: (a,b,3) 바깥 면
    a,b=P.shape[:2]; du=np.empty_like(P); dv=np.empty_like(P); du[1:-1]=P[2:]-P[:-2]; du[0]=P[1]-P[0]; du[-1]=P[-1]-P[-2]; dv[:,1:-1]=P[:,2:]-P[:,:-2]; dv[:,0]=P[:,1]-P[:,0]; dv[:,-1]=P[:,-1]-P[:,-2]
    if close: du[0]=du[-1]=P[1]-P[-2]
    N=un(np.cross(du,dv)); 
    if flip: N=-N
    I=[]
    for i in range(a-1):
        for j in range(b-1): q=(i*b+j,(i+1)*b+j,(i+1)*b+j+1,i*b+j+1); I+= [q[0],q[1],q[2],q[0],q[2],q[3]] if not flip else [q[0],q[2],q[1],q[0],q[3],q[2]]
    F=lambda x:x.reshape(a*b,-1); mb.add(F(P),F(N),F(uv),F(bi),F(bw),m,F(t) if np.ndim(t)==3 else t,None,I)
    if th:
        tm,tt=trim or (m,t); idx=[]
        if rim[0]: idx.append([(i,0) for i in range(a)])
        if rim[1]: idx.append([(i,b-1) for i in range(a)][::-1])
        if rim[2] and not close: idx.append([(0,j) for j in range(b)][::-1])
        if rim[3] and not close: idx.append([(a-1,j) for j in range(b)])
        w=min(.012,th*1.1)
        for L in idx:
            L=np.array(L); e=P[L[:,0],L[:,1]]; n=N[L[:,0],L[:,1]]; tg=np.gradient(e,axis=0); o=un(np.cross(n,tg))*(1 if not flip else -1); o=o*np.where(np.sum(o*(e-P.reshape(-1,3).mean(0)),-1,keepdims=True)<0,-1,1); k=len(L)
            ring=np.stack([e-o*w+n*.0025,e+n*.004+o*.001,e+o*.004-n*th*.4,e-n*th],0); rn=np.stack([un(n-o*.3),un(n+o*.5),o,un(o-n)],0); ll=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(e,axis=0),axis=-1))]); ruv=np.stack([np.broadcast_to(ll*2,(4,k)),np.broadcast_to(np.arange(4)[:,None]*.02,(4,k))],-1); rb=np.broadcast_to(bi[L[:,0],L[:,1]],(4,k,4)); rw=np.broadcast_to(bw[L[:,0],L[:,1]],(4,k,4)); I=[]
            for i in range(3):
                for j in range(k-1): q=(i*k+j,(i+1)*k+j,(i+1)*k+j+1,i*k+j+1); I+=[q[0],q[1],q[2],q[0],q[2],q[3]]
            mb.add(ring.reshape(-1,3),rn.reshape(-1,3),ruv.reshape(-1,2),rb.reshape(-1,4),rw.reshape(-1,4),tm,tt,None,I)
class Body:                                                # 몸 메시에서 광선과 무게를 얻는다
    def __init__(s,P,T,bi,bw): s.P=P; s.T=T; s.bi=bi; s.bw=bw; s.dom=bi[np.arange(len(bi)),bw.argmax(1)]; s.c={}
    def tree(s,bones):
        k=tuple(bones)
        if k not in s.c: ids={BI[b] for b in bones}; sel=np.array([all(s.dom[v] in ids for v in t) for t in s.T]); T=s.T[sel]; s.c[k]=(BVHTree.FromPolygons([tuple(p) for p in s.P],[tuple(int(x) for x in t) for t in T]),T)
        return s.c[k]
    def ray(s,bones,o,d,far): t,_=s.tree(bones); h=t.ray_cast(tuple(o+d*far),tuple(-d),far*1.0); return None if h[0] is None else far-h[3]
    def weights(s,bones,p):
        t,T=s.tree(bones); h=t.find_nearest(tuple(p)); v=T[h[2]]; q=np.array(h[0]); w=1/(np.linalg.norm(s.P[v]-q,axis=1)+1e-4); w/=w.sum(); a={}
        for k,x in zip(v,w):
            for b,y in zip(s.bi[k],s.bw[k]): a[int(b)]=a.get(int(b),0)+x*y
        L=sorted(a.items(),key=lambda e:-e[1])[:4]; L+=[(0,0.)]*(4-len(L)); z=sum(e[1] for e in L); return [e[0] for e in L],[e[1]/z for e in L]
def smooth2(R,it,close):
    for _ in range(it):
        Q=R.copy(); Q[:,1:-1]=(R[:,:-2]+2*R[:,1:-1]+R[:,2:])/4; S=Q.copy(); S[1:-1]=(Q[:-2]+2*Q[1:-1]+Q[2:])/4
        if close: S[0]=S[-1]=(Q[-2]+2*Q[0]+Q[1])/4
        R=S
    return R
def tube(mb,body,bones,A,B,fw,a0,a1,push,m,t,na=28,nt=10,y0=0.,y1=1.,far=.6,sm=2,th=.008,trim=None,rows=0,step=.01,uvs=(4,4),wb=None,wfn=None,rmin=0.,edge=None,flare=None,rim=(1,1,1,1),radial=None,sq=(1,1)):
    # 축 A→B 를 감싸는 면. 각도 a0..a1 (0 = fw 방향), y0(a),y1(a) 는 축 위 비율
    A=np.array(A,float); B=np.array(B,float); ax=un(B-A); L=np.linalg.norm(B-A); f=un(np.array(fw,float)-ax*np.dot(fw,ax)); r=np.cross(f,ax); close=abs(a1-a0)>=359.9; an=np.radians(np.linspace(a0,a1,na)); fn=lambda v,a:v(a) if callable(v) else v
    tl=np.linspace(0,1,nt) if not rows else np.concatenate([[i/rows,(i+.999)/rows] for i in range(rows)]); nt=len(tl); R=np.zeros((na,nt)); C=np.zeros((na,nt,3)); D=np.zeros((na,3))
    for i,a in enumerate(an):
        D[i]=f*math.cos(a)*sq[0]+r*math.sin(a)*sq[1]
        for j,q in enumerate(tl):
            u=fn(y0,a)*(1-q)+fn(y1,a)*q; c=A+ax*L*u; C[i,j]=c; h=body.ray(bones,c,D[i],far) if radial is None else radial(a,u); R[i,j]=h if h is not None else np.nan
    for i in range(na):                                    # 빈 곳은 이웃 값
        if np.isnan(R[i]).all(): continue
        g=~np.isnan(R[i]); R[i]=np.interp(np.arange(nt),np.where(g)[0],R[i][g])
    bad=np.isnan(R).any(1)
    if bad.any(): g=np.where(~bad)[0]; R=np.stack([np.interp(np.arange(na),g,R[g,j]) for j in range(nt)],1)
    R=np.maximum(smooth2(R,sm,close),rmin); J=np.array([[fn(push,a) if not callable(flare) else fn(push,a)+flare(a,q) for q in tl] for a in an]); 
    if rows: J=J+np.array([0 if j%2==0 else step for j in range(nt)])[None,:]
    R=R+J; P=C+D[:,None,:]*R[...,None]; arc=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(P[:,nt//2],axis=0),axis=-1))]); ln=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(P[na//2],axis=0),axis=-1))]); uv=np.stack([np.broadcast_to(arc[:,None]*uvs[0],(na,nt)),np.broadcast_to(ln[None]*uvs[1],(na,nt))],-1)
    bi=np.zeros((na,nt,4),int); bw=np.zeros((na,nt,4))
    for i in range(na):
        for j in range(nt):
            if wb: bi[i,j,0]=BI[wb]; bw[i,j,0]=1
            elif wfn: k=wfn(P[i,j],tl[j]); bi[i,j,:len(k)]=[BI[x[0]] for x in k]; bw[i,j,:len(k)]=[x[1] for x in k]
            else: bi[i,j],bw[i,j]=body.weights(bones,P[i,j])
    # 면의 앞쪽이 바깥을 보게
    g=np.cross(P[1,0]-P[0,0],P[0,1]-P[0,0]); flip=np.dot(g,P[0,0]-C[0,0])<0; gridmesh(mb,P,uv,bi,bw,m,t,th,trim,close,flip,rim); return P
def lathe(mb,prof,o,b,m,t,n=24,sx=1.,sz=1.,ax=None,uvs=(3,3),a0=0,a1=360):  # 회전체: prof [(r,y)]
    an=np.radians(np.linspace(a0,a1,n)); P=np.array([[[math.sin(a)*r*sx,y,math.cos(a)*r*sz] for r,y in prof] for a in an]); 
    if ax is not None: y=un(np.array(ax,float)); x=un(np.cross(y,[0,0,1.] if abs(y[2])<.9 else [1.,0,0])); z=np.cross(x,y); P=P[...,0:1]*x+P[...,1:2]*y+P[...,2:3]*z
    P=P+np.array(o); k=len(prof); l=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(np.array(prof),axis=0),axis=1))]); rr=max(p[0] for p in prof); uv=np.stack([np.broadcast_to(an[:,None]*rr*uvs[0],(n,k)),np.broadcast_to(l[None]*uvs[1],(n,k))],-1); bi,bw=rigid(n*k,b); gridmesh(mb,P,uv,bi.reshape(n,k,4),bw.reshape(n,k,4),m,t,0,None,abs(a1-a0)>=360,flip=sum(((p[0]+q[0])/2)**2*(q[1]-p[1]) for p,q in zip(prof[:-1],prof[1:]))<0); return P   # 위에서 아래로 그린 윤곽은 뒤집어 늘 바깥을 보게 한다
def rod(mb,p0,p1,r0,r1,b,m,t,n=10,cap=True,uvs=(3,3)): L=float(np.linalg.norm(np.array(p1)-p0)); pr=[(1e-4,0),(r0,0),(r0,1e-4)] if cap else [(r0,0)]; k=max(2,int(L/.12)); pr+=[(r0+(r1-r0)*i/k,L*i/k) for i in range(1,k+1)]; pr+=[(1e-4,L+1e-4)] if cap else []; pr=pr[::-1]; lathe(mb,pr,p0,b,m,t,n,ax=np.array(p1,float)-p0,uvs=uvs)
def box(mb,c,h,b,m,t,rot=None,bev=.15):
    c=np.array(c,float); h=np.array(h,float); R=np.eye(3) if rot is None else rot; P=[];N=[];U=[];I=[]
    for a in range(3):
        for s in(-1,1):
            u,v=(a+1)%3,(a+2)%3; k=len(P)
            for x,y in((-1,-1),(1,-1),(1,1),(-1,1)): p=np.zeros(3); p[a]=s*h[a]; p[u]=x*h[u]; p[v]=y*h[v]; n=np.zeros(3); n[a]=s; n[u]=x*bev; n[v]=y*bev; P.append(c+R@p); N.append(R@un(n)); U.append((p[u]*3,p[v]*3))
            I+=[k,k+1,k+2,k,k+2,k+3] if s>0 else [k,k+2,k+1,k,k+3,k+2]
    bi,bw=rigid(24,b); mb.add(P,N,U,bi,bw,m,t,None,I)
def blade(mb,pts,b,m,t,em=None,et=None,ew=.004):           # pts: [(중심, 폭 방향 반폭 벡터, 두께 반벡터)] 마름모 단면 칼날
    P=[];
    for c,w,h in pts: c,w,h=(np.array(x,float) for x in(c,w,h)); P.append([c+w,c+h,c-w,c-h])
    P=np.array(P); k=len(P); V=[];N=[];U=[];I=[]
    for s in range(4):
        a,bq=P[:,s],P[:,(s+1)%4]; n=un(np.cross(np.gradient(a,axis=0)+1e-9,bq-a)); o=(a+bq)/2-P.mean(1); n=n*np.where(np.sum(n*o,-1,keepdims=True)<0,-1,1); q=len(V)
        for i in range(k): V+=[a[i],bq[i]]; N+=[n[i],n[i]]; U+=[(i*.1,0),(i*.1,.05)]
        for i in range(k-1):
            f=[q+i*2,q+i*2+1,q+i*2+3,q+i*2+2]; g=np.cross(V[f[1]]-V[f[0]],V[f[3]]-V[f[0]]); 
            if np.dot(g,n[i])<0: f=f[::-1]
            I+=[f[0],f[1],f[2],f[0],f[2],f[3]]
    bi,bw=rigid(len(V),b); mb.add(V,N,U,bi,bw,m,t,None,I)
    if em is not None:                                    # 날 끝 빛
        E=P[:,0]; w=un(P[:,0]-P[:,2])*ew; h=un(P[:,1]-P[:,3])*ew*.6; V=np.concatenate([E+w*.6,E+h-w*.6,E-h-w*.6]); N=np.concatenate([un(w),un(h),un(-h)]); I=[]
        for i in range(k-1): I+=[i,i+1,k+i+1,i,k+i+1,k+i,i,2*k+i+1,i+1,i,2*k+i,2*k+i+1]
        bi,bw=rigid(3*k,b); mb.add(V,N,np.zeros((3*k,2)),bi,bw,em,et,None,I)

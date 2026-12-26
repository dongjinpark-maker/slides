# 물건 모양 만들기 도구: 꼭짓점 묶음(M)에 상자·관·판을 더한다. 좌표 (x,y,z) z 위
import numpy as np, math
nrm=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def hexc(h): c=np.array([int(h[i:i+2],16) for i in(0,2,4)])/255.; return np.where(c<.04045,c/12.92,((c+.055)/1.055)**2.4)
class M:
    """한 재질표 안의 모든 모양. layer: 재질 층(0~15 바닥 g, 16~39 외벽 f, 255 민무늬), c: 곱하는 색(선형), rough, metal, flag(1 유리판, 2 흔들림, 3 물기)"""
    def __init__(s): s.p=[];s.n=[];s.u=[];s.c=[];s.m=[];s.f=[];s.k=0; s.st=[np.eye(4)]
    def push(s,x=0,y=0,z=0,rz=0,sc=1): a=math.radians(rz); T=np.eye(4); T[:3,:3]=np.array([[math.cos(a),-math.sin(a),0],[math.sin(a),math.cos(a),0],[0,0,1]])*sc; T[:3,3]=[x,y,z]; s.st.append(s.st[-1]@T); return s
    def pop(s): s.st.pop(); return s
    def __enter__(s): return s
    def __exit__(s,*a): s.st.pop()
    def add(s,p,n,u,f,c='ffffff',layer=255,rough=.6,metal=0.,flag=0):
        p=np.asarray(p,float); n=np.asarray(n,float); T=s.st[-1]; p=p@T[:3,:3].T+T[:3,3]; n=nrm(n@T[:3,:3].T); f=np.asarray(f); k=len(p); c=hexc(c) if isinstance(c,str) else np.asarray(c,float); c=np.broadcast_to(c,(k,3)) if c.ndim==1 else c
        s.p.append(p); s.n.append(n); s.u.append(np.zeros((k,2)) if u is None else np.asarray(u,float)); s.c.append(c); s.m.append(np.broadcast_to(np.array([layer,round(rough*255),round(metal*255),flag]),(k,4))); s.f.append(f+s.k); s.k+=k
    def quad(s,a,b,c_,d,uv=None,**k):
        P=np.array([a,b,c_,d],float); n=nrm(np.cross(P[1]-P[0],P[3]-P[0])); w=np.linalg.norm(P[1]-P[0]); h=np.linalg.norm(P[3]-P[0]); s.add(P,np.repeat(n[None],4,0),uv if uv is not None else [[0,0],[w,0],[w,h],[0,h]],[[0,1,2],[0,2,3]],**k)
    def box(s,x,y,z,w,d,h,rz=0,faces='xXyYzZ',uvs=1.,**k):              # 중심 x,y 바닥 z
        a=math.radians(rz); ca,sa=math.cos(a),math.sin(a); R=lambda px,py,pz:(x+px*ca-py*sa,y+px*sa+py*ca,z+pz); X,Y=w/2,d/2; u=lambda a_,b_:[[0,0],[a_*uvs,0],[a_*uvs,b_*uvs],[0,b_*uvs]]
        if 'y' in faces: s.quad(R(-X,-Y,0),R(X,-Y,0),R(X,-Y,h),R(-X,-Y,h),u(w,h),**k)
        if 'X' in faces: s.quad(R(X,-Y,0),R(X,Y,0),R(X,Y,h),R(X,-Y,h),u(d,h),**k)
        if 'Y' in faces: s.quad(R(X,Y,0),R(-X,Y,0),R(-X,Y,h),R(X,Y,h),u(w,h),**k)
        if 'x' in faces: s.quad(R(-X,Y,0),R(-X,-Y,0),R(-X,-Y,h),R(-X,Y,h),u(d,h),**k)
        if 'Z' in faces: s.quad(R(-X,-Y,h),R(X,-Y,h),R(X,Y,h),R(-X,Y,h),u(w,d),**k)
        if 'z' in faces: s.quad(R(-X,Y,0),R(X,Y,0),R(X,-Y,0),R(-X,-Y,0),u(w,d),**k)
    def tube(s,P,R,k=8,closed=False,cap=True,squash=None,twist=None,**kw):
        P=np.array(P,float); n=len(P); R=np.broadcast_to(np.asarray(R,float),(n,)); t=nrm(np.roll(P,-1,0)-np.roll(P,1,0)) if closed else nrm(np.gradient(P,axis=0)); a=np.zeros((n,3)); v=np.cross(t[0],[0,0,1.]); v=v if np.linalg.norm(v)>.05 else np.array([1.,0,0]); a[0]=nrm(v)
        for i in range(1,n): a[i]=nrm(a[i-1]-t[i]*(a[i-1]@t[i]))
        b=np.cross(t,a); th=np.arange(k+1)*2*np.pi/k; C,S=np.cos(th),np.sin(th); 
        if squash: C=C*squash[0]; S=S*squash[1]
        if twist is not None: q=np.asarray(twist)[:,None]; a,b=a*np.cos(q)+b*np.sin(q),b*np.cos(q)-a*np.sin(q)
        D=a[:,None]*C[None,:,None]+b[:,None]*S[None,:,None]; V=P[:,None]+D*R[:,None,None]; N=a[:,None]*(np.cos(th)*(squash[1] if squash else 1))[None,:,None]+b[:,None]*(np.sin(th)*(squash[0] if squash else 1))[None,:,None]; L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]); U=np.stack([np.tile(th*R.mean(),n),np.repeat(L,k+1)],1); i0=np.arange(n if closed else n-1)[:,None]*(k+1)+np.arange(k)[None]; i1=((np.arange(n if closed else n-1)+1)%n)[:,None]*(k+1)+np.arange(k)[None]; F=np.concatenate([np.stack([i0,i0+1,i1],2).reshape(-1,3),np.stack([i0+1,i1+1,i1],2).reshape(-1,3)]); s.add(V.reshape(-1,3),N.reshape(-1,3),U,F,**kw)
        if cap and not closed:
            for i,sg in((0,-1),(n-1,1)):
                if R[i]<1e-4: continue
                W=np.vstack([P[i][None],V[i,:-1]]); s.add(W,np.repeat(t[i][None]*sg,k+1,0),None,[[0,j+1,(j+1)%k+1][::sg] for j in range(k)],**kw)
    def cyl(s,x,y,z,r,h,k=12,r2=None,**kw): s.tube([[x,y,z],[x,y,z+h]],[r,r if r2 is None else r2],k,**kw)
    def lathe(s,x,y,z,prof,k=20,**kw):                                # prof: (반지름, 높이)
        p=np.array(prof,float); n=len(p); th=np.arange(k+1)*2*np.pi/k; V=np.stack([x+p[:,0][:,None]*np.cos(th),y+p[:,0][:,None]*np.sin(th),z+np.repeat(p[:,1][:,None],k+1,1)],2); d=np.gradient(p,axis=0); nn=np.stack([d[:,1],-d[:,0]],1); nn/=np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9); N=np.stack([nn[:,0][:,None]*np.cos(th),nn[:,0][:,None]*np.sin(th),np.repeat(nn[:,1][:,None],k+1,1)],2); i=np.arange(n-1)[:,None]*(k+1)+np.arange(k)[None]; F=np.concatenate([np.stack([i,i+1,i+k+1],2).reshape(-1,3),np.stack([i+1,i+k+2,i+k+1],2).reshape(-1,3)]); s.add(V.reshape(-1,3),N.reshape(-1,3),np.stack([np.tile(th*p[:,0].mean(),n),np.repeat(p[:,1],k+1)],1),F,**kw)
    def ball(s,x,y,z,r,k=16,sq=1.,**kw): t=np.linspace(-np.pi/2,np.pi/2,k//2+1); s.lathe(x,y,z,np.stack([np.cos(t)*r+1e-5,np.sin(t)*r*sq],1),k,**kw)
    def slab(s,poly,z0,z1,top=True,bot=True,side=True,uvs=1.,tk={},**k):  # shapely 다각형을 두께 있는 판으로
        import mapbox_earcut as E
        for g in (poly.geoms if hasattr(poly,'geoms') else [poly]):
            rs=[np.array(g.exterior.coords)[:-1]]+[np.array(i.coords)[:-1] for i in g.interiors]; ar=lambda q:.5*np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]); rs=[q if (ar(q)>0)==(i==0) else q[::-1] for i,q in enumerate(rs)]; V=np.vstack(rs); I=E.triangulate_float64(V,np.cumsum([len(q) for q in rs]).astype('u4')).reshape(-1,3).astype(int); a,b,c=V[I[:,0]],V[I[:,1]],V[I[:,2]]; cr=(b[:,0]-a[:,0])*(c[:,1]-a[:,1])-(c[:,0]-a[:,0])*(b[:,1]-a[:,1]); I=np.where(cr[:,None]>0,I,I[:,::-1]); n=len(V)
            if top: s.add(np.c_[V,np.full(n,z1)],np.tile([0,0,1.],(n,1)),V*uvs,I,**{**k,**tk})
            if bot: s.add(np.c_[V,np.full(n,z0)],np.tile([0,0,-1.],(n,1)),V*uvs,I[:,::-1],**k)
            if side:
                for q in rs:
                    l=0
                    for a,b in zip(q,np.roll(q,-1,0)): w=np.linalg.norm(b-a); s.quad((*a,z0),(*b,z0),(*b,z1),(*a,z1),[[l*uvs,0],[(l+w)*uvs,0],[(l+w)*uvs,(z1-z0)*uvs],[l*uvs,(z1-z0)*uvs]],**k); l+=w
    def grid(s,V,N=None,U=None,smooth=True,**k):                       # (a,b,3) 격자 면
        V=np.asarray(V,float); a,b=V.shape[:2]; du=np.gradient(V,axis=1); dv=np.gradient(V,axis=0); N=nrm(np.cross(du,dv)) if N is None else N; i=np.arange(a-1)[:,None]*b+np.arange(b-1)[None]; F=np.concatenate([np.stack([i,i+1,i+b],2).reshape(-1,3),np.stack([i+1,i+b+1,i+b],2).reshape(-1,3)]); s.add(V.reshape(-1,3),N.reshape(-1,3),U.reshape(-1,2) if U is not None else V[...,:2].reshape(-1,2),F,**k)
    def get(s): return (np.concatenate(s.p),np.concatenate(s.n),np.concatenate(s.u),np.concatenate(s.c),np.concatenate(s.m).astype(int),np.concatenate(s.f).astype(int)) if s.p else None

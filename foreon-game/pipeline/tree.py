# 나무 만들기: 뼈대(공간 채우기 성장) + 잎가지 판. 단계 0/1 모양과 먼 거리용 그림판 → work/veg/tree_*.npz, imp_{a,n}.png
import numpy as np, math, os, sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from ras import *; from PIL import Image; from scipy.spatial import cKDTree
H=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/..'); O=H+'/work/veg'
nrm=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
_g=np.random.default_rng(77).random((32,32,32)).astype('f4')*2-1
def vn(p): p=np.asarray(p)%32; i=np.floor(p).astype(int); f=p-i; f=f*f*(3-2*f); o=0; 
def vn(p):
    p=np.asarray(p,float)%32; i=np.floor(p).astype(int); f=p-i; f=f*f*(3-2*f); o=0.
    for a in(0,1):
        for b in(0,1):
            for c in(0,1): o=o+_g[(i[...,0]+a)%32,(i[...,1]+b)%32,(i[...,2]+c)%32]*(f[...,0] if a else 1-f[...,0])*(f[...,1] if b else 1-f[...,1])*(f[...,2] if c else 1-f[...,2])
    return o
def grow(A,seeds,par0,rng,step=.3,di=2.2,dk=.55,it=160,up=.08,wob=.14):
    P=np.array(seeds,float); par=np.array(par0); start=0
    for _ in range(it):
        if len(A)==0: break
        d,i=cKDTree(P).query(A); keep=d>dk; A,d,i=A[keep],d[keep],i[keep]; 
        if len(A)==0: break
        act=d<di; act=act if act.any() else d<=d.min()+.4; u,inv=np.unique(i[act],return_inverse=True); q=nrm(A[act]-P[i[act]]); S=np.zeros((len(u),3)); np.add.at(S,inv,q); S=nrm(nrm(S)+[0,0,up]+rng.normal(size=S.shape)*wob); n=len(P); P=np.vstack([P,P[u]+S*step]); par=np.concatenate([par,u])
        if len(P)>5200: break
    return P,par
def radii(P,par,tip=.006,e=2.4,base=None):
    n=len(P); a=np.zeros(n); ch=np.zeros(n,int); np.add.at(ch,par[par>=0],1); a[ch==0]=tip**e
    for i in range(n-1,0,-1):
        if par[i]>=0: a[par[i]]+=a[i]
    r=a**(1/e); 
    if base: k=math.log(base/tip)/max(math.log(r.max()/tip),1e-6); r=tip*(r/tip)**k
    return r,ch
def skin(P,par,R,rmin,kmax,sub=1,flare=.45):
    n=len(P); kids=[[] for _ in range(n)]
    for i in range(n):
        if par[i]>=0: kids[par[i]].append(i)
    V,F,U,A,nv=[],[],[],[],0; st=[(i,-1) for i in range(n) if par[i]<0]
    while st:
        i,p=st.pop(); c=[p,i] if p>=0 else [i]
        while kids[i]: ks=sorted(kids[i],key=lambda q:-R[q]); st+=[(q,i) for q in ks[1:]]; i=ks[0]; c.append(i)
        c=np.array(c); r=R[c].copy(); 
        if p>=0 and len(r)>1: r[0]=min(r[1]*1.15,R[p])
        k=np.where(r>=rmin)[0]
        if len(k)<2 or r[min(1,len(r)-1)]<rmin: continue
        c=c[:k[-1]+2]; r=r[:k[-1]+2]; q=P[c].copy(); 
        if len(q)>4: q[1:-1]=.25*q[:-2]+.5*q[1:-1]+.25*q[2:]
        if sub>1 and len(q)>4: s=np.unique(np.r_[np.arange(0,len(q),sub),len(q)-1]); q,r=q[s],r[s]
        if p<0 and flare: r=r*(1+flare*np.exp(-(q[:,2]-q[0,2])/.35))
        m=max(3,min(kmax,int(round(3+r[0]*38)))); t=nrm(np.gradient(q,axis=0)); a=nrm(np.cross(t,np.array([.13,.97,.21]))); b=np.cross(t,a); th=np.arange(m+1)*2*np.pi/m; w=1+.10*vn(np.c_[np.repeat(q[:,2],m+1)*1.5,np.tile(th%(2*np.pi),len(q)),np.full(len(q)*(m+1),q[0,0]*3)]).reshape(len(q),m+1)*(r[:,None]>.05); w[:,-1]=w[:,0]; D=a[:,None]*np.cos(th)[None,:,None]+b[:,None]*np.sin(th)[None,:,None]; V.append((q[:,None]+D*(r[:,None]*w)[...,None]).reshape(-1,3)); s=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))]); rep=max(1,round(r[0]*2*np.pi/.6)); U.append(np.stack([np.tile(th/(2*np.pi)*rep,len(q)),np.repeat(s/1.2,m+1)],1)); A.append(D.reshape(-1,3)); L=len(q)
        i0=(np.arange(L-1)[:,None]*(m+1)+np.arange(m)[None]).ravel()+nv; F.append(np.concatenate([np.stack([i0,i0+1,i0+m+1],1),np.stack([i0+1,i0+m+2,i0+m+1],1)])); nv+=L*(m+1)
    return (np.concatenate(V),np.concatenate(F),np.concatenate(U),np.concatenate(A)) if V else (np.zeros((0,3)),np.zeros((0,3),int),np.zeros((0,2)),np.zeros((0,3)))
def cards(rng,pos,d,up,size,cell,cn,cc,ao,asp=1.,bend=.18):         # 잎가지 판: 아래 가운데가 pos, 방향 d. 가운데가 접힌 6꼭짓점
    n=len(pos); d=nrm(d); x=nrm(np.cross(d,up)); nz=np.cross(x,d); s=size[:,None]; w=s*asp*.5; b=pos-d*s*.03; V=np.stack([b-x*w-nz*s*bend*.4,b,b+x*w-nz*s*bend*.4,b+d*s-x*w-nz*s*bend*.9,b+d*s-nz*s*bend*.45,b+d*s+x*w-nz*s*bend*.9],1); u0=(cell%4)/4.; v0=(cell//4)/4.; e=.006; U=np.array([[e,1-e],[.5,1-e],[1-e,1-e],[e,e],[.5,e],[1-e,e]])/4.; UV=U[None]+np.stack([u0,v0],1)[:,None]; N=nrm(cn[:,None]*.72+nz[:,None]*.25+nrm(V-cc)*.45); F=np.array([[0,1,3],[1,4,3],[1,2,4],[2,5,4]]); return V.reshape(-1,3),(F[None]+(np.arange(n)*6)[:,None,None]).reshape(-1,3),UV.reshape(-1,2),N.reshape(-1,3),np.repeat(ao,6)
def pack(bark,leaf,H_,rnd):                                          # 하나의 꼭짓점 묶음으로
    bv,bf,bu,bn=bark; V,F,U,N,A=leaf; nb=len(bv); ab=np.clip(.55+.45*np.clip(bv[:,2]/1.2,0,1)*0+.3,0,1) if nb else np.zeros(0); 
    return dict(v=np.vstack([bv,V]).astype('f4'),f=np.vstack([bf,F+nb]).astype('i4'),u=np.vstack([bu,U]).astype('f4'),n=np.vstack([bn,N]).astype('f4'),k=np.r_[np.zeros(nb),np.ones(len(V))].astype('u1'),ao=np.r_[ab,A].astype('f4'),r=np.r_[np.zeros(nb),rnd].astype('f4'))
def crown_ao(p,c,rad):                                               # 바깥·위쪽일수록 밝다
    q=(p-c)/rad; o=np.linalg.norm(q,axis=1); return np.clip(.26+.62*np.clip(o,0,1.05)**1.7+.20*q[:,2],.18,1)
def finish(rng,bark0,bark1,pos,d,up,size,cell,c,rad,n1=.27,s1=1.85,asp=1.,H_=8,ao=None,cn=None):
    cn=nrm((pos-c)/rad) if cn is None else cn; ao=crown_ao(pos,c,rad) if ao is None else ao; r=rng.random(len(pos)); L0=pack(bark0,cards(rng,pos,d,up,size,cell,cn,c,ao,asp),H_,np.repeat(r,6)); k=np.argsort(rng.random(len(pos))-.35*(ao-ao.mean()))[:int(len(pos)*n1)]; L1=pack(bark1,cards(rng,pos[k]-nrm(d[k])*size[k,None]*.35,d[k],up[k],size[k]*s1,cell[k],cn[k],c,ao[k],asp),H_,np.repeat(r[k],6)); return L0,L1
def broad(seed,H_=8,sp=3.2,bare=.30,stems=1,base=.13,cells=(0,1),ncard=1500,size=.72,lean=.45,nattr=620,shape='vase',step=.32,lump=.35,droop=.15,flower=None):
    rng=np.random.default_rng(seed); q=nrm(rng.normal(size=(nattr*3,3)))*rng.random((nattr*3,1))**(1/2.6); hz=H_*(1-bare)/2; c=np.array([0,0,H_*bare+hz]); 
    prof={'vase':lambda z:(.52+.48*np.clip((z+1)/1.15,0,1)**.8),'round':lambda z:1+0*z,'cone':lambda z:np.clip(1.02-.46*(z+1),.10,1)}[shape](q[:,2]); q[:,:2]*=prof[:,None]; A=q*[sp,sp,hz]+c; A+=lump*np.stack([vn(A*.55+seed+k*9) for k in range(3)],1)*1.5; A=A[vn(A*.75+seed)>-.22][:nattr]
    P,par=[],[]
    for s in range(stems):
        a=2*math.pi*(s+rng.random()*.5)/stems; m=max(4,int(H_*bare/.45)); t=np.linspace(0,1,m); r0=.10*(stems>1)*(1+H_/12); k=len(P); lx=lean*sp*(stems>1)*(.6+.5*rng.random())
        for i in range(m): P.append([math.cos(a)*(r0+lx*t[i]**1.3)+.05*rng.normal()*(i>0),math.sin(a)*(r0+lx*t[i]**1.3)+.05*rng.normal()*(i>0),t[i]*H_*bare*1.02]); par.append(k+i-1 if i else -1)
    P,par=grow(A,P,par,rng,step,2.4,step*1.6); R,ch=radii(P,par,.008,2.35,base/(stems**.35)); b0=skin(P,par,R,.0125,9); b1=skin(P,par,R,.035,5,2)
    tip=np.where((R<.02)&(par>=0)&(P[:,2]>H_*bare*.75))[0]; w=np.where(ch[tip]==0,1.6,1.); i=tip[rng.choice(len(tip),ncard,p=w/w.sum())]; t=rng.random((ncard,1)); pos=P[i]*t+P[par[i]]*(1-t); d=nrm(P[i]-P[par[i]]); out=nrm(pos-c); d=nrm(d*.6+out*.55+rng.normal(size=(ncard,3))*.55-[0,0,droop]); up=nrm(np.array([0,0,1.])+out*.35+rng.normal(size=(ncard,3))*.42); cell=np.array(cells)[rng.integers(0,len(cells),ncard)]
    if flower is not None: o=np.linalg.norm((pos-c)/[sp,sp,hz],axis=1); f=(o>.62)&(rng.random(ncard)<.75)&(pos[:,2]>c[2]-hz*.55); cell=np.where(f,flower,cell); up[f]=nrm(np.array([0,0,1.])+out[f]*.5+rng.normal(size=(f.sum(),3))*.2)
    return finish(rng,b0,b1,pos,d,up,size*(.8+.45*rng.random(ncard)),cell,c,np.array([sp,sp,hz])*1.05)
def pine(seed,H_=13,sp=2.7,low=.56,base=.19,pads=9,ncard=1150,size=.62,bend=.9):
    rng=np.random.default_rng(seed); m=int(H_/.42); t=np.linspace(0,1,m); ph=rng.random(4)*6.28; cx=bend*(np.sin(t*4.2+ph[0])*t*.8+.3*np.sin(t*9+ph[1])*t); cy=bend*(np.sin(t*3.6+ph[2])*t*.8+.3*np.sin(t*8+ph[3])*t); T=np.stack([cx-cx[0],cy-cy[0],t*H_*.95],1); A=[]; C=[]; a=rng.random()*6
    for k in range(pads): u=k/(pads-1); z=H_*(low+(1-low)*u**.9); r=sp*(1.1-.52*u)*(.75+.5*rng.random()); an=a+k*2.4+rng.normal()*.3; off=r*(.78-.68*u); i=min(int(z/H_*m),m-1); c=T[i]+[math.cos(an)*off,math.sin(an)*off,.2]; q=nrm(rng.normal(size=(70,3)))*rng.random((70,1))**.4*[r*.85,r*.85,.38+.16*u]; A.append(q+c); C.append((c,r*.95,.42+.16*u))
    P,par=grow(np.concatenate(A),T,np.arange(-1,m-1),rng,.30,2.6,.42,up=.04,wob=.35); R,ch=radii(P,par,.008,2.5,base); b0=skin(P,par,R,.0125,11); b1=skin(P,par,R,.035,6,2); tip=np.where((R<.022)&(par>=0)&(P[:,2]>H_*low*.88))[0]; w=np.where(ch[tip]==0,2.,1.); i=tip[rng.choice(len(tip),ncard,p=w/w.sum())]; pos=P[i]+rng.normal(size=(ncard,3))*[.12,.12,.05]; d=nrm(nrm(P[i]-P[par[i]])*.55+[0,0,.55]+rng.normal(size=(ncard,3))*.38); up=nrm(rng.normal(size=(ncard,3))+[0,0,.2]); cell=rng.integers(4,6,ncard)
    ce=np.array([c for c,_,_ in C]); ra=np.array([[r,r,h] for _,r,h in C]); q=(pos[:,None]-ce[None])/ra[None]; j=np.linalg.norm(q,axis=2).argmin(1); q=q[np.arange(ncard),j]; ao=np.clip(.62+.42*q[:,2]+.12*np.linalg.norm(q[:,:2],axis=1),.25,1); cn=nrm(q*[.55,.55,1.]+[0,0,.75]); c=np.array([0,0,H_*(low+1)/2]); return finish(rng,b0,b1,pos,d,up,size*(.8+.4*rng.random(ncard)),cell,c,np.array([sp,sp,H_*(1-low)/2+.4]),.30,1.75,1.,H_,ao,cn)
def conic(seed,H_=15,sp=2.3,bare=.10,base=.22,ncard=1700,size=.75,cell=8,per=5,st=.5):
    rng=np.random.default_rng(seed); m=int(H_/st); P=[[.02*rng.normal(),.02*rng.normal(),i*H_/(m-1)] for i in range(m)]; par=list(range(-1,m-1)); pos=[];d=[];up=[];ao=[];cn=[]
    for i in range(max(2,int(m*bare)),m-1):
        z=P[i][2]; u=(z/H_-bare)/(1-bare); L=sp*(1-u)**.8*(.8+.35*rng.random())+.25
        for k in range(per): a=rng.random()*6.28; dr=np.array([math.cos(a),math.sin(a),.28-.32*(1-u)]); n=max(2,int(L/.5)); j=i
        for k in range(per):
            a=i*1.3+k*2*np.pi/per+rng.normal()*.25; el=.42-.30*(1-u); dr=np.array([math.cos(a),math.sin(a),el]); n=max(2,int(L/.45)); j=i
            for s in range(1,n+1): P.append((np.array(P[i])+dr*L*s/n+[0,0,-.10*L*(s/n)**2]).tolist()); par.append(j); j=len(P)-1
            q=max(2,int(ncard/(m*per)*(L/sp*1.9)))
            for _ in range(q): t=.15+.85*rng.random()**.7; p=np.array(P[i])+dr*L*t+[0,0,-.10*L*t*t]; pos.append(p); d.append(dr*.6+np.array([-dr[1],dr[0],0])*rng.choice([-1,1])*(.9-.5*t)+rng.normal(size=3)*.22); up.append(np.array([0,0,1.])+rng.normal(size=3)*.75); ao.append(np.clip(.30+.70*t**1.2,0,1)); cn.append(nrm(np.array([dr[0]*t,dr[1]*t,.45])))
    P=np.array(P); par=np.array(par); R,ch=radii(P,par,.010,2.3,base); n=len(pos); return finish(rng,skin(P,par,R,.014,9),skin(P,par,R,.04,5,2),np.array(pos),np.array(d),nrm(np.array(up)),size*(.8+.4*rng.random(n)),np.full(n,cell),np.array([0,0,H_*.5]),np.array([sp,sp,H_*.5]),.28,1.8,1.,H_,np.array(ao),np.array(cn))
def shell(seed,sz=(.6,.6,.5),n=110,size=.42,cells=(9,),p=2.4,lump=.10,z0=.0,core='dark'):  # 둥근 관목·울타리: 겉에 잎 판, 속은 어두운 덩어리
    rng=np.random.default_rng(seed); sz=np.array(sz); d=nrm(rng.normal(size=(n,3))); d[:,2]=np.abs(d[:,2])*1.1-.10; s=(np.abs(d)**p).sum(1)**(-1/p); q=d*s[:,None]*sz*(1+lump*vn(d*2+seed)[:,None]); nn=nrm(np.sign(d)*np.abs(d)**(p-1)/sz); pos=q-nn*size*.10; t=nrm(np.cross(nn,rng.normal(size=(n,3)))); cell=np.array(cells)[rng.integers(0,len(cells),n)]; S=size*(.85+.4*rng.random(n)); V=np.stack([pos-t*S[:,None]*.5-np.cross(nn,t)*S[:,None]*.5,pos-np.cross(nn,t)*S[:,None]*.5,0*pos],1)
    dn=np.cross(nn,t); ti=rng.normal(size=(n,1))*.22; dd=nrm(dn+nn*ti); b=pos-dd*S[:,None]*.5; ao=np.clip(.45+.55*np.clip((pos[:,2]+.05)/sz[2],0,1),0,1); L0=cards(rng,b,dd,nn,S,cell,nn,np.zeros(3),ao,1.,-.28)
    g=np.linspace(0,2*np.pi,11)[:-1]; e=np.array([0,.45,.8,1.])*np.pi/2; cv=np.array([[math.cos(a)*math.cos(b_),math.sin(a)*math.cos(b_),math.sin(b_)] for b_ in e for a in g]); s=(np.abs(cv)**p).sum(1)**(-1/p); cv2=cv*s[:,None]*sz*.80; cf=[[i*10+j,i*10+(j+1)%10,(i+1)*10+j] for i in range(3) for j in range(10)]+[[i*10+(j+1)%10,(i+1)*10+(j+1)%10,(i+1)*10+j] for i in range(3) for j in range(10)]
    bark=(cv2,np.array(cf),np.full((40,2),-1.),cv); r=rng.random(n); A=pack(bark,L0,sz[2],np.repeat(r,6)); k=np.arange(int(n*.38)); B=pack(bark,cards(rng,b[k]-dd[k]*S[k,None]*.25,dd[k],nn[k],S[k]*1.5,cell[k],nn[k],np.zeros(3),ao[k],1.,-.28),sz[2],np.repeat(r[k],6)); return A,B
SP=dict(zel1=lambda:broad(11,9.5,3.9,.30,3,.17,(0,1),1700,.80),zel2=lambda:broad(12,8.5,3.4,.32,2,.16,(0,1),1450,.78),zel3=lambda:broad(13,7.0,2.7,.34,1,.12,(0,1),1100,.72,shape='round'),dang=lambda:broad(21,14.5,7.8,.24,4,.62,(0,1),5200,.95,.42,1500,'round',.42,.7),
 map1=lambda:broad(31,5.4,2.6,.26,3,.09,(2,3),1050,.58,.5,420,'round',.26,.3,.25),map2=lambda:broad(32,4.6,2.2,.28,2,.08,(2,3),850,.55,.5,360,'round',.25,.3,.25),dog1=lambda:broad(41,5.6,2.1,.27,2,.08,(6,),950,.60,.4,380,'round',.27,.3,.1,flower=7),dog2=lambda:broad(42,4.8,1.9,.25,3,.08,(6,),820,.58,.4,340,'round',.27,.3,.1,flower=7),
 pine1=lambda:pine(51,13.5,2.8,.58,.20,9),pine2=lambda:pine(52,12.,2.5,.55,.18,8,1000),pine3=lambda:pine(53,7.5,2.6,.42,.17,8,950,.55,1.9),meta1=lambda:conic(61,16,2.4,.12,.24),meta2=lambda:conic(62,13.5,2.1,.12,.21,1500),thuja=lambda:conic(63,3.0,.55,.02,.05,620,.44,14,5,.16))
SH=dict(box1=lambda:shell(71,(.55,.55,.55),90,.40,(9,)),hedge=lambda:shell(72,(.85,.42,.62),130,.42,(9,),5.,.05),aza=lambda:shell(73,(.75,.7,.50),100,.44,(13,)),hyd=lambda:shell(74,(.72,.68,.66),84,.56,(11,11,10)),rose=lambda:shell(75,(.72,.66,.78),92,.54,(12,)),gold=lambda:shell(76,(.62,.62,.52),84,.46,(15,)))
def shot(L,leafA,leafN,az,el,W,Hh,cx,cz,ext):                         # 먼 거리용 그림 한 장
    v=L['v'];n=L['n'];f=L['f'];a=az;e=el; R=np.array([[math.cos(a),math.sin(a),0],[math.sin(e)*math.sin(a),-math.sin(e)*math.cos(a),math.cos(e)],[math.cos(e)*math.sin(a),-math.cos(e)*math.cos(a),-math.sin(e)*-1*1.]]); R[2]=np.cross(R[0],R[1]); q=(v-[0,0,cz])@R.T; q2=np.stack([(q[:,0]/ext[0]*.5+.5)*W,(q[:,1]/ext[1]*.5+.5)*Hh,q[:,2]*W/ext[0]*.5],1); k=L['k'][f[:,0]].astype(int); bark=np.array([.36,.29,.22]); ao=L['ao']; c=np.where(L['k'][:,None]>0,ao[:,None]*np.ones(3)*(.86+.28*L['r'][:,None]),bark*ao[:,None]); uvneg=(L['u'][:,0]<-.5); c=np.where(uvneg[:,None],np.array([.10,.17,.06]),c); col,al,nn,_=raster(q2[f],n[f],c[f],W,Hh,3,L['u'][f],leafA,np.where(k>0,0,-1),.35); return bleed(np.clip(col,0,1),al),al,bleed(nn,al)
def job(n): L0,L1=(SP.get(n) or SH.get(n))(); [np.savez(f'{O}/tree_{n}_{i}.npz',**L) for i,L in enumerate((L0,L1))]; return n,len(L0['f']),len(L1['f'])
IW,NAZ=160,8
def imp(n):
    L=dict(np.load(f'{O}/tree_{n}_0.npz')); A=np.asarray(Image.open(O+'/leaf_a.png')).astype('f4')/255; lin=np.where(A[...,:3]<.04045,A[...,:3]/12.92,((A[...,:3]+.055)/1.055)**2.4); A=np.dstack([lin*.5,A[...,3]]); v=L['v']; r=np.hypot(v[:,0],v[:,1]).max()*1.02; h=v[:,2].max(); cz=h/2; ext=(r,max(h/2*1.03,0)); O_=[]
    for e in(.06,.80):
        for k in range(NAZ): O_.append(shot(L,A,None,k*2*math.pi/NAZ,e,IW,IW,0,cz,(r,h/2*1.03 if e<.3 else (h/2*math.cos(e)+r*math.sin(e))*1.03)))
    return n,(r,h),O_
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor; import json
    raster(np.zeros((1,3,3)),np.zeros((1,3,3)),np.zeros((1,3,3)),8,8,3,np.zeros((1,3,2)),np.zeros((4,4,4)),np.zeros(1))
    with ProcessPoolExecutor(10) as e:
        print(list(e.map(job,list(SP)+list(SH)))); R=list(e.map(imp,list(SP)+list(SH)))
    N=len(R); srgb=lambda c:np.where(c<.0031308,c*12.92,1.055*np.maximum(c,1e-9)**(1/2.4)-.055); A=np.zeros((N*IW,2*NAZ*IW,4)); M=np.zeros((N*IW,2*NAZ*IW,3)); J={}
    for j,(n,(r,h),fr) in enumerate(R):
        J[n]=dict(row=j,r=round(float(r),3),h=round(float(h),3))
        for i,(c,a,nn) in enumerate(fr): s=np.s_[j*IW:(j+1)*IW,i*IW:(i+1)*IW]; A[s]=np.dstack([srgb(c),a]); M[s]=nn*.5+.5
    Image.fromarray((A.clip(0,1)*255+.5).astype('u1')).save(O+'/imp_a.png'); Image.fromarray((M.clip(0,1)*255+.5).astype('u1')).save(O+'/imp_n.png'); json.dump(dict(n=N,az=NAZ,w=IW,sp=J),open(O+'/imp.json','w')); a=A; im=(a[...,:3]*a[...,3:]+np.array([.75,.86,.96])*(1-a[...,3:])); Image.fromarray((im.clip(0,1)*255).astype('u1')).resize((1600,int(1600*N/(2*NAZ))),Image.LANCZOS).save(O+'/imp.jpg',quality=88); print(A.shape)

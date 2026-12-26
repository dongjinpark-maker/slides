# 잎가지 그림판(work/veg/leaf_{a,n}.png, 4x4칸 x 512) 과 풀꽃 그림판(herb_{a,n}.png, 4x2칸 x 512)
import numpy as np, math, os, sys
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from ras import *
H=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/..'); O=H+'/work/veg'; os.makedirs(O,exist_ok=True); Z=512
nrm=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def C(h): return np.array([int(h[i:i+2],16) for i in(0,2,4)])/255.
lin=lambda c:np.where(c<.04045,c/12.92,((c+.055)/1.055)**2.4); srgb=lambda c:np.where(c<.0031308,c*12.92,1.055*np.maximum(c,1e-9)**(1/2.4)-.055)
class G:
    def __init__(s,seed): s.V=[];s.C=[];s.r=np.random.default_rng(seed)
    def add(s,V,F,c): V=np.asarray(V,float); F=np.asarray(F); s.V.append(V[F]); c=np.asarray(c,float); s.C.append(np.broadcast_to(c if c.ndim>1 else c[None],(len(V),3))[F] if c.ndim==1 or len(c)==len(V) else c)
    def tube(s,P,R,c,k=6):
        P=np.array(P,float); n=len(P); t=nrm(np.gradient(P,axis=0)); a=nrm(np.cross(t,[.3,.2,1.])); b=np.cross(t,a); th=np.arange(k)*2*np.pi/k; V=(P[:,None]+(a[:,None]*np.cos(th)[None,:,None]+b[:,None]*np.sin(th)[None,:,None])*np.asarray(R)[:,None,None]).reshape(-1,3); F=[[i*k+j,i*k+(j+1)%k,(i+1)*k+j] for i in range(n-1) for j in range(k)]+[[i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j] for i in range(n-1) for j in range(k)]; s.add(V,F,c)
    def leaf(s,p,d,up,L,W,c,shape='oval',curl=.25,fold=.22,dark=.72,serr=0):
        d=nrm(np.asarray(d,float)); x=nrm(np.cross(d,up)); n=np.cross(x,d); m=9; t=np.linspace(0,1,m); hw={'oval':np.sin(np.pi*np.clip(t*.94+.05,0,1))**.8*(1-.25*t),'long':np.sin(np.pi*np.clip(t,0.02,.99))**.7*(1-.35*t),'round':np.sin(np.pi*np.clip(t*.98+.01,0,1))**.55}[shape]*W/2
        if serr: hw=hw*(1+serr*np.where(np.arange(m)%2,1,-1))
        zc=-curl*L*(t-.2)**2; mid=np.asarray(p)+d*L*t[:,None]+n*zc[:,None]; l=mid-x*hw[:,None]+n*(fold*hw)[:,None]; r=mid+x*hw[:,None]+n*(fold*hw)[:,None]; V=np.concatenate([l,mid,r]); F=[]
        for i in range(m-1): F+=[[i,m+i,i+1],[m+i,m+i+1,i+1],[m+i,2*m+i,m+i+1],[2*m+i,2*m+i+1,m+i+1]]
        c=np.asarray(c)*(1+.16*s.r.normal()); cc=np.concatenate([np.repeat(c[None],m,0),np.repeat(c[None]*1.22+.01,m,0),np.repeat(c[None]*1.06,m,0)]); s.add(V,F,cc)
    def maple(s,p,d,up,L,c):
        d=nrm(np.asarray(d,float)); x=nrm(np.cross(d,up)); n=np.cross(x,d); A=[(-2.2,.45),(-1.4,.8),(-.68,.98),(0,1.08),(.68,.98),(1.4,.8),(2.2,.45)]; V=[[0,0,0]]
        for i,(a,l) in enumerate(A):
            for da,q in((-.16,.6),(0,1.),(.16,.6)): V.append([math.sin(a+da)*q*l,math.cos(a+da)*q*l,-.16*(q*l)**2+(.05 if da else -.02)])
            if i<6: m=(a+A[i+1][0])/2; V.append([math.sin(m)*.24,math.cos(m)*.24,.02])
        V=np.array(V); k=len(V); V[:,1]+=.2; P=np.asarray(p)+(V[:,:1]*x+V[:,1:2]*d+V[:,2:]*n)*L*.62; s.add(P,[[0,i+1,i] for i in range(1,k-1)],np.asarray(c)*(1+.14*s.r.normal()))
    def flower(s,p,n,R,pet,c,cen='f2c531',w=.8,cup=.15,shape='oval',cr=.22):
        n=nrm(np.asarray(n,float)); a=nrm(np.cross(n,[.31,.12,.9])); b=np.cross(n,a); o=s.r.random()*6
        for i in range(pet): t=o+i*2*np.pi/pet; d=a*math.cos(t)+b*math.sin(t); s.leaf(np.asarray(p)+n*.001,d+n*cup,n,R,2*R*math.sin(np.pi/pet)*w*1.25,c,shape,.12,.05)
        if cen: 
            th=np.arange(10)*2*np.pi/10; V=np.concatenate([[np.asarray(p)+n*R*.12],np.asarray(p)+n*R*.06+(a*np.cos(th)[:,None]+b*np.sin(th)[:,None])*R*cr]); s.add(V,[[0,i+1,(i+1)%10+1] for i in range(10)],lin(C(cen)))
    def shot(s,x0,y0,w,h=None,ss=4):
        h=h or w; V=np.concatenate(s.V); c=np.concatenate(s.C); n=nrm(np.cross(V[:,1]-V[:,0],V[:,2]-V[:,0]))
        # 꼭짓점 법선 대신 면 법선을 살짝 부드럽게
        n=np.where(n[:,2:]<0,-n,n); q=V.copy(); q[...,0]=(V[...,0]-x0)/w*Z; q[...,1]=(V[...,1]-y0)/h*Z; k=Z/w; q[...,2]=V[...,2]*k; col,a,nn,oc=raster(q,np.repeat(n[:,None],3,1),c,Z,Z,ss); col*=np.clip(1-oc/(26.),.45,1)[...,None]; return bleed(srgb(np.clip(col,0,1)),a),a,bleed(nn,a)
def spray(seed,leaf,n=22,L=.30,kind='oval',col='6fa83a',col2='9cc858',lw=.5,twig='6b5a45',spread=1.,side=5,LL=.075,extra=None):
    g=G(seed); r=g.r; up=np.array([0,0,1.]); T=[]
    main=[[0,0,0]]; a=0.
    for i in range(8): a+=r.normal()*.10; main.append([main[-1][0]+math.sin(a)*L/8,main[-1][1]+math.cos(a)*L/8,r.normal()*.006])
    main=np.array(main); T.append((main,.0032))
    for i in range(side): t=.12+.8*i/side; j=int(t*8); p=main[j]; sgn=1 if i%2 else -1; b=a+sgn*(.75+.3*r.random())*spread; l=L*(.62-.35*t)*(.8+.4*r.random()); q=[p]; 
    for i in range(side*2):
        t=.08+.84*i/(side*2); j=int(t*8); p=main[j]; sgn=1 if i%2 else -1; b=sgn*(.72+.35*r.random())*spread; l=L*(.60-.34*t)*(.75+.5*r.random()); q=[p]
        for k in range(5): b+=-sgn*.07+r.normal()*.06; q.append(q[-1]+np.array([math.sin(b)*l/5,math.cos(b)*l/5,r.normal()*.008+.002]))
        T.append((np.array(q),.0019))
    for P,R in T:
        g.tube(P,np.linspace(R,R*.4,len(P)),lin(C(twig))); m=max(3,int(n*len(P)/9*(1. if R>.003 else .62)))
        for i in range(m):
            t=(i+.5)/m; u=t*(len(P)-1); j=min(int(u),len(P)-2); p=P[j]+(P[j+1]-P[j])*(u-j); d=nrm(P[j+1]-P[j]); s=1 if i%2 else -1; sd=np.array([d[1],-d[0],0])*s; dr=nrm(d*(.55+.5*t)+sd*(.95-.35*t)+r.normal(size=3)*[.22,.22,.45]); un=nrm(up+r.normal(size=3)*.45); c=lin(C(col))+(lin(C(col2))-lin(C(col)))*np.clip(r.normal()*.28+.35+.4*t*(R<.003),0,1); z=p+[0,0,r.random()*.02]
            if kind=='maple': g.maple(z,dr,un,LL*(1+.2*r.normal()),c)
            else: g.leaf(z,dr,un,LL*(.8+.35*r.random()),LL*lw*(.85+.3*r.random()),c,kind,.35*r.random(),.22)
        if extra: extra(g,P,r)
    return g
def tile(g,m=.02,sq=True): V=np.concatenate(g.V).reshape(-1,3); x0,y0=V[:,0].min(),V[:,1].min(); w,h=np.ptp(V[:,0])*(1+2*m),np.ptp(V[:,1])*(1+2*m); s=max(w,h); cx=V[:,0].mean()*0+ (V[:,0].min()+V[:,0].max())/2; return g.shot(cx-s/2,y0-m*s,s)
def dogf(g,p,r):                                                   # 산딸나무: 끝이 뾰족한 흰 포 네 장
    o=r.random()*1.57; R=.046*(1+.12*r.normal()); c=lin(C('fdfdf4'))
    for i in range(4):
        t=o+i*np.pi/2; d=np.array([math.cos(t),math.sin(t),0]); q=np.array([-d[1],d[0],0]); u=np.linspace(0,1,7); w=np.array([.10,.62,.92,.86,.58,.26,.0])*R*.56; P=p+d*R*u[:,None]+[0,0,.0016*i]; V=np.concatenate([P-q*w[:,None],P,P+q*w[:,None]]); F=sum([[[k,7+k,k+1],[7+k,8+k,k+1],[7+k,14+k,8+k],[14+k,15+k,8+k]] for k in range(6)],[]); sh=np.concatenate([np.full(7,.93),np.full(7,.80),np.full(7,.97)])*np.tile(np.linspace(.82,1.,7),3); g.add(V,F,c[None]*sh[:,None])
    th=np.arange(10)*2*np.pi/10; V=np.concatenate([[p+[0,0,.012]],p+np.stack([np.cos(th)*R*.16,np.sin(th)*R*.16,0*th+.008],1)]); g.add(V,[[0,i+1,(i+1)%10+1] for i in range(10)],lin(C('a9c258')))
def dog(g,P,r):
    if r.random()<.75:
        for k in range(1+int(r.random()*1.4)): p=P[int(len(P)*(.35+.6*r.random()))]+[r.normal()*.012,r.normal()*.012,.05]; dogf(g,p,r)
def pinet(seed,n=6):
    g=G(seed); r=g.r; B=[]; 
    for i in range(n): a=(i-(n-1)/2)*.42+r.normal()*.1; l=.16+.12*r.random(); q=[np.zeros(3)]; 
    for i in range(n):
        a=(i-(n-1)/2)*.40+r.normal()*.10; l=.17+.13*r.random()*(1-abs(i-(n-1)/2)/n); q=[np.zeros(3)]
        for k in range(6): a+=r.normal()*.05-.02*a; q.append(q[-1]+np.array([math.sin(a)*l/6,math.cos(a)*l/6,r.normal()*.004])); 
        P=np.array(q); g.tube(P,np.linspace(.005,.003,7),lin(C('7a5a40'))); B.append(P)
    for P in B:
        for k in range(520):
            t=.25+.75*r.random()**.7; u=t*6; j=min(int(u),5); p=P[j]+(P[j+1]-P[j])*(u-j); d=nrm(P[j+1]-P[j]); q=nrm(d*(.35+.8*r.random())+nrm(r.normal(size=3))*.85); l=.085*(1+.18*r.normal()); s=nrm(np.cross(q,[0,0,1.]))*.0011; e=p+q*l; c=lin(C('3f7a35'))+(lin(C('86b254'))-lin(C('3f7a35')))*np.clip(.35+.3*r.normal()+.25*(t-.5),0,1); g.add(np.array([p-s,p+s,e+s*.4,e-s*.4]),[[0,1,2],[0,2,3]],c)
    return g
def feather(seed,col,col2,n=11,nl=26,lw=.0042,LL=.030,L=.30):       # 메타세쿼이아·측백처럼 깃 모양
    g=G(seed); r=g.r; main=np.stack([.01*np.sin(np.linspace(0,3,9)),np.linspace(0,L,9),0*np.arange(9)],1); g.tube(main,np.linspace(.003,.001,9),lin(C('8a6a4a')))
    for i in range(n*2):
        t=.05+.9*i/(n*2); s=1 if i%2 else -1; p=np.array([0,L*t,0]); a=s*(1.0+.15*r.normal()); l=L*.48*(1-.55*t)*(.85+.3*r.random()); d=np.array([math.sin(a),math.cos(a),r.normal()*.12]); q=np.array([p+d*l*k/5+[0,-.05*l*(k/5)**2,0] for k in range(6)]); g.tube(q,np.linspace(.0013,.0006,6),lin(C('8fae4e')),3)
        for k in range(nl): u=(k+.5)/nl; b=p+d*l*u+[0,-.05*l*u*u,0]; ss=1 if k%2 else -1; e=nrm(np.array([d[1]*ss,-d[0]*ss,0])*1.+d*.35+r.normal(size=3)*[.06,.06,.25]); c=lin(C(col))+(lin(C(col2))-lin(C(col)))*np.clip(.4+.3*r.normal()+.3*u,0,1); g.leaf(b,e,[0,0,1],LL*(1-.45*u),lw*1.0,c,'long',.1,.1)
    return g
def dome(seed,leaf,n,R,LL,lw,col,col2,shape='oval',fl=None):         # 둥근 관목을 위에서 비스듬히 본 잎 덩이
    g=G(seed); r=g.r
    for i in range(n): a=r.random()*6.28; q=math.sqrt(r.random())*R*(1+.08*math.sin(a*7)+.06*r.normal()); p=np.array([math.cos(a)*q,math.sin(a)*q,(1-(q/R)**2)*.10+r.random()*.03]); d=np.array([math.cos(a),math.sin(a),.2])*(.3+q/R)+r.normal(size=3)*[.6,.6,.35]; c=lin(C(col))+(lin(C(col2))-lin(C(col)))*np.clip(.4+.33*r.normal()+1.8*(p[2]-.06),0,1); g.leaf(p,d,nrm(np.array([0,0,1.])+r.normal(size=3)*.4),LL*(.75+.45*r.random()),LL*lw,c,shape,.3*r.random(),.2)
    if fl: fl(g,r,R)
    return g
def f_hyd(cs):
    def f(g,r,R):
        for i in range(5): 
            a=i*1.26+r.normal()*.2; q=R*(.52+.1*r.normal()) if i else 0; o=np.array([math.cos(a)*q,math.sin(a)*q,.13]); c=lin(C(cs[i%len(cs)]))
            for k in range(105): d=nrm(r.normal(size=3)*[1,1,.6]+[0,0,.75]); g.flower(o+d*R*.34,d,R*.062,4,c*(.82+.35*r.random()),None,1.,.05,'round')
    return f
def f_rose(cs):
    def f(g,r,R):
        for i in range(11):
            a=r.random()*6.28; q=R*.88*math.sqrt(r.random()); o=np.array([math.cos(a)*q,math.sin(a)*q,.13]); c=lin(C(cs[i%len(cs)])); n=nrm(np.array([r.normal()*.35,r.normal()*.35,1]))
            for k in range(3): g.flower(o+n*.008*k,n,.042*(1-.24*k),6,c*(.78+.14*k),None if k<2 else cs[i%len(cs)],1.15,.18+.35*k,'round',.3)
    return f
def herb(seed,h,n,stem,fl,leafc='6da03c',lh=.35,lw=.012,blades=60):
    g=G(seed); r=g.r
    for i in range(blades): x=r.uniform(-.42,.42); a=r.normal()*.28; l=h*lh*(1.1+.8*r.random()); m=7; t=np.linspace(0,1,m); P=np.stack([x+np.sin(a)*l*t+a*.35*l*t*t,l*t*np.cos(a)-.18*l*t**3*abs(a)*2,r.uniform(-.1,.1)+0*t],1); W=lw*(1-t**2)*(.7+.6*r.random()); c=lin(C(leafc))*(.62+.75*r.random()); V=np.concatenate([P-[1,0,0]*W[:,None]/2,P+[1,0,0]*W[:,None]/2]); F=sum([[[k,k+m,k+1],[k+m,k+m+1,k+1]] for k in range(m-1)],[]); g.add(V,F,c[None]*(.55+.6*np.tile(t,2))[:,None])
    for i in range(n): x=(i+.5)/n*.86-.43+r.normal()*.02; a=r.normal()*.10; l=h*(.72+.3*r.random()); P=np.stack([x+math.sin(a)*l*np.linspace(0,1,6),np.linspace(0,l,6),np.full(6,r.uniform(-.08,.12))],1); g.tube(P,np.full(6,.0022),lin(C(stem)),4); fl(g,P[-1],r,i)
    return g
def fl_daisy(g,p,r,i): g.flower(p,[r.normal()*.5,-.25+r.normal()*.3,1],.034*(1+.12*r.normal()),15,lin(C('fdfdfa')),'f4c21f',1.15,.05,'long',.30)
def fl_core(g,p,r,i): g.flower(p,[r.normal()*.5,-.25+r.normal()*.3,1],.032,8,lin(C('fcc419')),'e08a12',1.25,.1,'oval',.28)
def fl_salvia(g,p,r,i):
    for k in range(70): t=r.random(); a=r.random()*6.28; q=.013*(1-.6*t); b=p+np.array([math.cos(a)*q,-.17*(1-t)+.02,math.sin(a)*q]); g.leaf(b,[math.cos(a),.5,math.sin(a)],[0,1,.3],.016,.011,lin(C(['7a5bd0','9a7be6','6a48bd'][k%3])),'round',.2,.3)
def fl_iris(g,p,r,i):
    for k in range(3): a=k*2.09+r.random(); g.leaf(p,[math.cos(a),-.15,.75*math.sin(a)+.3],[0,.4,1],.055,.036,lin(C('6a5ad6')),'round',.9,.1); g.leaf(p,[math.cos(a+1)*.35,1,.3*math.sin(a+1)],[0,.1,1],.045,.022,lin(C('8f82ee')),'oval',.1,.2)
def fl_pink(g,p,r,i): g.flower(p,[r.normal()*.5,-.25+r.normal()*.3,1],.030,8,lin(C(['f58ab8','f7b2d0','ffffff','e85f9c'][i%4])),'f4d03a',1.3,.08,'round',.26)
def fl_plume(g,p,r,i):
    for k in range(260): t=r.random(); b=p+np.array([r.normal()*.006,-.20*(1-t)+.02,r.normal()*.006]); d=nrm(np.array([r.normal()*.7,1.,r.normal()*.5])); e=b+d*.05*(1.1-t*.6); s=np.array([.0007,0,0]); g.add(np.array([b-s,b+s,e]),[[0,1,2]],lin(C('d9cfa0'))*(.8+.35*r.random()))
def fl_none(g,p,r,i): pass
LEAF=[lambda:spray(1,0,24,.30,'oval','5f9c33','9fd057',.46,LL=.058),lambda:spray(2,0,22,.30,'oval','679f38','a8d65f',.46,LL=.060,spread=1.15),lambda:spray(3,0,13,.30,'maple','62a237','a6d458',twig='7a4b3a',LL=.062),lambda:spray(4,0,12,.30,'maple','6aa93c','b4dc64',twig='7a4b3a',LL=.066,spread=1.2),
 lambda:pinet(5),lambda:pinet(6,5),lambda:spray(7,0,15,.30,'oval','5e9b3a','93c95a',.58,LL=.072),lambda:spray(8,0,13,.30,'oval','5e9b3a','93c95a',.58,LL=.070,extra=dog),
 lambda:feather(9,'6cab3f','a9d765'),lambda:dome(10,0,620,.22,.034,.62,'4d8a2c','8fc04a','round'),lambda:dome(11,0,330,.24,.085,.62,'4f8f38','86bd55'),lambda:dome(12,0,300,.24,.085,.62,'4f8f38','86bd55','oval',f_hyd(['7f9df0','a78bea','ef9ccb','8fc3f5','f3f6ff'])),
 lambda:dome(13,0,430,.24,.052,.55,'437f33','7fb24c','oval',f_rose(['e8304a','f0607a','f7a0b4','e8304a'])),lambda:dome(14,0,560,.22,.040,.42,'5a9a35','9fce56','oval'),lambda:feather(15,'4c8a4a','8fbf6a',9,30,.006,.020,.26),lambda:dome(16,0,420,.24,.060,.50,'7fb23e','d6e26a','oval')]
HERB=[lambda:herb(21,.62,11,'7fae4a',fl_daisy,lh=.36),lambda:herb(22,.58,11,'7fae4a',fl_core,lh=.36,lw=.010),lambda:herb(23,.62,12,'6f9a50',fl_salvia,lh=.33,lw=.018),lambda:herb(24,.70,6,'6da24a',fl_iris,'62a045',.52,.020,44),lambda:herb(25,.50,14,'7fae4a',fl_pink,lh=.40,lw=.010),lambda:herb(26,.85,8,'c2bd7c',fl_plume,'8db04e',.46,.008,120),lambda:herb(27,.50,1,'6da24a',fl_none,'5b9437',.62,.018,95),lambda:herb(28,.55,1,'6da24a',fl_none,'87bb46',.60,.034,46)]
def job(a): k,i=a; g=(LEAF if k=='leaf' else HERB)[i](); return tile(g) if k=='leaf' else g.shot(-.5,-.0,1.)
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    J=[('leaf',i) for i in range(16)]+[('herb',i) for i in range(8)]
    raster(np.zeros((1,3,3)),np.zeros((1,3,3)),np.zeros((1,3,3)),8,8)
    with ProcessPoolExecutor(10) as e: R=list(e.map(job,J))
    for k,nx,ny,o in(('leaf',4,4,0),('herb',4,2,16)):
        A=np.zeros((ny*Z,nx*Z,4)); N=np.zeros((ny*Z,nx*Z,3)); 
        for i in range(nx*ny): c,a,n=R[o+i]; s=np.s_[i//nx*Z:(i//nx+1)*Z,i%nx*Z:(i%nx+1)*Z]; A[s]=np.dstack([c,a]); N[s]=n*.5+.5
        Image.fromarray((A.clip(0,1)*255+.5).astype('u1')).save(f'{O}/{k}_a.png'); Image.fromarray((N.clip(0,1)*255+.5).astype('u1')).save(f'{O}/{k}_n.png')
        im=Image.fromarray(((A[...,:3]*A[...,3:]+np.array([.93,.95,.98])*(1-A[...,3:])).clip(0,1)*255).astype('u1')); im.save(f'{O}/{k}.jpg',quality=88)

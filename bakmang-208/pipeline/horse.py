# 말: Lyndon Daniels 의 CC0 말 모델에 관절 25개를 새로 넣고, 마구를 입히고, 걸음을 계산해 굽는다
# 결과: work/ch_horse{,_1,_2,_3}.npz, work/horse_anim.json/.raw
import bpy, os, sys, json, math, numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import skel, cg; from skel import quat; H=os.path.abspath(os.path.dirname(__file__)+'/..'); K=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit')); W=H+'/work'
from mathutils.bvhtree import BVHTree
U=.182; XS=.90; Pt=lambda z,y,x=0.:np.array([x*U*XS,(y+5.)*U,z*U])
B=[('Pelvis',None,Pt(-2.9,2.2)),('Loin','Pelvis',Pt(-1.2,2.3)),('Chest','Loin',Pt(1.1,2.2)),('Neck1','Chest',Pt(3.0,2.1)),('Neck2','Neck1',Pt(4.6,3.0)),('Head','Neck2',Pt(6.1,3.5)),('Tail1','Pelvis',Pt(-4.5,2.3)),('Tail2','Tail1',Pt(-5.4,.7)),('Tail3','Tail2',Pt(-5.8,-1.2))]
for s,x in(('L',1),('R',-1)):
    B+=[(s+'FU','Chest',Pt(3.0,1.1,1.0*x)),(s+'FF',s+'FU',Pt(2.45,-.6,1.15*x)),(s+'FC',s+'FF',Pt(2.1,-2.65,1.2*x)),(s+'FH',s+'FC',Pt(1.9,-4.05,1.2*x)),(s+'HU','Pelvis',Pt(-3.2,1.7,.9*x)),(s+'HT',s+'HU',Pt(-2.5,-.1,1.15*x)),(s+'HC',s+'HT',Pt(-3.3,-2.15,1.2*x)),(s+'HH',s+'HC',Pt(-2.85,-4.0,1.15*x))]
NM=[b[0] for b in B]; HB={n:i for i,n in enumerate(NM)}; PA=[-1 if b[1] is None else HB[b[1]] for b in B]; RP=np.array([b[2] for b in B]); NB=len(B)
cg.BI=HB; from cg import *; exec(open(os.path.dirname(os.path.abspath(__file__))+'/lod.py').read())
def obj():
    f=K+'/src/horse/rt/horse/LD_HorseRtime02.obj'; V=[];T=[];o='';O={}
    for l in open(f):
        t=l.split()
        if not t: continue
        if t[0]=='v': V.append([float(x) for x in t[1:4]])
        elif t[0]=='vt': T.append([float(x) for x in t[1:3]])
        elif t[0]=='o': o=t[1]
        elif t[0]=='f': c=[[int(y or 1)-1 for y in (x.split('/')+['1'])[:2]] for x in t[1:]]; O.setdefault(o,[]).extend([[c[0],c[i],c[i+1]] for i in range(1,len(c)-1)])
    V=np.array(V); V=np.stack([V[:,0]*XS,V[:,1]+5.,V[:,2]],1)*U; leg=np.clip((.95-V[:,1])/.95,0,1); V[:,0]=V[:,0]*(1-.0*leg); return V,np.array(T),{k:np.array(v) for k,v in O.items()}
V_,T_,O_=obj()
def seg(p,a,b): ab=b-a; t=np.clip(((p-a)@ab)/(ab@ab),0,1); return np.linalg.norm(p-(a+t[:,None]*ab),axis=1)
SEG=[('Pelvis','Pelvis','Tail1',.27),('Loin','Loin','Pelvis',.27),('Chest','Chest','Loin',.27),('Chest',Pt(1.1,2.2),Pt(2.8,1.2),.27),('Neck1','Neck1','Neck2',.17),('Neck2','Neck2','Head',.14),('Head','Head',Pt(7.9,1.6),.14)]
def weights(P,mode='body'):
    n=len(P); W_=np.zeros((n,NB)); g=lambda x:RP[HB[x]] if isinstance(x,str) else x
    if mode=='body':
        for nm,a,b,r in SEG: d=seg(P*np.array([.75,1,1]),g(a),g(b)); W_[:,HB[nm]]=np.maximum(W_[:,HB[nm]],1/(d/r+.02)**5)
        for s,x in(('L',1),('R',-1)):
            for k,a,b,r in((s+'FU',s+'FU',s+'FF',.125),(s+'FF',s+'FF',s+'FC',.085),(s+'FC',s+'FC',s+'FH',.055),(s+'FH',s+'FH',Pt(2.15,-4.8,1.2*x),.075),(s+'HU',s+'HU',s+'HT',.19),(s+'HT',s+'HT',s+'HC',.105),(s+'HC',s+'HC',s+'HH',.06),(s+'HH',s+'HH',Pt(-2.2,-4.8,1.15*x),.08)):
                d=seg(P,g(a),g(b)); side=np.clip(P[:,0]*x/.05+.0,0,1); W_[:,HB[k]]=1/(d/r+.02)**5*side
    elif mode=='tail':
        for nm,a,b in(('Tail1','Tail1','Tail2'),('Tail2','Tail2','Tail3'),('Tail3','Tail3',Pt(-6,-3.6))): W_[:,HB[nm]]=1/(seg(P,g(a),g(b))+.02)**3
    else:
        for nm,a,b,r in SEG[2:]: W_[:,HB[nm]]=1/(seg(P,g(a),g(b))/r+.02)**5
    return W_/W_.sum(1,keepdims=True)
def top4(W_):
    i=np.argsort(-W_,1)[:,:4]; w=np.take_along_axis(W_,i,1); w[w<.02]=0; return i,w/w.sum(1,keepdims=True)
def mesh():
    mb=MB(); body=O_['Plane']; vi=np.unique(body[:,:,0]); P=V_; W_=weights(P); E=np.concatenate([body[:,[0,1],0],body[:,[1,2],0],body[:,[2,0],0]]); E=np.concatenate([E,E[:,::-1]]); dg=np.bincount(E[:,0],minlength=len(P))[:,None]
    for _ in range(5): s=np.zeros_like(W_); np.add.at(s,E[:,0],W_[E[:,1]]); W_=np.where(dg>0,W_*.4+.6*s/np.maximum(dg,1),W_)
    bi,bw=top4(W_); T=body[:,:,0]; N=np.zeros_like(P); g=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); [np.add.at(N,T[:,i],g) for i in range(3)]; N=un(N); Bd=Body(P,T,bi,bw)
    def put(F,lay,wi,ww,nn=None,t=(1,1,1),m=(0,0,0)): c=F.reshape(-1,2); _,fi,inv=np.unique(c,axis=0,return_index=True,return_inverse=True); c=c[fi]; mb.add(P[c[:,0]],(N if nn is None else nn)[c[:,0]],T_[c[:,1]],wi[c[:,0]],ww[c[:,0]],(lay,)+m,t,None,inv.reshape(-1))
    put(body,9,bi,bw,m=(0,0,9.))                          # 9: 몸 털
    for k,mo in(('BezierCurve.005_Mesh.005','tail'),('BezierCurve_Mesh','mane')):
        F=O_[k]; i2,w2=top4(weights(P,mo)); F=np.concatenate([F]); c=P[F[:,:,0]]; g=np.cross(c[:,1]-c[:,0],c[:,2]-c[:,0]); Nn=np.zeros_like(P); [np.add.at(Nn,F[:,i,0],g) for i in range(3)]; Nn=un(un(Nn)*.5+np.array([0,.5,0])+un(P-np.array([0,1.,0])*0-np.array([0,1.2,.3]))*.4); put(F,10,i2,w2,Nn,m=(0,0,9.))
    for k in('Sphere','Sphere.002_Sphere.004'):
        F=O_[k]; v=np.unique(F[:,:,0]); c=P[v].mean(0); Nn=un(P-c); q=P[v]; t=np.where((un(q-c)@un(np.array([np.sign(c[0]),0,.35])))[:,None]>.80,np.array([[.02,.012,.01]]),np.array([[.10,.05,.03]])); idx=np.searchsorted(v,F[:,:,0]); a,b=rigid(len(v),'Head'); mb.add(c+(q-c)*np.array([.96,1,1]),Nn[v],np.zeros((len(v),2)),a,b,mat('metal',.0,0,0),t,None,idx)
    # 마구: 안장깔개(세력 색), 안장, 가슴걸이, 굴레
    C=mat('cloth',0,0,.8); Fc=(GI['damask'],0,0,9.); LE=mat('leather',0,0,.6); M=mat('metal',.8,0,.3); GO=(.62,.46,.22); br=(.13,.075,.045); red=(.42,.05,.035); TR_=['Pelvis','Loin','Chest','LFU','RFU','LHU','RHU','Neck1']
    ctr=lambda z:np.array([0,1.12,z]); f=dict(fw=(0,1,0)); far=.8
    wf=lambda p,q:[('Loin',np.clip((.16-p[2])/.24,0,1)),('Chest',1-np.clip((.16-p[2])/.24,0,1))]
    tube(mb,Bd,TR_,ctr(-.42),ctr(.30),(0,1,0),-74,74,.016,(GI['cloth'],0,0,8.),(.55,.55,.55),na=31,nt=13,sm=3,th=.008,trim=(C,(.55,.42,.22)),wfn=wf,flare=lambda a,q:.012*abs(math.sin(a))**2)
    tube(mb,Bd,TR_,ctr(-.30),ctr(.22),(0,1,0),-62,62,.034,LE,br,na=23,nt=11,sm=4,th=.012,trim=(LE,(.07,.04,.03)),wfn=wf,flare=lambda a,q:(.045*max(0,(q-.80)/.2)**1.6+.055*max(0,(.18-q)/.18)**1.4)*math.cos(a)**2)
    for a0 in(-1,1):                                       # 등자
        h=Bd.ray(TR_,ctr(.02),np.array([a0*1.,.0,0]),far) or .3; p=np.array([a0*(h+.03),1.10,.05]); q=p+np.array([a0*.03,-.44,.02]); rod(mb,p,q,.010,.010,'Chest',LE,br,5); lathe(mb,[(.055,.010),(.064,0),(.055,-.010),(.048,0),(.055,.010)],q-np.array([0,.055,0]),'Chest',M,(.30,.27,.22),14,ax=(0,0,1))
    def strap(z0,y0,z1,y1,r=.014,w=.022,m=LE,t=br,na=41):   # 몸을 두르는 띠
        P_=[]; o0=np.array([0,1.10,0.])
        for a in np.radians(np.linspace(0,360,na)): u=.5-.5*math.cos(a); d=np.array([math.sin(a),math.cos(a),0]); P_.append((d,u))
        return P_
    def band(o,ax_,fw,m,t,push,w,a0=0,a1=360,bones=TR_,b=None,na=41): ax_=un(np.array(ax_,float)); tube(mb,Bd,bones,np.array(o)-ax_*w,np.array(o)+ax_*w,fw,a0,a1,push,m,t,na=na,nt=3,sm=2,th=.004,wb=b)
    band((0,1.10,.10),(0,0,1),(0,1,0),LE,br,.022,.018); band((0,1.14,.62),(0,.55,.85),(0,-.85,.55),LE,red,.018,.022,-118,118,TR_); band((0,1.14,-.66),(0,.30,1),(0,1,0),LE,red,.016,.016,-112,112,TR_)
    for a in np.linspace(-100,100,11):                      # 가슴걸이 술
        x=math.radians(a); axn=un(np.array([0,.55,.85])); fw=un(np.array([0,-.85,.55])); r=np.cross(fw,axn); d=fw*math.cos(x)+r*math.sin(x); o=np.array([0,1.14,.62]); h=(Bd.ray(TR_,o,d,far) or .3)+.028; p=o+d*h; rod(mb,p+np.array([0,.01,0]),p+np.array([0,-.115,0])+d*.012,.011,.017,'Chest',C,red,6); lathe(mb,[(1e-4,.012),(.014,.006),(.016,-.006)],p,'Chest',M,GO,8,ax=d)
    hd=['Head','Neck2']; hA=RP[HB['Head']]; nose=Pt(7.75,1.75); axh=un(nose-hA); tube(mb,Bd,hd,hA+axh*.36,hA+axh*.385,np.cross(axh,[1,0,0]),0,360,.008,LE,br,na=21,nt=2,sm=1,th=.004,wb='Head',far=.4); tube(mb,Bd,hd,hA+axh*.13,hA+axh*.155,np.cross(axh,[1,0,0]),0,360,.008,LE,br,na=21,nt=2,sm=1,th=.004,wb='Head',far=.4)
    for s in(-1,1):
        q=[hA+axh*.14,hA+axh*.37]; pt=[]
        for o in q: h=Bd.ray(hd,o,np.array([s*1.,0,0]),.4) or .09; pt.append(o+np.array([s*(h+.010),0,0]))
        rod(mb,pt[0],pt[1],.007,.007,'Head',LE,br,5); lathe(mb,[(.022,.004),(.026,0),(.022,-.004),(.016,0),(.022,.004)],pt[1],'Head',M,GO,12,ax=(1,0,0)); R_=[pt[1],np.array([s*.17,1.36,1.02]),np.array([s*.20,1.44,.66]),np.array([s*.06,1.56,.24])]     # 고삐
        for i,(a,b) in enumerate(zip(R_,R_[1:])): rod(mb,a,b,.006,.006,['Neck2','Neck1','Chest'][i],LE,br,4)
    return mb
# ── 걸음
def ax(a,t): a=un(np.array(a,float)); k=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]); return np.eye(3)+math.sin(t)*k+(1-math.cos(t))*(k@k)
RX=lambda t:ax((1,0,0),t)                                  # + 는 앞(+z)이 내려간다
def two(S,l1,l2,T,pole):
    d=T-S; L=np.linalg.norm(d); L2=min(max(L,abs(l1-l2)+.01),(l1+l2)*.999); n=d/L; p=un(pole-n*(pole@n)); c=np.clip((l1*l1+L2*L2-l2*l2)/(2*l1*L2),-1,1); return S+n*l1*c+p*l1*math.sqrt(1-c*c),S+n*L2
def frm(a,b): a,b=un(a),un(b); c=np.cross(a,b); K_=np.array([[0,-c[2],c[1]],[c[2],0,-c[0]],[-c[1],c[0],0]]); return np.eye(3)+K_+K_@K_/(1+a@b)
sm=lambda x:x*x*(3-2*x)
def pose(k):
    R=[np.eye(3)]*NB; P=RP.copy(); R[0]=RX(k['pit']); P[0]=RP[0]+np.array([0,k['y'],k.get('z',0)]); piv=np.array([0,1.2,0.]); P[0]=piv+R[0]@(RP[0]-piv)+np.array([0,k['y'],k.get('z',0)])
    def ch(n,r): i=HB[n]; p=PA[i]; R[i]=R[p]@r; P[i]=P[p]+R[p]@(RP[i]-RP[p])
    ch('Loin',RX(k['s1'])); ch('Chest',RX(k['s2'])); ch('Neck1',RX(k['n1'])@ax((0,1,0),k.get('ny',0))); ch('Neck2',RX(k['n2'])); ch('Head',RX(k['h'])); ch('Tail1',RX(k['t'])@ax((0,1,0),k.get('ty',0))); ch('Tail2',RX(k['t']*.5+k.get('t2',0))@ax((0,1,0),k.get('ty',0)*.8)); ch('Tail3',RX(k.get('t2',0)))
    for s in 'LR':
        for f in 'FH':
            q=k[s+f]; u=HB[s+f+'U']; pa=PA[u]; S=P[pa]+R[pa]@(RP[u]-RP[pa]); P[u]=S; m,c,h=u+1,u+2,u+3; x=RP[h][0]; ho=np.array([x*q.get('xs',1.),RP[h][1]+q['y'],(RP[h][2])+q['z']]); cd=RX(q['c'])@(RP[c]-RP[h]); kn=ho+cd; l1=np.linalg.norm(RP[m]-RP[u]); l2=np.linalg.norm(RP[c]-RP[m]); E,Kn=two(S,l1,l2,kn,np.array([0,.0,-1.]) if f=='F' else np.array([0,.1,1.])); P[m]=E; P[c]=Kn; P[h]=Kn-cd; R[u]=frm(RP[m]-RP[u],E-S); R[m]=frm(RP[c]-RP[m],Kn-E); R[c]=RX(q['c']); R[h]=RX(q['h'])
    return np.array(R),P
def leg(ph,duty,rch,lift,fold,front,off=0.):               # 한 발의 자리와 정강이 각도
    ph%=1.
    if ph<duty: u=ph/duty; z=rch*(1-2*u); return dict(z=z+off,y=.0 if u<.8 else .05*((u-.8)/.2)**2,c=(z/rch)*(-.42 if front else -.30)+(0 if front else .04),h=0 if u<.65 else 1.0*((u-.65)/.35)**1.5)
    u=(ph-duty)/(1-duty); z=-rch+2*rch*sm(min(1,u*1.10)) if u<.91 else rch*(1+.06*math.sin((u-.91)/.09*math.pi)); b=math.sin(math.pi*min(1,u*1.05))**.9*(1.25-.5*u); f=math.sin(math.pi*min(1,u**.8*1.02))
    return dict(z=z+off,y=lift*max(0,b)+.05*(1-u)**6,c=(.42 if front else .30)*(1-2*sm(u))+fold*max(0,f),h=(1.0*(1-u)**2+fold*1.15*max(0,math.sin(math.pi*min(1,u*1.15)))))
TAU=2*math.pi; co=lambda p,o:math.cos(TAU*(p-o))
def gallop(p): d=.27; return dict(y=.055*co(p,.90)-.03,pit=-.075*co(p,.10),s1=.09*co(p,.93),s2=-.02+.05*co(p,.60),n1=.16+.10*co(p,.62),n2=.06+.05*co(p,.70),h=-.26-.08*co(p,.62),t=.80+.12*co(p,.3),t2=.16*co(p,.55),ty=.05*co(p,.2),RH=leg(p-.0,d,.72,.42,1.0,0,.12),LH=leg(p-.13,d,.72,.42,1.0,0,.12),RF=leg(p-.40,d,.74,.46,1.45,1,.06),LF=leg(p-.55,d,.78,.46,1.45,1,.08))
def walk(p): d=.62; return dict(y=.012*co(p*2,.1),pit=.008*co(p*2,.2),s1=0,s2=0,n1=.10+.05*co(p*2,.3),n2=.02,h=-.08,t=.02,ty=.10*co(p,.3),RH=leg(p,d,.42,.12,.45,0),RF=leg(p-.25,d,.42,.14,.75,1),LH=leg(p-.5,d,.42,.12,.45,0),LF=leg(p-.75,d,.42,.14,.75,1))
S0=dict(z=0,y=0,c=0,h=0)
def idle(p): return dict(y=.004*co(p,0),pit=0,s1=0,s2=0,n1=.05+.07*co(p,.1)+.05*co(p*3,.4),n2=.03*co(p*2,.3),h=-.05+.06*co(p*2,.6),ny=.16*co(p,.35),t=.03,ty=.22*co(p*3,.1),RH=S0,LH=S0,LF=S0,RF=dict(S0,**(leg(.62+.38*max(0,min(1,(p-.5)*4)),.62,.02,.14,.8,1) if .5<p<.75 else S0)))
def rear(p):                                               # 앞발 들기
    a=sm(min(1,p/.32)) if p<.6 else 1-sm(min(1,(p-.6)/.32)); w=math.sin(p*TAU*2.6)*a; return dict(y=.34*a,z=-.30*a,pit=-.78*a,s1=-.06*a,s2=-.08*a,n1=.12+.42*a,n2=.05+.16*a,h=-.10+.05*a,t=.35*a,t2=-.2*a,RH=dict(S0,z=.30*a,xs=1.1),LH=dict(S0,z=.16*a,xs=1.1),RF=dict(z=.10*a-.12*w,y=1.02*a+.12*w,c=.9*a+.5*w,h=1.5*a),LF=dict(z=.22*a+.12*w,y=1.12*a-.12*w,c=1.1*a-.5*w,h=1.6*a))
def halt(p): a=math.sin(math.pi*min(1,p*1.1))**.7 if p<.91 else 0; b=.0; return dict(y=-.10*a,z=-.02*a,pit=-.16*a,s1=-.05*a,s2=0,n1=.05-.22*a,n2=.12*a,h=.20*a,t=.4*a,RH=dict(S0,z=.52*a),LH=dict(S0,z=.40*a),RF=dict(S0,z=.30*a,c=-.3*a),LF=dict(S0,z=.42*a,c=-.36*a))
if __name__=='__main__':
    o=mesh().out(); o['ao']=ao_(o) if 'ao_' in globals() else None; 
    src=open(os.path.dirname(os.path.abspath(__file__))+'/chars.py').read(); a=src.index('def ao('); ex={}; exec('import math,numpy as np\nfrom mathutils.bvhtree import BVHTree\nfrom cg import un\n'+src[a:src.index('exec(',a)],ex); o['ao']=ex['ao'](o)
    hair=(o['m'][:,0]==10); fb=(o['i'].reshape(-1,3)); hb=dict(o); L=[o]; solid=dict(o); solid['i']=fb[~hair[fb].any(1)].reshape(-1); hi=fb[hair[fb].any(1)]
    v,j=np.unique(hi,return_inverse=True); hr={x:o[x][v] for x in('p','n','uv','bi','bw','m','t','f','ao')}; hr['i']=j.reshape(-1); L+=[join(q,h) for q,h in zip(lods(solid,(2600,800,260))[1:],lods(hr,(1800,420,120))[1:])]
    for k,q in enumerate(L): np.savez_compressed(f'{W}/ch_horse{"" if k==0 else "_"+str(k)}.npz',P=RP,R=np.repeat(np.eye(3)[None],NB,0),tex=np.array([]),**q); print('말',k,len(q['p']),len(q['i'])//3)
    C_=[];raw=b'';off=0
    for n,fn,N,ln,lp in(('gallop',gallop,28,.46,1),('walk',walk,36,1.15,1),('idle',idle,81,5.0,1),('rear',rear,61,1.9,0),('halt',halt,31,.95,0)):
        F=[pose(fn(i/(N-1))) for i in range(N)]; q=quat(np.array([f[0] for f in F])).reshape(N,NB,4); p=np.array([f[1] for f in F]); d=np.concatenate([q,p],2).astype('<f4'); raw+=d.tobytes(); C_.append(dict(n=n,o=off,f=N,r=(N-1)/ln,l=lp)); off+=d.size
    open(W+'/horse_anim.raw','wb').write(raw); json.dump(dict(clips=C_,bones=NM,par=PA,p=RP.round(4).tolist()),open(W+'/horse_anim.json','w')); print('걸음',len(raw)>>10,'KB')

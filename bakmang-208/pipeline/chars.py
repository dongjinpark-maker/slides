# 인물 메시: Rocketbox 인체 + 후한 말 갑옷·옷·무기 → work/ch_<이름>.npz. 인자: 이름들(없으면 전부)
import bpy, os, sys, glob, json, math, numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from skel import *; from cg import *
H=os.path.abspath(os.path.dirname(__file__)+'/..'); K=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit')); RB=K+'/src/rocketbox/Assets/'; W=H+'/work'
VIS=['AA_VI_%02d_'%i for i in range(1,15)]+['AK_09_','AK_10_','AK_03_','AU_04_BrowLowerer','AK_44_','AK_45_','AK_30_','AK_31_','AK_25_','AK_19_','AK_20_','AK_50_','AK_51_','AU_41_']   # 1..14 입 모양, 깜빡임, 눈썹, 웃음, 찡그림, 턱, 실눈, 코, 눈꺼풀
TORSO=['Pelvis','Spine','Spine1','Spine2','L Clavicle','R Clavicle','Neck']; LEG=['L Thigh','R Thigh','L Calf','R Calf']; HD=['Head']
def load(src):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=glob.glob(RB+'Avatars/*/'+src+'/Export/*_facial.fbx')[0]); a=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; o=[o for o in bpy.data.objects if o.type=='MESH'][0]; me=o.data; mw=np.array(o.matrix_world); R,P=rest_of(a)
    n=len(me.vertices); co=np.empty(n*3,'f4'); me.shape_keys.key_blocks[0].data.foreach_get('co',co); co=co.reshape(-1,3); X=(G@(mw[:3,:3]@co.T+mw[:3,3:4])).T
    own=[owner(g.name) for g in o.vertex_groups]; bi=np.zeros((n,4),int); bw=np.zeros((n,4))
    for v in me.vertices:
        d={}
        for g in v.groups: d[own[g.group]]=d.get(own[g.group],0)+g.weight
        L=sorted(d.items(),key=lambda e:-e[1])[:4]; z=sum(e[1] for e in L) or 1
        for i,(b,w) in enumerate(L): bi[v.index,i]=b; bw[v.index,i]=w/z
    me.calc_loop_triangles(); T=np.empty(len(me.loop_triangles)*3,'i4'); me.loop_triangles.foreach_get('loops',T); T=T.reshape(-1,3); tm=np.empty(len(T),'i4'); me.loop_triangles.foreach_get('material_index',tm); lv=np.empty(len(me.loops),'i4'); me.loops.foreach_get('vertex_index',lv); uv=np.empty(len(me.loops)*2,'f4'); me.uv_layers[0].data.foreach_get('uv',uv); uv=uv.reshape(-1,2); cn=np.empty(len(me.loops)*3,'f4'); me.corner_normals.foreach_get('vector',cn); cn=cn.reshape(-1,3); Nn=un((G@(mw[:3,:3]/np.linalg.norm(mw[:3,0]))@cn.T).T)
    kb=me.shape_keys.key_blocks; names=[k.name for k in kb]; MD=[]
    for p in VIS: k=[x for x in names if x.startswith(p) or x==p][0]; q=np.empty(n*3,'f4'); kb[k].data.foreach_get('co',q); MD.append((G@mw[:3,:3]@(q.reshape(-1,3)-co).T).T)
    mats=[m.name.split('_',1)[1] if not m.name.startswith('sm') else m.name.split('_',1)[1] for m in me.materials]; return dict(X=X,bi=bi,bw=bw,T=T,tm=tm,lv=lv,uv=uv,N=Nn,MD=np.stack(MD),mats=mats,R=R,P=P,src=src)
def base(mb,S,keep,tex,flt=None,tint=(1,1,1),emis={}):   # 원래 인체. keep: 재질 이름 → 텍스처 층 이름
    fmap={}; 
    for mi,mn in enumerate(S['mats']):
        if mn not in keep: continue
        sel=S['tm']==mi; T=S['T'][sel]
        if flt is not None: c=S['X'][S['lv'][T]].mean(1); u=S['uv'][T].mean(1); d=S['bi'][S['lv'][T[:,0]],0]; T=T[flt(mn,c,u,d)]
        if not len(T): continue
        L=T.reshape(-1); key=np.concatenate([S['lv'][L][:,None],np.round(S['uv'][L]*8192),np.round(S['N'][L]*50)],1).astype(int); _,fi,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); q=L[fi]; v=S['lv'][q]
        mv=np.abs(S['MD'][:,v]).max((0,2))>2e-4; fid=np.zeros(len(v),int)
        for j in np.where(mv)[0]: fid[j]=fmap.setdefault(int(v[j]),len(fmap)+1)
        lay=tex.setdefault((S['src'],keep[mn]),len(tex)+len(GEN)); e=emis.get(mn); mb.add(S['X'][v],S['N'][q],S['uv'][q],S['bi'][v],S['bw'][v],(lay,0,0 if e is None else e[0],1.),tint.get(mn,(1,1,1)) if isinstance(tint,dict) else (tint if e is None else e[1]),fid,inv.reshape(-1))
    vs=np.array([k for k,_ in sorted(fmap.items(),key=lambda e:e[1])],int); return S['MD'][:,vs] if len(vs) else np.zeros((len(VIS),0,3))
def body_of(S,mats=None):
    sel=np.isin(S['tm'],[i for i,m in enumerate(S['mats']) if (m in mats if mats else not any(k in m for k in('pistol','gun','equip','opacity','flash')))]); T=S['lv'][S['T'][sel]]; return Body(S['X'],T,S['bi'],S['bw'])
STEEL=lambda c=(.55,.57,.6):c
# ── 갑옷 부품
def cuirass(mb,B,m,t,tm,tt,y0=.985,y1=1.44,push=.016,rows=0,side=1.30,wide=1):
    top=lambda a:(side+(y1-side)*(abs(math.cos(a))**.55)-y0)/(y1-y0); tube(mb,B,TORSO,(0,y0,.0),(0,y1,-.005),(0,0,1),0,360,push,m,t,na=57,nt=16,y1=top,sm=5,th=.012,trim=(tm,tt),rows=rows,step=.007)
def straps(mb,B,m,t,tm,tt,w=.035,x=.115,push=.018):
    for s in(-1,1):
        P=[]; ang=np.radians(np.linspace(-62,62,15))
        for a in ang:
            row=[]
            for k in(-1,0,1):
                o=np.array([s*(x+k*w),1.36,-.02]); d=np.array([0,math.cos(a),math.sin(a)]); h=B.ray(TORSO,o,d,.5) or .12; row.append(o+d*(h+push))
            P.append(row)
        P=np.array(P); P[1:-1]=(P[:-2]+2*P[1:-1]+P[2:])/4; bi,bw=rigid(45,'Spine2'); uv=np.stack(np.broadcast_arrays(np.linspace(0,1.4,15)[:,None],np.linspace(0,.28,3)[None]),-1); g=np.cross(P[1,0]-P[0,0],P[0,1]-P[0,0]); gridmesh(mb,P,uv,bi.reshape(15,3,4),bw.reshape(15,3,4),m,t,.008,(tm,tt),flip=g[1]<0 if abs(g[1])>abs(g[2]) else np.dot(g,P[0,0]-[s*x,1.36,-.02])<0)
def limb(B,S,a,b): return S['P'][BI[a]],S['P'][BI[b]]
def pauldron(mb,B,S,s,m,t,tm,tt,n=3,push=.022,size=1.,step=.008,spread=1.):
    A,E=limb(B,S,s+' UpperArm',s+' Forearm'); ax=un(E-A); out=np.array([1. if s=='L' else -1.,.75,0]); L=np.linalg.norm(E-A)
    for i in range(n): y0=-.20+i*.20*size; y1=y0+.27*size; tube(mb,B,[s+' UpperArm',s+' Clavicle'],A,E,out,-112*spread,112*spread,push+(n-1-i)*step+.004,m,t,na=21,nt=6,y0=y0,y1=y1,sm=4,th=.010,trim=(tm,tt),wb=None,rmin=.052,flare=lambda a,q:.012*q)
def bracer(mb,B,S,s,m,t,tm,tt,y0=.28,y1=.92,push=.010,glow=None):
    A,E=limb(B,S,s+' Forearm',s+' Hand'); tube(mb,B,[s+' Forearm',s+' UpperArm'],A,E,(1. if s=='L' else -1.,.6,0),0,360,push,m,t,na=21,nt=7,y0=y0,y1=y1,sm=3,th=.008,trim=(tm,tt),wb=s+' Forearm',rmin=.034)
    if glow is not None: tube(mb,B,[s+' Forearm',s+' UpperArm'],A,E,(1. if s=='L' else -1.,.6,0),-16,16,push+.006,mat('metal',0,.9,.4),glow,na=5,nt=5,y0=y0+.12,y1=y1-.14,sm=1,th=0,wb=s+' Forearm',rmin=.040)
def greave(mb,B,S,s,m,t,tm,tt,push=.016,glow=None):
    A,E=limb(B,S,s+' Calf',s+' Foot'); tube(mb,B,[s+' Calf',s+' Thigh',s+' Foot'],A,E,(0,0,1),-118,118,push,m,t,na=21,nt=9,y0=.06,y1=.82,sm=4,th=.010,trim=(tm,tt),wb=s+' Calf',rmin=.05); tube(mb,B,[s+' Calf',s+' Thigh'],A,E,(0,0,1),-70,70,push+.014,m,t,na=13,nt=6,y0=-.12,y1=.12,sm=3,th=.010,trim=(tm,tt),wb=s+' Calf',rmin=.06)
    if glow is not None: tube(mb,B,[s+' Calf',s+' Thigh'],A,E,(0,0,1),-5,5,push+.006,mat('metal',0,.9,.4),glow,na=3,nt=6,y0=.20,y1=.62,sm=1,th=0,wb=s+' Calf',rmin=.05)
def legw(side):
    def f(p,q):
        k=1/(1+math.exp(-p[0]*34)); g=min(1,max(0,(q-.12)*1.25))*.85; z=g if side is None else g; return [('Pelvis',1-z),('L Thigh',z*k),('R Thigh',z*(1-k))]
    return f
def tassets(mb,B,m,t,tm,tt,y=1.02,ln=.36,rows=5,push=.028,fl=.09,front=True,parts=((-28,28),(38,118),(130,230),(242,322))):
    for i,(a,b) in enumerate(parts): tube(mb,B,TORSO+LEG,(0,y,.0),(0,y-ln,.0),(0,0,1),a,b,push+.006*(i%2),m,t,na=max(7,int((b-a)/7)),nt=rows*2,sm=0,th=.009,trim=(tm,tt),rows=rows,step=.006,wfn=legw(None),radial=lambda an,u:hip(B,an),flare=lambda a_,q:fl*q)
def hip(B,an):
    k=round(math.degrees(an))%360; c=B.c.setdefault('hip',{})
    if k not in c: d=np.array([-math.sin(an),0,math.cos(an)]); d=np.array([math.sin(-an)*1.,0,math.cos(an)]); f=np.array([0,0,1.]); ax=np.array([0,-1.,0]); r=np.cross(f,ax); d=f*math.cos(an)+r*math.sin(an); v=[B.ray(TORSO+LEG,np.array([0,yy,.0]),d,.6) for yy in(.88,.93,.98,1.02)]; v=[x for x in v if x]; c[k]=max(v) if v else .16
    return c[k]
def robe_skirt(mb,B,m,t,tm,tt,y=1.05,bot=.10,fl=.16,push=.022,slit=0,na=49,fold=.012,nf=13):
    def w(p,q):
        k=1/(1+math.exp(-p[0]*26)); g=min(1,max(0,(q-.08)*1.5))*.92; c=min(1,max(0,(q-.48)*2.2))*.75; return [('Pelvis',1-g),('L Thigh' if k>.5 else 'R Thigh',g*max(k,1-k)*(1-c)),('R Thigh' if k>.5 else 'L Thigh',g*min(k,1-k)),('L Calf' if k>.5 else 'R Calf',g*max(k,1-k)*c)]
    a0,a1=(0,360) if not slit else (slit,360-slit); tube(mb,B,TORSO+LEG,(0,y,0),(0,bot,0),(0,0,1),a0,a1,push,m,t,na=na,nt=13,sm=0,th=.006,trim=(tm,tt),wfn=w,radial=lambda an,u:hip(B,an),flare=lambda a,q:fl*q**1.2+fold*q*math.sin(a*nf)*(1-.3*math.cos(a*5)),rim=(0,1,1,1))
def robe_top(mb,B,S,m,t,tm,tt,y0=.99,push=.014,sleeves=True,wide=.05,cap=True):
    shell(mb,B,S,[b for b in TORSO if b!='Neck']+['L UpperArm','R UpperArm','L Forearm','R Forearm','L Thigh','R Thigh'],m,t,push,7,lambda c:(c[:,1]>y0-.05)&(np.hypot(c[:,0],c[:,2]+.02)>.072+.9*np.clip(1.47-c[:,1],0,1)*(c[:,1]>1.44)),neck=dict(m=tm,t=tt))
    for s in 'LR':
        o=(1. if s=='L' else -1.,.6,0)
        if sleeves: A,E=limb(B,S,s+' Forearm',s+' Hand'); tube(mb,B,[s+' Forearm',s+' UpperArm'],A,E,o,0,360,push+.007,m,t,na=21,nt=8,y0=-.02,y1=.95,sm=4,th=.006,trim=(tm,tt),wb=None,rmin=.045,flare=lambda a,q:wide*q*(1+.8*max(0,-math.cos(a))),rim=(0,1,0,0))
def shell(mb,B,S,bones,m,t,push=.014,it=6,sel=None,uvk=4.,grow=None,neck=None):       # 몸 표면을 부풀린 옷. 옷 주름은 고르게 편다
    ids=[BI[b] for b in bones]; X=B.P; T=B.T; key=np.round(X*2000).astype(int); _,fi,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.reshape(-1); W_=inv[T]; dm=B.dom[fi]; P=X[fi].copy(); c=P[W_].mean(1); k=np.isin(dm[W_],ids).all(1)
    if sel is not None: k&=sel(c)
    k&=(W_[:,0]!=W_[:,1])&(W_[:,1]!=W_[:,2])&(W_[:,2]!=W_[:,0]); W_=W_[k]; vs,j=np.unique(W_,return_inverse=True); Tn=j.reshape(-1,3); P=P[vs]; n=len(P); E=np.concatenate([Tn[:,[0,1]],Tn[:,[1,2]],Tn[:,[2,0]]]); E=np.concatenate([E,E[:,::-1]]); dg=np.bincount(E[:,0],minlength=n)[:,None]
    def lap(A): s=np.zeros_like(A); np.add.at(s,E[:,0],A[E[:,1]]); return s/np.maximum(dg,1)
    ed={}; 
    for a,b in E: q=(min(a,b),max(a,b)); ed[q]=ed.get(q,0)+1
    bd=np.zeros(n,bool); [bd.__setitem__(list(q),True) for q,v in ed.items() if v==2]
    for _ in range(it): Q=lap(P); P=np.where(bd[:,None],P*.75+Q*.25,P*.4+Q*.6)
    def nm(P): g=np.cross(P[Tn[:,1]]-P[Tn[:,0]],P[Tn[:,2]]-P[Tn[:,0]]); N=np.zeros_like(P); [np.add.at(N,Tn[:,i],g) for i in range(3)]; return un(N)
    N=nm(P); 
    for _ in range(4): N=un(N*.5+lap(N)*.5)
    P=P+N*(push if grow is None else (push+grow(P))[:,None]); 
    for _ in range(2): P=np.where(bd[:,None],P,P*.6+lap(P)*.4)
    if neck:                                               # 목둘레: 잘린 가장자리를 고르게 펴고 그 위에 세운 깃을 두른다
        nx={}
        for q,v in ed.items():
            if v==2: nx.setdefault(q[0],[]).append(q[1]); nx.setdefault(q[1],[]).append(q[0])
        seen=set(); best=None
        for s0 in nx:
            if s0 in seen: continue
            lp_=[s0]; seen.add(s0)
            while True:
                z=[x for x in nx[lp_[-1]] if x not in seen]
                if not z: break
                lp_.append(z[0]); seen.add(z[0])
            hy=P[lp_,1].mean()
            if len(lp_)>12 and (best is None or hy>best[0]): best=(hy,lp_)
        lo_=np.array(best[1]); Q=P[lo_].copy(); an=np.arctan2(Q[:,0],Q[:,2]+.02); o=np.argsort(an); lo_=lo_[o]; Q=Q[o]
        for _ in range(neck.get('it',30)): Q=Q*.5+(np.roll(Q,1,0)+np.roll(Q,-1,0))*.25
        Q=Q+nm(P)[lo_]*neck.get('lift',0.); P[lo_]=Q; k=np.linspace(0,1,57); ln=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(np.concatenate([Q,Q[:1]]),axis=0),axis=1))]); QQ=np.concatenate([Q,Q[:1]]); C=np.stack([np.interp(k*ln[-1],ln,QQ[:,i]) for i in range(3)],1); ii=np.array([np.argmin(((Q-c)**2).sum(1)) for c in C]); cc=C.mean(0); out=un((C-cc)*np.array([1,0,1.])); w=neck.get('w',.034); w=w*(1-.35*np.clip((C[:,2]-cc[2])/.07,0,1)); R_=[]
        for a_,b_ in((.016,-.30),(.013,.25),(.006,.70),(.004,1.)): R_.append(C+out*a_+np.array([0,1.,0])*(w*b_)[:,None]-out*(max(0,b_)*neck.get('in',.010)))
        G_=np.stack(R_,1); bf=fi[vs][lo_][ii]; e=G_.shape[:2]; uv=np.stack(np.broadcast_arrays((k*ln[-1]*4)[:,None],np.array([0,.04,.09,.13])[None]),-1); gridmesh(mb,G_,uv,np.repeat(B.bi[bf][:,None],4,1),np.repeat(B.bw[bf][:,None],4,1),neck['m'],neck['t'],.006,(neck.get('tm',neck['m']),neck.get('tt',neck['t'])),close=True,flip=np.dot(np.cross(G_[1,0]-G_[0,0],G_[0,1]-G_[0,0]),out[0])<0)
    N=nm(P); f=fi[vs]; a=np.arctan2(P[:,0],P[:,2]); uv=np.stack([np.where(np.abs(P[:,0])<.2,a*.16,.25+P[:,2])*uvk,P[:,1]*uvk],1); mb.add(P,N,uv,B.bi[f],B.bw[f],m,t,None,Tn); return P,Tn
def collar(mb,B,m,t,w=.030,push=.022,y=1.49,low=1.16):      # 깃: 목 뒤에서 앞으로 겹쳐 내려오는 띠
    for s in(1,-1):
        P=[]; n=17
        for i in range(n):
            q=i/(n-1); an=math.radians(180-q*172*1.0)*s; yy=y+.03*math.cos(math.radians(q*180))*.6 if q<.45 else y+(low-y)*((q-.45)/.55)**1.05; cx=0.; row=[]
            d=np.array([math.sin(an),0,math.cos(an)]); 
            for k in(0,1):
                yk=yy-(w*1.6 if q>.45 else w*1.2)*k; h=min(B.ray(TORSO,np.array([0,yk,-.005]),d,.5) or .08,.075+.5*max(0,q-.40) if q<.62 else 9); row.append(np.array([0,yk,-.005])+d*(h+push+(.004 if s>0 else 0)+.004*(1-k)))
            P.append(row)
        P=np.array(P)
        for _ in range(3): P[1:-1]=(P[:-2]+2*P[1:-1]+P[2:])/4
        bi=np.zeros((n,2,4),int); bw=np.zeros((n,2,4)); 
        for i in range(n):
            for k in(0,1): bi[i,k],bw[i,k]=B.weights(TORSO,P[i,k])
        g=np.cross(P[n//2+1,0]-P[n//2,0],P[n//2,1]-P[n//2,0]); uv=np.stack(np.broadcast_arrays(np.linspace(0,2,n)[:,None],np.linspace(0,.2,2)[None]),-1); c=P[n//2,0]*np.array([1,0,1]); gridmesh(mb,P,uv,bi,bw,m,t,.006,None,flip=np.dot(g,c)<0)
def belt(mb,B,m,t,y=1.02,h=.055,push=.026,tm=None,tt=None,buckle=None):
    tube(mb,B,TORSO,(0,y,0),(0,y+h,0),(0,0,1),0,360,push,m,t,na=41,nt=3,sm=4,th=.008,trim=(tm or m,tt or t))
    if buckle is not None: z=(B.ray(TORSO,np.array([0,y+h/2,0]),np.array([0,0,1.]),.5) or .13)+push; lathe(mb,[(1e-4,.012),(.030,.010),(.038,.0),(.040,-.012)],(0,y+h/2,z),'Spine',*buckle,n=20,ax=(0,0,1))
def helmet(mb,m,t,tm,tt,c=(0,1.735,-.012),r=(.108,.118,.128),crest=None,brow=None,guard=True,wing=None,gt=None,b='Head',cheek=True):
    prof=[(math.sin(x)*1.,math.cos(x)) for x in np.linspace(.02,1.66,11)]; P=np.array([[[math.sin(a)*p[0]*r[0],p[1]*r[1],math.cos(a)*p[0]*r[2]] for p in prof] for a in np.linspace(0,2*math.pi,33)])+np.array(c); k=P.shape[1]; uv=np.stack(np.broadcast_arrays(np.linspace(0,2.6,33)[:,None],np.linspace(0,.8,k)[None]),-1); bi,bw=rigid(33*k,b); gridmesh(mb,P,uv,bi.reshape(33,k,4),bw.reshape(33,k,4),m,t,.010,(tm,tt),True)
    for a in range(0,360,45): x=math.radians(a); d=np.array([math.sin(x),0,math.cos(x)]); pts=[np.array(c)+np.array([d[0]*math.sin(q)*r[0],math.cos(q)*r[1],d[2]*math.sin(q)*r[2]])*1.02 for q in np.linspace(.12,1.6,7)]; [rod(mb,pts[i],pts[i+1],.0045,.0045,b,tm,tt,5,False) for i in range(6)]
    lathe(mb,[(1e-4,.075),(.006,.06),(.010,.02),(.024,.004),(.028,-.006)],(c[0],c[1]+r[1]-.004,c[2]),b,tm,tt,14)
    if crest is not None:                                  # 술
        rs=np.random.RandomState(3); o=np.array([c[0],c[1]+r[1]+.06,c[2]])
        for i in range(26): a=rs.uniform(0,6.28); e=rs.uniform(.03,.075); P=np.array([o+[0,.004,0],o+[math.cos(a)*e*.6,.03+rs.uniform(0,.02),math.sin(a)*e*.6-.02],o+[math.cos(a)*e*1.1,-.02,math.sin(a)*e*1.1-.05],o+[math.cos(a)*e*1.25,-.10-rs.uniform(0,.05),math.sin(a)*e*1.25-.075]]); w=np.array([math.sin(a),0,-math.cos(a)])*.006; Q=np.stack([P-w,P+w],1); bi,bw=rigid(8,b); gridmesh(mb,Q,np.zeros((4,2,2)),bi.reshape(4,2,4),bw.reshape(4,2,4),mat('cloth',0,0,.8),np.array(crest)*rs.uniform(.6,1.1))
    if guard:                                              # 목 가리개
        def gd(a,u): return .112+.02*abs(math.cos(a))
        for i in range(3):
            P=np.array([[[math.sin(a)*(r[0]+.004+.016*(i+q)+.006*(2-i)),c[1]-.012-.045*(i+q),c[2]-math.cos(a)*(r[2]+.002+.016*(i+q)+.006*(2-i))] for q in(0,.33,.66,1.08)] for a in np.radians(np.linspace(-118,118,25))]); uv=np.stack(np.broadcast_arrays(np.linspace(0,1.9,25)[:,None],np.linspace(0,.2,4)[None]),-1); bi,bw=rigid(100,b); gridmesh(mb,P,uv,bi.reshape(25,4,4),bw.reshape(25,4,4),gt[0] if gt else m,gt[1] if gt else t,.006,(tm,tt))
    if cheek:
        for s in(-1,1): P=np.array([[[s*(r[0]*.93-.018*max(0,q-.35)),c[1]+.0-.125*q,c[2]+.022+u*(.052-.018*q)+.018*q] for q in np.linspace(0,1,6)] for u in np.linspace(-1,1,5)]); bi,bw=rigid(30,b); uv=np.stack(np.broadcast_arrays(np.linspace(0,.35,5)[:,None],np.linspace(0,.4,6)[None]),-1); gridmesh(mb,P,uv,bi.reshape(5,6,4),bw.reshape(5,6,4),m,t,.006,(tm,tt),flip=s<0)
    if brow is not None: P=np.array([[[math.sin(a)*(r[0]+.012),c[1]+.018+q*.030+.016*math.cos(a)**6*q,c[2]+math.cos(a)*(r[2]+.014-.004*q)] for q in(0,1)] for a in np.radians(np.linspace(-78,78,25))]); bi,bw=rigid(50,b); gridmesh(mb,P,np.stack(np.broadcast_arrays(np.linspace(0,1,25)[:,None],np.linspace(0,.1,2)[None]),-1),bi.reshape(25,2,4),bw.reshape(25,2,4),tm,tt,.008); P2=P.copy(); P2[:,0,1]+=.010; P2[:,1,1]=P2[:,0,1]+.006; P2=P2+np.stack([np.sin(np.radians(np.linspace(-78,78,25))),np.zeros(25),np.cos(np.radians(np.linspace(-78,78,25)))],1)[:,None]*.0035; gridmesh(mb,P2,np.zeros((25,2,2)),bi.reshape(25,2,4),bw.reshape(25,2,4),mat('metal',0,1.,.4),brow)
    if wing is not None:                                   # 긴 꿩깃
        for s in(-1,1): o=np.array([s*.035,c[1]+r[1]-.01,c[2]-.02]); q=np.linspace(0,1,18); C=o+np.stack([s*(.04*q+.16*q*q),.10*q+.42*np.sin(q*2.3)*.9,-.02-.62*q*q],1); w=np.stack([np.full(18,1.),np.zeros(18),np.zeros(18)],1)*(.004+.012*np.sin(np.clip(q*1.1,0,1)*3.0))[:,None]; Q=np.stack([C-w,C+w],1); bi,bw=rigid(36,b); st=np.where((np.arange(18)//2%2)[:,None,None]==0,1.,.35); gridmesh(mb,Q,np.zeros((18,2,2)),bi.reshape(18,2,4),bw.reshape(18,2,4),mat('cloth',0,0,.6),np.broadcast_to(np.array(wing)*st,(18,2,3)))
def visor(mb,c,em,tint,w=.082,h=.020,z=.118,b='Head',ang=62): P=np.array([[[math.sin(a)*w*1.15,c[1]+(q-.5)*h*(1+.3*math.cos(a)),c[2]+math.cos(a)*z] for q in(0,1)] for a in np.radians(np.linspace(-ang,ang,15))]); bi,bw=rigid(30,b); gridmesh(mb,P,np.zeros((15,2,2)),bi.reshape(15,2,4),bw.reshape(15,2,4),mat('metal',0,em,.3),tint)
def beard(mb,S,B,tint,shells=9,ln=.05,sel=None,top=1.655,wd=.075): # 겹친 껍질로 만든 수염
    hi=[i for i,m in enumerate(S['mats']) if m.endswith('head')][0]; T=S['lv'][S['T'][S['tm']==hi]]; X=S['X']; hd=S['P'][BI['Head']]; c=X[T].mean(1); nn=un(np.cross(X[T[:,1]]-X[T[:,0]],X[T[:,2]]-X[T[:,0]])); k=(c[:,1]>1.56)&(c[:,1]<top)&(c[:,2]>.03)&(np.abs(c[:,0])<wd)
    mouth=(np.abs(c[:,0])<.027)&(c[:,1]>1.632)&(c[:,1]<1.652); k&=~mouth; k&=c[:,2]>.02
    if sel is not None: k&=sel(c)
    T=T[k]; vs,inv=np.unique(T,return_inverse=True); T=inv.reshape(-1,3); P=X[vs]; N=np.zeros_like(P); 
    for t in T: g=np.cross(P[t[1]]-P[t[0]],P[t[2]]-P[t[0]]); N[t]+=g
    N=un(N); w=np.clip((P[:,1]-1.565)/.02,0,1)*np.clip((1.66-P[:,1])/.02,.0,1); low=np.clip((1.64-P[:,1])/.05,0,1)
    for i in range(shells): q=i/(shells-1); D=N*.55+np.array([0,-1.,.25])*(.35+.9*q*low[:,None]); Q=P+N*.0012+un(D)*ln*q*(.25+.75*low[:,None]); bi=S['bi'][vs]; bw=S['bw'][vs]; uv=np.stack([P[:,0]*30+P[:,2]*22,P[:,1]*16+P[:,2]*10],1); mb.add(Q,un(N+np.array([0,-.3,.2])),uv,bi,bw,(100+q*20,0,0,.7),np.array(tint)*(.55+.6*q),None,T)
def strands(mb,S,n,tint,ln,seed=3,top=1.672,wd=.082,wild=.35):   # 한 올씩 만든 수염: 뿌리에서 끝으로 갈수록 가늘어지는 띠
    hi=[i for i,m in enumerate(S['mats']) if m.endswith('head')][0]; T=S['lv'][S['T'][S['tm']==hi]]; X=S['X']; c=X[T].mean(1); g=np.cross(X[T[:,1]]-X[T[:,0]],X[T[:,2]]-X[T[:,0]]); ar=np.linalg.norm(g,axis=1); nn=un(g); r=np.random.RandomState(seed)
    k=(c[:,1]>1.555)&(c[:,1]<top)&(c[:,2]>.022)&(np.abs(c[:,0])<wd)&~((np.abs(c[:,0])<.030)&(c[:,1]>1.630)&(c[:,1]<1.654))&~((c[:,1]>1.655)&(np.abs(c[:,0])>.034)&(np.abs(c[:,0])<.058))&~((c[:,1]>1.664)&(np.abs(c[:,0])<.012)); T=T[k]; ar=ar[k]; nn=nn[k]; j=r.choice(len(T),n,p=ar/ar.sum()); b=r.dirichlet([1,1,1],n); V_=S['lv'] is None
    P0=(X[T[j]]*b[...,None]).sum(1); N0=nn[j]; low=np.clip((1.645-P0[:,1])/.06,0,1); mus=(P0[:,1]>1.650)&(np.abs(P0[:,0])<.045); L=ln*(.28+.85*low)*r.uniform(.55,1.15,n); L[mus]=ln*r.uniform(.45,.75,mus.sum()); sx=np.sign(P0[:,0]+1e-6)
    d=un(N0*(.75-.35*low)[:,None]+np.array([0,-1.,.12])*(.45+.55*low)[:,None]+r.normal(0,wild*.45,(n,3))); d[mus]=un(np.stack([sx*1.1,np.full(n,-.75),np.full(n,.30)],1)[mus]+r.normal(0,.16,(mus.sum(),3))); m_=6; q=np.linspace(0,1,m_); dn=np.array([0,-1.,.16]); C=P0[:,None]-N0[:,None]*.002+d[:,None]*(q[None]*L[:,None])[...,None]+dn*((q[None]**2)*L[:,None]*.55)[...,None]; tg=un(np.gradient(C,axis=1)); s=un(np.cross(tg,N0[:,None]+r.normal(0,.5,(n,1,3)))); w=(r.uniform(.0012,.0026,n)[:,None]*np.array([.7,1.,1.,.85,.55,.05])[None])[...,None]; A=np.stack([C-s*w,C+s*w],2); nv=n*m_*2; b0=S['bi'][T[j,0]]; w0=S['bw'][T[j,0]]
    I=np.array([[i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2] for i in range(m_-1)]).reshape(-1); I=(I[None]+np.arange(n)[:,None]*m_*2).reshape(-1,3); Nn=un(np.repeat((N0+np.array([0,.15,.25]))[:,None],m_,1)*.8+s*.0+np.array([0,0,.1])); Nn=np.repeat(Nn[:,:,None],2,2); u0=r.uniform(0,1,n); uv=np.stack([np.repeat(u0[:,None],m_*2,1),np.repeat(np.repeat(q[None],n,0)[:,:,None],2,2).reshape(n,-1)],-1); tn=np.array(tint)[None,None]*(r.uniform(.6,1.5,(n,1,1)))*(.45+.85*np.repeat(q,2)[None,:,None])
    mb.add(A.reshape(nv,3),Nn.reshape(nv,3),uv.reshape(nv,2),np.repeat(b0,m_*2,0),np.repeat(w0,m_*2,0),(320,0,0,.7),np.broadcast_to(tn,(n,m_*2,3)).reshape(nv,3),None,I)
def ao(o,nr=26):                                          # 꼭짓점마다 가려진 정도
    P,N,I=o['p'],o['n'],o['i'].reshape(-1,3); sh=(o['m'][:,0]>=100); keep=~sh[I].any(1); t=BVHTree.FromPolygons([tuple(p) for p in P],[tuple(int(x) for x in q) for q in I[keep]]); key=np.round(np.concatenate([P*600,N*4],1)).astype(int); _,fi,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); g=(1+5**.5)/2; k=np.arange(nr); z=1-(k+.5)/nr; ph=k/g*2*math.pi; r=np.sqrt(1-z*z); D=np.stack([r*np.cos(ph),r*np.sin(ph),z],1); A=np.ones(len(fi)); rc=t.ray_cast
    for q,f in enumerate(fi):
        n=N[f]; u=un(np.cross(n,[0,1,0] if abs(n[1])<.9 else [1,0,0])); v=np.cross(n,u); d=D@np.stack([u,v,n]); b=P[f]+n*.004; h=0.; w=0.
        for i in range(nr): c=z[i]; w+=c; x=rc(tuple(b),tuple(d[i]),.45)[3]; h+=c*(0 if x is None else 1-x/.45*.8)
        A[q]=1-h/w
    a=A[inv.reshape(-1)]; a[sh]=np.clip(a[sh]+.4,0,1); return np.clip(a,.06,1)**1.15
exec(open(os.path.dirname(os.path.abspath(__file__))+'/cast.py').read())
exec(open(os.path.dirname(os.path.abspath(__file__))+'/lod.py').read())
if __name__=='__main__':
    who=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []; TEX={}
    for n in (who or list(CAST)):
        mb=MB(); wp=MB(); TEX.clear(); S=CAST[n](mb,wp,TEX); o=mb.out(); o=cull(o); o['ao']=ao(o); L=[o]
        if n in CROWD: L=lods(o)
        if wp.c: w=wp.out(); w['ao']=ao(w); L[0]=join(L[0],w)
        if n in CROWD:
            for k in range(1,len(L)):
                q=MB(); CROWD[n](q,k); q=q.out(); q['ao']=np.full(len(q['p']),.9); L[k]=join(L[k],q)
        for k,q in enumerate(L): np.savez_compressed(f'{W}/ch_{n}{"" if k==0 else "_"+str(k)}.npz',R=S['R'] if S else np.zeros(0),P=S['P'] if S else np.zeros(0),tex=np.array(['/'.join(x) for x in TEX]),**q); print('인물',n,k,'정점',len(q['p']),'삼각형',len(q['i'])//3,list(TEX) if k==0 else '')

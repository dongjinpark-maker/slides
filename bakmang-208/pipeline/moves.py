# 창·기마·병사 동작 만들기: 손과 발의 자리를 시간별로 적고 뼈를 거꾸로 푼다. 칼 동작과 걷기는 있던 자료를 쓴다
# 결과: assets/anim.bin, assets/anim.json
import os, sys, json, gzip, math, numpy as np
H=os.path.abspath(os.path.dirname(__file__)+'/..'); sys.path.insert(0,H+'/pipeline'); from skel import BONES, BI, PI, quat
SRC=os.path.expanduser('~/claude_work/changban-2208/assets/'); J=json.load(open(SRC+'anim.json')); RAW=np.frombuffer(gzip.decompress(open(SRC+'anim.bin','rb').read()),'<i2'); CL={c['n']:c for c in J['clips']}; NB=54; ST=4+NB*4
RAW=np.array(RAW)
for _n in('run_fast','run','walk'):                        # 앞으로 나아가는 이동이 남아 있는 걸음은 제자리걸음으로 바꾼다
    _c=CL[_n]; RAW[_c['o']+2:_c['o']+_c['f']*ST:ST]=0
z=np.load(H+'/work/ch_sp.npz'); REST_R=z['R']; REST_P=z['P']; HP=REST_P[0][1]; OFF=np.array([REST_P[i] if PI[i]<0 else REST_R[PI[i]].T@(REST_P[i]-REST_P[PI[i]]) for i in range(NB)])
un=lambda v:v/(np.linalg.norm(v)+1e-12); V=lambda *a:np.array(a,float); D=math.radians
def ax(a,t): a=un(np.array(a,float)); K=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]); return np.eye(3)+math.sin(t)*K+(1-math.cos(t))*(K@K)
RY=lambda t:ax((0,1,0),t); RX=lambda t:ax((1,0,0),t); RZ=lambda t:ax((0,0,1),t)
def frm(a,b):
    a,b=un(a),un(b); c=np.cross(a,b); d=a@b
    if d<-.9999: return ax(np.cross(a,[1,0,0]) if abs(a[0])<.9 else np.cross(a,[0,1,0]),math.pi)
    K=np.array([[0,-c[2],c[1]],[c[2],0,-c[0]],[-c[1],c[0],0]]); return np.eye(3)+K+K@K/(1+d)
def q2m(q): x,y,z_,w=q; return np.array([[1-2*(y*y+z_*z_),2*(x*y-w*z_),2*(x*z_+w*y)],[2*(x*y+w*z_),1-2*(x*x+z_*z_),2*(y*z_-w*x)],[2*(x*z_-w*y),2*(y*z_+w*x),1-2*(x*x+y*y)]])
def clip(n,t):                                             # 자료의 한 순간 → 세계 회전, 위치
    c=CL[n]; f=t*c['r']; f=f%(c['f']-1) if c['l'] else min(max(f,0),c['f']-1); i=int(f); j=min(c['f']-1,i+1); a=f-i; r0=RAW[c['o']+i*ST:c['o']+(i+1)*ST].astype(float); r1=RAW[c['o']+j*ST:c['o']+(j+1)*ST].astype(float); q0=r0[4:].reshape(NB,4); q1=r1[4:].reshape(NB,4); q1=q1*np.where((q0*q1).sum(1,keepdims=True)<0,-1,1); q=q0*(1-a)+q1*a; q/=np.linalg.norm(q,axis=1,keepdims=True); L=np.array([q2m(x) for x in q]); return fk(L,(r0[:3]*(1-a)+r1[:3]*a)/4096*HP/c['h'])
def fk(L,root):
    R=np.zeros((NB,3,3)); P=np.zeros((NB,3))
    for b in range(NB): p=PI[b]; R[b]=L[b] if p<0 else R[p]@L[b]; P[b]=root if p<0 else P[p]+R[p]@OFF[b]
    return R,P
def refk(R,P,L,b0):                                        # b0 아래만 다시 계산
    ch={b0}
    for b in range(b0+1,NB):
        if PI[b] in ch: ch.add(b); R[b]=R[PI[b]]@L[b]; P[b]=P[PI[b]]+R[PI[b]]@OFF[b]
def loc(R): return np.array([R[b] if PI[b]<0 else R[PI[b]].T@R[b] for b in range(NB)])
GRIP={}
for s in 'LR':
    b=lambda k:REST_P[BI[s+' '+k]]; h=b('Hand'); a=un(b('Finger2')-h); u0=b('Finger1')-b('Finger4'); up=un(u0-a*(u0@a)); pn=un(np.cross(a,up)); pn=pn if pn@V(-1 if s=='L' else 1,0,0)>0 else -pn; hr=REST_R[BI[s+' Hand']]; GRIP[s]=(hr.T@np.stack([np.cross(up,a),up,a],1),hr.T@(a*.088+pn*.032),hr.T@pn,hr.T@a)
def fist(R,P,s,k=1.):                                      # 손가락을 말아 쥔다
    h=BI[s+' Hand']; pn=R[h]@GRIP[s][2]; a=R[h]@GRIP[s][3]; axis=un(np.cross(a,pn))
    for f in range(1,5):
        ac=0; pr=h
        for j,(q,an) in enumerate((('',62),('1',88),('2',52))):
            b=BI[f'{s} Finger{f}{q}']; ac+=D(an)*k; base=R[h]@REST_R[h].T@REST_R[b]; P[b]=P[pr]+R[pr]@OFF[b]; R[b]=ax(axis,ac)@base; pr=b
    pr=h; ac=0; up=R[h]@(GRIP[s][0]@V(0,1,0))
    for j,(q,an) in enumerate((('',18),('1',30),('2',42))): b=BI[f'{s} Finger0{q}']; ac+=D(an)*k; base=R[h]@REST_R[h].T@REST_R[b]; P[b]=P[pr]+R[pr]@OFF[b]; R[b]=ax(np.cross(un(pn*.8+a*.25),a) if False else -up*(1 if s=='L' else -1),ac)@base; pr=b
def ik(R,P,L,a,c,e,T,pole):                                # a 위, c 가운데, e 끝
    S=P[a]; l1=np.linalg.norm(P[c]-S); l2=np.linalg.norm(P[e]-P[c]); d=T-S; ln=np.linalg.norm(d); mx=(l1+l2)*.998; ln2=min(max(ln,abs(l1-l2)+.02),mx); n=d/(ln+1e-9); p=un(pole-n*(pole@n)); co=np.clip((l1*l1+ln2*ln2-l2*l2)/(2*l1*ln2),-1,1); E=S+n*l1*co+p*l1*math.sqrt(1-co*co); W=S+n*ln2; r1=frm(P[c]-S,E-S); Ra=r1@R[a]; fo=r1@(P[e]-P[c]); r2=frm(fo,W-E); Rc=r2@r1@R[c]; Re=r2@r1@R[e]; R[a]=Ra; R[c]=Rc; R[e]=Re; P[c]=E; P[e]=W; return un(W-E)
DEF=dict(px=0,py=0,pz=0,pyaw=0,ppit=0,prol=0,tw=0,pit=0,rol=0,hy=0,hp=0,FL=None,FR=None,g=None,az=0,el=0,ld=None,hL=None,hR=None,ry=0,fL=1.,fR=1.,ay=0,tL=0,tR=0,WL=None,WR=None,ZL=None,ZR=None)
def alt(k,n,v): x=k.get(n); return v if x is None else np.asarray(x,float)
def pose(base,k):                                          # base=(동작 이름,시각). k: 위 표
    R,P=clip(*base); L=loc(R); root=P[0].copy(); feet0={s:(R[BI[s+' Foot']].copy(),R[BI[s+' Toe0']].copy()) for s in 'LR'}
    pr=RY(D(k['pyaw']))@RX(D(k['ppit']))@RZ(D(k['prol'])); L[0]=pr@L[0]; root=root+V(k['px'],k['py'],k['pz']) if k['FL'] is None else V(k['px'],HP+k['py'],k['pz']); R,P=fk(L,root); L=loc(R)
    tw=[.25,.35,.4]
    for i,b in enumerate(('Spine','Spine1','Spine2')): e=ax(pr@V(0,1,0),D(k['tw']*tw[i]))@ax(RY(D(k['pyaw']+k['tw']*.7))@V(1,0,0),D(k['pit']*tw[i]))@ax(RY(D(k['pyaw']+k['tw']*.7))@V(0,0,1),D(k['rol']*tw[i])); b=BI[b]; R[b]=e@R[b]; L[b]=R[PI[b]].T@R[b]; refk(R,P,L,b)
    for b,w in(('Neck',.4),('Head',.6)):                    # 고개는 앞을 본다
        b=BI[b]; y=-(k['tw']+k['pyaw']*.6)*.80+k['hy']; R[b]=ax((0,1,0),D(y)*w)@ax((1,0,0),D(-(k['pit']+k['ppit']*.8)*.65+k['hp'])*w)@R[b]; L[b]=R[PI[b]].T@R[b]; refk(R,P,L,b)
    if k['FL'] is not None:
        for s in 'LR':
            x,z_,li,yw=k['F'+s]; pt=k['t'+s]; a=BI[s+' Thigh']; f=BI[s+' Foot']; Rr=RY(D(yw))@RX(D(pt)); T=V(x,REST_P[f][1]+li,z_); so=1 if s=='L' else -1; kp=alt(k,'k'+s,V(so*.35+.6*math.sin(D(yw)),.15,1.)); ik(R,P,L,a,a+1,f,T,kp); R[f]=Rr@REST_R[f]; L=loc(R); refk(R,P,L,f); L[f+1]=REST_R[f].T@REST_R[f+1]; refk(R,P,L,f)
    def hand(s,W,p,pole,Z=None):
        u=BI[s+' UpperArm']; h=u+2; gq,gp,_,_=GRIP[s]; f=None
        for it in range(4):
            if W is None: ik(R,P,L,u,u+1,h,p,pole); break
            d=W; fa=f if f is not None else un(P[h]-P[u+1]); pf=fa-d*(fa@d); 
            fb=V(1 if s=='R' else -1,-.2,.5); fb=fb-d*(fb@d); m=np.linalg.norm(pf); w=min(1,m/.45); zf=un(un(pf)*w+un(fb)*(1-w)); aa=math.asin(np.clip(fa@d,-1,1)); ti=aa-np.clip(aa,D(-58),D(58)); zz=zf*math.cos(ti)+d*math.sin(ti); yy=d*math.cos(ti)-zf*math.sin(ti)
            if Z is not None: yy=d; zz=un(Z-d*(Z@d))
            Rw=np.stack([np.cross(yy,zz),yy,zz],1); Rh=Rw@gq.T; tp=p-Rh@gp; sv=(R[u].copy(),R[u+1].copy(),R[h].copy(),P[u+1].copy(),P[h].copy())
            f=ik(R,P,L,u,u+1,h,tp,pole)
            if it<3: R[u],R[u+1],R[h],P[u+1],P[h]=sv
            else: R[h]=Rh
        LL=loc(R); L[:]=LL; refk(R,P,L,h); fist(R,P,s,k['f'+s]); L[:]=loc(R)
    B=RY(0)
    if k['g'] is not None:
        d=V(math.cos(D(k['el']))*math.sin(D(k['az'])),math.sin(D(k['el'])),math.cos(D(k['el']))*math.cos(D(k['az']))); g=np.array(k['g'],float)+V(0,k['ay'],0); hand('R',d,g,alt(k,'eR',V(-.65,-.75,-.35)))
        if k['ld'] is not None: hand('L',d,g+d*k['ld'],alt(k,'eL',V(.55,-.85,-.05)))
    for s in 'LR':
        if k['h'+s] is not None: hand(s,None if k['W'+s] is None else un(np.array(k['W'+s],float)),np.array(k['h'+s],float),Z=None if k['Z'+s] is None else un(np.array(k['Z'+s],float)),pole=alt(k,'e'+s,V((.6 if s=='L' else -.6),-.6,-.5)))
    if k['ry']: r=RY(D(k['ry'])); R=np.einsum('ij,bjk->bik',r,R); P=P@r.T
    return R,P
def lerpk(a,b,t):
    o={}
    for q in set(a)|set(b):
        x,y=a.get(q,DEF.get(q)),b.get(q,DEF.get(q))
        if x is None or y is None: o[q]=x if t<.5 else y
        elif isinstance(x,(tuple,list,np.ndarray)): o[q]=np.array(x,float)*(1-t)+np.array(y,float)*t
        elif isinstance(x,(int,float)): o[q]=x*(1-t)+y*t
        else: o[q]=x if t<.5 else y
    return o
def track(K):                                              # K: [(시각, 바뀌는 값, 가감속)] 가감속 o=빨리 시작, i=천천히 시작, s=둘 다, l=고르게
    full=[]; c=dict(DEF)
    for t,d,*e in K: c={**c,**d}; full.append((t,c,e[0] if e else 's'))
    def f(t):
        if t<=full[0][0]: return full[0][1]
        for (t0,a,_),(t1,b,e) in zip(full,full[1:]):
            if t<=t1: u=(t-t0)/(t1-t0); u={'s':u*u*(3-2*u),'o':1-(1-u)**2.4,'i':u**2.2,'l':u}[e]; return lerpk(a,b,u)
        return full[-1][1]
    return f
OUT=[]; BUF=[]; off=0
def put(n,frames,fps,loop,meta={}):
    global off; q=quat(np.array([loc(R) for R,_ in frames])); P=np.array([p[0] for _,p in frames])
    for t in range(1,len(q)): q[t][np.sum(q[t]*q[t-1],-1)<0]*=-1
    d=np.concatenate([np.round(np.clip(P*4096,-32767,32767)).astype('<i2'),np.zeros((len(P),1),'<i2'),np.round(q*32767).astype('<i2').reshape(len(P),-1)],1); BUF.append(d.tobytes()); OUT.append(dict(n=n,o=off,f=len(P),r=fps,l=int(loop),h=round(float(HP),4),**meta)); off+=d.size
def copy(n,to=None):
    global off; c=CL[n]; d=RAW[c['o']:c['o']+c['f']*ST]; BUF.append(d.tobytes()); OUT.append({**c,'n':to or n,'o':off}); off+=d.size
def make(n,base,K,ln,fps=30,loop=0,**meta):                # base: 이름 또는 (이름,빠르기) — 바탕 동작
    f=track(K) if isinstance(K,list) else K; N=int(round(ln*fps))+1; bn,bs=(base,1.) if isinstance(base,str) else base; F=[pose((bn,i/fps*bs if bs else 0),f(i/fps)) for i in range(N)]; put(n,F,fps,loop,meta); print(n,N)
sn=lambda t,f,a=1.,p=0.:a*math.sin(2*math.pi*(t*f+p))
# ── 창 든 장수
RD=dict(pyaw=-28,tw=-22,pit=7,py=-.055,pz=-.02,FL=(.13,.30,0,8),FR=(-.17,-.27,0,-48),g=(-.27,1.02,.02),az=9,el=5,ld=.64)
if __name__=='__main__':
    def rdy(t): k={**DEF,**RD}; k['py']-=.008*(1-math.cos(2*math.pi*t/2.4)); k['ay']=-.010*(1-math.cos(2*math.pi*t/2.4)); k['el']+=sn(t,1/2.4,1.2); return k
    make('p_ready',('guard',0),rdy,2.4,20,1)
    A1W=dict(pyaw=-52,tw=-46,pit=6,rol=-4,py=-.10,pz=-.09,g=(-.40,1.10,-.16),az=-128,el=10,ld=.60,FL=(.16,.32,0,2),FR=(-.18,-.30,0,-52)); A1M=dict(pyaw=6,tw=8,pit=12,rol=2,py=-.12,pz=.14,g=(-.16,1.10,.34),az=2,el=-4,ld=.50,FL=(.18,.44,0,14),FR=(-.16,-.28,0,-30)); A1E=dict(pyaw=44,tw=44,pit=8,rol=4,py=-.10,pz=.13,g=(.20,1.12,.22),az=118,el=4,ld=.44,FL=(.20,.44,0,24),FR=(-.12,-.26,0,-12))
    make('p_a1',('guard',0),[(0,RD),(.17,A1W,'o'),(.30,A1M,'i'),(.40,A1E,'l'),(.52,dict(az=134,el=9,tw=50),'o'),(.98,RD)],.98,hit=.20,hit2=.42,next=.44)
    A2W=dict(A1E,az=142,el=16,tw=56,pyaw=50,g=(.24,1.20,.10),pz=.06); A2M=dict(pyaw=-4,tw=-6,pit=12,py=-.12,pz=.18,g=(-.10,1.12,.38),az=0,el=-5,ld=.52,FL=(.18,.44,0,10),FR=(-.20,.02,.02,-28)); A2E=dict(pyaw=-50,tw=-46,pit=8,py=-.10,pz=.20,g=(-.42,1.10,.12),az=-120,el=4,ld=.58,FL=(.16,.30,0,-14),FR=(-.24,.40,0,-40))
    make('p_a2',('guard',0),[(0,dict(A1E,az=134,el=9)),(.13,A2W,'o'),(.27,A2M,'i'),(.37,A2E,'l'),(.50,dict(az=-136,el=10,tw=-52),'o'),(.98,RD)],.98,hit=.17,hit2=.39,next=.42)
    S0=dict(A2E,az=-136,el=12); SP=dict(pyaw=-10,tw=-18,pit=10,py=-.14,pz=0,g=(-.30,1.18,.26),az=-62,el=2,ld=.46,FL=(.20,.24,0,6),FR=(-.22,-.20,0,-30))
    make('p_a3',('guard',0),[(0,dict(S0,ry=0)),(.15,dict(SP,ry=-30,el=16,g=(-.28,1.30,.14),py=-.05),'o'),(.50,dict(SP,ry=330,el=0,py=-.16),'l'),(.62,dict(SP,ry=372,el=-3,az=-30,py=-.18),'o'),(.74,dict(SP,ry=360,az=0,g=(-.20,1.1,.24)),'s'),(1.12,dict(RD,ry=360))],1.12,hit=.17,hit2=.56,next=.66)
    TW=dict(pyaw=-58,tw=-34,pit=2,py=-.13,pz=-.17,g=(-.40,1.12,-.36),az=10,el=1,ld=.86,FL=(.12,.26,0,4),FR=(-.20,-.36,0,-60)); TT=dict(pyaw=18,tw=30,pit=22,py=-.21,pz=.36,g=(-.10,1.18,.98),az=0,el=-1,ld=-.46,FL=(.14,.82,0,4),FR=(-.18,-.34,0,-36))
    make('p_a4',('guard',0),[(0,RD),(.20,TW,'o'),(.31,TT,'i'),(.48,dict(pz=.38),'o'),(.62,dict(pz=.30),'s'),(1.10,RD)],1.10,hit=.26,hit2=.44,next=.66)
    make('p_chg',('guard',0),lambda t:{**DEF,**TW,'ay':sn(t,9,.004),'el':1+sn(t,7,.5),'py':TW['py']-.02+sn(t,.8,.006)},1.25,24,1)
    make('p_hv',('guard',0),[(0,TW),(.10,dict(TT,pz=.42,pit=26),'i'),(.42,dict(pz=.44),'o'),(.62,dict(TT,g=(-.16,1.32,.60),el=38,ld=-.2,pit=2,pz=.24,tw=0),'o'),(1.15,RD)],1.15,hit=.03,hit2=.40,next=.72)
    make('p_cmd','idle',[(0,dict(RD)),(.28,dict(pyaw=-6,tw=-10,pit=-2,py=-.02,pz=0,FL=(.14,.18,0,8),FR=(-.16,-.14,0,-30),g=(-.30,1.52,.08),az=20,el=82,ld=None),'o'),(.62,dict(g=(-.26,1.84,.10),el=86,pit=-8,hp=-8),'o'),(.86,dict(g=(-.27,1.80,.06),pit=-9),'s'),(1.06,dict(g=(-.24,1.46,.60),az=0,el=12,pit=12,tw=24,pyaw=4,pz=.08,hp=0),'i'),(1.50,dict(pit=11),'s'),(1.95,RD)],1.95)
    GD=dict(pyaw=-18,tw=-14,pit=8,py=-.09,pz=-.04,FL=(.14,.28,0,8),FR=(-.18,-.28,0,-44),g=(-.30,1.02,.36),az=62,el=34,ld=.70)
    make('p_guard',('guard',0),lambda t:{**DEF,**GD,'ay':sn(t,.7,.005)},1.43,20,1)
    make('p_parry',('guard',0),[(0,GD),(.07,dict(pz=-.12,g=(-.28,1.08,.24),pit=0),'o'),(.20,dict(pz=.04,g=(-.30,1.18,.46),el=20,pit=14),'o'),(.45,GD)],.45)
    def run(t,ph,am=1.): return {**DEF,'g':(-.33+sn(t*ph,1,.02),1.0+sn(t*ph,2,.018),-.02+sn(t*ph,1,.07)),'az':5,'el':-7+sn(t*ph,2,2.),'ld':None,'pit':6*am}
    c=CL['run_fast']; T_=(c['f']-1)/c['r']; make('p_run','run_fast',lambda t:run(t,1/T_),T_,30,1)
    c=CL['sprint']; T_=(c['f']-1)/c['r']; make('p_sprint','sprint',lambda t:run(t,1/T_,2),T_,30,1)
    c=CL['walk_c']; T_=(c['f']-1)/c['r']; make('p_walk','walk_c',lambda t:{**DEF,'tw':-16,'pit':5,'py':-.03,'g':(-.28,1.0,.04+sn(t/T_,1,.02)),'az':9,'el':4+sn(t/T_,2,1.),'ld':.60},T_,30,1)
    make('p_stand','idle',lambda t:{**DEF,'g':(-.36,1.10,.16),'az':0,'el':89,'ld':None},8.0,15,1)
    c=CL['walk']; T_=(c['f']-1)/c['r']; make('p_stroll','walk',lambda t:{**DEF,'g':(-.36,1.10+sn(t/T_,2,.012),.18+sn(t/T_,1,.05)),'az':0,'el':86+sn(t/T_,1,3.),'ld':None},T_,30,1)
    # 청강검: 등에서 뽑아 가르기
    make('p_cut',('guard',0),[(0,dict(RD,ld=None)),(.22,dict(pyaw=-30,tw=-40,pit=-4,py=-.04,pz=-.10,g=(-.20,1.62,-.14),az=170,el=48,ld=None,FL=(.14,.26,0,6),FR=(-.18,-.30,0,-46)),'o'),(.52,dict(tw=-48,pit=-8,py=-.10,g=(-.24,1.72,-.10),az=172,el=62),'s'),(.62,dict(pyaw=10,tw=20,pit=20,py=-.20,pz=.40,g=(-.06,1.22,.72),az=6,el=10,FL=(.14,.84,0,6),FR=(-.18,-.24,0,-34)),'i'),(.70,dict(pyaw=26,tw=40,pit=28,py=-.26,pz=.42,g=(.14,.74,.60),az=40,el=-38),'l'),(1.02,dict(pit=30),'o'),(1.45,dict(RD,ld=None))],1.45,hit=.58,hit2=.72)
    # 청강검을 얻어 치켜든다
    make('p_take','idle',[(0,dict(g=(-.26,.95,.24),az=0,el=-20,ld=None)),(.7,dict(g=(-.18,1.24,.40),el=78,hp=6),'s'),(1.6,dict(g=(-.16,1.34,.42),el=86,hp=-2),'s'),(2.4,dict(g=(-.26,1.74,.18),el=84,pit=-5,hp=-10),'s'),(3.2,dict(g=(-.26,1.78,.18)),'s')],3.2)
    # ── 말 위. 골반이 안장에 앉는다
    SD=dict(FL=(.40,.10,.30,14),FR=(-.40,.10,.30,-14),tL=8,tR=8,kL=V(1.1,.2,.75),kR=V(-1.1,.2,.75),py=0,pz=0)
    def ride(p,az,el,g,hl=(.10,1.13,.42)):
        def f(t): u=t/.5; b=math.sin(2*math.pi*u); return {**DEF,**SD,'ppit':10,'pit':p+3*b,'py':.022*math.sin(2*math.pi*u+.6),'g':(g[0],g[1]+.018*b,g[2]),'az':az,'el':el+1.4*b,'ld':None,'hL':(hl[0],hl[1]+.01*b,hl[2]+.03*b),'eL':V(.9,-.6,-.3)}
        return f
    make('r_gal','sit_c',ride(16,-3,-3,(-.34,1.10,.06)),.5,40,1); make('r_up','sit_c',ride(6,8,62,(-.36,1.24,.16)),.5,40,1); make('r_lance','sit_c',ride(26,1,-4,(-.29,1.18,.16)),.5,40,1)
    make('r_idle','sit_c',lambda t:{**DEF,**SD,'ppit':3,'pit':2+sn(t,.25,.8),'g':(-.36,1.18,.16),'az':4,'el':80,'ld':None,'hL':(.08,1.12,.36),'eL':V(.9,-.6,-.3)},4.0,15,1)
    RB=dict(SD,ppit=10,g=(-.34,1.10,.06),az=-3,el=-3,ld=None,hL=(.10,1.13,.42),eL=V(.9,-.6,-.3),pit=16)
    make('r_swR','sit_c',[(0,RB),(.18,dict(tw=-58,pit=8,rol=-8,g=(-.48,1.30,-.30),az=-168,el=24),'o'),(.34,dict(tw=-10,pit=26,rol=-14,g=(-.52,1.06,.34),az=-40,el=-16),'i'),(.46,dict(tw=34,pit=18,rol=0,g=(-.10,1.30,.56),az=40,el=14),'l'),(.90,RB)],.90,hit=.24,hit2=.46)
    make('r_swL','sit_c',[(0,RB),(.18,dict(tw=48,pit=4,rol=8,g=(.14,1.56,.10),az=150,el=30),'o'),(.34,dict(tw=22,pit=26,rol=14,g=(.24,1.18,.46),az=52,el=-14),'i'),(.46,dict(tw=-30,pit=16,rol=0,g=(-.30,1.24,.46),az=-46,el=6),'l'),(.90,RB)],.90,hit=.24,hit2=.46)
    make('r_cmd','sit_c',[(0,{**RB,'pit':6,'ppit':3}),(.4,dict(g=(-.28,1.80,.10),el=84,az=10,pit=-6),'o'),(.9,dict(g=(-.28,1.84,.10)),'s'),(1.15,dict(g=(-.26,1.44,.58),el=8,az=0,pit=14,tw=22),'i'),(1.7,dict(pit=13)),(2.2,RB)],2.2)
    # ── 병사: 창
    sr=dict(RD,g=(-.25,1.04,.04),ld=.60,el=3)
    make('s_ready',('guard',0),lambda t:{**DEF,**sr,'ay':sn(t,.5,.008),'el':3+sn(t,.5,1.5)},2.0,15,1)
    make('s_thr',('guard',0),[(0,sr),(.42,dict(TW,g=(-.38,1.16,-.26),ld=.80,py=-.10),'s'),(.58,dict(tw=-38),'l'),(.68,dict(TT,g=(-.10,1.18,.74),ld=-.20,pz=.26,FL=(.14,.66,0,4)),'i'),(.86,dict(pz=.28),'o'),(1.45,sr)],1.45,hit=.62,hit2=.76)
    c=CL['walk_c']; T_=(c['f']-1)/c['r']; make('s_walk','walk_c',lambda t:{**DEF,'tw':-20,'pit':6,'py':-.03,'g':(-.25,1.03,.06),'az':8,'el':3+sn(t/T_,2,1.4),'ld':.58},T_,30,1)
    c=CL['jog']; T_=(c['f']-1)/c['r']; make('s_run','jog',lambda t:{**DEF,'tw':-10,'pit':10,'g':(-.28,1.06+sn(t/T_,2,.02),.06),'az':6,'el':14+sn(t/T_,2,2.5),'ld':.55},T_,30,1)
    make('s_up','idle',lambda t:{**DEF,'g':(-.33,1.02,.14),'az':0,'el':89,'ld':None},8.0,10,1)
    c=CL['walk']; T_=(c['f']-1)/c['r']; make('s_march','walk',lambda t:{**DEF,'g':(-.32,1.05+sn(t/T_,2,.012),.18),'az':0,'el':86+sn(t/T_,1,2.),'ld':None},T_,30,1)
    make('s_cheer','angry',lambda t:{**DEF,'pit':-4,'g':(-.28,1.62+.18*max(0,math.sin(2*math.pi*t/.8)),.16),'az':10,'el':84+sn(t,1/.8,4),'ld':None},.8,20,1)
    c=CL['jog']; T_=(c['f']-1)/c['r']; make('s_flee','jog',lambda t:{**DEF,'pit':16},T_,30,1)
    # ── 기수: 두 손으로 깃대
    fg=dict(g=(-.04,.98,.27),az=0,el=88.5,ld=.36,eL=V(.9,-.5,-.1),eR=V(-.9,-.5,-.1))
    make('f_idle','idle',lambda t:{**DEF,**fg},8.0,10,1); c=CL['walk_c']; T_=(c['f']-1)/c['r']; make('f_walk','walk_c',lambda t:{**DEF,**fg,'el':85},T_,30,1)
    # ── 방패
    c=CL['walk_c']; T_=(c['f']-1)/c['r']; make('h_walk','walk_c',lambda t:{**DEF,'pit':8,'tw':-12,'py':-.05,'hL':(.10,1.08+sn(t/T_,2,.01),.40),'hR':(-.40,1.02,.06),'eL':V(.9,-.3,-.2),'WL':(0,1,-.06),'ZL':(-.05,0,1),'WR':(.05,.55,.84)},T_,30,1)
    c=CL['jog']; T_=(c['f']-1)/c['r']; make('h_run','jog',lambda t:{**DEF,'pit':12,'tw':-8,'hL':(.14,1.10+sn(t/T_,2,.02),.36),'hR':(-.42,1.02+sn(t/T_,2,.03),.0),'eL':V(.9,-.3,-.2),'WL':(0,1,-.10),'ZL':(-.05,0,1),'WR':(.05,.75,.66)},T_,30,1)
    make('h_wall',('guard',0),lambda t:{**DEF,'pyaw':-22,'tw':0,'pit':12,'py':-.17+sn(t,.4,.004),'pz':-.04,'FL':(.12,.30,0,6),'FR':(-.20,-.34,0,-50),'hL':(.06,1.0,.43),'eL':V(.9,-.3,-.1),'hR':(-.40,1.24,.06),'eR':V(-.8,-.2,-.6),'WL':(0,1,-.13),'ZL':(-.04,0,1),'WR':(.12,.12,.98)},2.5,12,1)
    SW=dict(WL=(0,1,-.13),ZL=(-.04,0,1),WR=(.12,.12,.98)); make('h_brace',('guard',0),[(0,dict(SW,pyaw=-22,pit=12,py=-.17,pz=-.04,FL=(.12,.30,0,6),FR=(-.20,-.34,0,-50),hL=(.06,1.0,.43),hR=(-.40,1.24,.06),eL=V(.9,-.3,-.1),eR=V(-.8,-.2,-.6))),(.08,dict(pz=-.16,pit=2,hL=(.06,1.02,.30)),'o'),(.45,dict(pz=-.04,pit=12,hL=(.06,1.0,.43)))],.45)
    HC=dict(WL=(0,1,-.06),ZL=(-.05,0,1),pyaw=-14,tw=-10,pit=8,py=-.08,FL=(.13,.28,0,8),FR=(-.18,-.28,0,-44),hL=(.12,1.06,.40),eL=V(.9,-.3,-.2),hR=(-.40,1.04,.06),WR=(.05,.55,.84),eR=V(-.8,-.3,-.5))
    make('h_cut',('guard',0),[(0,HC),(.46,dict(tw=-34,pit=0,py=-.05,hR=(-.36,1.60,-.12),WR=(.1,.80,-.60),hL=(.20,1.04,.34)),'s'),(.56,dict(tw=-36),'l'),(.68,dict(tw=22,pit=20,py=-.15,pz=.20,hR=(-.10,1.20,.62),WR=(.25,.10,.96),FL=(.13,.52,0,6)),'i'),(.78,dict(tw=34,pit=24,hR=(.10,.86,.52),WR=(.6,-.45,.66)),'l'),(.92,dict(pit=22),'o'),(1.40,HC)],1.40,hit=.62,hit2=.80)
    # ── 쓰러짐
    st=dict(FL=(.12,.10,0,8),FR=(-.12,-.08,0,-10),hL=(.36,1.0,.20),hR=(-.36,1.0,.20),WL=(0,1,0),ZL=(0,0,1),WR=(0,.9,.43)); LB=dict(WL=(0,.05,-1),ZL=(0,1,.05),WR=(-.45,.04,.9),ppit=-86,py=-.77,pz=-.30,pit=-4,hp=14,hL=(.62,.10,-.62),hR=(-.70,.12,-.40),FL=(.26,.52,.03,20),FR=(-.20,.58,.05,-24),tL=-40,tR=-36,kL=V(.4,1.,.2),kR=V(-.5,1.,.1))
    make('d_back',('idle',0),[(0,st),(.12,dict(ppit=-24,py=-.02,pz=-.14,pit=22,hL=(.42,1.30,.46),hR=(-.40,1.26,.50),FL=(.12,.34,.10,8),FR=(-.12,.26,.04,-10),hp=18),'o'),(.38,dict(ppit=-66,py=-.34,pz=-.34,pit=18,hL=(.60,1.05,.10),hR=(-.62,1.0,.14),FL=(.18,.60,.42,10),FR=(-.16,.52,.28,-10)),'l'),(.56,dict(LB,pit=6,hL=(.64,.42,-.44),hR=(-.70,.46,-.30),FL=(.22,.58,.20,14)),'i'),(.70,dict(LB,py=-.74),'o'),(.86,LB,'s')],.86)
    LS=dict(WL=(0,.05,-1),ZL=(0,1,.05),WR=(-.9,.04,.42),prol=74,ppit=-20,pyaw=60,py=-.755,px=.10,pz=-.10,pit=14,hL=(.55,.14,.24),hR=(.20,.16,.52),FL=(-.10,-.50,.05,60),FR=(-.24,-.34,.10,40),hp=4,tL=30,tR=26)
    make('d_side',('idle',0),[(0,st),(.14,dict(pyaw=38,tw=34,pit=10,rol=16,pz=-.06,hL=(.20,1.25,.42),hR=(.10,1.30,.46)),'o'),(.40,dict(pyaw=70,prol=34,py=-.30,px=.08,pit=20,hL=(.46,.90,.20),hR=(.24,.96,.44),FL=(.02,-.26,0,40),FR=(-.22,-.16,.05,20)),'l'),(.62,LS,'i'),(.72,dict(py=-.73),'o'),(.85,LS)],.85)
    LF=dict(WL=(0,.05,-1),ZL=(0,1,.05),WR=(-.5,.04,.86),ppit=82,py=-.775,pz=.34,pit=4,hL=(.40,.09,.92),hR=(-.46,.09,.80),hp=-20,hy=40,FL=(.14,-.52,.10,10),FR=(-.16,-.48,.08,-14),tL=62,tR=60,kL=V(.2,-1,.3),kR=V(-.2,-1,.3))
    make('d_front',('idle',0),[(0,st),(.16,dict(pit=30,pz=.04,py=-.06,hL=(.18,1.0,.34),hR=(-.18,.98,.34)),'o'),(.46,dict(ppit=20,py=-.42,pz=.12,pit=34,hL=(.24,.70,.46),hR=(-.22,.68,.42),FL=(.12,-.14,.05,8),FR=(-.13,-.22,.08,-10),tL=40,tR=44),'l'),(.72,dict(LF,pit=12),'i'),(.80,dict(py=-.755),'o'),(.95,LF)],.95)
    make('d_kneel',('idle',0),[(0,st),(.4,dict(ppit=10,py=-.40,pit=26,FL=(.13,.20,0,8),FR=(-.13,-.34,.06,-8),tR=50,hL=(.16,.62,.34),hR=(-.26,.50,.20),hp=16),'o'),(1.2,dict(pit=30,hp=22)),(3.2,dict(pit=28,hp=20))],3.2)
    for n in 'idle breathe look guard atk_a atk_b atk_c atk_s atk_h atk_dash block shield shield_bash shield_break hit_a hit_b knock getup roll walk run jog sprint walk_c death listen talk_a wait angry'.split(): copy(n)
    os.makedirs(H+'/assets',exist_ok=True); raw=b''.join(BUF); open(H+'/assets/anim.bin','wb').write(gzip.compress(raw,9)); json.dump(dict(clips=OUT,bones=J['bones'],par=J['par'],rest=J['rest']),open(H+'/assets/anim.json','w'),separators=(',',':')); print('동작',len(OUT),len(raw)>>10,'→',os.path.getsize(H+'/assets/anim.bin')>>10,'KB')

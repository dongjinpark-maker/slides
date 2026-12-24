# 배역과 무기 (chars.py 가 읽어 들인다). 재질 네 번째 값이 9 이면 세력 색을 곱하는 천이다
GOLD=(.72,.52,.26); FAC=9.; fc=lambda l:(GI[l],0,0,FAC); SHIELD=8                                    # 8번 층: 방패 그림
C=mat('cloth',0,0,.8); LE=mat('leather',0,0,.6); L_=mat('lamel',.62,0,.4); LL=mat('lamel',.0,0,.6); M=mat('metal',.8,0,.35); IR=(.33,.33,.35); DK=(.10,.10,.11); BR=(.20,.125,.07); BZ=(.38,.26,.14); FT=(.62,.62,.62)
HANDS=[BI[n] for n in BONES if n[2:]=='Hand' or 'Finger' in n]
def nocap(mn,c,u,d): return np.ones(len(c),bool)
def figure(mb,TEX,src,head=None,pants=(.20,.17,.14),boots=(.10,.085,.07),hair=True):   # 몸: 손, 바지, 신발만 남기고 얼굴은 다른 이의 것도 쓴다
    S=load(src); tr=[BI[b] for b in TORSO if b!='Neck']+[BI[b] for b in('L UpperArm','R UpperArm','L Forearm','R Forearm')]; ft=[BI[b] for b in('L Foot','R Foot','L Toe0','R Toe0')]; bk=[m for m in S['mats'] if 'body' in m]
    kb={m:'body' for m in bk}; base(mb,S,kb,TEX,lambda mn,c,u,d:np.isin(d,HANDS)|((np.abs(c[:,0])>.52)&(c[:,1]>.9))); base(mb,S,kb,TEX,lambda mn,c,u,d:np.isin(d,ft),tint=boots); 
    Z=dict(S); X=np.array(S['X'],float); yy=np.clip((X[:,1]-.60)/.10,0,1)*np.clip((1.06-X[:,1])/.08,0,1)      # 치마에 가리는 허벅지는 가늘게 해 비집고 나오지 않게 한다
    for sd in 'LR': a,b=S['P'][BI[sd+' Thigh']],S['P'][BI[sd+' Calf']]; q=(X[:,0]*a[0]>0)&(yy>0); t=((X[q]-a)@(b-a))/((b-a)@(b-a)); c0=a+t[:,None]*(b-a); X[q]=c0+(X[q]-c0)*(1-.34*yy[q])[:,None]
    Z['X']=X; base(mb,Z,kb,TEX,lambda mn,c,u,d:~np.isin(d,HANDS+ft+tr)&(c[:,1]<1.0),tint=pants)
    H=load(head) if head and head!=src else S
    if H is not S: H=dict(H); H['X']=H['X']+(S['P'][BI['Head']]-H['P'][BI['Head']])
    ks={m:'head' for m in H['mats'] if m.endswith('head')}
    if hair: ks.update({m:'opacity' for m in H['mats'] if 'opacity' in m and 'Police' not in H['src']})
    base(mb,H,ks,TEX,None); S['H']=H; return S
def wraps(mb,B,S,t=(.30,.25,.19)):                         # 행전: 종아리에 감은 천
    for s in 'LR':
        A,E=limb(B,S,s+' Calf',s+' Foot'); tube(mb,B,[s+' Calf',s+' Thigh',s+' Foot'],A,E,(0,0,1),0,360,.012,C,t,na=17,nt=8,y0=.02,y1=.86,sm=3,th=.004,wb=s+' Calf',rmin=.05)
        for k in range(5): q=.10+.15*k; o=A+(E-A)*q; r=(B.ray([s+' Calf',s+' Thigh'],o,np.array([0,0,1.]),.4) or .06)+.015; lathe(mb,[(r+.003,.008),(r+.005,0),(r+.003,-.008)],o,s+' Calf',C,tuple(np.array(t)*.72),14,ax=(.10*(1 if k%2 else -1),1,.06),sz=1.05)
def scarf(mb,m,t):
    for y,r,h,q in((1.470,.094,.026,.30),(1.505,.084,.022,-.12)): a=np.linspace(0,2*np.pi,9); lathe(mb,[(r+.020*math.cos(k),h*math.sin(k)) for k in a[::-1]],(0,y,-.012),'Neck',m,t,24,sx=1.10,sz=1.0,ax=(.06*np.sign(q),1,q*.55))
def kettle(mb,m,t,tm,tt,plume=None,pm=None,c=(0,1.742,-.012),r=(.112,.120,.132),neck=(L_,IR)):      # 철판을 이어 만든 투구와 목 가리개
    prof=[(math.sin(x),math.cos(x)) for x in np.linspace(.02,1.58,9)]; na=33; P=np.array([[[math.sin(a)*p[0]*r[0],p[1]*r[1],math.cos(a)*p[0]*r[2]] for p in prof] for a in np.linspace(0,2*math.pi,na)])+np.array(c); k=P.shape[1]; uv=np.stack(np.broadcast_arrays(np.linspace(0,2.6,na)[:,None],np.linspace(0,.8,k)[None]),-1); bi,bw=rigid(na*k,'Head'); gridmesh(mb,P,uv,bi.reshape(na,k,4),bw.reshape(na,k,4),m,t,.010,(tm,tt),True)
    for a in range(0,360,45): x=math.radians(a); pts=[np.array(c)+np.array([math.sin(x)*math.sin(q)*r[0],math.cos(q)*r[1],math.cos(x)*math.sin(q)*r[2]])*1.02 for q in np.linspace(.12,1.55,5)]; [rod(mb,pts[i],pts[i+1],.0050,.0050,'Head',tm,tt,4,False) for i in range(4)]
    P=np.array([[[math.sin(a)*(r[0]+.004+.010*q),c[1]-.008+.030*(1-q),c[2]+math.cos(a)*(r[2]+.004+.012*q)] for q in(0,.5,1)] for a in np.linspace(0,2*math.pi,33)]); bi,bw=rigid(99,'Head'); gridmesh(mb,P,np.stack(np.broadcast_arrays(np.linspace(0,2.6,33)[:,None],np.linspace(0,.1,3)[None]),-1),bi.reshape(33,3,4),bw.reshape(33,3,4),tm,tt,.006,None,True)
    for i in range(3):                                     # 옆과 뒤 목 가리개
        P=np.array([[[math.sin(a)*(r[0]+.006+.015*(i+q)),c[1]-.018-.044*(i+q),c[2]-math.cos(a)*(r[2]+.004+.016*(i+q))] for q in(0,.5,1.1)] for a in np.radians(np.linspace(-122,122,23))]); bi,bw=rigid(69,'Head'); gridmesh(mb,P,np.stack(np.broadcast_arrays(np.linspace(0,1.9,23)[:,None],np.linspace(0,.2,3)[None]),-1),bi.reshape(23,3,4),bw.reshape(23,3,4),neck[0],neck[1],.005,(tm,tt))
    lathe(mb,[(1e-4,.07),(.005,.055),(.009,.02),(.022,.004),(.028,-.006)],(c[0],c[1]+r[1]-.004,c[2]),'Head',tm,tt,12)
    if plume is not None:
        rs=np.random.RandomState(3); o=np.array([c[0],c[1]+r[1]+.055,c[2]])
        for i in range(24): a=rs.uniform(0,6.28); e=rs.uniform(.03,.075); P=np.array([o,o+[math.cos(a)*e*.6,.045+rs.uniform(0,.02),math.sin(a)*e*.6-.02],o+[math.cos(a)*e*1.1,-.01,math.sin(a)*e*1.1-.05],o+[math.cos(a)*e*1.25,-.10-rs.uniform(0,.06),math.sin(a)*e*1.25-.075]]); w=np.array([math.sin(a),0,-math.cos(a)])*.008; Q=np.stack([P-w,P+w],1); bi,bw=rigid(8,'Head'); gridmesh(mb,Q,np.zeros((4,2,2)),bi.reshape(4,2,4),bw.reshape(4,2,4),pm or C,np.array(plume)*rs.uniform(.65,1.1))
def cap(mb,t,c=(0,1.735,-.014),r=(.108,.104,.128)):       # 건: 머리를 감싼 천과 뒤로 늘어진 자락
    prof=[(math.sin(x),math.cos(x)*(1+.06*math.sin(5*x))) for x in np.linspace(.02,1.72,9)]; P=np.array([[[math.sin(a)*p[0]*r[0]*(1+.02*math.sin(a*7)),p[1]*r[1],math.cos(a)*p[0]*r[2]] for p in prof] for a in np.linspace(0,2*math.pi,29)])+np.array(c); bi,bw=rigid(29*9,'Head'); gridmesh(mb,P,np.stack(np.broadcast_arrays(np.linspace(0,2.6,29)[:,None],np.linspace(0,.8,9)[None]),-1),bi.reshape(29,9,4),bw.reshape(29,9,4),fc('cloth'),t,.005,None,True); lathe(mb,[(r[0]*1.03,.024),(r[0]*1.10,.018),(r[0]*1.11,-.010),(r[0]*1.04,-.018)],(c[0],c[1]-.004,c[2]),'Head',fc('cloth'),tuple(np.array(t)*.7),28,sz=r[2]/r[0]); lathe(mb,[(1e-4,.05),(.026,.044),(.036,.018),(.026,-.01)],(c[0],c[1]+r[1]*.9,c[2]-.02),'Head',fc('cloth'),t,12)
    for s in(-1,1): P=np.array([[[s*(.012+.02*q)+x*.016,c[1]-.02-.17*q,c[2]-r[2]*1.08-.03*math.sin(q*2.6)-.02*q] for x in(-1,1)] for q in np.linspace(0,1,6)]); bi,bw=rigid(12,'Head'); gridmesh(mb,P,np.zeros((6,2,2)),bi.reshape(6,2,4),bw.reshape(6,2,4),fc('cloth'),tuple(np.array(t)*.8))
# ── 무기. 손잡이 가운데가 원점, +y 가 끝, +z 가 날
MT=mat('metal',.95,0,.22)
def guard(mb,y,c,r=.05): lathe(mb,[(1e-4,.010),(r*.95,.008),(r,.0),(r*.95,-.008),(1e-4,-.010)],(0,y,0),0,MT,c,20,sx=.55,sz=1.)
def tassel(mb,y,t,n=22,ln=.17,seed=9):
    rs=np.random.RandomState(seed)
    for i in range(n): a=rs.uniform(0,6.28); e=rs.uniform(.012,.036); o=np.array([0,y,0]); P=np.array([o,o+[math.cos(a)*e,-.02,math.sin(a)*e],o+[math.cos(a)*e*1.1,-ln*.55,math.sin(a)*e*1.1],o+[math.cos(a)*e*.8,-ln-rs.uniform(0,.04),math.sin(a)*e*.8]]); wv=np.array([math.sin(a),0,-math.cos(a)])*.006; bi,bw=rigid(8,0); gridmesh(mb,np.stack([P-wv,P+wv],1),np.zeros((4,2,2)),bi.reshape(4,2,4),bw.reshape(4,2,4),t[0],np.array(t[1])*rs.uniform(.6,1.15))
def w_saber(mb,k=0):
    if k>1: box(mb,(0,.40,.0),(.004,.45,.022),0,MT,(.42,.42,.44)); return
    rod(mb,(0,-.12,0),(0,.10,0),.014,.013,0,mat('grip',0,0,.7),(.16,.08,.05),8 if k==0 else 5); lathe(mb,[(.030,.012),(.036,0),(.030,-.012),(.024,0),(.030,.012)],(0,-.150,0),0,MT,BZ,10 if k==0 else 5,ax=(1,0,0)); guard(mb,.112,BZ,.040); pts=[((0,.125+.78*u,0),(0,0,.0165*(1-.10*u) if u<.94 else .0165*(1-u)*15),(.0034,0,0)) for u in np.linspace(0,1,12 if k==0 else 4)]; blade(mb,pts,0,MT,(.46,.47,.50))
def w_spear(mb,L=2.2,head=.26,tint=(.24,.15,.085),tas=(fc('cloth'),FT),pw=.026,k=0,y0=-.95,mt=(.55,.56,.58)):    # 원점은 오른손 자리. 뒤로 .95, 앞으로 L-.95
    y=y0+L
    if k>1: rod(mb,(0,y0,0),(0,y,0),.016,.015,0,C,tint,3,False); box(mb,(0,y+.12,0),(.006,.13,.026),0,MT,mt); return
    n=10 if k==0 else 5; rod(mb,(0,y0,0),(0,y,0),.0150,.0140,0,mat('grip',0,0,.6),tint,n); lathe(mb,[(.0145,0),(.022,.02),(.018,.05),(.012,.07)][::-1],(0,y-.03,0),0,MT,BZ,n); u=np.linspace(0,1,10 if k==0 else 4); w=pw*np.where(u<.25,.45+u*2.2,np.maximum(0,1.02*(1-((u-.25)/.75)**1.7)))
    for s in(1,-1): blade(mb,[((0,y+.035+head*q,0),(0,0,s*x+1e-5*s),(.0060*(1-q*.7),0,0)) for q,x in zip(u,w)],0,MT,mt)
    tassel(mb,y-.01,tas,26 if k==0 else 8)
def w_zhao(mb):                                            # 조운의 은창
    w_spear(mb,2.62,.40,(.50,.51,.54),(C,(.80,.78,.74)),pw=.033,y0=-1.05,mt=(.80,.82,.86)); [lathe(mb,[(.0155,0),(.0200,.008),(.0155,.016)][::-1],(0,yy,0),0,MT,(.62,.50,.30),12) for yy in(-1.03,-.42,.40,1.2)]; lathe(mb,[(1e-4,0),(.022,.02),(.018,.07),(.015,.09)][::-1],(0,-1.13,0),0,MT,(.62,.50,.30),12)
def w_glaive(mb,tint=(.14,.10,.10),mt=(.52,.55,.60),big=1.,tas=(.10,.22,.60)):   # 긴 자루 큰 칼
    y0=-.95; y=1.02; rod(mb,(0,y0,0),(0,y,0),.0165,.0155,0,mat('grip',0,0,.6),tint,12); lathe(mb,[(1e-4,0),(.024,.03),(.018,.09),(.016,.11)][::-1],(0,y0-.09,0),0,MT,BZ,12); lathe(mb,[(.016,0),(.032,.03),(.026,.08),(.017,.13)][::-1],(0,y-.06,0),0,MT,BZ,16); u=np.linspace(0,1,16); c=.020+.045*np.sin(u*2.4)*big; w=(.030+.042*np.sin(np.clip(u*1.35,0,1)*2.2))*big*np.where(u>.82,(1-u)/.18+.02,1); blade(mb,[((0,y+.06+.66*big*q,cc*.9+.05*q*q),(0,0,x),(.0075*(1-q*.6),0,0)) for q,cc,x in zip(u,c,w)],0,MT,mt); tassel(mb,y-.02,(C,tas),24,.20)
def w_serpent(mb):                                         # 장팔사모
    rod(mb,(0,-1.05,0),(0,1.35,0),.018,.016,0,mat('grip',0,0,.5),(.14,.08,.05),12); lathe(mb,[(.017,0),(.032,.03),(.024,.08),(.015,.12)][::-1],(0,1.31,0),0,MT,BZ,16); u=np.linspace(0,1,26); wv=.028*np.sin(u*15.)*(1-u*.7); wd=.030*(1-u**3)+.001
    for s in(1,-1): blade(mb,[((0,1.4+.58*k,x),(0,0,s*(w if k<.99 else 1e-4)),(.007*(1-k*.7),0,0)) for k,x,w in zip(u,wv,wd)],0,MT,(.42,.42,.45))
    tassel(mb,1.33,(C,(.45,.06,.04)),24,.20)
def w_dao(mb):                                             # 허저의 큰 칼
    rod(mb,(0,-.20,0),(0,.16,0),.019,.018,0,mat('grip',0,0,.6),(.16,.07,.05),12); lathe(mb,[(.044,.018),(.054,0),(.044,-.018),(.034,0),(.044,.018)],(0,-.25,0),0,MT,BZ,16,ax=(1,0,0)); guard(mb,.17,BZ,.075); u=np.linspace(0,1,16); w=(.040+.030*u)*np.where(u>.88,(1-u)/.12+.02,1); blade(mb,[((0,.19+1.02*q,.02*q+.03*q*q),(0,0,x),(.0075*(1-q*.4),0,0)) for q,x in zip(u,w)],0,MT,(.46,.47,.50))
NEO=mat('metal',0,1.,.3)
def w_qinggang(mb):                                        # 청강검: 평범한 쇠 날, 가장자리에만 빛줄기(em=1). 빛 세기는 게임이 정한다
    rod(mb,(0,-.11,0),(0,.085,0),.0135,.0125,0,mat('grip',0,0,.6),(.07,.10,.13),12); lathe(mb,[(1e-4,.03),(.020,.018),(.027,.0),(.020,-.014),(1e-4,-.02)],(0,-.128,0),0,MT,GOLD,16); lathe(mb,[(1e-4,.012),(.018,.012),(.034,.006),(.042,.001),(.042,-.003),(.032,-.008),(.018,-.012),(1e-4,-.012)],(0,.097,0),0,MT,(.50,.38,.19),28,sx=.52,sz=1.30); u=np.linspace(0,1,18)
    for s in(1,-1): blade(mb,[((0,.11+.86*k,0),(0,0,s*(.0205*(1-.22*k) if k<.94 else .0205*.79*(1-k)/.06+1e-5)),(.0048*(1-k*.5),0,0)) for k in u],0,MT,(.44,.50,.56),NEO,(.10,.90,1.) if s>0 else (1.,.10,.62),.0042)
    box(mb,(0,.47,0),(.0053,.32,.0014),0,NEO,(.75,.55,1.),bev=0)
def w_scab(mb): lathe(mb,[(1e-4,0),(.020,.004),(.021,.80),(.024,.86),(1e-4,.87)][::-1],(0,0,0),0,LE,(.09,.11,.13),14,sx=.42); [lathe(mb,[(.0225,-.02),(.0245,0),(.0225,.02)][::-1],(0,y,0),0,MT,GOLD,14,sx=.46) for y in(.04,.45,.84)]
def shield(mb,k=0,w=.36,h=.62):                            # 큰 나무 방패. 원점은 왼손, 앞은 +z
    na,nb={0:(13,15),1:(7,7),2:(3,3),3:(3,2)}[min(k,3)]; u=np.linspace(-1,1,na); v=np.linspace(-1,1,nb); top=lambda x,y:y*h+(.05*(1-x*x) if y>.5 else 0)*max(0,y); P=np.array([[[x*w*(1-.10*max(0,-y)**2),top(x,y)-.02,.09-.10*x*x] for y in v] for x in u]); uv=np.stack(np.broadcast_arrays(((u+1)*.5)[:,None],((v+1)*.5)[None]),-1); bi,bw=rigid(na*nb,0); f=(SHIELD,0,0,FAC); gridmesh(mb,P,uv,bi.reshape(na,nb,4),bw.reshape(na,nb,4),f,(1,1,1),.022 if k<2 else 0,(M,(.22,.21,.20)))
    if k<2: gridmesh(mb,P-np.array([0,0,.02]),uv*2,bi.reshape(na,nb,4),bw.reshape(na,nb,4),mat('grip',0,0,.7),(.26,.17,.10),0,None,flip=True); lathe(mb,[(1e-4,.05),(.045,.040),(.075,.012),(.085,0)],(0,.0,.085),0,M,(.34,.33,.33),20 if k==0 else 8,ax=(0,0,1))
def in_hand(mb,S,side,fn):                                 # 손에 쥔 자리로 옮겨 붙인다
    q=MB(); fn(q); o=q.out(); P=S['P']; b=lambda k:P[BI[side+' '+k]]; h=b('Hand'); ax=un(b('Finger2')-h); u0=b('Finger1')-b('Finger4'); up=un(u0-ax*(u0@ax)); pn=un(np.cross(ax,up)); th=b('Finger0')-h
    if pn@np.array([-1. if side=='L' else 1.,0,0])<0: pn=-pn
    Rm=np.stack([np.cross(up,ax),up,ax],1); pos=h+ax*.088+pn*.032; bi,bw=rigid(len(o['p']),side+' Hand'); mb.add((Rm@o['p'].T).T+pos,(Rm@o['n'].T).T,o['uv'],bi,bw,o['m'],o['t'],None,o['i'])
SREF={}
def trooper(mb,wp,T,kind):
    src='Police_Male_02'; head={'sh':'Male_Adult_10','sp':'Business_Male_02','el':'Male_Adult_09','fl':'Male_Adult_10'}[kind]; S=figure(mb,T,src,head,hair=False); B=body_of(S,['body']); SREF['S']=S; fa=fc('cloth')
    robe_top(mb,B,S,fa,FT,fa,(.42,.42,.42),wide=.018); wraps(mb,B,S,(.30,.25,.19) if kind!='el' else (.10,.10,.11))
    if kind=='sp': robe_skirt(mb,B,fa,FT,fa,(.42,.42,.42),bot=.58,fl=.09,slit=10,na=41); cuirass(mb,B,LL,(.34,.20,.11),LE,(.13,.08,.05),push=.022); straps(mb,B,LE,(.14,.09,.06),LE,(.10,.06,.04)); belt(mb,B,LE,(.10,.07,.05),buckle=(M,BZ)); cap(mb,FT); scarf(mb,C,(.36,.30,.22)); [bracer(mb,B,S,s,LE,(.20,.12,.07),LE,(.10,.06,.04)) for s in 'LR']
    else:
        el=kind=='el'; ir=(.20,.20,.22) if el else IR; robe_skirt(mb,B,fa,FT,fa,(.42,.42,.42),bot=.55,fl=.09,slit=10,na=41); cuirass(mb,B,L_,ir,LE,(.12,.075,.05),push=.022); straps(mb,B,LE,(.12,.075,.05),M,IR)
        for s in 'LR': pauldron(mb,B,S,s,L_,ir,LE,(.12,.075,.05),3 if el else 2,.022,1.12 if el else .95); bracer(mb,B,S,s,M if el else LE,DK if el else (.18,.11,.07),LE,(.10,.06,.04))
        tassets(mb,B,L_,ir,LE,(.12,.075,.05),ln=.40 if el else .28,rows=6 if el else 4); belt(mb,B,LE,(.10,.07,.05),buckle=(M,BZ)); kettle(mb,M,(.17,.17,.19) if el else (.30,.30,.32),M,BZ if el else (.20,.20,.21),plume=FT,pm=fa,neck=(L_,ir)); scarf(mb,C,(.36,.30,.22) if not el else (.09,.09,.10))
        if el: cuirass(mb,B,M,(.13,.13,.15),M,BZ,y0=1.10,y1=1.43,push=.046,side=1.28); [greave(mb,B,S,s,M,DK,M,BZ) for s in 'LR']
    if kind in('sh',): in_hand(wp,S,'R',lambda q:w_saber(q)); in_hand(wp,S,'L',lambda q:shield(q))
    if kind=='sp': in_hand(wp,S,'R',lambda q:w_spear(q))
    if kind=='el': in_hand(wp,S,'R',lambda q:w_spear(q,2.35,.34,(.10,.08,.08),pw=.036))
    return S
def lowarms(kind):
    def f(q,k):
        S=SREF['S']
        if kind=='sh': in_hand(q,S,'R',lambda m:w_saber(m,k)); in_hand(q,S,'L',lambda m:shield(m,k))
        if kind=='sp': in_hand(q,S,'R',lambda m:w_spear(m,k=k))
        if kind=='el': in_hand(q,S,'R',lambda m:w_spear(m,2.35,.34,(.10,.08,.08),pw=.036,k=k))
        if kind=='fl': box(q,(0,-9,0),(.001,.001,.001),0,C,(0,0,0))
    return f
def general(src,head=None,**o):
    def f(mb,wp,T):
        ar=o['ar']; tr=o['tr']; cl=o['cl']; me=o.get('me',.85); S=figure(mb,T,src,head,pants=o.get('pants',(.16,.15,.15)),boots=o.get('boots',(.09,.075,.06)),hair=o.get('hair',True)); B=body_of(S,[m for m in S['mats'] if 'body' in m]); L=mat('lamel',me,0,.32); Mm=mat('metal',min(.95,me+.08),0,.26); D=mat('damask',0,0,.6); lt=o.get('lt',(.12,.075,.05))
        robe_top(mb,B,S,D,cl,D,o.get('ct',tr),wide=.035); robe_skirt(mb,B,D,cl,D,o.get('ct',tr),bot=o.get('bot',.56),fl=.10,slit=12); collar(mb,B,D,o.get('ct',tr),low=1.40)
        cuirass(mb,B,L,ar,Mm,tr,push=.026)
        if o.get('plate',True): cuirass(mb,B,Mm,o.get('pl',ar),Mm,tr,y0=1.17,y1=1.44,push=.042,side=1.30); [lathe(mb,[(1e-4,.016),(.030,.014),(.050,.008),(.054,-.004)],(s*.078,1.315,(B.ray(TORSO,np.array([s*.078,1.315,0]),np.array([0,0,1.]),.5) or .13)+.046),'Spine2',Mm,tr,20,ax=(s*.12,.05,1)) for s in(-1,1)]
        straps(mb,B,LE,lt,Mm,tr,.045)
        for s in 'LR': pauldron(mb,B,S,s,L if o.get('soft') else Mm,ar,Mm,tr,4,.030,o.get('sho',1.18),.010); bracer(mb,B,S,s,Mm,o.get('pl',ar),Mm,tr); greave(mb,B,S,s,Mm,o.get('pl',ar),Mm,tr)
        tassets(mb,B,L,ar,Mm,tr,ln=o.get('tl',.40),rows=7); belt(mb,B,LE,lt,h=.06,buckle=(Mm,GOLD)); belt(mb,B,D,o.get('sash',cl),y=1.005,h=.030,push=.034); box(mb,(.05,.80,.225),(.028,.20,.006),'Pelvis',D,o.get('sash',cl))
        if o.get('helm',True): kettle(mb,Mm,o.get('hl',ar),Mm,tr,plume=o.get('plume'),pm=C,neck=(L,ar)); 
        if o.get('brow'): P=np.array([[[math.sin(a)*(.124),1.756+q*.034+.030*math.cos(a)**8*q,-.012+math.cos(a)*(.146-.004*q)] for q in(0,1)] for a in np.radians(np.linspace(-70,70,25))]); bi,bw=rigid(50,'Head'); gridmesh(mb,P,np.stack(np.broadcast_arrays(np.linspace(0,1,25)[:,None],np.linspace(0,.1,2)[None]),-1),bi.reshape(25,2,4),bw.reshape(25,2,4),Mm,tr,.008)
        if o.get('ex'): o['ex'](mb,B,S,T)
        return S
    return f
def fu(n,ln,wd=.075,wild=.35,tint=(.05,.040,.035),top=1.668):
    def f(mb,B,S,T): strands(mb,S['H'],n,tint,ln,wd=wd,wild=wild,top=top)
    return f
def ex_xuchu(mb,B,S,T):
    strands(mb,S['H'],520,(.05,.04,.035),.030,wild=.5); tube(mb,body_of(S),['Head'],(0,1.700,-.01),(0,1.730,-.016),(0,0,1),0,360,.004,C,(.24,.05,.03),na=33,nt=4,sm=4,th=.004,wb='Head',rmin=.07); lathe(mb,[(1e-4,.075),(.030,.066),(.040,.036),(.030,.0),(.036,-.012)],(0,1.845,-.05),'Head',C,(.03,.028,.028),14)
    F=mat('leather',0,0,.9); q=MB(); tube(mb,B,TORSO+['L UpperArm','R UpperArm'],(0,1.50,-.02),(0,1.22,-.03),(0,0,-1),-118,118,.075,F,(.62,.36,.13),na=37,nt=8,sm=4,th=.020,trim=(F,(.75,.66,.52)),flare=lambda a,q:.03*q+.012*math.sin(a*17)*q,rmin=.12)
    for a in np.linspace(-105,105,13): x=math.radians(a); d=np.array([math.sin(x),0,-math.cos(x)]); r=(B.ray(TORSO+['L UpperArm','R UpperArm'],np.array([0,1.36,-.02]),d,.7) or .2)+.104; p=np.array([0,1.45,-.02])+d*r; rod(mb,p,p+np.array([0,-.17,0])+d*.012,.011,.003,'Spine2',F,(.05,.035,.025),5,False)
def ex_guan(mb,B,S,T): cap(mb,FT); lathe(mb,[(1e-4,.02),(.016,.014),(.020,0)],(0,1.765,.122),'Head',M,GOLD,14,ax=(0,0,1))
ZH=general('Business_Male_02',ar=(.66,.68,.72),pl=(.74,.76,.80),hl=(.74,.76,.80),tr=(.46,.37,.22),cl=(.70,.71,.74),ct=(.20,.34,.30),sash=(.16,.36,.30),plume=(.88,.86,.82),brow=1,me=.86)
ZL=general('Male_Adult_10',ar=(.085,.10,.145),pl=(.11,.13,.18),hl=(.11,.13,.18),tr=(.34,.36,.40),cl=(.05,.10,.26),ct=(.12,.20,.42),sash=(.08,.18,.48),plume=(.14,.28,.72),brow=1,ex=fu(700,.040,wild=.3))
XE=general('Male_Adult_09',ar=(.07,.06,.065),pl=(.09,.075,.08),hl=(.09,.075,.08),tr=(.66,.46,.20),cl=(.30,.035,.035),ct=(.66,.46,.20),sash=(.42,.05,.04),plume=(.72,.05,.04),brow=1,ex=fu(260,.030,wd=.045,wild=.2))
GP=general('Business_Male_02',ar=(.32,.24,.14),pl=(.36,.27,.15),tr=(.20,.14,.08),cl=(.08,.24,.13),ct=(.46,.36,.18),sash=(.46,.36,.18),helm=False,soft=True,ex=ex_guan)
XC=general('Male_Adult_10',ar=(.075,.075,.08),pl=(.10,.095,.095),tr=(.26,.20,.13),cl=(.09,.085,.10),ct=(.26,.20,.13),sash=(.30,.05,.03),helm=False,sho=1.3,ex=ex_xuchu)
ZF=general('Male_Adult_09',ar=(.10,.08,.07),pl=(.14,.11,.09),hl=(.12,.10,.085),tr=(.36,.24,.12),cl=(.16,.055,.04),ct=(.36,.24,.12),sash=(.36,.05,.03),plume=(.10,.08,.08),brow=1,sho=1.3,ex=lambda mb,B,S,T:(beard(mb,S['H'],B,(.040,.032,.028),4,.020),strands(mb,S['H'],1700,(.060,.048,.040),.115,wild=.55)))
CAST=dict(sh=lambda m,w,t:trooper(m,w,t,'sh'),sp=lambda m,w,t:trooper(m,w,t,'sp'),el=lambda m,w,t:trooper(m,w,t,'el'),fl=lambda m,w,t:trooper(m,w,t,'fl'),zhao=ZH,liao=ZL,xiahou=XE,guan=GP,xuchu=XC,fei=ZF)
CROWD={k:lowarms(k) for k in('sh','sp','el','fl')}
def weap(fn):
    def f(mb,wp,T): fn(mb); return None
    return f
for k_,f_ in dict(w_zhao=w_zhao,w_glaive=w_glaive,w_serpent=w_serpent,w_dao=w_dao,w_qing=w_qinggang,w_scab=w_scab,w_greend=lambda m:w_glaive(m,(.10,.16,.10),(.60,.62,.60),.86,(.12,.40,.20)),w_spear=w_spear,w_saber=w_saber).items(): CAST[k_]=weap(f_)

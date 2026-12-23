# 배역과 무기 (chars.py 가 읽어 들인다)
RED=(.95,.10,.06); JADE=(.10,.95,.72); GOLD=(.72,.52,.26); AMB=(1.,.55,.16)
def soldier(mb,TEX,src='Police_Male_02',heavy=False,gun=False):
    S=load(src); B=body_of(S); ks={'body':'body','head':'head','helmet':'helmet'}; ks.update({'opacity':'opacity'} if not gun else {}); g=lambda mn,c,u,d:np.ones(len(c),bool)
    md=base(mb,S,ks,TEX,g,emis={'opacity':(.55,(1.,.10,.04))}); L=mat('lamel',.55,0,.42); M=mat('metal',.7,0,.38); C=mat('cloth',0,0,.85); dk=(.13,.13,.145); rd=(.42,.045,.035); tr=(.30,.29,.28)
    cuirass(mb,B,L,(.24,.05,.045) if not gun else (.16,.16,.18),M,tr,push=.020 if not heavy else .030); straps(mb,B,mat('leather',0,0,.6),(.10,.08,.07),M,tr)
    for s in 'LR': pauldron(mb,B,S,s,M if heavy else L,dk if heavy else (.22,.05,.045) if not gun else (.15,.15,.17),M,tr,4 if heavy else 3,.026 if heavy else .018,1.15 if heavy else 1.); bracer(mb,B,S,s,M,dk,M,tr,glow=RED if s=='L' else None); greave(mb,B,S,s,M,dk,M,tr,glow=RED if heavy else None)
    tassets(mb,B,L,(.20,.045,.04) if not gun else (.15,.15,.17),M,tr,ln=.40 if heavy else .30,rows=6 if heavy else 4); belt(mb,B,mat('leather',0,0,.55),(.09,.07,.06),buckle=(M,GOLD))
    # 목 가리개와 어깨 뒤 표시등, 투구 술
    for i in range(2): P=np.array([[[math.sin(a)*(.128+.018*(i+q)),1.705-.055*(i+q),-.018-math.cos(a)*(.138+.018*(i+q))] for q in(0,.5,1.05)] for a in np.radians(np.linspace(-95,95,19))]); bi,bw=rigid(57,'Head'); gridmesh(mb,P,np.stack(np.broadcast_arrays(np.linspace(0,1.7,19)[:,None],np.linspace(0,.2,3)[None]),-1),bi.reshape(19,3,4),bw.reshape(19,3,4),L,(.22,.05,.045) if not gun else (.15,.15,.17),.006,(M,tr))
    if not gun:
        o=np.array([0,1.862,-.01]); rs=np.random.RandomState(5); lathe(mb,[(1e-4,.07),(.005,.05),(.009,.01),(.022,-.004)],o-[0,.012,0],'Head',M,GOLD,12)
        for i in range(22): a=rs.uniform(0,6.28); e=rs.uniform(.03,.07); P=np.array([o+[0,.05,0],o+[math.cos(a)*e*.6,.065,math.sin(a)*e*.6-.02],o+[math.cos(a)*e*1.1,.02,math.sin(a)*e*1.1-.05],o+[math.cos(a)*e*1.2,-.05-rs.uniform(0,.05),math.sin(a)*e*1.2-.08]]); w=np.array([math.sin(a),0,-math.cos(a)])*.0065; Q=np.stack([P-w,P+w],1); bi,bw=rigid(8,'Head'); gridmesh(mb,Q,np.zeros((4,2,2)),bi.reshape(4,2,4),bw.reshape(4,2,4),C,np.array([.62,.03,.02])*rs.uniform(.6,1.1))
    else: visor(mb,(0,1.700,.0),1.,(1.,.42,.10),w=.075,h=.012,z=.135,ang=50)
    if heavy: cuirass(mb,B,M,dk,M,GOLD,y0=1.10,y1=1.44,push=.052,side=1.28); lathe(mb,[(1e-4,.010),(.05,.008),(.058,0),(.062,-.012)],(0,1.30,.215),'Spine2',M,GOLD,24,ax=(0,.1,1)); lathe(mb,[(1e-4,.014),(.026,.013),(.030,.008)],(0,1.30,.215),'Spine2',mat('metal',0,1.,.4),RED,20,ax=(0,.1,1))
    return S,md
def c_grunt(mb,T): return soldier(mb,T)
def c_gunner(mb,T): return soldier(mb,T,'Police_Female_01',gun=True)
def c_heavy(mb,T): return soldier(mb,T,heavy=True)
def robed(cap=False,y=1.47,yc=1.44,lo=.90):               # 옷에 가려 보이지 않는 몸은 뺀다
    ids=[BI[b] for b in TORSO if b!='Neck']+[BI[b] for b in('L UpperArm','R UpperArm','L Forearm','R Forearm')]; h=lambda d:np.isin(d,ids[-2:])
    def f(mn,c,u,d): k=np.isin(d,ids)&(c[:,1]>lo)&(np.hypot(c[:,0],c[:,2]+.02)>.082+.9*np.clip(y-c[:,1],0,1)*(c[:,1]>yc))&~(h(d)&(np.abs(c[:,0])>.50)); r=(mn!='body')|~k; return r&nocap(mn,c,u,d) if cap else r
    return f
def nocap(mn,c,u,d): return np.ones(len(c),bool) if mn!='head' else ~((c[:,1]>1.70)&(u[:,1]<.42)&(u[:,0]>.24))
def c_xiahou(mb,T):                                        # 하후은: 검은 칠갑에 금 테, 등에 청강검 집
    S=load('Police_Male_05'); B=body_of(S); md=base(mb,S,{'body':'body','head':'head'},T,nocap,tint={'body':(.10,.10,.12)}); L=mat('lamel',.7,0,.34); M=mat('metal',.85,0,.28); bk=(.075,.075,.09); g=GOLD
    cuirass(mb,B,L,bk,M,g,push=.024); cuirass(mb,B,M,(.10,.10,.12),M,g,y0=1.17,y1=1.44,push=.040,side=1.30); straps(mb,B,M,bk,M,g,.045); collar(mb,B,mat('damask',0,0,.6),(.35,.03,.03),low=1.40)
    for s in 'LR': pauldron(mb,B,S,s,L,bk,M,g,4,.026,1.15); bracer(mb,B,S,s,M,bk,M,g,glow=AMB); greave(mb,B,S,s,M,bk,M,g,glow=AMB)
    tassets(mb,B,L,bk,M,g,ln=.44,rows=6); belt(mb,B,mat('leather',0,0,.5),(.22,.03,.03),buckle=(M,g)); helmet(mb,M,bk,M,g,crest=(.7,.03,.02),brow=AMB,gt=(L,bk)); tube(mb,B,TORSO,(0,1.42,-.02),(0,.30,-.30),(0,0,-1),-64,64,.05,mat('cloth',0,0,.85),(.30,.02,.02),na=17,nt=12,sm=4,th=.004,flare=lambda a,q:.10*q+.014*q*math.sin(a*9),wfn=lambda p,q:[('Spine2',1-q),('Pelvis',q*.7),('Spine',q*.3)],rmin=.1); return S,md
def c_zhanghe(mb,T):                                       # 장합: 은빛 갑옷과 긴 깃, 얼굴 아래 가면
    S=load('Business_Male_04'); B=body_of(S); md=base(mb,S,{'body':'body','head':'head'},T,None,tint={'body':(.12,.13,.15)}); L=mat('lamel',.85,0,.30); M=mat('metal',.9,0,.25); sv=(.50,.53,.58); g=(.20,.42,.46); gl=(.25,.65,1.)
    cuirass(mb,B,L,sv,M,g,push=.024); cuirass(mb,B,M,(.40,.43,.48),M,g,y0=1.19,y1=1.44,push=.040,side=1.31); straps(mb,B,M,sv,M,g,.045); collar(mb,B,mat('damask',0,0,.6),(.05,.16,.22),low=1.40)
    for s in 'LR': pauldron(mb,B,S,s,M,sv,M,g,4,.028,1.2,.010); bracer(mb,B,S,s,M,sv,M,g,glow=gl); greave(mb,B,S,s,M,sv,M,g,glow=gl)
    tassets(mb,B,L,sv,M,g,ln=.46,rows=7); belt(mb,B,mat('leather',0,0,.5),(.05,.10,.13),buckle=(M,sv)); helmet(mb,M,sv,M,g,brow=gl,wing=(.42,.26,.12),gt=(L,sv))
    P=np.array([[[math.sin(a)*(.080-.014*q),1.668-.080*q,.012+math.cos(a)*(.126-.010*q+.006*math.sin(q*3.1))] for q in np.linspace(0,1,6)] for a in np.radians(np.linspace(-80,80,17))]); bi,bw=rigid(102,'Head'); gridmesh(mb,P,np.stack(np.broadcast_arrays(np.linspace(0,.7,17)[:,None],np.linspace(0,.25,6)[None]),-1),bi.reshape(17,6,4),bw.reshape(17,6,4),M,(.36,.39,.44),.005,(M,g)); [visor(mb,(0,1.632-.012*i,.016),.8,gl,w=.034,h=.003,z=.124,ang=36) for i in range(3)]; return S,md
def scarf(mb,m,t):                                        # 목도리: 두 번 감은 천
    for y,r,h,q in((1.462,.098,.027,.30),(1.500,.086,.023,-.12)): a=np.linspace(0,2*np.pi,11); lathe(mb,[(r+.021*math.cos(k),h*math.sin(k)) for k in a[::-1]],(0,y,-.012),'Neck',m,t,30,sx=1.10,sz=1.0,ax=(.06*np.sign(q),1,q*.55)); t=tuple(np.array(t)*.8)
    box(mb,(.050,1.385,.152),(.030,.13,.007),'Spine2',m,t); box(mb,(.072,1.40,.146),(.026,.10,.006),'Spine2',m,tuple(np.array(t)*.75))
def c_zhangfei(mb,T):                                      # 장비: 장발과 수염, 검은 청동 갑옷, 기계 오른팔
    S=load('Male_Adult_09'); B=body_of(S); R_=BI['R Forearm']; f=lambda mn,c,u,d:(mn!='body')|(d!=R_); md=base(mb,S,{'body':'body','head':'head','opacity':'opacity'},T,f,tint={'body':(.55,.52,.50)}); L=mat('lamel',.75,0,.4); M=mat('metal',.8,0,.36); bz=(.26,.17,.09); bk=(.08,.075,.075); gl=(1.,.42,.12)
    cuirass(mb,B,L,bk,M,bz,push=.026); cuirass(mb,B,M,(.13,.11,.10),M,bz,y0=1.18,y1=1.43,push=.044,side=1.30); straps(mb,B,mat('leather',0,0,.55),(.12,.07,.04),M,bz,.05); [pauldron(mb,B,S,s,M,bk,M,bz,4,.032,1.25,.011) for s in 'LR']; bracer(mb,B,S,'L',mat('leather',0,0,.55),(.14,.08,.05),M,bz)
    A,E=limb(B,S,'R Forearm','R Hand'); ax=un(E-A); L0=np.linalg.norm(E-A); lathe(mb,[(1e-4,-.01),(.040,.0),(.052,.03),(.050,.09),(.040,.16),(.034,.22),(.036,L0-.01),(1e-4,L0+.004)],A,'R Forearm',M,(.20,.20,.22),20,ax=ax); [lathe(mb,[(.0525-.007*i,.045+.05*i),(.0545-.007*i,.050+.05*i),(.0525-.007*i,.058+.05*i)],A,'R Forearm',mat('metal',0,1.,.4),gl,20,ax=ax) for i in range(3)]; q=un(np.cross(ax,[0,0,1.])); [rod(mb,A+q*.046*s+ax*.03,E+q*.026*s-ax*.03,.008,.006,'R Forearm',M,bz,8) for s in(-1,1)]
    tassets(mb,B,L,bk,M,bz,ln=.42,rows=6); belt(mb,B,mat('leather',0,0,.5),(.16,.08,.04),h=.075,buckle=(M,bz)); [greave(mb,B,S,s,M,bk,M,bz) for s in 'LR']; beard(mb,S,B,(.050,.038,.032),5,.022); strands(mb,S,1500,(.085,.062,.048),.105); ey=S['P'][BI['REye']][1]; tube(mb,B,['Head'],(0,ey+.050,-.01),(0,ey+.082,-.018),(0,0,1),0,360,.004,mat('cloth',0,0,.7),(.34,.035,.025),na=37,nt=4,sm=4,th=.004,wb='Head',rmin=.07); [rod(mb,(s*.012,ey+.060,-.115),(s*.045,ey-.045+.02*s,-.150),.009,.012,'Head',mat('cloth',0,0,.7),(.30,.03,.022),6) for s in(-1,1)]; return S,md
def c_liubei(mb,T):                                        # 유비: 짙은 녹색 장포
    S=load('Business_Male_02'); B=body_of(S); md=base(mb,S,{'body':'body','head':'head','opacity':'opacity'},T,robed(),tint={'body':(.35,.36,.40)}); C=mat('damask',0,0,.62); g=(.055,.14,.10); M=mat('metal',.8,0,.3); tr=(.42,.33,.18)
    robe_top(mb,B,S,C,g,mat('damask',0,0,.5),tr,wide=.05); robe_skirt(mb,B,C,g,mat('damask',0,0,.5),tr,slit=9); collar(mb,B,mat('damask',0,0,.5),tr,w=.034); belt(mb,B,mat('leather',0,0,.5),(.10,.06,.04),h=.06,push=.034,buckle=(M,GOLD)); [pauldron(mb,B,S,s,mat('lamel',.7,0,.35),(.14,.18,.16),M,GOLD,2,.036,1.) for s in 'LR']; lathe(mb,[(1e-4,.05),(.016,.048),(.020,.03),(.018,.0),(.026,-.012)],(0,1.826,-.035),'Head',M,GOLD,14); return S,md
def c_caocao(mb,T):                                        # 조조: 홀로그램으로만 나온다
    S=load('Police_Male_05'); B=body_of(S); md=base(mb,S,{'body':'body','head':'head'},T,robed(True),tint={'body':(.10,.08,.08)}); C=mat('damask',0,0,.6); k=(.06,.05,.055); r=(.45,.05,.04); M=mat('metal',.85,0,.28)
    robe_top(mb,B,S,C,k,C,r,wide=.09); robe_skirt(mb,B,C,k,C,r,bot=.06,fl=.20); collar(mb,B,C,r,w=.04); belt(mb,B,mat('damask',0,0,.5),r,h=.07,push=.034,buckle=(M,GOLD)); cuirass(mb,B,mat('lamel',.8,0,.3),(.12,.10,.10),M,GOLD,y0=1.10,y1=1.42,push=.036,side=1.28); [pauldron(mb,B,S,s,mat('lamel',.8,0,.3),(.12,.10,.10),M,GOLD,3,.040,1.15) for s in 'LR']
    box(mb,(0,1.90,-.01),(.115,.005,.155),'Head',M,(.10,.09,.09)); lathe(mb,[(1e-4,.10),(.055,.10),(.062,.0),(.068,-.012)],(0,1.80,-.01),'Head',M,(.10,.09,.09),20); [rod(mb,(x*.018,1.898,z),(x*.018,1.80,z*1.02),.0016,.0022,'Head',M,GOLD,5) for x in range(-5,6) for z in(.142,-.162)]; return S,md
def c_jianyong(mb,T):                                      # 간옹: 헐렁한 회갈색 겉옷, 붕대
    S=load('Male_Adult_10'); B=body_of(S); md=base(mb,S,{'body':'body','head':'head','opacity':'opacity'},T,robed(),tint={'body':(.42,.42,.45)}); C=mat('cloth',0,0,.85); g=(.20,.165,.13); M=mat('metal',.6,0,.4)
    robe_top(mb,B,S,C,g,mat('cloth',0,0,.8),(.11,.09,.08),wide=.035); robe_skirt(mb,B,C,g,C,(.11,.09,.08),slit=24,bot=.42,fl=.11); collar(mb,B,C,(.11,.09,.08),low=1.02); scarf(mb,C,(.30,.055,.035)); A,E=limb(B,S,'L UpperArm','L Forearm'); tube(mb,B,['L UpperArm','L Clavicle'],A,E,(1,.6,0),0,360,.026,C,(.62,.58,.52),na=21,nt=5,y0=.40,y1=.78,sm=4,th=.004,rmin=.06); belt(mb,B,mat('leather',0,0,.6),(.10,.07,.05),push=.036); return S,md
def c_hwata(mb,T):                                         # 화타: 수술 앞치마와 등 뒤 기계 팔
    S=load('Medical_Male_04'); B=body_of(S,['body','head']); md=base(mb,S,{'body':'body','head':'head','protection':'protection'},T,None,tint={'body':(.30,.42,.40),'protection':(.7,.8,.78)}); C=mat('leather',0,0,.5); g=(.10,.13,.13); M=mat('metal',.85,0,.3); tube(mb,B,TORSO,(0,.99,0),(0,1.40,0),(0,0,1),-78,78,.016,C,g,na=25,nt=12,sm=5,th=.006,y1=lambda a:.55+.45*max(0,math.cos(a*1.05))); tube(mb,B,TORSO+LEG,(0,1.02,0),(0,.45,0),(0,0,1),-82,82,.022,C,g,na=25,nt=10,sm=0,th=.006,wfn=legw(None),radial=lambda an,u:hip(B,an),flare=lambda a,q:.05*q); belt(mb,B,C,(.06,.07,.07)); box(mb,(0,1.26,-.17),(.12,.13,.045),'Spine2',M,(.32,.35,.36))
    for s in(-1,1): p=[np.array(x,float) for x in((s*.09,1.34,-.20),(s*.27,1.62,-.26),(s*.34,1.72,.05),(s*.26,1.60,.26))]; [rod(mb,p[i],p[i+1],.016-.003*i,.013-.003*i,'Spine2',M,(.55,.58,.58),10) for i in range(3)]; [lathe(mb,[(1e-4,.02),(.02,.012),(.022,0),(.02,-.012),(1e-4,-.02)],x,'Spine2',M,(.15,.16,.17),12) for x in p[:3]]; rod(mb,p[3],p[3]+np.array([-s*.02,-.05,.03]),.006,.001,'Spine2',mat('metal',0,.9,.4),JADE,8)
    return S,md
def c_mizhu(mb,T):                                         # 미축: 포로, 해진 겉옷
    S=load('Business_Male_04'); B=body_of(S); md=base(mb,S,{'body':'body','head':'head'},T,robed(),tint={'body':(.62,.58,.55)}); C=mat('damask',0,0,.75); g=(.17,.10,.16); robe_top(mb,B,S,C,g,C,(.30,.24,.16),wide=.03); robe_skirt(mb,B,C,g,C,(.30,.24,.16),slit=16,bot=.34,fl=.10); collar(mb,B,C,(.30,.24,.16)); belt(mb,B,mat('damask',0,0,.6),(.25,.19,.12),push=.034); return S,md
def c_lady(mb,T):                                          # 미부인: 옅은 청색 장의
    S=load('Female_Adult_03'); B=body_of(S); hid=[BI[b] for b in('Pelvis','Spine','Spine1','Spine2','L Thigh','R Thigh','L UpperArm','R UpperArm')]; md=base(mb,S,{'body':'body','head':'head','opacity':'opacity'},T,robed(y=1.425,yc=1.385,lo=.55),tint={'body':(.9,.9,.9)}); C=mat('damask',0,0,.6); g=(.36,.44,.50); tr=(.10,.16,.26); f=lambda y:y
    shell(mb,B,S,[b for b in TORSO if b!='Neck']+['L UpperArm','R UpperArm','L Forearm','R Forearm'],C,g,.012,9,lambda c:(c[:,1]>.94)&(np.hypot(c[:,0],c[:,2]+.02)>.075+.8*np.clip(1.43-c[:,1],0,1)*(c[:,1]>1.39)),neck=dict(m=C,t=tr,w=.024,it=12,lift=.011,**{'in':.002}))
    for s in(-1,1): q=('L' if s>0 else 'R'); A,E=limb(B,S,q+' Forearm',q+' Hand'); tube(mb,B,[q+' Forearm',q+' UpperArm'],A,E,(s,.6,0),0,360,.018,C,g,na=21,nt=8,y0=-.02,y1=.96,sm=4,th=.005,trim=(C,tr),rmin=.040,flare=lambda a,u:.09*u*(1+.9*max(0,-math.cos(a))),rim=(0,1,0,0))
    robe_skirt(mb,B,C,g,C,tr,y=1.06,bot=.05,fl=.17,push=.020,fold=.016,nf=17); belt(mb,B,C,tr,y=1.02,h=.10,push=.028); belt(mb,B,mat('damask',0,0,.5),(.55,.42,.24),y=1.055,h=.022,push=.036); collar(mb,B,C,tr,w=.030,push=.020,y=1.43,low=1.13); return S,md
def civ(src,extra=None,drop=()):
    def f(mb,T):
        S=load(src); B=body_of(S,[m for m in S['mats'] if m.endswith('body') or m.endswith('head')]); ks={m:('head' if m.endswith('head') else m) for m in S['mats'] if m not in drop}; md=base(mb,S,ks,T); 
        if extra: extra(mb,S,B)
        return S,md
    return f
def poncho(c,t,hood=False):
    def f(mb,S,B):
        C=mat('fiber',0,0,.32); tube(mb,B,TORSO+['L UpperArm','R UpperArm'],(0,1.50,-.01),(0,.78,0),(0,0,1),0,360,.02,C,c,na=45,nt=12,sm=3,th=.004,trim=(C,t),flare=lambda a,q:.05*q+.010*q*math.sin(a*7),wfn=lambda p,q:[('Spine2',max(0,1-q*1.3)+.0),('Spine',min(1,q*1.3)*.55),('L UpperArm' if p[0]>0 else 'R UpperArm',min(1,q*1.3)*.45*min(1,abs(p[0])*5)),('Pelvis',min(1,q*1.3)*.45*(1-min(1,abs(p[0])*5)))],radial=lambda a,u:.075+.15*min(1,u*3.2)**.7+.075*abs(math.sin(a))*min(1,u*2.5),rim=(0,1,0,0))
    return f
def vest(c,t):
    def f(mb,S,B): cuirass(mb,B,mat('fiber',0,0,.7),c,mat('leather',0,0,.6),t,push=.018); straps(mb,B,mat('fiber',0,0,.7),c,mat('leather',0,0,.6),t); belt(mb,B,mat('leather',0,0,.6),t)
    return f
# ── 무기. 손잡이 가운데가 원점, +y 가 끝, +z 가 날
def weap(fn): 
    def f(mb,T): fn(mb); return None,np.zeros((len(VIS),0,3))
    return f
MT=mat('metal',.9,0,.24); BK=(.09,.09,.10); 
def guard(mb,y,c,r=.05,oval=1.5): lathe(mb,[(1e-4,.010),(r*.95,.008),(r,.0),(r*.95,-.008),(1e-4,-.010)],(0,y,0),0,MT,c,24,sx=.55,sz=1.)
def w_saber(mb):                                           # 위군 환도
    rod(mb,(0,-.12,0),(0,.10,0),.014,.013,0,mat('grip',0,0,.7),(.30,.05,.04),10); lathe(mb,[(1e-4,.02),(.02,.012),(.022,0),(.016,-.012),(1e-4,-.016)],(0,-.135,0),0,MT,GOLD,14); guard(mb,.112,GOLD,.046); q=np.linspace(0,1,14); pts=[((0,.125+.72*u,.030*u*u*1.2),(0,0,.0165*(1-.12*u) if u<.9 else .0165*(1-u)*9),(.0032,0,0)) for u in q]; blade(mb,pts,0,mat('metal',.95,0,.18),(.46,.47,.50),mat('metal',0,.75,.3),(1.,.16,.08),.0032)
def w_spear(mb,L=1.45,head=.30,tint=(.12,.10,.10),em=(1.,.16,.08),tas=(.6,.03,.02),dbl=False,pw=.030):
    rod(mb,(0,-L*.55,0),(0,L*.62,0),.0145,.0135,0,mat('fiber',.2,0,.42),tint,12); y=L*.62; lathe(mb,[(.0145,0),(.022,.02),(.018,.05),(.012,.07)][::-1],(0,y-.03,0),0,MT,GOLD,14); [lathe(mb,[(.0155,.0),(.0185,.008),(.0155,.016)][::-1],(0,yy,0),0,MT,GOLD,12) for yy in(-L*.55+.02,-.30,.30,L*.5)]; u=np.linspace(0,1,12); prof=np.sin(np.clip(u*1.25+.18,0,3.14)*1.55)*(1-u**6); prof=np.clip(prof,0,1); w=pw*np.where(u<.25,.45+u*2.2,np.maximum(0,1.02*(1-((u-.25)/.75)**1.7)))
    for s in((1,-1) if True else(1,)): pts=[((0,y+.035+head*k,0),(0,0,s*x+1e-5*s),(.0052*(1-k*.7),0,0)) for k,x in zip(u,w)]; blade(mb,pts,0,mat('metal',.95,0,.18),(.55,.57,.60),mat('metal',0,.8,.3),em,.0034)
    rs=np.random.RandomState(9)
    for i in range(30): a=rs.uniform(0,6.28); e=rs.uniform(.012,.034); o=np.array([0,y-.01,0]); P=np.array([o,o+[math.cos(a)*e,-.02,math.sin(a)*e],o+[math.cos(a)*e*1.1,-.09,math.sin(a)*e*1.1],o+[math.cos(a)*e*.8,-.15-rs.uniform(0,.04),math.sin(a)*e*.8]]); wv=np.array([math.sin(a),0,-math.cos(a)])*.0045; bi,bw=rigid(8,0); gridmesh(mb,np.stack([P-wv,P+wv],1),np.zeros((4,2,2)),bi.reshape(4,2,4),bw.reshape(4,2,4),mat('cloth',0,0,.8),np.array(tas)*rs.uniform(.6,1.15))
def w_zhao(mb): w_spear(mb,1.62,.34,(.60,.62,.64),(.16,.95,.75),(.72,.74,.74),pw=.027)
def w_serpent(mb):                                         # 장팔사모: 물결치는 날
    rod(mb,(0,-1.0,0),(0,1.15,0),.018,.016,0,mat('fiber',.2,0,.4),(.14,.08,.06),12); lathe(mb,[(.017,0),(.03,.03),(.022,.07),(.014,.10)][::-1],(0,1.12,0),0,MT,(.40,.26,.13),16); u=np.linspace(0,1,26); wv=.024*np.sin(u*15.)*(1-u*.7); wd=.024*(1-u**3)+.001
    for s in(1,-1): blade(mb,[((0,1.2+.52*k,x),(0,0,s*(w if k<.99 else 1e-4)),(.006*(1-k*.7),0,0)) for k,x,w in zip(u,wv,wd)],0,mat('metal',.95,0,.2),(.40,.40,.42),mat('metal',0,.85,.3),(1.,.42,.10),.0038)
def w_qinggang(mb):                                        # 청강검: 푸른 날
    rod(mb,(0,-.10,0),(0,.085,0),.013,.012,0,mat('grip',0,0,.6),(.05,.16,.20),10); lathe(mb,[(1e-4,.03),(.018,.018),(.024,.0),(.018,-.014),(1e-4,-.02)],(0,-.118,0),0,MT,GOLD,16); lathe(mb,[(1e-4,.011),(.017,.011),(.030,.005),(.036,.001),(.036,-.003),(.028,-.007),(.016,-.011),(1e-4,-.011)],(0,.097,0),0,mat('metal',.85,0,.42),(.30,.21,.10),32,sx=.52,sz=1.30); box(mb,(0,.112,0),(.0075,.010,.020),0,mat('metal',.85,0,.35),(.36,.26,.13)); [lathe(mb,[(1e-4,.003),(.0045,.002),(.005,0)],(s*.011,.097,0),0,mat('metal',0,.9,.3),JADE,10,ax=(s,0,0)) for s in(-1,1)]; u=np.linspace(0,1,16)
    for s in(1,-1): blade(mb,[((0,.11+.80*k,0),(0,0,s*(.0185*(1-.25*k) if k<.93 else .0185*.77*(1-k)/.07+1e-5)),(.0042*(1-k*.5),0,0)) for k in u],0,mat('metal',.95,0,.12),(.40,.52,.60),mat('metal',0,1.,.3),(.20,.72,1.),.0040)
    box(mb,(0,.46,0),(.0046,.30,.0016),0,mat('metal',0,.9,.3),(.20,.72,1.),bev=0)
def w_xbow(mb):                                            # 조운의 연노
    m=mat('metal',.75,0,.35); box(mb,(0,.0,.02),(.016,.022,.17),0,mat('metal',.6,0,.45),(.12,.13,.14)); box(mb,(0,-.055,-.075),(.013,.048,.020),0,mat('grip',0,0,.7),(.08,.08,.09)); box(mb,(0,.036,.015),(.012,.016,.085),0,m,(.42,.44,.46)); box(mb,(0,-.005,-.20),(.012,.026,.050),0,mat('metal',.5,0,.5),(.09,.09,.10))
    for s in(-1,1): p=[np.array(x,float) for x in((s*.012,.004,.165),(s*.10,.006,.185),(s*.185,.006,.150),(s*.225,.006,.095))]; [rod(mb,p[i],p[i+1],.0095-.002*i,.0075-.002*i,0,m,(.62,.64,.66),8) for i in range(3)]; rod(mb,p[3],(0,.010,-.01),.0014,.0014,0,mat('metal',0,.9,.4),JADE,5)
    box(mb,(0,.012,.10),(.0035,.0035,.11),0,mat('metal',0,.8,.3),JADE); [box(mb,(s*.0085,.0565,.055),(.0016,.0065,.004),0,m,(.30,.32,.33)) for s in(-1,1)]; box(mb,(0,.0535,.055),(.0009,.0035,.0012),0,mat('metal',0,1.,.3),JADE,bev=0)
def w_shield(mb):                                          # 방패: 손목 쪽이 원점, 앞이 +z
    u=np.linspace(-1,1,17); v=np.linspace(-1,1,15); P=np.array([[[x*.33*(1-.10*y*y*(y>0)),y*.52,.05-.10*x*x-.02*y*y] for y in v] for x in u]); uv=np.stack(np.broadcast_arrays((u*.9)[:,None],(v*1.4)[None]),-1); bi,bw=rigid(17*15,0); gridmesh(mb,P,uv,bi.reshape(17,15,4),bw.reshape(17,15,4),mat('metal',.75,0,.40),(.13,.13,.15),.02,(MT,(.34,.30,.24))); lathe(mb,[(1e-4,.035),(.06,.030),(.095,.012),(.105,0)],(0,.02,.045),0,MT,(.42,.05,.04),28,ax=(0,0,1)); lathe(mb,[(.110,.004),(.118,.010),(.126,.002)],(0,.02,.043),0,mat('metal',0,.9,.4),RED,32,ax=(0,0,1)); box(mb,(0,0,.0),(.05,.10,.012),0,mat('leather',0,0,.6),(.08,.06,.05))
def w_rifle(mb):                                           # 위군 제식 총: 원점은 손잡이, 앞은 +z, 위는 +y
    d=(.085,.085,.092); k=(.15,.15,.16); r=(.30,.045,.03); m=mat('metal',.8,0,.42); g=mat('grip',0,0,.7); box(mb,(0,-.040,-.012),(.013,.052,.019),0,g,(.05,.05,.055)); box(mb,(0,.045,.075),(.020,.030,.165),0,m,d); box(mb,(0,.082,.10),(.009,.007,.19),0,m,k); box(mb,(0,.046,.325),(.023,.026,.095),0,m,k); rod(mb,(0,.052,.40),(0,.052,.66),.0105,.0095,0,m,(.20,.20,.21),12); rod(mb,(0,.052,.61),(0,.052,.70),.017,.0185,0,m,d,14)
    for z in(.625,.650,.675): lathe(mb,[(.0188,-.004),(.0205,0),(.0188,.004)],(0,.052,z),0,m,k,14,ax=(0,0,1))
    box(mb,(0,-.040,.135),(.012,.062,.027),0,mat('metal',.5,0,.5),r); box(mb,(0,.040,-.165),(.012,.013,.085),0,m,k); box(mb,(0,.012,-.262),(.015,.052,.014),0,g,(.06,.06,.065)); rod(mb,(0,.112,-.035),(0,.112,.105),.017,.020,0,m,d,16); lathe(mb,[(1e-4,.0),(.0165,.0),(.0185,-.003)],(0,.112,.107),0,mat('metal',0,.9,.2),RED,16,ax=(0,0,1)); box(mb,(0,.094,.035),(.007,.010,.022),0,m,k)
    for s in(-1,1): box(mb,(s*.0235,.050,.325),(.0012,.0045,.080),0,mat('metal',0,1.,.4),RED,bev=0); box(mb,(s*.0205,.052,.05),(.0012,.010,.055),0,mat('metal',.3,0,.5),r,bev=0)
def w_pod(mb):                                             # 아두의 보호 장치
    M=mat('metal',.6,0,.35); W_=(.72,.74,.74); lathe(mb,[(1e-4,.25),(.07,.235),(.115,.19),(.135,.12),(.138,.0),(.13,-.12),(.10,-.19),(.06,-.225),(1e-4,-.235)],(0,0,0),0,M,W_,32,sz=.72); P=np.array([[[math.sin(a)*.122,y,.028+math.cos(a)*.088] for y in np.linspace(-.12,.17,8)] for a in np.radians(np.linspace(-62,62,15))]); bi,bw=rigid(120,0); gridmesh(mb,P,np.zeros((15,8,2)),bi.reshape(15,8,4),bw.reshape(15,8,4),mat('metal',0,.35,.12),(1.,.72,.42),.008,(M,GOLD)); [box(mb,(s*.145,.02,-.02),(.012,.10,.03),0,M,(.10,.11,.12)) for s in(-1,1)]; [lathe(mb,[(1e-4,.004),(.010,.004),(.012,0)],(x*.03,-.165,.082),0,mat('metal',0,1.,.4),JADE,10,ax=(0,0,1)) for x in(-1,0,1)]
def c_arms(mb,T):                                          # 1인칭 팔
    S=load('Police_Male_02'); B=body_of(S,['body']); A={BI[n] for n in BONES if n[2:] in('Forearm','Hand') or 'Finger' in n}; U={BI['L UpperArm'],BI['R UpperArm']}; P=S['P']
    def f(mn,c,u,d): k=np.isin(d,list(A)); up=np.isin(d,list(U)); s=np.where(c[:,0]>0,BI['L UpperArm'],BI['R UpperArm']); a=P[s]; e=P[s+1]; t=np.sum((c-a)*(e-a),1)/np.sum((e-a)**2,1); return k|(up&(t>.35))
    base(mb,S,{'body':'body'},T,f,tint={'body':(.85,.88,.92)}); M=mat('metal',.8,0,.30); wh=(.62,.64,.66); L=mat('lamel',.7,0,.35)
    for s in 'LR':
        bracer(mb,B,S,s,L,(.50,.52,.55),M,(.20,.42,.38),y0=.18,y1=.93,push=.010); a,e=limb(B,S,s+' Forearm',s+' Hand'); o=(1. if s=='L' else -1.,.6,0); tube(mb,B,[s+' Forearm',s+' UpperArm'],a,e,o,-62,62,.020,M,wh,na=15,nt=8,y0=.24,y1=.86,sm=3,th=.007,trim=(M,(.30,.55,.50)),wb=s+' Forearm',rmin=.040); tube(mb,B,[s+' Forearm',s+' UpperArm'],a,e,o,-7,7,.028,mat('metal',0,.9,.35),JADE,na=3,nt=6,y0=.36,y1=.74,sm=1,th=0,wb=s+' Forearm',rmin=.042)
        h=P[BI[s+' Hand']]; k=P[BI[s+' Finger2']]; ax=un(k-h); nn=un(np.cross(ax,P[BI[s+' Finger1']]-P[BI[s+' Finger4']])); nn=nn*(1 if nn[0]*(1 if s=='L' else -1)>0 else -1); w=un(np.cross(nn,ax)); Q=np.array([[h+ax*(.018+.066*v)+w*(x*.033)+nn*(.021-.007*x*x+.003*v) for v in np.linspace(0,1,5)] for x in np.linspace(-1,1,7)]); bi,bw=rigid(35,s+' Hand'); g=np.cross(Q[1,0]-Q[0,0],Q[0,1]-Q[0,0]); gridmesh(mb,Q,np.stack(np.broadcast_arrays(np.linspace(0,.3,7)[:,None],np.linspace(0,.3,5)[None]),-1),bi.reshape(7,5,4),bw.reshape(7,5,4),M,wh,.006,(M,(.30,.55,.50)),flip=np.dot(g,nn)<0)
        for f_ in range(1,5):
            for j,(x,y) in enumerate(((f'{s} Finger{f_}',f'{s} Finger{f_}1'),(f'{s} Finger{f_}1',f'{s} Finger{f_}2'))): p,q=P[BI[x]],P[BI[y]]; ax2=un(q-p); n2=un(nn-ax2*(nn@ax2)); w2=np.cross(n2,ax2); Q=np.array([[p+ax2*np.linalg.norm(q-p)*(.12+.74*v)+w2*x_*.0085+n2*(.0125-.004*x_*x_) for v in(0,.5,1)] for x_ in(-1,0,1)]); bi,bw=rigid(9,x); g=np.cross(Q[1,0]-Q[0,0],Q[0,1]-Q[0,0]); gridmesh(mb,Q,np.zeros((3,3,2)),bi.reshape(3,3,4),bw.reshape(3,3,4),M,(.40,.42,.44),.004,None,flip=np.dot(g,n2)<0)
    return S,np.zeros((len(VIS),0,3))
CAST=dict(grunt=c_grunt,gunner=c_gunner,heavy=c_heavy,xiahou=c_xiahou,zhanghe=c_zhanghe,zhangfei=c_zhangfei,liubei=c_liubei,caocao=c_caocao,jianyong=c_jianyong,hwata=c_hwata,mizhu=c_mizhu,lady=c_lady,civ1=civ('Male_Adult_04'),civ2=civ('Male_Adult_07'),civ3=civ('Male_Adult_18',vest((.16,.12,.09),(.30,.22,.12))),civ4=civ('Female_Adult_04'),civ5=civ('Female_Adult_05'),civ6=civ('Female_Adult_12'),civ7=civ('Chef_Female_01'),arms=c_arms,saber=weap(w_saber),spear=weap(w_spear),zspear=weap(w_zhao),serpent=weap(w_serpent),qinggang=weap(w_qinggang),xbow=weap(w_xbow),shield=weap(w_shield),rifle=weap(w_rifle),pod=weap(w_pod))

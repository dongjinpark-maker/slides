# 당양 지구 배치. x 동쪽, z 남쪽, y 위. 길 바닥은 y=0
import sys, os, json, math, numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from geo import *
from arch import *
def make():
    c=City(); r=c.rng; W=WORLD; mk=c.marks
    # ── 바닥
    c.grid(W,-24,24,-60,-26,0,'granite',(.62,.62,.64),12); c.grid(W,-20,-13,-26,34,0,'stone',(.62,.60,.58),14)
    c.grid(W,-36,-6,34,66,0,'alley',(.85,.85,.85),12); c.grid(W,-6,24,46,84,0,'brush',(.62,.62,.62),12); c.grid(W,-13,24,8,12,0,'alley',(.8,.8,.8),10)
    c.grid(W,26.4,35.6,-60,122,0,'asphalt',(.80,.80,.82),12); c.grid(W,-4,24,84,122,0,'stone',(.55,.54,.52),12)
    for x0,x1 in((24,26.4),(35.6,38)):                    # 보도
        for z0,z1 in((-26,8),(12,62),(74,122)) if x0==24 else ((-60,62),(74,122)):
            c.grid(W,x0,x1,z0,z1,.12,'pave',(.80,.80,.80),12); e=x1 if x0==24 else x0; F=Frame((e,0,z1),(0,0,-1)) if x0==24 else Frame((e,0,z0),(0,0,1)); c.box(F,0,z1-z0,0,.12,-.18,.0,'brush',(.9,.9,.9),'FTLR'); c.cbox(x0,x1,-.4,.12,z0,z1)
        c.grid(W,x0,x1,62,74,0,'pave',(.7,.7,.7),12)
    c.grid(W,24,26.4,-60,-26,0,'pave',(.8,.8,.8),12); c.grid(W,24,26.4,8,12,0,'pave',(.8,.8,.8),12)
    c.cbox(-90,90,-1,0,-60,140)
    for z in range(-56,120,9): c.box(W,30.93,31.07,.002,.004,z,z+4,'paint',(.75,.62,.30),'T')
    for z in np.arange(-26,34,2.2): c.box(W,-16.62,-16.38,.0,.012,z,z+2.0,'grate',(.55,.5,.48),'T')
    # ── 건물
    c.G=G={}
    B=lambda b,H,s,**k:building(c,b,H,s,**k)
    S='shop'; X='shutter'; L='wall'; D='door'; Gz='glass'; Gd='glassdim'
    B((-38,-60,-24,-26),44,'facade',ground={'E':[Gd,X,Gz,D,X,Gz,L,X,Gd,D,L],'S':L,'N':L},crown=(1,.35,.10),strip=RED)
    B((-34,-26,-20,-8),25,'brick',ground={'E':[X,D,S,X,Gz,L],'N':[L,X,D,L,L]}); B((-34,-8,-20,0),37,'block',ground={'E':[S,X,'glassdim']})
    # 화타 시술소가 든 건물(동쪽 1층은 따로)
    F,w=side((-34,0,-20,14),'E'); facade(c,F,14,31,'dark',['open']*5,strip=CYAN); 
    for s_ in 'NSW': FF,ww=side((-34,0,-20,14),s_); c.lquad(FF.P(0,0),FF.P(ww,0),FF.P(ww,31),FF.P(0,31),'tile',WH,1.5,[(0,0),(ww,0),(ww,31),(0,31)])
    roof_top(c,(-34,0,-20,14),31,'dark'); clinic(c)
    B((-34,14,-20,34),41,'slab',ground={'E':[X,S,X,D,X,L],'S':[L,X,D,L]})
    B((-13,-26,6,-6),29,'block',ground={'N':[X,Gz,D,Gz,X,L],'W':[Gz,D,X,S,L,X],'E':L}); B((6,-26,24,-6),54,'dark',ground={'N':[Gd,D,Gz,Gz,Gd,Gz,L],'E':[Gz,Gz,D,Gz,Gd,Gz,L,Gz]},strip=(1,.2,.4))
    B((-13,-6,24,8),34,'slab',ground={'W':[X,S,D,L],'E':[X,Gz,D,X],'S':[L,X,L,D,L,L,X,L,L,D,L]}); B((-13,12,6,34),23,'brick',ground={'W':[L,S,X,Gz,D,X,S,L],'N':[L,L,X,L,D,L,L],'S':L})
    B((6,12,24,46),39,'facade',ground={'E':[Gz,X,D,Gz,X,L,Gd,D,Gz,X,L],'S':[L,X,D,X,L,L],'N':L,'W':L},strip=AMB)
    B((-34,34,-22,38),20,'wplaster',ground={'S':[L,D,L,X],'E':L,'W':L},gh=3.6); B((-8,34,6,46),27,'wplaster',ground={'W':[X,D,L,X],'S':[L,X,D,L,L]},gh=3.6)
    B((-26.5,41.5,-16,50),19,'wplaster',ground={'N':[L,D,X,L],'W':[L,L,X],'E':[D,L,L],'S':L},gh=3.6); B((-24,50,-16,62),15,'brick',ground={'W':[L,D,L,L],'E':[L,X,L,D],'S':[D,L,X]},gh=3.6)
    B((-46,34,-30,50),26,'block',ground={'E':[L,D,L,L,L]},gh=3.6); B((-50,50,-36,62),26,'ind',ground={'E':[X,L,X]},gh=3.6); B((-60,62,-36,66),8,'ind',ground={'E':L,'S':L})
    B((-36,66,-6,74),8,'ind',ground={'N':[L,X,L,D,L,L,X,L],'E':[X,L]},gh=3.6); B((-36,74,-6,84),32,'block',ground={'N':L,'E':[D,X,L]},rich=24); B((-22,84,-4,122),36,'slab',ground={'E':L})
    B((-20,122,64,138),42,'dark',ground={'N':L},rich=26,crown=(1,.30,.08))
    for b,H,s_,g,k in[((38,-60,54,-38),62,'dark',[Gz,D,Gz,Gz,Gd,Gz,Gz,L],dict(strip=CYAN,crown=(.2,.8,1))),((38,-38,54,-12),43,'facade',[X,Gz,D,X,Gz,Gz,X,D,L],{}),((38,-12,54,14),49,'block',[S,X,D,Gz,X,S,L,X],{}),((38,14,54,40),31,'brick',[X,D,Gz,X,L,Gd,D,X,L],{}),((38,40,54,62),37,'slab',[Gz,X,D,X,L,Gz],{}),((38,74,54,98),57,'dark',[Gd,D,Gz,Gd,L,Gz,Gd,L,Gz],dict(strip=RED)),((38,98,54,122),41,'block',[X,L,D,X,L,X,L],{})]: B(b,H,s_,ground={'W':g,**({'N':L} if b[1]==-60 else {})},**k)
    B((38,62,54,74),8,'ind',ground={'W':[X,L,X]})
    R1(c); overpass(c); shrine(c); bridge(c); plaza(c); market(c); back(c); under(c); mainst(c); wires(c)
    return c
def clinic(c):                                            # x -30..-20.2, z 2..12
    r=c.rng; W=WORLD; q=lambda *a,**k:c.lquad(*a,**{'dens':10,**k}); x0,x1,z0,z1,h=-30,-20.35,2,12,3.1; t=(.42,.58,.58)
    F=side((-34,0,-20,14),'E')[0]                        # a = 14 - z
    m='tile'
    for a0,a1 in((0,2),(12,14),(2,5.2),(6.9,7.6),(11.4,12)): c.lquad(F.P(a0,0),F.P(a1,0),F.P(a1,3),F.P(a0,3),m,WH,8)
    c.window(F,7.6,11.4,.7,2.6,-.12,3,.9,(.6,.95,1)); c.lquad(F.P(7.6,0),F.P(11.4,0),F.P(11.4,.7),F.P(7.6,.7),m,WH,8); c.lquad(F.P(7.6,2.6),F.P(11.4,2.6),F.P(11.4,3),F.P(7.6,3),m,WH,8); c.lquad(F.P(5.2,2.5),F.P(6.9,2.5),F.P(6.9,3),F.P(5.2,3),m,WH,8)
    for a in(5.2,6.8): c.glowbox(F,a,a+.1,0,2.5,-.02,.05,CYAN,6.)
    for a,s in((5.2,1),(6.9,-1)): c.box(F,min(a,a+.02*s),max(a,a+.02*s),0,2.5,-.38,0,'plate',WH)
    c.box(F,5.2,6.9,2.48,2.5,-.38,0,'plate',WH,'D'); c.grid(W,-20.4,-20,7.1,8.8,.0,'plate',WH,8)
    c.grid(W,x0,x1,z0,z1,0.005,'rubber',(.9,.9,.9),12); c.grid(W,x0,x1,z0,z1,h,'plaster',(.45,.47,.48),6,up=-1)
    q(V(x0,0,z1),V(x0,0,z0),V(x0,h,z0),V(x0,h,z1),'itile',t); q(V(x0,0,z0),V(x1,0,z0),V(x1,h,z0),V(x0,h,z0),'itile',t); q(V(x1,0,z1),V(x0,0,z1),V(x0,h,z1),V(x1,h,z1),'itile',t)
    G=Frame((x1,0,z0),(0,0,1),(-1,0,0))                   # 안쪽에서 본 앞벽
    for a0,a1,y0,y1 in((0,.6,0,h),(4.4,5.1,0,h),(6.8,10,0,h),(5.1,6.8,2.5,h),(.6,4.4,0,.7),(.6,4.4,2.6,h)): c.lquad(G.P(a1,y0),G.P(a0,y0),G.P(a0,y1),G.P(a1,y1),'itile',t,10)
    for z in(4.6,9.2): c.glowbox(W,-27.2,-23.4,h-.07,h-.03,z-.1,z+.1,COLD,12.,faces='FBLRD'); c.light('area',(-25.3,h-.1,z),COLD,150,dir=(0,-1,0),size=(3.6,.2),rng=8)
    K=Frame((x0,0,z1),(0,0,-1)); c.box(K,.4,6.2,0,.9,0,.6,'paint',(.55,.58,.58),'FLRT',top='plate'); c.box(K,.4,6.2,1.7,2.3,0,.35,'paint',(.50,.55,.55),'FLRTD'); c.glowbox(K,.5,6.1,1.66,1.69,.1,.2,JADE,7.,faces='FD'); c.light('area',K.P(3.3,1.64,.2),JADE,30,dir=(0,-1,0),size=(5,.1),rng=5); c.fcbox(K,.3,6.3,0,2.3,0,.65)
    for i in range(9): x=.7+i*.6; arm(c,K,x,1.02,.26) if i%3 else c.fprop('medical_box',K,x,.9,.3,r.rand()*.4,col=False)
    # 시술대
    cx,cz=-25.6,7.6; c.box(W,cx-1.0,cx+1.0,.55,.68,cz-.36,cz+.36,'leather',(.10,.12,.13),'FBLRTD'); c.box(W,cx-1.05,cx-.55,.68,.80,cz-.3,cz+.3,'leather',(.14,.16,.17),'FBLRT'); c.box(W,cx-.35,cx+.35,0,.55,cz-.2,cz+.2,'paint',(.3,.32,.33),'FBLR'); c.cbox(cx-1.1,cx+1.1,0,.8,cz-.45,cz+.45)
    c.cyl(cx-.5,cz,2.45,2.6,.42,'paint',(.6,.62,.62),16,.3); c.tube([V(cx-.5,h,cz),V(cx-.5,2.6,cz)],.05,'paint',STEEL); c.glowbox(W,cx-.8,cx-.2,2.435,2.45,cz-.3,cz+.3,WHT,18.,faces='D'); c.light('spot',(cx-.5,2.4,cz),WHT,190,.15,(0,-1,0),70,vol=.35,rng=5)
    for s in(-1,1): c.tube([V(cx-.1,h,cz+s*.9),V(cx-.1,2.1,cz+s*.8),V(cx-.3,1.75,cz+s*.5),V(cx-.35,1.45,cz+s*.25)],.035,'paint',(.5,.52,.54),7); ball(c,V(cx-.1,2.1,cz+s*.8),.07,DK); ball(c,V(cx-.3,1.75,cz+s*.5),.06,DK)
    for p,rot,n,s in[((-29.3,0,11.2),.6,'potted_plant_01',1.),((-21.0,0,2.6),-1.2,'plastic_monobloc_chair_01',1.),((-21.0,0,3.5),-1.6,'plastic_monobloc_chair_01',1.),((-23,0,2.4),0,'chinese_cabinet',.72),((-22.0,0,11.6),3.14,'metal_tool_chest',1.),((-24.6,0,11.55),3.14,'worn_metal_rack',1.),((-20.8,0,10.9),-1.57,'korean_fire_extinguisher_01',1.)]: c.prop(n,*p,rot,s)
    c.sign('h_hwata',F,7.9,4.45,.18,1.2); c.vsign('v_hwata',F,12.6,7.2,1.1,flick=4); c.light('area',F.P(7.9,3.9,.6),CYAN,60,dir=(0,-1,.2),size=(4,.2),rng=7)
    c.fcbox(F,0,5.2,0,4,-.4,0); c.fcbox(F,6.9,14,0,4,-.4,0); c.fcbox(F,0,14,2.5,31,-14,0); c.cbox(-34,x0,0,3,0,14); c.cbox(-34,-20,0,3,0,z0); c.cbox(-34,-20,0,3,z1,14)
    c.marks['hwata']=[-23.6,0,6.4,1.2]; c.marks['clinic_door']=[-19.4,0,7.9,-1.57]; c.marks['clinic_chair']=[cx,.7,cz,0]
def R1(c):                                                # 오를 수 있는 낮은 지붕 (-12.5,46)-(-2,62)
    b=(-12.5,46,-2,62); H=4.2; W=WORLD
    for w,g in(('W',['wall','door','shutter','wall','wall']),('N',['wall','shutter','wall']),('E',['shutter','wall','door','shutter','wall']),('S',['wall','shutter','wall'])): F,ww=side(b,w); facade(c,F,ww,H-.1,'ind',g,H-.1)
    c.grid(W,b[0],b[2],b[1],b[3],H,'bitumen',(1.1,1.1,1.1),8); c.cbox(b[0],b[2],0,H,b[1],b[3])
    for w in 'NSEW':
        F,ww=side(b,w)
        if w=='N': railing(c,F,1.8,ww,H,-.05,0,.9); c.fcbox(F,1.8,ww,H,H+.9,-.1,0)
        elif w!='E': railing(c,F,0,ww,H,-.05,0,.9); c.fcbox(F,0,ww,H,H+.9,-.1,0)
        else: railing(c,F,0,5,H,-.05,0,.9); railing(c,F,9,ww,H,-.05,0,.9); c.fcbox(F,0,5,H,H+.9,-.1,0); c.fcbox(F,9,ww,H,H+.9,-.1,0)
    # 북쪽 벽을 따라 오르는 계단: x -7.. -2 → 위는 x=-3.8
    n=21; F=Frame((-12.4,0,46),(1,0,0),(0,0,-1)); x0,x1=.2,8.7
    for i in range(n): a0,a1=x0+(x1-x0)*i/n,x0+(x1-x0)*(i+1)/n; y=H*(i+1)/n; c.box(F,a0,a1,y-.05,y,.05,1.35,'tread',(.8,.8,.8),'FBLRTD'); c.fcbox(F,a0,a1,max(0,y-.4),y,.0,1.4)
    c.box(F,x1,x1+1.7,H-.08,H,-.0,1.35,'tread',(.8,.8,.8),'FBLRTD'); c.fcbox(F,x1,x1+1.7,H-.3,H,0,1.4); L_=math.hypot(x1-x0,H)
    for yy in(.5,.95): c.tube([F.P(x0,yy+.1,1.36),F.P(x1,H+yy,1.36),F.P(x1+1.7,H+yy,1.36),F.P(x1+1.7,H+yy,.0)],.022,'paint',(.5,.38,.1),6)
    for t in np.linspace(0,1,7): a=x0+(x1-x0)*t; c.tube([F.P(a,H*t,1.36),F.P(a,H*t+.95,1.36)],.018,'paint',(.5,.38,.1),5)
    c.fcbox(F,x1+1.68,x1+1.75,H,H+.95,0,1.4)
    c.box(W,-9.5,-7.1,H,H+2.3,50.5,53.5,'rib',(.32,.36,.36),'FBLRT'); c.cbox(-9.5,-7.1,H,H+2.3,50.5,53.5); c.prop('exterior_aircon_unit',-6.2,H,55.5,1.57); c.cbox(-6.7,-5.8,H,H+.95,55,56); c.prop('old_military_crate',-10.8,H,57.8,.4); c.prop('plastic_monobloc_chair_01',-4.2,H,58.8,2.2); c.light('point',(-8.3,H+2.5,53.7),WARM,40,.08,rng=8); c.prop('industrial_wall_lamp',-8.3,H+1.9,53.5,0)
    c.marks['roof1']=[-5,H,54,0]
def overpass(c):
    W=WORLD; y0,y1=9.2,10.6; X0,X1=-90,100; z0,z1=62.5,73.5
    c.grid(W,X0,X1,z0,z1,y0,'conc',(.8,.8,.8),3,step=20,up=-1); c.grid(W,X0,X1,z0,z1,y1,'asphalt',WH,1.,step=40)
    for F in(Frame((X0,0,z1),(1,0,0)),Frame((X1,0,z0),(-1,0,0))):
        for i in range(19): c.lquad(F.P(i*10,y0-.1),F.P(i*10+10,y0-.1),F.P(i*10+10,y1+1.),F.P(i*10,y1+1.),'conc',(.8,.8,.8),3)
        c.box(F,0,X1-X0,y1,y1+1.,-.3,0,'conc',(.8,.8,.8),'BT'); c.glowbox(F,0,X1-X0,y1+.35,y1+.42,0,.03,AMB,4.)
    for x in(2,20,42,-30,60):
        c.cyl(x,68,0,y0-.9,1.15,'conc',(.85,.85,.85),16,cap=False,lm=8); c.box(W,x-1.0,x+1.0,y0-1.3,y0,63.5,72.5,'conc',(.85,.85,.85),'FBLRD',lm=5); c.cbox(x-1.0,x+1.0,0,9,67.0,69.0)
        F=Frame((x,0,69.16),(1,0,0)); c.decal('d_num',F,0,3,.02,.7) if x!=42 else None
    for x in range(-24,60,12):
        for z in(65.2,70.8): c.box(W,x-.9,x+.9,y0-.16,y0,z-.14,z+.14,'paint',DK,'FBLR'); c.glowbox(W,x-.8,x+.8,y0-.18,y0-.16,z-.08,z+.08,COLD if x%24 else AMB,13.,5 if x==12 and z>70 else 0,'D'); c.light('area',(x,y0-.2,z),COLD if x%24 else AMB,210,dir=(0,-1,0),size=(1.6,.16),vol=.25,rng=11)
    for z in(64.5,71.8,72.3): c.tube([V(X0,y0-.35,z),V(X1,y0-.35,z)],.09,'paint',(.25,.24,.22),7)
    c.sign('led_wei2',Frame((31,0,62.4),(-1,0,0)),0,10.6,.15,1.15); c.light('area',(31,10.2,61.7),RED,260,dir=(0,-.35,-1),size=(10,2.4),rng=14)
def shrine(c):                                            # 마당 x -4..24, z 84..122
    W=WORLD; r=c.rng; wt=(.95,.92,.88)
    def wall(F,a0,a1,h=3.6):
        for f,G in((1,F),(0,Frame(F.P(a1+a0,0,-.5),-F.ux))): c.lquad(G.P(a0,0),G.P(a1,0),G.P(a1,h),G.P(a0,h),'wplaster',(.75,.42,.34),8)
        c.box(F,a0,a1,0,.7,-.56,.06,'ostone',(.9,.9,.9),'FBT'); n=int((a1-a0)/.3)
        for i in range(n):                                # 담장 기와
            x0,x1=a0+(a1-a0)*i/n,a0+(a1-a0)*(i+1)/n; xm=(x0+x1)/2
            for s in(1,-1):
                D=lambda d:-.25+s*d; q=lambda a,b,u,v:c.quad(*( [F.P(a,h,D(.52)),F.P(b,h+u,D(.52)),F.P(b,h+.38+u,D(.03)),F.P(a,h+.38+v,D(.03))] if s>0 else [F.P(b,h+u,D(.52)),F.P(a,h,D(.52)),F.P(a,h+.38+v,D(.03)),F.P(b,h+.38+u,D(.03))]),'giwa',(.17,.18,.2)); q(x0,xm,.07,0.); q(xm,x1,0.,.07)
        c.box(F,a0,a1,h+.34,h+.55,-.36,-.14,'giwa',(.14,.15,.17),'FBTLR'); c.fcbox(F,a0,a1,0,h+3,-.5,0)
    N=Frame((24,0,84),(-1,0,0)); wall(N,0,9.4); wall(N,16.6,28); E=Frame((24,0,122),(0,0,-1)); wall(E,0,25.5); wall(E,31.5,38)
    def gate(F,a,w,name):                                 # 문루
        for s in(-1,1):
            p=F.P(a+s*w/2,0,-.25); c.cyl(p[0],p[2],.3,4.3,.24,'wood',LAC,14,cap=False,lm=10); c.cyl(p[0],p[2],0,.3,.36,'ostone',WH,12); c.cbox(p[0]-.3,p[0]+.3,0,4.3,p[2]-.3,p[2]+.3)
            c.box(F,a+s*w/2-.1,a+s*w/2+.1,0,4.2,-1.4,.9,'wood',(.30,.06,.05),'FBLRT') if 0 else None
        c.box(F,a-w/2-.5,a+w/2+.5,3.75,4.15,-.42,-.08,'wood',LAC,'FBLRTD'); c.box(F,a-w/2-.3,a+w/2+.3,3.2,3.4,-.36,-.14,'wood',(.34,.06,.05),'FBLRTD')
        for i in range(7): x=a-w/2+w*i/6; c.box(F,x-.16,x+.16,4.15,4.55,-.8,.3,'wood',(.12,.26,.22),'FBLRD')
        x0,x1=sorted((F.P(a-w/2)[0],F.P(a+w/2)[0])); z0,z1=sorted((F.P(a-w/2)[2],F.P(a+w/2)[2])); p=F.P(a,0,-.25)
        if x1-x0>1: giwa(c,x0-.3,x1+.3,p[2]-.7,p[2]+.7,4.6,1.0,1.5,seg=5,glow=(1,.45,.12))
        else: giwa(c,p[0]-.7,p[0]+.7,z0-.3,z1+.3,4.6,1.0,1.5,seg=5,glow=(1,.45,.12))
        for s in(-.62,.62): lantern(c,F.P(a+s*w/2,3.15,.35),s=1.5,power=36)
        if name: c.sign(name,F,a,3.95+.5,.42,1.); c.light('spot',F.P(a,3.6,1.6),AMB,90,.1,-F.n+UP*.4,70,rng=6)
    gate(N,13,7.2,'b_shrine'); gate(E,28.5,6.,None)
    c.marks['shrine_gate']=[11,0,84,0]; c.marks['shrine_east']=[24,0,93.5,0]
    c.grid(W,9.4,12.6,84,103,.02,'granite',(.55,.55,.55),12)
    # 본전 (1,104)-(21,116), 기단 0.45
    b=(0,103.2,22,117); 
    for w in 'NSEW': F,ww=side(b,w); c.box(F,0,ww,0,.45,-.3,0,'ostone',WH,'F',lm=8)
    c.grid(W,0,22,103.2,117,.45,'stone',(.7,.7,.7),12); c.cbox(0,22,0,.45,103.2,117); F=side(b,'N')[0]
    for i in range(3): c.box(F,8.2,13.8,0,.45-.15*i-.0,0,.35*(i+1),'ostone',WH,'FLRT'); c.fcbox(F,8.2,13.8,0,.45-.15*i,0,.35*(i+1))
    hx0,hx1,hz0,hz1,h=2.5,19.5,105.4,115.4,4.4; hb=(hx0,hz0,hx1,hz1)
    for i in range(7):
        x=1.2+i*(19.6/6)
        c.cyl(x,104.2,.45,h+.45,.2,'wood',LAC,14,cap=False,lm=10); c.cbox(x-.2,x+.2,0,5,104.0,104.4); c.cyl(x,104.2,.45,.62,.3,'ostone',WH,12)
    c.box(W,.9,21.1,h+.3,h+.62,104.05,104.35,'wood',LAC,'FBLRD')
    F,ww=side(hb,'N'); a=0                                 # 앞면 창살문. a: x=19.5-a
    bays=[(0,2.6,'lat'),(2.6,5.4,'lat'),(5.4,7.2,'lat'),(7.2,9.8,'open'),(9.8,11.6,'lat'),(11.6,14.4,'lat'),(14.4,17,'lat')]
    for a0,a1,k in bays:
        c.box(F,a0-.09,a0+.09,.45,h+.45,-.2,.05,'wood',LAC,'FBLR')
        if k=='lat':
            c.box(F,a0,a1,.45,1.35,-.12,-.04,'wood',(.30,.07,.05),'FB'); c.window(F,a0+.09,a1-.09,1.35,3.9,-.1,2,.8,(1,.62,.30)); c.box(F,a0,a1,3.9,h+.45,-.12,-.04,'wood',(.30,.07,.05),'FB')
            for G,dd in((F,-.05),(Frame(F.P(a0+a1,0,-.1),-F.ux),.05)): 
                for i in range(1,int((a1-a0)/.22)): x=a0+(a1-a0)*i/int((a1-a0)/.22); c.box(G,x-.014,x+.014,1.35,3.9,dd-.02,dd+.01,'wood',(.24,.05,.04),'FLR')
                for i in range(1,11): y=1.35+2.55*i/11; c.box(G,a0+.09,a1-.09,y-.014,y+.014,dd-.02,dd+.01,'wood',(.24,.05,.04),'FTD')
            c.fcbox(F,a0,a1,0,5,-.25,.05)
        else: c.box(F,a0,a1,3.4,h+.45,-.14,-.02,'wood',(.30,.07,.05),'FBD')
    c.box(F,16.91,17.09,.45,h+.45,-.2,.05,'wood',LAC,'FBLR')
    for w in 'SEW': FF,ww=side(hb,w); c.lquad(FF.P(0,.45),FF.P(ww,.45),FF.P(ww,h+.45),FF.P(0,h+.45),'wplaster',(.75,.42,.34),5)
    I=lambda *q,m='wood',t=(.36,.12,.08),d=9:c.lquad(*[V(*p) for p in q],m,t,d); y0,y1=.45,h+.45
    I((hx0,y0,hz1),(hx0,y0,hz0),(hx0,y1,hz0),(hx0,y1,hz1),m='plaster',t=(.42,.28,.20)); I((hx1,y0,hz0),(hx1,y0,hz1),(hx1,y1,hz1),(hx1,y1,hz0),m='plaster',t=(.42,.28,.20)); I((hx1,y0,hz1),(hx0,y0,hz1),(hx0,y1,hz1),(hx1,y1,hz1),m='plaster',t=(.42,.28,.20)); c.grid(W,hx0,hx1,hz0,hz1,.455,'plank',(.9,.8,.75),12); c.grid(W,hx0,hx1,hz0,hz1,y1,'wood',(.22,.07,.05),5,up=-1)
    c.cbox(hx0-.3,hx0,0,5,hz0,hz1); c.cbox(hx1,hx1+.3,0,5,hz0,hz1); c.cbox(hx0,hx1,0,5,hz1,hz1+.3); c.cbox(-2,24,4.9,9,102,119)
    for x in(6.2,15.8):
        for z in(108,112.4): c.cyl(x,z,.45,y1,.2,'wood',LAC,14,cap=False,lm=10); c.cbox(x-.2,x+.2,0,5,z-.2,z+.2)
    for z in(108,112.4): c.box(W,hx0,hx1,y1-.4,y1-.05,z-.13,z+.13,'wood',LAC,'FBD')
    c.box(W,7.2,14.8,.45,1.35,113.6,114.8,'wood',(.26,.05,.04),'FBLRT'); c.cbox(7.2,14.8,0,1.4,113.5,115); c.box(W,8.6,13.4,1.35,1.75,114.3,114.9,'wood',(.30,.06,.05),'FBLRT')
    for x in(9.2,10.4,11.6,12.8): c.box(W,x-.16,x+.16,1.75,2.55,114.5,114.6,'wood',(.12,.05,.03),'FBLRT'); c.glowbox(W,x-.11,x+.11,1.85,2.45,114.488,114.495,(1,.55,.2),2.,faces='B')
    for x in(7.6,8.1,13.9,14.4): c.cyl(x,114.1,1.35,1.55,.05,'paint',(.5,.35,.1),8); c.glowbox(W,x-.012,x+.012,1.57,1.63,114.088,114.112,(1,.55,.15),40.,3,'FBLRT'); c.light('point',(x,1.66,114.0),(1,.45,.14),14,.03,flick=3,rng=5)
    c.prop('chinese_screen_panels',4.2,.455,113.8,.5,1.1); c.prop('chinese_screen_panels',17.9,.455,113.8,-.5,1.1); c.prop('chinese_cabinet',3.1,.455,109.8,1.57,.8); c.prop('chinese_armchair',17.6,.455,109.2,-1.8,.8); c.prop('chinese_tea_table',17.4,.455,107.6,.3,1.05); c.prop('medical_box',17.4,.96,107.6,.5,.8,col=False)
    for x in(6.2,15.8): c.prop('chinese_chandelier',x,y1-.35,110.2,.3,.95,col=False); c.light('point',(x,y1-1.3,110.2),(1,.55,.24),110,.22,rng=9)
    c.prop('chinese_chandelier',11,y1-.05,106.8,0,1.,col=False); c.light('point',(11,y1-1.0,106.8),(1,.55,.24),90,.22,rng=9)
    giwa(c,1.0,21.0,104.2,116.4,h+.62,1.9,3.6,seg=11,lift=.95,tile=.32,glow=(1,.42,.12))
    # 우물·매화·석등·향로
    x,z=18.6,95.5; c.cyl(x,z,0,.78,.85,'ostone',WH,14,.8,lm=12); c.cyl(x,z,.78,.80,.66,'paint',(.01,.01,.012),14); c.cbox(x-.8,x+.8,0,.8,z-.8,z+.8); c.marks['well']=[x,0,z,0]
    for s in(-1,1): c.box(W,x+s*.95-.07,x+s*.95+.07,0,2.3,z-.07,z+.07,'wood',(.24,.10,.07),'FBLR')
    giwa(c,x-.9,x+.9,z-.5,z+.5,2.3,.4,.6,seg=3,lift=.2,tile=.22); c.tube([V(x-.95,2.05,z),V(x+.95,2.05,z)],.05,'wood',(.2,.1,.07),7)
    plum(c,2.6,94.5)
    for x,z in((7.6,88.5),(14.4,88.5),(7.6,100.5),(14.4,100.5)):
        c.cyl(x,z,0,.3,.36,'ostone',WH,8); c.cyl(x,z,.3,1.1,.14,'ostone',WH,8); c.cyl(x,z,1.1,1.25,.32,'ostone',WH,8); c.glowbox(W,x-.17,x+.17,1.27,1.6,z-.17,z+.17,(1,.55,.2),5.,3,'FBLR'); c.cyl(x,z,1.6,1.95,.42,'ostone',WH,8,.08); c.light('point',(x,1.45,z),(1,.5,.18),46,.18,flick=3,rng=7); c.cbox(x-.3,x+.3,0,1.9,z-.3,z+.3)
    c.cyl(11,98.5,0,.5,.5,'plate',(.8,.7,.5),14,.62); c.cyl(11,98.5,.5,.95,.62,'plate',(.8,.7,.5),14,.7); c.cbox(10.4,11.6,0,.95,97.9,99.1); c.marks.setdefault('steam',[]).append([11,1.0,98.5,.5]); c.light('point',(11,1.15,98.5),(1,.35,.1),22,.2,flick=3,rng=5)
    c.marks['lady']=[11.6,.455,111.4,0]; c.marks['hall_door']=[11,.45,105.2,0]; c.marks['shrine_term']=[21.4,0,88,0]
def plum(c,x,z):                                          # 매화나무: 가지는 관, 꽃은 빛나는 작은 면
    r=np.random.RandomState(5); tips=[]
    def grow(p,d,L,R,k):
        n=4; pts=[p]
        for i in range(n): d=d+r.normal(0,.22,3)+UP*.05; d/=np.linalg.norm(d); p=p+d*L/n; pts.append(p)
        for i in range(n): c.tube(pts[i:i+2],R*(1-.5*i/n),'wood',(.13,.10,.09),6 if k<2 else 4)
        if k>=2: tips.extend(pts[1:])
        if k<4:
            for i in range(3 if k<2 else 2): q=d+r.normal(0,.75,3); q[1]=abs(q[1])*.6+.1; q/=np.linalg.norm(q); grow(pts[-1-(i%2)],q,L*.68,R*.55,k+1)
    grow(V(x,0,z),V(.15,1,.05),2.0,.2,0)
    for t in tips:
        for _ in range(4):
            p=t+r.normal(0,.14,3); u=r.normal(0,1,3); u/=np.linalg.norm(u); v=np.cross(u,r.normal(0,1,3)); v/=np.linalg.norm(v); s=.035+.03*r.rand(); c.glow(p-u*s-v*s,p+u*s-v*s,p+u*s+v*s,p-u*s+v*s,(1,.30,.46),2.2)
    c.cyl(x,z,0,.35,1.3,'ostone',WH,10,1.2); c.cbox(x-1,x+1,0,.4,z-1,z+1); c.cbox(x-.25,x+.25,0,3,z-.25,z+.25); c.light('point',(x+.2,3.2,z),PINK,60,.8,rng=8)
def bridge(c):                                            # x -7..7, z -200..-60
    W=WORLD; z1,z0=-60,-200; c.grid(W,-5.2,5.2,z0,z1,0,'asphalt',(.75,.75,.78),10,step=10); c.cbox(-9,9,-1.2,0,-260,z1)
    for s in(-1,1):
        x0,x1=sorted((s*5.2,s*7.2)); c.grid(W,x0,x1,z0,z1,.14,'pave',(.7,.7,.7),9,step=10); c.cbox(x0,x1,0,.14,z0,z1); F=Frame((s*5.2,0,z0 if s<0 else z1),(0,0,1) if s<0 else (0,0,-1),(-s,0,0)) if 0 else None
        G=Frame((s*5.2,0,z0),(0,0,1),(-s,0,0)); c.box(G,0,140,0,.14,-.15,0,'brush',(.9,.9,.9),'F' if s>0 else 'F')
        c.box(W,min(s*7.0,s*7.35),max(s*7.0,s*7.35),0,1.15,z0,z1,'conc',(.8,.8,.8),'LRT',lm=5); c.cbox(min(s*7.0,s*7.4),max(s*7.0,s*7.4),0,3.5,z0,z1); c.glowbox(W,min(s*6.97,s*7.0),max(s*6.97,s*7.0),.86,.92,z0,z1,(1,.42,.14),4.,faces='LR')
        c.box(W,min(s*7.35,s*8.4),max(s*7.35,s*8.4),-1.6,.3,z0,z1,'paint',(.22,.23,.25),'LRTD')
        for z in range(-190,-60,20): lamp(c,s*6.6,z+10*(s>0),math.pi/2*s*-1,6.4,COLD if s>0 else AMB,620,1.5)
    for z in(-76,-184):                                   # 주탑: 두 기둥 + 누각
        for s in(-1,1):
            x0,x1=sorted((s*7.5,s*10.3)); b=(x0,z-1.6,x1,z+1.6)
            for w in 'NSEW': F,ww=side(b,w); c.box(F,0,ww,-14,26,-.1,0,'tile',WH,'F',lm=3); c.glowbox(F,ww/2-.05,ww/2+.05,1.6,25,0,.04,RED if z==-76 else JADE,5.)
            c.cbox(x0,x1,-5,26,z-1.6,z+1.6)
        c.box(W,-10.3,10.3,8.6,10.8,z-1.2,z+1.2,'tile',WH,'FBTD',lm=5); giwa(c,-10.6,10.6,z-1.6,z+1.6,10.8,1.5,2.2,seg=5,tile=.42,lift=.9,glow=(1,.42,.12) if z==-76 else (.2,1,.6)); giwa(c,-10.9,10.9,z-1.9,z+1.9,26,1.7,2.6,seg=4,tile=.6,lift=1.1,glow=(1,.42,.12) if z==-76 else (.2,1,.6))
        c.box(W,-10.3,10.3,22,24,z-1,z+1,'tile',WH,'FBTD')
        for F in(Frame((0,0,z+1.2),(1,0,0)),Frame((0,0,z-1.2),(-1,0,0))): c.sign('b_bridge',F,0,9.7,.12,1.05); c.light('area',F.P(0,8.5,1.8),AMB,150,dir=-F.n+UP*.8,size=(6,.2),rng=9)
        for x in(-5.5,-2.7,2.7,5.5): lantern(c,(x,8.4,z+1.0),s=2.2,power=60)
        for s in(-1,1):
            for i in range(9):
                for q in(-1,1):
                    e=z+q*(6+i*6)
                    if -200<e<-60: c.tube([V(s*8.9,24-i*1.2,z+q*1.4),V(s*7.9,.3,e)],.05,'paint',(.30,.30,.32),5)
    c.marks['bridge_start']=[0,0,-62,0]; c.marks['bridge_end']=[0,0,-196,0]
    r=c.rng; k=0
    for x,z,rot in((-2.8,-92,.3),(3.2,-104,-.5),(-3.4,-118,2.7),(2.2,-131,.2),(-2.0,-146,1.2),(3.4,-158,2.9)): c.prop('covered_car',x,0,z,rot); 
    for i in range(16): z=-84-i*7; x=(-1)**i*(1.2+3.2*r.rand()); c.prop(['concrete_road_barrier','concrete_road_barrier_02'][i%2],x,0,z,(r.rand()-.5)*.6)
    # 끝: 촉한 진영
    c.grid(W,-26,26,-260,-200,0,'asphalt',(.75,.75,.78),6); c.cbox(-90,-26,0,20,-262,-199); c.cbox(26,90,0,20,-262,-199); c.cbox(-90,90,0,20,-264,-240)
    for i in range(6): F=Frame((-20+i*8,0,-226),(1,0,0)); c.box(F,-3,3,0,3,-6,0,'rib',[(.10,.30,.24),(.30,.32,.32),(.36,.24,.10)][i%3],'FLRT'); c.glowbox(F,-2.4,-1.6,.8,1.0,.0,.02,RED,6.); c.glowbox(F,1.6,2.4,.8,1.0,0,.02,RED,6.); c.fcbox(F,-3,3,0,3,-6,0)
    for x in(-10,10): lamp(c,x,-208,0 if x<0 else math.pi,7,JADE,700)
    c.marks['liubei']=[0,0,-212,0]
def plaza(c):
    W=WORLD; r=c.rng
    for x0,x1 in((-24,-7.4),(7.4,38)):                    # 강 쪽 난간
        F=Frame((x0,0,-60),(1,0,0)); c.box(F,0,x1-x0,0,.5,-.35,.0,'ostone',(.9,.9,.9),'FBLRT'); railing(c,F,0,x1-x0,.45,-.2,-.1,.75,LAC,False); 
        for i in range(int((x1-x0)/2)+1): c.box(F,i*2-.09,i*2+.09,.4,1.4,-.28,-.1,'ostone',WH,'FBLRT')
        c.cbox(x0,x1,0,4,-60.4,-60)
    c.cbox(-90,-38,0,20,-62,-20); c.cbox(54,90,0,20,-62,-20)
    for x,z,q in((-20,-55,.0),(-20,-40,.0),(20,-55,math.pi),(20.5,-36,math.pi)): lamp(c,x,z,q,6.6,COLD if x<0 else AMB,820)
    F=side((-13,-26,6,-6),'N')[0]; c.sign('led_wei',F,9.5,13.5,.35,1.25); c.light('area',F.P(9.5,12.5,1.3),RED,620,dir=F.n-UP*.45,size=(6,9),rng=24)
    F=side((6,-26,24,-6),'N')[0]; c.sign('led_tea',F,9,14.5,.35,1.2); c.light('area',F.P(9,13.5,1.3),(.2,1,.85),420,dir=F.n-UP*.45,size=(10,5),rng=22); c.sign('led_news',F,9,6.4,.4,.95)
    F=side((-38,-60,-24,-26),'E')[0]; c.sign('h_gangho',F,8,5.0,.2,1.15); c.light('area',F.P(8,4.6,1),PINK,90,dir=F.n-UP*.6,size=(4.6,1),rng=8); c.sign('led_sul',F,25,12,.3,1.2); c.light('area',F.P(25,11,1.1),(1,.25,.35),330,dir=F.n-UP*.5,size=(4.5,8),rng=20); c.vsign('v_yong',F,16,8,1.3); c.vsign('v_kor4',F,20.3,8.6,1.2,flick=4)
    # 말 탄 상 대신 위 군 봉쇄 장비
    for x,z,q in((-10,-52,0),(-7.6,-52.3,.1),(7.8,-52,.0),(10.2,-51.6,-.1),(-16,-31,.4),(12,-31,-.2)): c.prop('concrete_road_barrier',x,0,z,q)
    for x,z,n,q in((-21.5,-47,'utility_box_02',1.57),(-21,-31,'korean_public_payphone_01',1.57),(17,-28,'old_military_crate',.2),(15.6,-28.6,'old_military_crate',1.3),(13.6,-28.3,'portable_generator',.4),(-12,-28,'trashbag',0),(-11.4,-28.3,'trashbag',2),(-11.7,-27.6,'cardboard_box_01',1)): c.prop(n,x,0 if n!='korean_public_payphone_01' else 1.0,z,q)
    c.box(W,-21.3,-20.7,0,1,-31.3,-30.7,'paint',(.3,.32,.34),'FBLRT')
    c.gdecal('d_wei',0,-40,.006,2.4,0,.7); c.gdecal('d_stop',0,-56,.006,1.2)
    for x,z in((3,-34),(-14,-45),(30,-20),(31,30),(-17,5),(31,75),(10,56)): c.prop('water_manhole_cover',x,-.055,z,r.rand()*6,1.,col=False)
    c.marks['zhangfei']=[2.6,0,-63.5,0]; c.marks['start']=[0,0,-66,0]
def market(c):                                            # 서쪽 x=-20(동향), 동쪽 x=-13(서향). z -26..34
    r=c.rng; FW=Frame((-20,0,34),(0,0,-1)); FE=Frame((-13,0,-26),(0,0,1))      # FW: a=34-z, FE: a=z+26
    for a0,a1,k in((37.0,40.2,'noodle'),(43,46,'fruit'),(17,20,'parts'),(9.2,12.4,'noodle'),(3.2,6,'lantern'),(54,57,'lantern')): stall(c,FW,a0,a1,k)
    for a0,a1,k in((5,8.2,'fruit'),(12.5,15.5,'parts'),(27,30.2,'noodle'),(37.5,40.5,'lantern'),(47,50.4,'noodle')): stall(c,FE,a0,a1,k)
    for a,n,y,s,fl in((58,'v_jang',7.6,1.1,0),(51,'v_yak',5.6,1.2,0),(47.6,'v_kor1',8.8,1.1,0),(41.5,'v_cha',5.8,1.15,4),(34.8,'v_mugi',7.5,1.05,0),(18.4,'v_kor3',6.2,1.15,0),(14.2,'v_myeon',7.8,1.1,0),(7.5,'v_yeogwan',5.7,1.25,4),(1.6,'v_kor5',6.6,1.,0)): c.vsign(n,FW,a,y,s,flick=fl); g=c.signs[n]['avg']; m=max(g); c.light('point',FW.P(a,y-1,1.4),[v/m for v in g],34,.5,rng=7)
    for a,n,y,s,fl in((3,'v_kor4',8.2,1.1,0),(9.8,'v_jeondang',5.9,1.2,0),(17.5,'v_yong',7.6,1.1,0),(24.6,'v_kor2',7.2,1.1,4),(33.2,'v_jang',8,1.05,0),(42.4,'v_yeogwan',5.7,1.2,0),(46,'v_kor1',8.6,1.05,0),(55,'v_cha',5.8,1.2,0)): c.vsign(n,FE,a,y,s,flick=fl); g=c.signs[n]['avg']; m=max(g); c.light('point',FE.P(a,y-1,1.4),[v/m for v in g],34,.5,rng=7)
    for F,a,n in((FW,45,'h_guk'),(FW,16,'h_myeon'),(FE,35,'h_yak'),(FE,14.8,'h_jeon'),(FW,30.4,'h_open'),(FE,51.4,'h_mandu')): c.sign(n,F,a,3.45,.16,1.)
    for z in(-21,-15,-9,-3,3,9,15,21,27):                 # 골목을 가로지르는 등 줄
        n=6
        for i in range(n): t=(i+.5)/n; x=-20+7*t; y=5.0-.9*4*t*(1-t)*.6; lantern(c,(x,y,z+.3*math.sin(i*2+z)),s=1.15,power=26,light=i in(1,4),col=(1,.28,.10) if (z//6)%3 else (1,.62,.22))
        c.wire((-20,5.05,z),(-13,5.05,z),.55)
    for F,a in((FW,24),(FW,33),(FE,22),(FE,33.8),(FE,43),(FW,49.6)):
        k=r.randint(3); c.fprop(['plastic_crate_01','plastic_crate_02','industrial_pastic_container'][k],F,a,0,.5,r.rand()); c.fprop('trashbag',F,a+.7,0,.45,r.rand()*6); c.fprop('cardboard_box_01',F,a-.6,0,.42,r.rand()*2); c.fprop('plastic_crate_02',F,a,.27 if k==1 else .43,.5,r.rand()*.4,col=False) if k else None
    for F,a,n in((FW,51.6,'metal_trash_can'),(FE,20,'metal_trash_can'),(FE,58.6,'propane_tank'),(FE,59.0,'propane_tank'),(FW,38.6,'plastic_monobloc_chair_01')): c.fprop(n,F,a,0,.7,r.rand()*2 if n!='metal_trash_can' else 1.4)
    c.marks['jianyong']=[-18.6,0,16.5,1.4]; c.marks['market_n']=[-16.5,0,-24,0]; c.marks['market_s']=[-16.5,0,30,0]
    for i,(x,z,q) in enumerate(((-15.2,-18,2.),(-17.8,-12,.6),(-15,-2.4,3.0),(-17.9,-1,.3),(-15.4,12.5,2.6),(-18,22,1.2),(-14.9,24,4.))): c.marks.setdefault('civ',[]).append([x,0,z,q])
def back(c):                                              # 검문소 마당, 뒷골목, 구금 마당
    W=WORLD; r=c.rng
    for x in(-20.2,-12.8): c.box(W,x-.35,x+.35,0,4.6,33.6,34.4,'paint',(.24,.05,.04),'FBLRT'); c.cbox(x-.35,x+.35,0,4.6,33.6,34.4); c.glowbox(W,x-.05,x+.05,.4,4.2,33.57,33.6,RED,8.,faces='B')
    c.box(W,-20.4,-12.6,4.1,4.9,33.65,34.35,'paint',(.20,.05,.04),'FBLRTD'); F=Frame((-16.5,0,33.65),(-1,0,0)); c.sign('b_gate',F,0,4.5,.05,1.); c.light('area',F.P(0,3.9,.8),RED,120,dir=F.n-UP*.6,size=(4,.6),rng=9)
    for x,z,q in((-18.6,35.6,.0),(-14.0,35.8,.1),(-20.6,40,1.5),(-10.2,44.4,.3),(-16.4,37.2,.0)): c.prop('concrete_road_barrier_02',x,0,z,q)
    for x,z,q,n in((-9.4,37,.2,'old_military_crate'),(-9.2,37.1,.3,'old_military_crate'),(-9.6,39.4,1.4,'portable_generator'),(-11,34.8,0,'barrel_03'),(-10.3,34.7,1,'Barrel_01'),(-20.8,44.6,0,'Barrel_01'),(-20.1,45.0,2,'barrel_03'),(-10,41.6,-1.57,'metal_office_desk')): c.prop(n,x,.30 if (x==-9.2) else 0,z,q)
    for x,z,q in((-21.2,34.6,2.4),(-8.8,45.2,-2.2)):       # 투광등
        c.tube([V(x,0,z),V(x,3.4,z)],.05,'paint',STEEL,6); F=Frame((x,0,z),(math.cos(q),0,-math.sin(q)))
        for k in(-.35,.35): c.box(F,k-.26,k+.26,3.3,3.7,0,.14,'paint',DK); c.glowbox(F,k-.22,k+.22,3.33,3.67,.14,.15,WHT,26.,faces='F')
        c.light('spot',F.P(0,3.5,.2),WHT,1500,.12,F.n-UP*.45,62,vol=.8,rng=16)
    c.gdecal('d_gate',-16.4,31.6,.006,1.1); c.gdecal('d_wei',-15,40.5,.006,1.3,0,.8); c.gdecal('d_haz',-16.5,33.2,.006,1.6)
    # 좁은 골목 B x -16..-12.5
    F=side((-24,50,-16,62),'E')[0]
    for z,y,k in((49,3.4,WARM),(55,3.6,COLD),(60,3.4,WARM)): c.prop('caged_hanging_light',-14.3,y+.7,z,1.57,.8,col=False); c.light('point',(-14.3,y-.15,z),k,75,.12,flick=5 if z==55 else 0,rng=8); c.wire((-16,y+1.2,z),(-12.5,y+1.2,z),.45)
    for x,z,n,q in((-15.4,47.6,'trashbag',0),(-15.5,48.2,'trashbag',2),(-13.1,52,'metal_trash_can',1.57),(-15.5,57,'hand_truck',1.2),(-13,59.5,'cardboard_box_01',.4),(-13.1,59,'cardboard_box_01',1.2),(-15.5,53.3,'plastic_crate_01',.2)): c.prop(n,x,0,z,q)
    # 골목 A
    for x,z,y,k in((-26,39.6,3.4,COLD),(-28.4,46,3.4,WARM),(-26,64,3.6,WARM),(-18,64,3.6,COLD),(-8,64,3.6,WARM)): c.prop('caged_hanging_light',x,y+.7,z,0,.8,col=False); c.light('point',(x,y-.15,z),k,75,.12,rng=8)
    for x,z,n,q in((-22.6,38.6,'worn_metal_rack',3.14),(-29.2,42.3,'trashbag',1),(-29.3,43,'trashbag',3),(-27,49,'metal_trash_can',1.57),(-33,63,'covered_car',1.5),(-21,65.4,'utility_box_02',3.14),(-11,65.3,'cardboard_box_01',.3),(-11.7,65.4,'cardboard_box_01',1.3),(-4.4,65.2,'barrel_03',0)): c.prop(n,x,0,z,q)
    # 구금 마당 (-36,50)-(-24,62)
    F=side((-24,50,-16,62),'W')[0]; c.light('spot',(-35.4,4.4,56),COLD,900,.1,(.8,-.8,0),70,vol=.5,rng=14); c.box(W,-36,-35.5,4.2,4.5,55.7,56.3,'paint',DK)
    for i in range(3):                                     # 철창 우리
        z0=51.2+i*3.2; c.box(W,-35.9,-33.2,0,.1,z0,z0+2.8,'plate',WH,'FBLRT'); c.box(W,-35.9,-33.2,2.5,2.6,z0,z0+2.8,'plate',WH,'FBLRTD')
        for k in range(14): zz=z0+.1+k*.2; c.tube([V(-33.25,.1,zz),V(-33.25,2.5,zz)],.02,'paint',(.35,.36,.38),5)
        for k in range(12): xx=-35.7+k*.22; [c.tube([V(xx,.1,q),V(xx,2.5,q)],.02,'paint',(.35,.36,.38),5) for q in(z0+.05,z0+2.75)]
        c.cbox(-35.95,-33.15,0,2.6,z0,z0+2.8); c.glowbox(W,-33.22,-33.2,1.1,1.3,z0+1.3,z0+1.5,RED,8.)
    for x,z,n,q in((-25.2,52,'old_military_crate',1.57),(-25.0,57,'metal_office_desk',-1.57),(-25.1,59.6,'television_02',-1.2),(-29,51,'barrel_03',0)): c.prop(n,x,0,z,q)
    c.marks['mizhu']=[-32.6,0,56,1.57]; c.marks['yard']=[-29,0,56,0]; c.marks['checkpoint']=[-15,0,40,0]
def under(c):                                             # 고가 아래 광장 (-2,46)-(24,84)
    W=WORLD; r=c.rng
    for x in np.arange(24.0,24.01): 
        for z0,z1 in((46,62),(74,84)):                    # 봉쇄 울타리
            for z in np.arange(z0,z1,2.): c.box(W,23.85,23.98,0,3.1,z,z+.12,'paint',DK,'FBLRT')
            c.box(W,23.86,23.94,.1,2.9,z0,z1,'corr',(.7,.72,.75),'LR'); c.cbox(23.8,24,0,5,z0,z1); c.glowbox(W,23.8,23.85,2.95,3.0,z0,z1,RED,5.,faces='L')
    for z in(62.6,73.2): c.box(W,23.6,24.2,0,4.4,z-.3,z+.3,'paint',(.24,.05,.04),'FBLRT'); c.cbox(23.6,24.2,0,4.4,z-.3,z+.3)
    c.marks['fence']=[23.9,0,68,0]
    for x,z,q,n in((6.5,49,0,'covered_car'),(13,48.6,.05,'covered_car'),(21.5,56,1.57,'covered_car'),(0,79,.4,'covered_car'),(20,80,-.3,'concrete_road_barrier'),(17.6,79.4,-.2,'concrete_road_barrier'),(-4.6,70,0,'industrial_pastic_container'),(4.2,66.6,0,'trashbag'),(4.6,67.3,1,'trashbag'),(3.9,69.2,2,'cardboard_box_01'),(18.3,66.4,.5,'plastic_monobloc_chair_01'),(18.0,69.6,2.5,'folding_wooden_stool'),(-5.3,75.5,1.57,'metal_trash_can'),(-5,81,0,'utility_box_02'),(22.4,77,0,'Barrel_01'),(22.6,60,0,'barrel_03')): c.prop(n,x,0,z,q)
    # 노숙인 불통
    x,z=17.2,68; c.prop('barrel_03',x,0,z,0,1.); c.light('point',(x,1.15,z),(1,.42,.12),120,.18,flick=3,rng=9); c.marks['fire']=[[x,.95,z,1.]]
    for x,z,q in((3.5,59,0),(17,58.5,math.pi),(6,82,math.pi/2)): lamp(c,x,z,q,6.0,AMB if x<5 else COLD,560,flick=5 if x>16 else 0)
    c.gdecal('d_wei',10.5,57,.006,2.2,0,.65); c.gdecal('d_arrow',10.5,78,.006,1.,math.pi)
    F=side((6,12,24,46),'S')[0]; c.sign('led_arm',F,9,11.5,.3,1.25); c.light('area',F.P(9,10.5,1.2),(.7,.25,1),380,dir=F.n-UP*.5,size=(8,4.5),rng=20); c.vsign('v_mugi',F,2.2,6.6,1.1)
    F=side((-36,74,-6,84),'E')[0]; c.vsign('v_kor2',F,4,6.6,1.1,flick=4)
    c.marks['xiahou']=[10.5,0,58,0]; c.marks['duel']=[10.5,0,64,0]
def mainst(c):                                            # x 24..38
    W=WORLD; r=c.rng; FE=Frame((38,0,-60),(0,0,1)); FWa=lambda z:Frame((24,0,z),(0,0,-1))
    for i,z in enumerate(range(-50,120,17)):
        if 60<z<76: continue
        lamp(c,37.2,z,-math.pi/2,7.2,COLD,900,2.4,flick=5 if i==4 else 0)
        if z>-26 and not 5<z<14 and not 46<z<86: lamp(c,24.8,z+8,math.pi/2,7.2,(1,.78,.55),800,2.4)
    # 세로 간판과 큰 화면
    for z,n,y,s,fl in((-52,'v_hwata',9,1.5,0),(-33,'v_jang',9.5,1.5,0),(-22,'v_kor4',8.6,1.4,0),(-6,'v_yong',9,1.5,4),(6,'v_kor3',8,1.6,0),(20,'v_myeon',8.6,1.5,0),(33,'v_yeogwan',7.6,1.7,0),(46,'v_kor2',8.8,1.4,0),(56,'v_yak',7,1.6,0),(80,'v_jang',9,1.5,4),(92,'v_cha',8,1.6,0),(106,'v_kor5',8.6,1.4,0)): c.vsign(n,FE,z+60,y,s,flick=fl); g=c.signs[n]['avg']; m=max(g); c.light('point',FE.P(z+60,y-1,1.6),[v/m for v in g],90,.6,rng=11)
    for z,n,y,s in((-16,'v_kor1',9,1.5),(-9,'v_jeondang',7.4,1.6),(2,'v_yak',7.2,1.6),(18,'v_kor2',9,1.5),(30,'v_jang',9.2,1.5),(41,'v_mugi',8.8,1.4)): F=FWa(z); c.vsign(n,F,0,y,s); g=c.signs[n]['avg']; m=max(g); c.light('point',F.P(0,y-1,1.6),[v/m for v in g],90,.6,rng=11)
    for z,n,y,s,col,p in((-25,'led_arm',16,1.5,(.8,.25,1),700),(12,'led_sul',17,1.5,(1,.3,.35),600),(88,'led_tea',15,1.25,(.2,1,.85),600)): F=FE; c.sign(n,F,z+60,y,.35,s); c.light('area',F.P(z+60,y-1,1.3),col,p,dir=F.n-UP*.5,size=(8,5),rng=24)
    F=FWa(36); c.sign('led_wei',F,0,14.5,.35,1.3); c.light('area',F.P(0,13.5,1.3),RED,620,dir=F.n-UP*.5,size=(6,9),rng=22)
    # 차량과 봉쇄선
    for x,z,q in((29,-44,.05),(33.6,-30,3.0),(28.4,-18,.1),(33.8,-2,3.2),(28.7,17,-.1),(33.4,29,3.1),(28.4,41,.06),(33.7,54,3.3),(28.8,82,.2),(33.5,96,3.1),(28.6,108,0)): c.prop('covered_car',x,0,z,q)
    for z in(-24,3,24,48,79,103):
        for k in range(3): x=27.6+k*2.0+(z%3)*.7; c.prop(['concrete_road_barrier','concrete_road_barrier_02'][k%2],x,0,z+r.rand()*1.2,(r.rand()-.5)*.5)
    for x,z,n in((25,-20,'utility_box_02'),(37.3,-24,'korean_public_payphone_01'),(25,20,'utility_box_01'),(37.2,24,'metal_trash_can'),(25.1,36,'trashbag'),(25.4,36.6,'trashbag'),(37.1,48,'utility_box_02'),(37.2,86,'trashbag'),(36.8,86.8,'cardboard_box_01'),(25.1,90,'utility_box_01'),(30,5,'Barrel_01'),(34.6,25,'Barrel_01'),(27.4,50,'Barrel_01'),(35,80,'Barrel_01')): c.prop(n,x,(.12 if x<26.4 or x>35.6 else 0)+(1. if 'phone' in n else 0),z,1.57 if x<31 else -1.57)
    c.box(W,37.0,37.6,.12,1.12,-24.3,-23.7,'paint',(.3,.32,.34),'FBLRT')
    for z in(-54,-10,34,90): c.gdecal('d_arrow',33.3,z,.005,1.,math.pi); c.gdecal('d_arrow',28.7,z+6,.005,1.,0)
    c.cbox(24,38,0,20,122,124); c.marks['zhanghe']=[31,0,8,0]; c.marks['main_s']=[31,0,100,0]
    # 샛길 양 끝 막이
    for x in(-13.2,23.9): c.box(W,x-.08,x+.08,0,3.2,8,12,'rib',(.26,.05,.04),'LRT'); c.cbox(x-.1,x+.1,0,5,8,12); c.glowbox(W,x-.1,x+.1,2.6,2.7,8.2,11.8,RED,7.,faces='LR')
def wires(c):
    r=np.random.RandomState(11)
    for z in np.arange(-25,33,3.1):
        a=V(-20,5.5+4*r.rand(),z); 
        for _ in range(2): c.wire(a+V(0,r.rand()*1.5,0),V(-13,5.5+5*r.rand(),z+(r.rand()-.5)*6),.4+.6*r.rand(),.012+.012*r.rand())
    for z in np.arange(-24,60,9): c.wire((24,9+4*r.rand(),z),(38,9+5*r.rand(),z+(r.rand()-.5)*8),1.+r.rand(),.022)
    for i in range(12): z=46+16*r.rand(); c.wire((-16,3.8+3*r.rand(),z),(-12.5,4.0,z+1),.3)
if __name__=='__main__':
    import time; t=time.time(); c=make(); k=c.pack(2048); print('면 A',len(c.A),'B',len(c.B),'창',len(c.W),'간판',len(c.S),'발광',len(c.E),'데칼',len(c.D),'소품',len(c.props),'조명',len(c.lights),'충돌',len(c.col),'칸',len(c.charts),'밀도배율',round(k,3),round(time.time()-t,1),'초')

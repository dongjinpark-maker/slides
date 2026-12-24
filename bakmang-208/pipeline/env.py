# 성, 둔영, 소품, 나무, 바위 → assets/env.bin, assets/env.json. Blender 파이썬으로 돌린다(가려짐 계산에 광선을 쓴다)
import os, sys, json, gzip, math, numpy as np
H=os.path.abspath(os.path.dirname(__file__)+'/..'); OLD=os.path.expanduser('~/claude_work/changban-2208/pipeline'); sys.path.insert(0,OLD); import geo
geo.MATS=[('rammed','excavated_soil_wall',4.2,0),('block','medieval_blocks_03',2.6,0),('giwa','ceramic_roof_01',1.6,1),('slate','grey_roof_tiles',2.0,0),('gate','medieval_wood',2.2,0),('bark','rough_wood',1.4,0),('plank','dark_wooden_planks',2.0,0),('cloth','hessian_230',.9,1),('log','wood_trunk_wall',1.8,0),('wood','fine_grained_wood',1.4,1),('plaster','grey_plaster_03',3.0,1),('metal','metal_plate',1.6,0)]
geo.MI={m[0]:i for i,m in enumerate(geo.MATS)}; geo.MI['paint']=geo.MI['wood']; from geo import *; import arch; arch.City=geo.City; from arch import giwa
from mathutils.bvhtree import BVHTree
RED=(.40,.055,.035); DRK=(.15,.085,.055); TILE=(.15,.16,.18); EM=1
class C(City):
    def __init__(s,seed=1): s.A=[];s.B=[];s.W=[];s.S=[];s.E=[];s.D=[];s.props=[];s.lights=[];s.col=[];s.charts=[];s.marks={};s.nav=[]; s.rng=np.random.RandomState(seed)
    def rod(s,a,b,r,mat,t,n=6): s.tube([np.array(a,float),np.array(b,float)],r,mat,t,n)
    def wall(s,p0,p1,y0,y1,b0,b1,n,mat,t,su=3.,sv=2.):    # 아래로 갈수록 앞으로 나오는 벽. b0 아래 나온 길이, b1 위
        p0,p1,n=(np.array(q,float) for q in(p0,p1,n)); L=np.linalg.norm(p1-p0); u=(p1-p0)/L; nu=max(1,int(round(L/su))); nv=max(1,int(round((y1-y0)/sv))); P=lambda i,j:p0+u*(L*i/nu)+UP*(y0+(y1-y0)*j/nv)+n*(b0+(b1-b0)*j/nv)
        for i in range(nu):
            for j in range(nv): a,b=L*i/nu,L*(i+1)/nu; c,d=y0+(y1-y0)*j/nv,y0+(y1-y0)*(j+1)/nv; q=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)]; g=np.cross(q[1]-q[0],q[3]-q[0]); s.quad(*(q if g@n>0 else [q[1],q[0],q[3],q[2]]),mat,t,[(a,c),(b,c),(b,d),(a,d)] if g@n>0 else [(-b,c),(-a,c),(-a,d),(-b,d)])
    def merlon(s,p0,p1,y,n,mat,t,w=1.3,gap=.75,h=1.05,d=.55):
        p0,p1=np.array(p0,float),np.array(p1,float); L=np.linalg.norm(p1-p0); F=Frame(p0,(p1-p0)/L,n); s.box(F,0,L,y,y+.75,-d,0,mat,t,'FBT'); k=int(L/(w+gap)); o=(L-k*(w+gap)+gap)/2
        for i in range(k): a=o+i*(w+gap); s.box(F,a,a+w,y+.75,y+.75+h,-d,0,mat,t,'FBLRT')
GR=(.98,.88,.78)
def keep(c,x,z,y,W,D,H,cols,roof=1,lit=.5,tile=.5,out=1.9,rh=2.4,door=False):                  # 기둥과 창살이 있는 한 층
    x0,x1,z0,z1=x-W/2,x+W/2,z-D/2,z+D/2; F_=lambda w:side((x0,z0,x1,z1),w)
    c.box(Frame((x,0,z),(1,0,0)),-W/2-1.1,W/2+1.1,y-.28,y,-D/2-1.1,D/2+1.1,'plank',(.55,.42,.34),'FBLRTD')
    for w in 'NSEW':
        F,L=F_(w); n=cols if w in 'NS' else max(2,int(round(cols*D/W))); b=L/n
        for i in range(n):
            a0,a1=i*b,(i+1)*b; c.box(F,a0,a1,y,y+.85,-.35,-.25,'wood',RED,'F'); c.quad(F.P(a0,y+.85,-.36),F.P(a1,y+.85,-.36),F.P(a1,y+H-.6,-.36),F.P(a0,y+H-.6,-.36),'wood',(1.,.62,.28),flag=EM if (i*7+ord(w))%5>0 else 0)
            for k in range(1,7): q=a0+b*k/7; c.box(F,q-.035,q+.035,y+.85,y+H-.6,-.34,-.27,'wood',DRK,'FLR')
            for k in range(1,4): q=y+.85+(H-1.45)*k/4; c.box(F,a0,a1,q-.03,q+.03,-.34,-.28,'wood',DRK,'FT')
            c.box(F,a0,a1,y+H-.6,y+H-.1,-.40,-.18,'wood',(.12,.20,.19),'FD')
        for i in range(n+1): p=F.P(i*b,0,-.22); c.cyl(p[0],p[2],y,y+H,.17,'wood',RED,8,cap=False)
        for i in range(n*2+1): a=i*b/2; c.box(F,a-.10,a+.10,y+H-.34,y+H-.02,-.3,.55,'wood',(.13,.22,.20),'FLRD')
        FF,LL=side((x0-1.05,z0-1.05,x1+1.05,z1+1.05),w); c.box(FF,0,LL,y+.82,y+.92,-.09,.0,'wood',RED,'FBTD'); m=int(LL/1.5)
        for i in range(m+1): a=LL*i/m; c.box(FF,a-.05,a+.05,y,y+.92,-.09,0,'wood',RED,'FBLR')
        c.box(FF,0,LL,y+.40,y+.46,-.07,-.02,'wood',RED,'FBTD')
    if roof: giwa(c,x0,x1,z0,z1,y+H,out,rh,TILE,lift=.95,tile=tile,seg=4)
def castle():                                              # 앞이 +z(적을 보는 쪽). 성문 가운데가 원점
    c=C(3); Hw=11.; n=np.array([0,0,1.]); X=86.; gw=17.
    for s in(-1,1):
        a,b=(gw-1.6,X) if s>0 else (-X,-gw+1.6); c.wall((a,0,0),(b,0,0),-1.5,Hw,2.4,0,n,'rammed',GR); c.wall((a,0,0),(b,0,0),-1.5,1.6,2.9,2.6,n,'block',(.72,.68,.64),2.6,1.6); c.box(Frame((0,0,0),(1,0,0)),a,b,1.55,1.8,1.6,2.62,'block',(.72,.68,.64),'FT'); c.merlon((a,0,-.0),(b,0,0),Hw,n,'rammed',GR); c.box(Frame((0,0,0),(1,0,0)),a,b,Hw-.05,Hw,-7,0,'rammed',GR,'T')
        for y in(3.4,6.0,8.6): c.box(Frame((0,0,0),(1,0,0)),a,b,y,y+.10,0,2.4*(1-y/12.5)+.10,'rammed',tuple(v*.62 for v in GR),'FT')                        # 판축 이음
        # 말뚝 구멍 줄
        x0,x1=(X-8,X+8) if s>0 else (-X-8,-X+8); m=np.array([s*1.,0,0])
        for q0,q1,nn in(((x0,0,6),(x1,0,6),n),((x0,0,-10),(x0,0,6),np.array([-1.,0,0])),((x1,0,-10),(x1,0,6),np.array([1.,0,0]))): c.wall(q0,q1,-1.5,Hw+1.6,2.0,0,nn,'rammed',GR); c.merlon(q0,q1,Hw+1.6,nn,'rammed',GR)
        c.box(Frame((0,0,0),(1,0,0)),x0,x1,Hw+1.55,Hw+1.6,-10,6,'rammed',GR,'T'); keep(c,(x0+x1)/2,-2,Hw+1.9,8.5,8.5,3.6,3,1,tile=.55,out=1.5,rh=1.3); keep(c,(x0+x1)/2,-2,Hw+7.0,5.6,5.6,2.8,2,1,tile=.55,out=1.4,rh=2.3)
        c.wall((x1 if s>0 else x0,0,-10),(x1 if s>0 else x0,0,-70),-1.5,Hw,2.0,0,m,'rammed',GR,5,3); c.merlon(((x1 if s>0 else x0)-0,0,-10),((x1 if s>0 else x0),0,-70),Hw,m,'rammed',GR)
    G=7.; o=3.7; Hg=13.2                                    # 성문 돈대: 가운데 문, 앞으로 7미터
    for a,b in((-gw,-o),(o,gw)): c.wall((a,0,G),(b,0,G),-1.5,Hg,1.7,0,n,'rammed',GR); c.wall((a,0,G),(b,0,G),-1.5,2.2,2.05,1.72,n,'block',(.72,.68,.64),2.4,1.8)
    c.wall((-o,0,G),(o,0,G),7.0,Hg,.80,0,n,'rammed',GR)
    for s in(-1,1): c.wall((s*gw,0,0),(s*gw,0,G),-1.5,Hg,1.4,0,np.array([s*1.,0,0]),'rammed',GR); c.box(Frame((0,0,0),(1,0,0)),min(s*o,s*(o+.01)),max(s*o,s*(o+.01)),0,7,-7,G+1.7,'block',(.6,.56,.52),'LR'); [c.box(Frame((s*(o-.15),0,0),(1,0,0)),-.22,.22,-.2,6.5,z,z+.44,'plank',(.62,.46,.36),'FBLR') for z in(G+1.15,G-1.6,G-4.4)]
    [c.box(Frame((0,0,0),(1,0,0)),-o-.2,o+.2,6.45,7.05,z,z+.5,'plank',(.62,.46,.36),'FBTD') for z in(G+1.2,G-1.6,G-4.4)]; c.box(Frame((0,0,0),(1,0,0)),-o,o,6.95,7.0,-7,G+1.5,'plank',(.4,.3,.24),'D')
    for i in range(22):                                     # 문 안쪽 마당의 불빛: 아래 가운데가 밝고 위와 옆은 어둡다
        for j in range(20): x0,x1=-o+2*o*i/22,-o+2*o*(i+1)/22; y0,y1=-.1+7.1*j/20,-.1+7.1*(j+1)/20; k=math.exp(-(((x0+x1)/2+.9)**2/3.6+((y0+y1)/2-.5)**2/4.2))*.34+.012; c.quad(V(x0,y0,-6.9),V(x1,y0,-6.9),V(x1,y1,-6.9),V(x0,y1,-6.9),'rammed',(math.sqrt(k),.2,.1),flag=EM)
    for x,y in((-1.9,3.3),(-.2,2.7),(1.5,3.6),(2.7,3.0)): c.rod((x,0,-6.2),(x+.05,y,-6.2),.035,'bark',(.1,.08,.06),5)
    c.merlon((-gw,0,G),(gw,0,G),Hg,n,'rammed',GR); [c.merlon((s*gw,0,-6),(s*gw,0,G),Hg,np.array([s*1.,0,0]),'rammed',GR) for s in(-1,1)]; c.box(Frame((0,0,0),(1,0,0)),-gw,gw,Hg-.05,Hg,-7,G,'rammed',GR,'T')
    keep(c,0,.2,Hg+.30,24,9.5,4.6,7,1,tile=.46,out=2.3,rh=1.9); keep(c,0,.2,Hg+7.1,17.5,7.0,3.7,5,1,tile=.46,out=2.1,rh=1.7); keep(c,0,.2,Hg+12.8,11.5,5.0,3.2,4,1,tile=.42,out=2.1,rh=3.4)
    # 뒤에 보이는 성안 지붕
    for x,z,w,d,h in((-46,-34,18,10,6),(-22,-46,14,9,7),(30,-40,20,10,6),(58,-32,13,9,5.5),(8,-60,26,13,13),(-64,-56,16,9,6)): c.box(Frame((x,0,z),(1,0,0)),-w/2,w/2,0,h+6,-d/2,d/2,'plaster',(.40,.33,.27),'FBLR'); giwa(c,x-w/2,x+w/2,z-d/2,z+d/2,h+6,1.6,3.6,TILE,lift=.8,tile=.9,seg=3,soffit=False)
    return c
def leaf(s):                                               # 성문 문짝. 돌쩌귀가 원점, s=-1 왼쪽
    c=C(9); o=3.7; F=Frame((0,0,0),(1,0,0)); a,b=(0,o-.03) if s<0 else (-o+.03,0); c.box(F,a,b,0,6.5,-.2,0,'gate',(.80,.62,.52),'FBLRT')
    for y in(1.1,3.2,5.3): c.box(F,a,b,y,y+.24,0,.07,'metal',(.30,.27,.24),'FTD')
    for y in np.arange(.5,6.3,.62):
        for x in np.linspace(a+.35,b-.35,6): c.cyl(x,.08,y-.055,y+.055,.075,'metal',(.40,.33,.24),6)
    e=-s*(o-.5); c.tube([V(e+math.cos(t)*.16,3.0+math.sin(t)*.16-.12,.18) for t in np.linspace(0,6.283,11)],.028,'metal',(.50,.38,.20),5); return c
WD=(.95,.80,.66)
def tent():                                                # 군막 5x7
    c=C(5); w,d,h,e=2.6,3.6,3.1,1.25; cl=(.62,.52,.40)
    for s in(-1,1):
        n=8
        for i in range(n):
            z0,z1=-d+2*d*i/n,-d+2*d*(i+1)/n; sag=lambda q,z:-.16*math.sin(math.pi*q)*(1+.25*math.sin(z*5))
            for j in range(5):
                q0,q1=j/5,(j+1)/5; P=lambda q,z:V(s*(w*(1-q)+.02),e+(h-e)*q+sag(q,z),z); q=[P(q0,z0),P(q0,z1),P(q1,z1),P(q1,z0)]; c.quad(*(q if s<0 else [q[1],q[0],q[3],q[2]]),'cloth',cl)
            q=[V(s*w,0,z0),V(s*w,0,z1),V(s*w,e,z1),V(s*w,e,z0)]; c.quad(*(q if s<0 else [q[1],q[0],q[3],q[2]]),'cloth',tuple(v*.9 for v in cl)); c.rod((s*w,e,z0),(s*(w+1.3),0,z0),.014,'cloth',(.3,.25,.18),4)
        for z in(-d,d): c.quad(*[V(-w,0,z),V(w,0,z),V(w,e,z),V(-w,e,z)][::(1 if z>0 else -1)],'cloth',tuple(v*.85 for v in cl)); c.quad(*[V(-w,e,z),V(w,e,z),V(.02,h,z),V(-.02,h,z)][::(1 if z>0 else -1)],'cloth',tuple(v*.85 for v in cl))
    c.quad(V(-.75,0,d+.02),V(.75,0,d+.02),V(.35,2.1,d+.02),V(-.35,2.1,d+.02),'cloth',(.05,.04,.035)); [c.rod((0,0,z),(0,h+.35,z),.05,'bark',WD,6) for z in(-d-.02,d+.03)]; c.rod((0,h+.02,-d-.3),(0,h+.02,d+.3),.045,'bark',WD,6); return c
def bigtent():                                             # 장수 막사: 팔각 두 겹
    c=C(6); R=5.2; k=8; red=(.46,.10,.07); cl=(.66,.55,.42)
    for r0,y0,r1,y1,t in((R,0,R,2.6,cl),(R+.7,2.5,1.5,4.9,red),(1.5,4.9,1.4,5.6,cl),(2.1,5.5,.05,7.3,red)):
        for i in range(k*3):
            a,b=2*math.pi*i/k/3,2*math.pi*(i+1)/k/3; f=lambda a:1/ max(.92,math.cos((a+math.pi/k)%(2*math.pi/k)-math.pi/k))
            for j in range(4):
                q0,q1=j/4,(j+1)/4; P=lambda a,q:V(math.sin(a)*(r0+(r1-r0)*q)*f(a)*.95,y0+(y1-y0)*q-(.22*math.sin(math.pi*q) if r0!=r1 else 0),math.cos(a)*(r0+(r1-r0)*q)*f(a)*.95); c.quad(P(a,q0),P(b,q0),P(b,q1),P(a,q1),'cloth',tuple(v*(1 if i%3 else .72) for v in t))
    F=Frame((0,0,R*.96),(1,0,0)); c.box(F,-1.2,1.2,0,2.5,0,.06,'cloth',(.05,.035,.03),'F'); [c.rod((s*1.35,0,R+.05),(s*1.35,2.9,R+.05),.07,'wood',RED,8) for s in(-1,1)]; [c.rod((s*2.4,0,R+1.6),(s*2.4,2.5,R+1.6),.06,'wood',RED,8) for s in(-1,1)]; c.quad(V(-2.6,2.5,R+1.9),V(2.6,2.5,R+1.9),V(1.9,3.0,R-.1),V(-1.9,3.0,R-.1),'cloth',red); return c
def palis(L=6.):                                           # 목책 한 칸
    c=C(7); n=int(L/.27)
    for i in range(n): x=-L/2+L*(i+.5)/n; h=2.7+c.rng.uniform(-.25,.25); r=c.rng.uniform(.10,.135); q=c.rng.uniform(-.05,.05); c.tube([V(x,-.4,q),V(x+c.rng.uniform(-.03,.03),h,q)],r,'bark',tuple(np.array(WD)*c.rng.uniform(.75,1.1)),6); c.cyl(x,q,h,h+.32,r,'bark',(1.1,.95,.75),6,r1=.01,cap=False)
    [c.rod((-L/2,y,.15),(L/2,y,.15),.07,'bark',WD,6) for y in(.8,2.0)]; return c
def watch():                                               # 망루
    c=C(8); h=8.2; b=1.9; t=1.35; P=lambda sx,sz,y:V(sx*(b+(t-b)*y/h),y,sz*(b+(t-b)*y/h))
    for sx in(-1,1):
        for sz in(-1,1): c.rod(P(sx,sz,-.3),P(sx,sz,h+2.4),.13,'bark',WD,7)
    for y0,y1 in((.3,2.9),(2.9,5.5),(5.5,8.0)):
        for a,q in(((-1,-1),(1,-1)),((1,-1),(1,1)),((1,1),(-1,1)),((-1,1),(-1,-1))): c.rod(P(*a,y0),P(*q,y1),.06,'bark',WD,5); c.rod(P(*q,y0),P(*a,y1),.06,'bark',WD,5); c.rod(P(*a,y1),P(*q,y1),.07,'bark',WD,5)
    F=Frame((0,0,0),(1,0,0)); c.box(F,-1.9,1.9,h,h+.12,-1.9,1.9,'plank',(1,.8,.65)); [c.box(side((-1.9,-1.9,1.9,1.9),w)[0],0,3.8,h+.12,h+1.05,-.08,0,'plank',(1,.8,.65),'FBT') for w in 'NSEW']
    for i in range(4): a=math.pi/2*i+math.pi/4; q=a+math.pi/2; m=2.7*1.0; c.quad(V(math.sin(a)*m,h+2.3,math.cos(a)*m),V(math.sin(q)*m,h+2.3,math.cos(q)*m),V(0,h+3.6,0),V(0,h+3.6,0),'cloth',(.55,.45,.33))
    [c.rod((-.28+.56*k,0,b+.1),(-.28+.56*k,h,t+.1),.045,'bark',WD,5) for k in(0,1)]; [c.rod((-.3,y,b+.1+(t-b)*y/h),(.3,y,b+.1+(t-b)*y/h),.03,'bark',WD,5) for y in np.arange(.4,h,.42)]; return c
def brazier():                                             # 화톳불 받침
    c=C(9); [c.tube([V(math.sin(a)*.42,0,math.cos(a)*.42),V(-math.sin(a)*.12,1.15,-math.cos(a)*.12)],.028,'metal',(.28,.25,.22),5) for a in np.arange(3)*2.094]
    P=[(.10,1.0),(.30,1.05),(.40,1.22),(.42,1.38)]
    for (r0,y0),(r1,y1) in zip(P,P[1:]):
        for k in range(12): a,b=2*math.pi*k/12,2*math.pi*(k+1)/12; q=[V(math.sin(a)*r0,y0,math.cos(a)*r0),V(math.sin(b)*r0,y0,math.cos(b)*r0),V(math.sin(b)*r1,y1,math.cos(b)*r1),V(math.sin(a)*r1,y1,math.cos(a)*r1)]; c.quad(*q,'metal',(.26,.23,.20)); c.quad(*q[::-1],'metal',(.12,.08,.06))
    for k in range(7): a=c.rng.uniform(0,6.28); r=c.rng.uniform(0,.2); q=c.rng.uniform(0,6.28); o=V(math.sin(a)*r,1.32,math.cos(a)*r); d=V(math.sin(q)*.28,c.rng.uniform(.05,.25),math.cos(q)*.28); c.rod(o-d,o+d,.045,'bark',(.16,.09,.06),5)
    return c
def rack():
    c=C(10); [c.rod((s*1.2,0,z),(s*1.2,1.45,0),.045,'bark',WD,6) for s in(-1,1) for z in(-.35,.35)]; [c.rod((-1.35,y,0),(1.35,y,0),.04,'bark',WD,6) for y in(.7,1.4)]
    for i in range(7): x=-1.05+.35*i; q=c.rng.uniform(-.1,.1); c.rod((x,0,.42),(x+q,2.3,-.10),.017,'wood',(.30,.18,.10),5); e=V(x+q,2.3,-.10); c.quad(e+V(-.03,0,0),e+V(.03,0,0),e+V(0,.30,-.06),e+V(0,.30,-.06),'metal',(.8,.8,.85)); c.quad(e+V(.03,0,0),e+V(-.03,0,0),e+V(0,.30,-.06),e+V(0,.30,-.06),'metal',(.8,.8,.85))
    return c
def drum():                                                # 큰 북과 받침
    c=C(11); R=.95; n=22; F=[(-.55,.86),(-.3,.95),(0,1.0),(.3,.95),(.55,.86)]
    for (z0,r0),(z1,r1) in zip(F,F[1:]):
        for k in range(n): a,b=2*math.pi*k/n,2*math.pi*(k+1)/n; f=lambda a,z,r:V(math.sin(a)*R*r,1.65+math.cos(a)*R*r,z); c.quad(f(a,z0,r0),f(a,z1,r1),f(b,z1,r1),f(b,z0,r0),'wood',(.42,.06,.04))
    for s in(-1,1):
        for k in range(n): a,b=2*math.pi*k/n,2*math.pi*(k+1)/n; f=lambda a:V(math.sin(a)*R*.86,1.65+math.cos(a)*R*.86,s*.55); q=[V(0,1.65,s*.56),f(a),f(b),V(0,1.65,s*.56)]; c.quad(*(q if s<0 else [q[0],q[2],q[1],q[3]]),'cloth',(1.5,1.25,.95)); p=f(a); c.box(Frame(p,(1,0,0)),-.03,.03,-.03,.03,-.03,.03,'metal',(.6,.45,.22))
    for s in(-1,1): c.rod((s*1.1,0,.5),(s*.9,1.5,0),.06,'wood',RED,6); c.rod((s*1.1,0,-.5),(s*.9,1.5,0),.06,'wood',RED,6); c.rod((s*1.1,.35,.4),(s*1.1,.35,-.4),.05,'wood',RED,6)
    c.rod((-1.05,.6,0),(1.05,.6,0),.06,'wood',RED,6); return c
def geoma():                                               # 거마: 통나무에 창을 꽂은 장애물
    c=C(12); c.rod((-1.7,.62,0),(1.7,.62,0),.12,'bark',WD,8)
    for i in range(9): x=-1.5+i*.375; s=1 if i%2 else -1; c.rod((x,0,-s*.62),(x,1.45,s*.72),.035,'bark',WD,5); c.rod((x,1.45,s*.72),(x,1.78,s*1.03),.03,'metal',(.5,.5,.5),4)
    return c
def catapult():                                            # 발석차
    c=C(13)
    for s in(-1,1): c.rod((s*1.4,.1,-2.6),(s*1.4,.1,2.6),.16,'bark',WD,6); c.rod((s*1.4,0,-1.7),(s*1.2,4.0,0),.13,'bark',WD,6); c.rod((s*1.4,0,1.7),(s*1.2,4.0,0),.13,'bark',WD,6)
    [c.rod((-1.5,.15,z),(1.5,.15,z),.12,'bark',WD,6) for z in(-2.3,0,2.3)]; c.rod((-1.5,4.0,0),(1.5,4.0,0),.14,'bark',WD,8); a=V(0,1.2,-4.6); b=V(0,5.6,2.6); c.tube([a,b],.11,'bark',WD,7); [c.rod(b,b+V((k-4)*.10,-2.2,.3+(k%3)*.1),.012,'cloth',(.4,.33,.24),3) for k in range(9)]
    for s in(-1,1):
        for z in(-2.0,2.0): c.tube([V(s*1.62+math.cos(0)*0,.55+math.cos(t)*.5,z+math.sin(t)*.5) for t in np.linspace(0,6.283,13)],.07,'bark',WD,5); [c.rod((s*1.62,.55,z),(s*1.62,.55+math.cos(t)*.5,z+math.sin(t)*.5),.035,'bark',WD,4) for t in np.arange(6)*1.047]
    return c
def cart():
    c=C(14); F=Frame((0,0,0),(1,0,0)); c.box(F,-.8,.8,.75,.85,-1.3,1.3,'plank',(1,.8,.65)); [c.box(F,s*.8-.04,s*.8+.04,.85,1.25,-1.3,1.3,'plank',(1,.8,.65)) for s in(-1,1)]; [c.rod((s*.55,.8,1.3),(s*.4,.55,3.2),.05,'bark',WD,6) for s in(-1,1)]
    for s in(-1,1): c.tube([V(s*1.0,.62+math.cos(t)*.6,math.sin(t)*.6) for t in np.linspace(0,6.283,17)],.055,'bark',WD,6); [c.rod((s*1.0,.62,0),(s*1.0,.62+math.cos(t)*.6,math.sin(t)*.6),.03,'bark',WD,4) for t in np.arange(8)*.785]
    for i in range(5): x,z=c.rng.uniform(-.4,.4),-1.0+.45*i; c.cyl(x,z,.85,1.35,.27,'cloth',(.75,.62,.45),8,r1=.2)
    return c
def tree(seed,h=7.):
    c=C(seed); r=c.rng
    def br(p,d,L,w,k):
        pts=[p]; q=p.copy()
        for i in range(4): d=d+r.normal(0,.20,3); d[1]+=.05; d/=np.linalg.norm(d); q=q+d*L/4; pts.append(q)
        n=6 if k<1 else 5 if k<2 else 3
        for i in range(4): c.tube([pts[i],pts[i+1]],w*(1-.18*i),'bark',(.55,.45,.38),n)
        if k<4:
            for j in range(3 if k<3 else 2): e=pts[r.randint(2,5)]; a=r.uniform(0,6.28); nd=d*.55+V(math.sin(a)*.85,r.uniform(-.05,.5),math.cos(a)*.85); br(e.copy(),nd/np.linalg.norm(nd),L*r.uniform(.55,.8),w*.52,k+1)
    br(V(0,-.3,0),V(.1,1,.05),h*.42,.24,0); return c
def rock(seed):
    c=C(seed); r=c.rng; n,m=14,9; ph=r.uniform(0,6.28,6); f=lambda d:1+.16*math.sin(d[0]*3.1+ph[0])+.13*math.sin(d[1]*4.3+ph[1])+.12*math.sin(d[2]*3.7+ph[2])+.07*math.sin((d[0]+d[2])*7.+ph[3])
    def P(i,j): a=2*math.pi*i/n; b=math.pi*j/m; d=V(math.sin(b)*math.sin(a),math.cos(b),math.sin(b)*math.cos(a)); q=d*f(d); q=np.sign(q)*np.minimum(np.abs(q),V(.92,.80,.95)); return q*V(1,.62,.8)+V(0,.25,0)
    for i in range(n):
        for j in range(m): c.quad(P(i,j+1),P(i+1,j+1),P(i+1,j),P(i,j),'rammed',(.55,.60,.66))
    return c
def out(name,c,ray=26,far=6.,ground=True):
    Q=c.B; P=np.array([[q[0],q[1],q[2],q[3]] for q in Q]).reshape(-1,3); N=np.repeat(np.array([q[4] for q in Q]),4,0); uv=np.array([q[5] for q in Q]).reshape(-1,2); m=np.repeat(np.array([q[6] for q in Q]),4); t=np.repeat(np.array([q[7] for q in Q],float),4,0); fl=np.repeat(np.array([q[9] for q in Q]),4); k=len(Q); I=(np.arange(k)[:,None]*4+np.array([0,1,2,0,2,3])).reshape(-1,3); a=np.linalg.norm(np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]),axis=1); I=I[a>1e-7]
    tri=[tuple(int(v) for v in q) for q in I]; V_=[tuple(p) for p in P]; 
    if ground: b=len(V_); V_+=[(-400,-.02,-400),(400,-.02,-400),(400,-.02,400),(-400,-.02,400)]; tri+=[(b,b+2,b+1),(b,b+3,b+2)]
    bv=BVHTree.FromPolygons(V_,tri); cen=np.repeat(P.reshape(-1,4,3).mean(1),4,0); O=P*.97+cen*.03+N*.02; key=np.round(np.concatenate([O*20,N*3],1)).astype(int); _,fi,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); g=(1+5**.5)/2; kk=np.arange(ray); z=1-(kk+.5)/ray; ph=kk/g*2*math.pi; r=np.sqrt(1-z*z); D=np.stack([r*np.cos(ph),r*np.sin(ph),z],1); A=np.ones(len(fi)); rc=bv.ray_cast
    for q,f in enumerate(fi):
        n=N[f]; u=np.cross(n,[0,1,0] if abs(n[1])<.9 else [1,0,0]); u/=np.linalg.norm(u); v=np.cross(n,u); d=D@np.stack([u,v,n]); h=0.
        for i in range(ray): x=rc(tuple(O[f]),tuple(d[i]),far)[3]; h+=0 if x is None else 1-(x/far)*.7
        A[q]=1-h/ray
    ao=np.clip(A[inv.reshape(-1)],.04,1); print(name,'면',k,'삼각형',len(I),'광선 점',len(fi),flush=True); return dict(P=P,N=N,uv=uv,m=m,t=t,ao=ao,fl=fl,I=I)
ITEMS=dict(castle=(castle,14,7.),tent=(tent,26,4.),bigtent=(bigtent,26,5.),palis=(palis,18,2.5),watch=(watch,20,4.),brazier=(brazier,20,1.5),rack=(rack,16,1.5),drum=(drum,24,2.),geoma=(geoma,16,1.5),catapult=(catapult,16,3.),cart=(cart,20,2.),tree1=(lambda:tree(31),10,1.5),tree2=(lambda:tree(47,8.5),10,1.5),rock1=(lambda:rock(5),30,1.5),rock2=(lambda:rock(9),30,1.5),leafL=(lambda:leaf(-1),16,2.),leafR=(lambda:leaf(1),16,2.))
if __name__=='__main__':
    who=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else list(ITEMS)
    if who!=['pack']:
        for n in who: f,r,fa=ITEMS[n]; np.savez_compressed(f'{H}/work/env_{n}.npz',**out(n,f(),r,fa))
    else:
        B=bytearray(); J={}
        def put(a):
            while len(B)%4: B.append(0)
            o=len(B); B.extend(a.tobytes()); return o
        for n in ITEMS:
            z=np.load(f'{H}/work/env_{n}.npz'); k=len(z['P']); nn=np.zeros((k,4),'i1'); nn[:,:3]=np.round(z['N']*127); nn[:,3]=np.round(z['ao']*127); t=np.zeros((k,4),'u1'); t[:,:3]=np.round(np.sqrt(np.clip(z['t'],0,2)/2)*255); t[:,3]=z['m']+128*(z['fl']>0); uv=z['uv']; uv=uv-np.floor(uv.reshape(-1,4,2).min(1)).repeat(4,0); J[n]=dict(nv=k,ni=z['I'].size,pos=put(z['P'].astype('<f4')),nrm=put(nn),uv=put(uv.astype('<f4')),ti=put(t),idx=put(z['I'].reshape(-1).astype('<u4')),lo=z['P'].min(0).round(2).tolist(),hi=z['P'].max(0).round(2).tolist())
        open(H+'/assets/env.bin','wb').write(gzip.compress(bytes(B),9)); json.dump(dict(mesh=J,mats=[m[0] for m in geo.MATS]),open(H+'/assets/env.json','w'),separators=(',',':')); print('env.bin',len(B)>>10,'→',os.path.getsize(H+'/assets/env.bin')>>10,'KB')

# 시설: 티하우스 세 곳, 35층 라운지, 돌산·폭포, 조형물, 놀이터, 육교, 벤치·가로등 → work/prop.pkl
from furn import *; from bld import *; import bld
for m in ALLM: m.__init__()
COL.clear(); EX=dict(seat=[],fall=[],jet=[],water=[],lounge={},steam=[]); W_='fbfbf8'
def G(x,y): return float(gz(x,y))+.13
class L:                                                          # 자리 하나: 로컬 좌표로 그리고 부딪힘도 함께 돌린다
    def __init__(s,x,y,z=None,rz=0): s.x,s.y,s.rz=x,y,rz; s.z=G(x,y) if z is None else z; r=math.radians(rz); s.c,s.s=math.cos(r),math.sin(r)
    def __enter__(s): push(s.x,s.y,s.z,s.rz); return s
    def __exit__(s,*a): pop()
    def w(s,a,b): return s.x+a*s.c-b*s.s,s.y+a*s.s+b*s.c
    def col(s,a,b,w,d,z0,z1,rz=0): col(*s.w(a,b),w,d,s.z+z0,s.z+z1,s.rz+rz)
def rrect(x0,y0,x1,y1,r): return box(x0+r,y0+r,x1-r,y1-r).buffer(r,quad_segs=8)
def ring(P,step):                                                     # 다각형 둘레를 일정 간격 점으로
    l=LineString(list(P.exterior.coords)); n=max(3,round(l.length/step)); return [(p.x,p.y) for p in (l.interpolate(i/n,normalized=True) for i in range(n))]
def chair(x,y,rz,c='e9ddc6',f=7,m=None):
    m=m or DT
    with_=m.push(x,y,0,rz); m.box(0,0,.40,.50,.48,.07,c=c,flag=f); m.box(0,.24,.44,.50,.07,.42,c=c,flag=f); 
    for a in(-.2,.2):
        for b in(-.18,.2): m.box(a,b,0,.035,.035,.42,c='b88a5a',flag=f)
        m.box(a*1.22,.02,.58,.05,.46,.05,c=c,flag=f)
    m.pop()
def table(x,y,r=.42,h=.72,c='f3eee2',f=7): DT.cyl(x,y,h-.04,r,.04,16,c=c,rough=.35,flag=f); DT.cyl(x,y,.02,.035,h-.05,6,c='c9a36f',flag=f); DT.cyl(x,y,0,.24,.03,12,c='c9a36f',flag=f)
def rail(P,z,h=1.1,step=1.5,gap=None,l=None,c=W_,closed=True):         # 유리 난간. gap(x,y)->True 면 비운다
    Q=ring(P,step) if closed else P; n=len(Q)
    for i in range(n if closed else n-1):
        a,b=np.array(Q[i]),np.array(Q[(i+1)%n]); m=(a+b)/2; d=b-a; w=np.linalg.norm(d); an=math.degrees(math.atan2(d[1],d[0]))
        if gap and gap(*m): continue
        DT.box(*a,z,.05,.05,h,an,c=c,rough=.35,metal=.2); DT.box(*b,z,.05,.05,h,an,c=c,rough=.35,metal=.2); DT.box(*m,z+h,w+.04,.07,.05,an,c=c,rough=.35,metal=.2); GL.quad((*a,z+.08),(*b,z+.08),(*b,z+h-.02),(*a,z+h-.02),c='cfe8ea',rough=.05,flag=1)
        if l: l.col(m[0],m[1],w+.06,.12,z-.1,z+h+.2,an)
def stair(l,x,y,rz,w,rise,n=20,run=.30,c='f2f0ea'):                    # 로컬 (x,y)에서 rz 방향으로 올라간다
    r=math.radians(rz); d=np.array([math.cos(r),math.sin(r)]); h=rise/n
    for i in range(n): p=np.array([x,y])+d*(i+.5)*run; DT.box(*p,h*(i+1)-.05,run+.03,w,.05,rz,c='d9b487',layer=8,rough=.6); DT.box(*(p+d*(-run/2)),h*i,.02,w,h,rz,c=c); l.col(*p,run+.02,w,-.2,h*(i+1),rz)
    nn=np.array([-d[1],d[0]]); 
    for s in(-1,1):
        a=np.array([x,y])+nn*s*(w/2+.03); b=a+d*n*run; A.quad((*a,-.15),(*b,rise-.15),(*b,rise+.12),(*a,.12),c=c); A.quad((*b,rise-.15),(*a,-.15),(*a,.12),(*b,rise+.12),c=c); DT.tube([(*a,.95),(*b,rise+.95)],.03,6,c=W_,rough=.35)
        for k in range(0,n+1,4): p=a+d*k*run; DT.cyl(*p,h*k,.018,.95,5,c=W_,rough=.35)
        for k in range(n//4): p=a+d*(k*4+2)*run; l.col(*p,run*4,.08,h*(k*4)+.2,h*(k*4+4)+1.1,rz)
def globe(x,y,z,r=.12,h=.6): DT.cyl(x,y,z+r,.008,h,4,c='c9a45a'); DT.ball(x,y,z,r,12,c='fff3dc',flag=4)
def tea(x,y,rz,w,d,oct_=None,h=3.4,door=(0,),stairx=None,sidey=1,sgn='tea',water=None,bar=-1,r=1.6,trees=True):   # 두 층짜리 흰 티하우스
    with L(x,y,rz=rz) as l:
        fl=rrect(-w/2,-d/2,w/2,d/2,.9); A.slab(fl.buffer(.7,join_style=1),-.5,.0,c='e6e4dc',layer=5,rough=.5); A.slab(fl.buffer(-.02),.0,.04,bot=False,side=False,c='e2c49a',layer=8,rough=.45,flag=7)
        up=rrect(-w/2-1.1,-d/2-.9,w/2+1.1,d/2+.9,r); A.slab(up,h-.02,h+.26,c=W_,rough=.4); A.slab(up.buffer(-.35),h+.27,h+.30,bot=False,side=False,c='eadfca',layer=8,rough=.5); A.slab(fl.buffer(-.1),h-.10,h-.08,top=False,side=False,c='f6efe2',flag=7)
        gx=[]; Q=ring(fl,1.45)
        for i in range(len(Q)):
            a,b=np.array(Q[i]),np.array(Q[(i+1)%len(Q)]); m=(a+b)/2; q=b-a; ww=np.linalg.norm(q); an=math.degrees(math.atan2(q[1],q[0])); op=any((abs(m[0]-u)<1.0 and m[1]*v>0 and abs(m[1])>d/2-.4) for u,v in door)
            DT.box(*a,0,.07,.11,h,an,c=W_,rough=.35); DT.box(*m,0,ww,.10,.10 if not op else .02,an,c=W_,rough=.35); DT.box(*m,h-.32,ww,.10,.3,an,c=W_,rough=.35)
            if op: DT.box(*m,2.5,ww,.10,.08,an,c=W_); continue
            GL.quad((*a,.1),(*b,.1),(*b,h-.3),(*a,h-.3),c='cfe8ea',rough=.04,flag=1); l.col(m[0],m[1],ww+.05,.16,-.2,h,an)
        l.col(0,0,w+2.2,d+1.8,h-.1,h+.30)                              # 2층 바닥
        l.col(0,0,w,d,-.6,.04)
        # 2층: 지붕과 난간, 자리
        sx=stairx if stairx is not None else w/2-6.5; yy=sidey*(d/2+.9)
        rail(up.buffer(-.10),h+.28,1.05,1.5,lambda a,b:abs(b-yy)<.5 and sx-1.6<a<sx-.1,l)
        n=20; stair(l,sx-.1+n*.30,yy+sidey*.72,180,1.3,h+.28,n)
        ox=oct_ or (-w/2+4.2); R=5.7 if w>14 else 4.2; O=Polygon([(ox+R*math.cos(math.pi*(i+.5)/4),R*.86*math.sin(math.pi*(i+.5)/4)) for i in range(8)]); A.slab(O,h+3.15,h+3.35,c=W_,rough=.4); A.slab(O.buffer(-.4),h+3.13,h+3.15,top=False,side=False,c='f1e2c8')
        for i in range(8):
            a=math.pi*(i+.5)/4; px,py=ox+R*.74*math.cos(a),R*.86*.74*math.sin(a)
            if i%2==0: DT.cyl(px,py,h+.28,.06,1.9,8,c=W_,rough=.35); [DT.tube([(px,py,h+2.1),(px+u,py+v,h+3.16)],.045,6,c=W_,rough=.35) for u,v in((.6,.0),(-.6,.0),(0,.6),(0,-.6))]; l.col(px,py,.16,.16,h,h+3)
        for i in range(8): globe(ox+R*.45*math.cos(i*.785),R*.38*math.sin(i*.785),h+2.75,.09,.3) if i%2 else None
        rg=np.random.default_rng(int(abs(x)+abs(y)))
        for tx in np.arange(-w/2+1.6,w/2-1.0,3.1):
            for ty in(-d*.24,d*.24):
                if abs(ty-yy)<1.8 and sx-2.6<tx<sx+1: continue
                push(0,0,h+.30); table(tx,ty,.40,.70,'ffffff',0); [(chair(tx+.78*math.cos(a),ty+.78*math.sin(a),math.degrees(a)-90,'ece3d1',0),EX['seat'].append([round(v,2) for v in l.w(tx+.78*math.cos(a),ty+.78*math.sin(a))]+[round(l.z+h+.30,2),round(a-math.pi/2+math.radians(l.rz),3),2])) for a in(rg.random()*1.5+k*math.pi for k in(0,1))]; pop(); l.col(tx,ty,.6,.6,h,h+1.)
        # 1층 안: 긴 바, 나무 살 벽, 둥근 등, 탁자
        bx=bar*(w/2-1.5); DT.box(bx-bar*.9,0,.04,.62,d*.60,1.02,c='c79a63',layer=8,rough=.45,flag=7); DT.box(bx-bar*.9,0,1.06,.76,d*.63,.06,c='f4efe6',rough=.25,flag=7); l.col(bx-bar*.9,0,.7,d*.62,0,1.12)
        for i in range(17): t=-d*.36+i*d*.72/16; DT.box(bx+bar*.72,t,.04,.10,.12,h-.4,c='b9834e',layer=8,rough=.5,flag=7)
        DT.box(bx+bar*.86,0,.04,.05,d*.74,h-.4,c='5d5148',flag=7); l.col(bx+bar*.8,0,.3,d*.74,0,h)
        for j,zz in enumerate((1.5,1.95)):
            DT.box(bx+bar*.55,0,zz,.30,d*.5,.04,c='d6ad78',flag=7)
            for i in range(9): DT.cyl(bx+bar*.55,-d*.22+i*d*.055,zz+.04,.04,.09+.05*((i*7+j)%3),8,c=['ffffff','e7b6a4','a9c9c0','f1d9a2'][(i+j)%4],flag=7)
        DT.box(bx-bar*.95,-d*.16,1.12,.42,.62,.40,c='d7dadb',rough=.25,metal=.8,flag=7); DT.box(bx-bar*.95,-d*.16,1.52,.46,.66,.05,c='3b3f42',flag=7); DT.box(bx-bar*.95,d*.12,1.12,.3,.36,.28,c='2c3033',rough=.3,flag=7)
        for i in range(int(w/1.7)): globe(-w/2+1.4+i*1.62,(-1)**i*d*.10,h-.95-.18*((i*5)%3),.11+.02*(i%3),.75+.18*((i*5)%3))
        for i,tx in enumerate(np.arange(-w/2+(4.2 if bar<0 else 1.7),w/2-(1.3 if bar<0 else 4.),2.7)):
            for ty in(-d*.26,d*.26):
                if any(abs(tx-u)<1.7 and ty*v>0 for u,v in door): continue
                table(tx,ty); [(chair(tx+.76*math.cos(a),ty+.76*math.sin(a),math.degrees(a)-90,'f0e6d4' if i%2 else 'd9e4dc'),EX['seat'].append([round(v,2) for v in l.w(tx+.76*math.cos(a),ty+.76*math.sin(a))]+[round(l.z+.04,2),round(a-math.pi/2+math.radians(l.rz),3),1])) for a in(.6+i,.6+i+math.pi)]; DT.cyl(tx+.08,ty,.72,.05,.11,8,c='ffffff',flag=7); DT.ball(tx+.08,ty,.90,.09,8,c='6fae52',flag=7); l.col(tx,ty,.7,.7,0,.75)
        s=sidey; sign(sgn,ox*.3,-s*(d/2+.9),h+.02,.22,0 if s>0 else 180,'7a6a58',.02); 
        for u,v in door: DT.box(u,v*(d/2+.9),-.02,2.2,1.2,.03,c='8b8f90')
        for i in range(5):
            a=-w/2+.6+i*(w-1.2)/4; DT.box(a,-s*(d/2+.45),h+.30,1.2,.36,.42,c='f7f5ef'); [DT.ball(a-.4+k*.4,-s*(d/2+.45),h+.82,.24,8,.8,c=['7fb95a','8fc862','d98aa8'][(i+k)%3],rough=.8) for k in range(3)]
    return l
def rock(x,y,z,sx,sy,sz,seed,k=22,c='ffffff',cl=True,rough=1.):          # 울퉁불퉁한 바위
    from tree import vn; v=np.linspace(-.25,np.pi/2,k//2+1); u=np.arange(k+1)*2*np.pi/k; D=np.stack([np.cos(v)[:,None]*np.cos(u),np.cos(v)[:,None]*np.sin(u),np.repeat(np.sin(v)[:,None],k+1,1)],2); D[:,-1]=D[:,0]; q=D*1.35+seed*3.7; n=.34*vn(q)+.20*vn(q*2.3)+.12*np.abs(vn(q*4.7)); e=.72+n*rough; V=D*e[...,None]*[sx,sy,sz]; V[:,-1]=V[:,0]; V=V+[x,y,z]; DT.grid(V,c=c,layer=255,rough=.85,flag=6) if max(sx,sy,sz)<2.2 else A.grid(V,c=c,layer=255,rough=.85,flag=6)
    if cl and sz>.25: col(x,y,sx*1.25,sy*1.25,z-1,z+sz*.86,(seed*37)%90)
def crag(x,y,w,d,h,seed,n=16,c='ffffff',axis=0,open_=0):               # 돌산: 위로 솟은 바위 무리
    rg=np.random.default_rng(seed); z=G(x,y)-.35; r=math.radians(axis)
    for i in range(n):
        a,b=(rg.random()*2-1),(rg.random()*2-1); e=max(0,1-(a*a+b*b*.8)); px=a*w/2; py=b*d/2; hh=h*(.22+.85*e*(.65+.5*rg.random())); s=.9+.9*rg.random(); rock(x+px*math.cos(r)-py*math.sin(r),y+px*math.sin(r)+py*math.cos(r),z,s*(.8+.5*e),s*(.7+.4*e),hh,seed*13+i,24 if hh>1.5 else 16,c=c)
def rocks_round(P,seed,step=1.5,s=(.35,.85),skip=None):               # 못 둘레 돌
    rg=np.random.default_rng(seed)
    for i,(x,y) in enumerate(ring(P.buffer(.15),step)):
        if rg.random()<.22 or (skip and skip(x,y)): continue
        e=s[0]+(s[1]-s[0])*rg.random()**2; rock(x+rg.normal()*.15,y+rg.normal()*.15,G(x,y)-.12,e*1.2,e*.95,e*.72,seed*7+i,14,cl=e>.55)
def fall(P,w,seed=0): EX['fall'].append(dict(p=[[round(float(v),2) for v in(a[0],a[2],-a[1])] for a in P],w=w))
def jet(x,y,z,h,r=.10): EX['jet'].append([round(float(v),2) for v in(x,z,-y,h,r)])
def plaque(k,x,y,rz=0):
    with L(x,y,rz=rz): DT.box(0,0,0,.06,.06,.85,c='2d3133',metal=.4,rough=.4); DT.push(0,0,.85); DT.quad((-.32,-.16,0),(.32,-.16,0),(.32,.14,.20),(-.32,.14,.20),c='2d3133',rough=.35); DT.pop(); u0,v0,u1,v1,a=SG[k]; h=.13; w=h*a; w,h=(min(w,.56),min(w,.56)/a); SN.quad((-w/2,-.02-h/2*.83,.957-h/2*.55),(w/2,-.02-h/2*.83,.957-h/2*.55),(w/2,-.02+h/2*.83,.957+h/2*.55),(-w/2,-.02+h/2*.83,.957+h/2*.55),[[u0,v1],[u1,v1],[u1,v0],[u0,v0]],c='ffffff',layer=0)
def bench(x,y,rz,z=None):                                             # 살 벤치. 로컬 -y 를 바라본다
    push(x,y,G(x,y) if z is None else z,rz)
    for i in range(4): DT.box(0,-.20+i*.13,.43,1.7,.10,.035,c='c98f56',layer=8,rough=.55)
    for i in range(3): DT.box(0,.27+i*.03,.55+i*.13,1.7,.035,.10,c='c98f56',layer=8,rough=.55)
    for s in(-.72,.72): DT.box(s,0,.0,.05,.46,.05,c='3a3f42',metal=.5,rough=.4); DT.box(s,-.20,0,.05,.05,.60,c='3a3f42',metal=.5,rough=.4); DT.box(s,.24,0,.05,.05,.92,c='3a3f42',metal=.5,rough=.4); DT.box(s,.02,.60,.05,.5,.04,c='3a3f42',metal=.5,rough=.4)
    pop(); z0=G(x,y) if z is None else z; col(x,y,1.7,.55,z0-.3,z0+.47,rz); r=math.radians(rz); [EX['seat'].append([round(x+a*math.cos(r),2),round(y+a*math.sin(r),2),round(z0,2),round(r,3)]) for a in(-.42,.42)]
def lamp(x,y,rz): push(x,y,G(x,y),rz); DT.cyl(0,0,0,.055,4.1,8,c='33383b',metal=.5,rough=.4); DT.cyl(0,0,0,.10,.35,8,c='33383b',metal=.5,rough=.4); DT.lathe(0,0,4.1,[(.05,0),(.42,.10),(.44,.14),(.10,.20),(.001,.22)],14,c='33383b',metal=.5,rough=.4); DT.lathe(0,0,4.06,[(.001,0),(.36,.03),(.40,.07)],14,c='fff3da',flag=4); pop(); col(x,y,.2,.2,G(x,y)-.3,G(x,y)+4.2)
def parasol(x,y,c='ff9a4d',r=1.7,z=None): z=G(x,y) if z is None else z; push(x,y,z); DT.cyl(0,0,0,.03,2.5,6,c='f4f4f0'); DT.lathe(0,0,2.1,[(r,0),(r*.55,.34),(.02,.52)],8,c=c,rough=.7); DT.cyl(0,0,.66,.45,.04,14,c='ffffff'); [chair(.85*math.cos(a),.85*math.sin(a),math.degrees(a)-90,'ffffff',0) for a in(.4,2.5,4.6)]; pop(); col(x,y,.7,.7,z-.2,z+.7)
def pergola(x,y,rz,w,d,h=2.8,c=W_,lou=14,z=None,sofa=False):              # 살 지붕 쉼터
    with L(x,y,z,rz) as l:
        for a in(-1,1):
            for b in(-1,1): A.box(a*(w/2-.1),b*(d/2-.1),0,.16,.16,h,c=c,rough=.4); l.col(a*(w/2-.1),b*(d/2-.1),.2,.2,-.3,h)
            A.box(0,a*(d/2-.1),h,w,.16,.24,c=c,rough=.4); A.box(a*(w/2-.1),0,h,.16,d,.24,c=c,rough=.4)
        for i in range(lou): DT.push(-w/2+.3+(w-.6)*i/(lou-1),0,h+.06); DT.quad((-.10,-d/2+.2,0),(.10,-d/2+.2,.14),(.10,d/2-.2,.14),(-.10,d/2-.2,0),c=c,rough=.45); DT.pop()
        if sofa:
            for a in(-1,1): DT.box(a*(w/2-1.0),0,0,.9,d*.62,.40,c='8a6a4c',layer=8,rough=.7); DT.box(a*(w/2-1.0),0,.40,.86,d*.60,.14,c='f7f3ea',rough=.8); DT.box(a*(w/2-.62),0,.40,.16,d*.62,.42,c='f7f3ea',rough=.8); l.col(a*(w/2-1.),0,.95,d*.62,-.2,.5)
            DT.box(0,0,0,1.0,1.7,.34,c='33363a',rough=.3); l.col(0,0,1.,1.7,-.2,.34)
def statue_person(x,y,z,s=1.,c='fdfdfb',h=1.7,seed=0,ribs=0,pose=0):    # 단순한 사람 조각
    f=lambda r,t,k:DT.lathe(0,0,0,[(a*s,b*s) for a,b in zip(r,t)],k,c=c,rough=.45)
    push(x,y,z); f([.001,.12,.17,.20,.16,.17,.20,.19,.10,.06,.055],[.80,.80,.95,1.0,1.12,1.25,1.36,1.42,1.48,1.50,1.54],14); DT.ball(0,0,1.66*s,.115*s,12,1.15,c=c,rough=.45); 
    for a in(-1,1): DT.tube([(a*.09*s,0,.86*s),(a*.10*s,.02*s,.45*s),(a*.10*s,0,.05*s)],[.085*s,.065*s,.05*s],8,c=c,rough=.45); DT.box(a*.10*s,-.05*s,0,.10*s,.26*s,.07*s,c=c); DT.tube([(a*.20*s,0,1.38*s),(a*.29*s,-.05*s,1.15*s),(a*(.10 if pose else .27)*s,(-.24 if pose else -.02)*s,(1.22 if pose else .92)*s)],[.055*s,.045*s,.035*s],8,c=c,rough=.45)
    pop()
def deer(x,y,z,rz,s=1.,c='ffffff',met=0.,horn=True,r=.45):
    push(x,y,z,rz,s) ; k=dict(c=c,rough=.12 if met else r,metal=met)
    DT.tube([(-.55,0,.98),(-.35,0,1.04),(.1,0,1.02),(.42,0,1.06),(.58,0,1.20)],[.10,.20,.19,.20,.10],10,**k); DT.tube([(.50,0,1.12),(.66,0,1.42),(.74,0,1.66)],[.13,.08,.07],8,**k); DT.tube([(.70,0,1.68),(.84,0,1.70),(1.02,0,1.60)],[.085,.09,.035],8,**k)
    for a,b in((.42,.10),(.42,-.10),(-.42,.10),(-.42,-.10)): DT.tube([(a,b,.95),(a+(.03 if a>0 else -.07),b,.55),(a,b,.0)],[.075,.035,.028],6,**k)
    for q in(-1,1):
        DT.tube([(.72,q*.05,1.74),(.66,q*.16,1.80)],[.03,.01],5,**k)
        if horn: DT.tube([(.72,q*.03,1.76),(.64,q*.16,1.98),(.70,q*.30,2.22),(.66,q*.28,2.44)],[.022,.018,.014,.006],5,**k); DT.tube([(.64,q*.16,1.98),(.84,q*.22,2.14)],[.014,.005],5,**k); DT.tube([(.70,q*.30,2.22),(.88,q*.36,2.34)],[.012,.005],5,**k)
    pop(); r_=math.radians(rz); col(x,y,1.3*s,.4*s,z-.2,z+1.2*s,rz)
def heart(x,y,rz,s=1.5):
    t=np.linspace(0,2*np.pi,49); X=16*np.sin(t)**3; Y=13*np.cos(t)-5*np.cos(2*t)-2*np.cos(3*t)-np.cos(4*t); P=np.stack([X,Y],1)[:-1]/17*s*.62; out=Polygon(P); inn=affinity.translate(affinity.scale(out,.45,.45),.02,.18*s*.3); g=out.difference(inn)
    push(x,y,G(x,y)+s*.66,rz); 
    for m,(q,a) in enumerate(((g,0),)):
        for pg in (g.geoms if hasattr(g,'geoms') else [g]):
            import mapbox_earcut as E; rs=[np.array(pg.exterior.coords)[:-1]]+[np.array(i.coords)[:-1] for i in pg.interiors]; V=np.vstack(rs); I=E.triangulate_float64(V,np.cumsum([len(r) for r in rs]).astype('u4')).reshape(-1,3).astype(int); k=dict(c='e01f2d',rough=.22); DT.add(np.c_[V[:,0],np.full(len(V),-.22),V[:,1]],np.tile([0,-1.,0],(len(V),1)),None,I,**k); DT.add(np.c_[V[:,0],np.full(len(V),.22),V[:,1]],np.tile([0,1.,0],(len(V),1)),None,I,**k)
            for r in rs:
                for a_,b_ in zip(r,np.roll(r,-1,0)): DT.quad((a_[0],-.22,a_[1]),(a_[0],.22,a_[1]),(b_[0],.22,b_[1]),(b_[0],-.22,b_[1]),**k)
    pop(); col(x,y,s*1.1,.5,G(x,y)-.2,G(x,y)+s*1.2,rz)
def ribbon(x,y,rz):                                                 # 푸른 리본 띠
    s=np.linspace(0,1,90); P=np.stack([-4.2+8.6*s+.9*np.sin(s*13),.9*np.cos(s*9.5),.30+2.9*np.abs(np.sin(s*np.pi*2.05+.12))**.8*(1.12-.5*s)],1); push(x,y,G(x,y)-.1,rz)
    for k in range(5): DT.tube(P+np.array([0,(k-2)*.13,0])*1.,[.085]*90,6,c=['2b8fb0','3aa3c4','2b8fb0','49b3d2','2b8fb0'][k],rough=.3)
    pop(); [col(x+a*math.cos(math.radians(rz)),y+a*math.sin(math.radians(rz)),.7,.9,G(x,y)-.2,G(x,y)+1.2,rz) for a in(-4,0,4)]
def stack(x,y,prof,cs,sides=20):
    z=G(x,y); 
    for (r0,r1,z0,z1),c in zip(prof,cs): DT.lathe(x,y,z,[(1e-3,z0),(r0,z0),((r0+r1)/2+.02,(z0+z1)/2),(r1,z1),(1e-3,z1)],sides,c=c,rough=.25,metal=.35 if c in('c9a13b','a9afb3') else 0)
def totem(x,y,seed,h=5.):                                            # 구슬 기둥
    rg=np.random.default_rng(seed); z=1.25; DT.lathe(x,y,G(x,y),[(.55,0),(.13,1.25)],5,c='17191c',rough=.3); cs=['ffffff','1d2d5c','a9afb3','dfe3e6','2f4a86','f6f2e6']; i=0
    while z<h: r=.13+.16*rg.random(); t=.18+.22*rg.random(); q=rg.random(); prof=[(.05,0),(r,t*.5),(.05,t)] if q<.35 else [(r*.8,0),(r*.8,t)] if q<.6 else [(r*math.sin(a)+1e-3,t/2-t/2*math.cos(a)) for a in np.linspace(0,np.pi,7)]; DT.lathe(x,y,G(x,y)+z,prof,16,c=cs[(i*3+seed)%6],rough=.2,metal=.5 if cs[(i*3+seed)%6]=='a9afb3' else 0); z+=t; i+=1
    if seed%2: a=np.linspace(0,np.pi,14); DT.tube(np.stack([x+.62-.62*np.cos(a),0*a+y,G(x,y)+z+.62*np.sin(a)],1),.06,8,c='ffffff',rough=.25); DT.ball(x+1.24,y,G(x,y)+z-.12,.14,10,c='1d2d5c',rough=.2)
    col(x,y,.8,.8,G(x,y)-.2,G(x,y)+h)
def whitemush(x,y):                                                 # 주름진 흰 조형
    z=G(x,y); t=np.linspace(0,1,40); k=40; th=np.arange(k+1)*2*np.pi/k
    for (ox,oy,h,r0,r1,ln) in((0,0,2.7,.38,.85,.55),(1.9,.4,1.5,.30,.60,-.7)):
        V=[]; 
        for s in t: r=(r0*(1-.45*math.sin(s*2.6)) if s<.62 else r0*.62+(r1-r0*.62)*math.sin((s-.62)/.38*math.pi)**.8); rr=r*(1+.055*np.sin(th*17+s*9)); V.append(np.stack([x+ox+ln*max(0,s-.35)**1.5*2+rr*np.cos(th),y+oy+rr*np.sin(th),np.full(k+1,z+h*s*(1-.06*s))],1))
        DT.grid(np.array(V),c='f4f3ee',rough=.42)
    w=np.linspace(0,1,40); DT.tube(np.stack([x+.4+1.5*w,y+.2+0*w,z+1.1-.8*np.sin(w*np.pi)],1),.22*(1-.4*w),12,c='f4f3ee',rough=.42); col(x+.6,y+.2,2.6,.9,z-.2,z+2.4)
def purple(x,y):
    z=G(x,y); rg=np.random.default_rng(9)
    for i in range(11):
        a,b=x+rg.normal()*1.5,y+rg.normal()*1.2; h=.9+rg.random()*1.0; DT.tube([(a,b,z-.1),(a+.1,b,z+h*.6),(a+.05,b+.05,z+h)],.022,5,c='7f8a90',metal=.5,rough=.4); c=['9b7be8','b79af2','7f63d6'][i%3]
        for k in range(5): q=k*2*np.pi/5+i; p=np.array([a+.05,b+.05,z+h]); u=np.array([math.cos(q),math.sin(q),.35]); v=np.array([-math.sin(q),math.cos(q),0]); DT.quad(p,p+u*.22-v*.15,p+u*.42,p+u*.22+v*.15,c=c,rough=.4)
        DT.ball(a+.05,b+.05,z+h+.03,.06,8,c='ffe08a',flag=0)
def spire(x,y,h=7.5):                                               # 두 가닥이 꼬여 오르는 첨탑
    z=G(x,y); t=np.linspace(0,1,60); c=['e9edf0','6f8fb8']; 
    for k in(0,1):
        for j in range(7): a=t*np.pi*1.1+k*np.pi+j*.16; r=(1.9*(1-t)**1.7+.05); DT.tube(np.stack([x+r*np.cos(a),y+r*np.sin(a),z+h*t**.9],1),.035*(1.2-t)+.01,5,c=c[k],rough=.2,metal=.6,cap=False)
    col(x,y,2.2,2.2,z-.2,z+1.6)
def spheres(x,y): z=G(x,y); cs=['1b1c1e']*4+['b4643a']*4; P=[(0,0,2.95),(.62,.1,2.45),(-.55,.35,2.5),(.05,-.6,2.55),(-.62,-.1,1.55),(.55,.40,1.6),(.3,-.5,1.5),(0,0,.65)]; [DT.ball(x+a,y+b,z+c_,.62,20,c=c,rough=.16,metal=.75) for (a,b,c_),c in zip(P,cs)]; col(x,y,2.,2.,z-.2,z+3)
def poly_family(x,y):
    z=G(x,y); A.slab(Polygon([(x-1.0,y-1.0),(x+1.0,y-1.0),(x+1.0,y+1.0),(x-1.0,y+1.0)]),z,z+1.0,c='d8d9d6',layer=5,rough=.6); [statue_person(x+a,y+b,z+1.0+c_,s,'fbfbf8',pose=p) for a,b,c_,s,p in((-.25,0,0,1.0,1),(.32,.1,0,.9,0),(.05,-.3,.2,.6,1))]; col(x,y,2.1,2.1,z-.2,z+1.0)
def hug(x,y): z=G(x,y); [DT.lathe(x+ox,y+oy,z,[(r*(1+.06*math.sin(i*2.2)),i*.055) for i,r in enumerate(np.interp(np.linspace(0,1,56),[0,.03,.22,.42,.46,.62,.70,.80,.86,.93,1],[.10,.12,.10,.17,.42 if k else .20,.24,.26,.22,.10,.19,.01]))],18,c='ffffff',rough=.5) for k,(ox,oy) in enumerate(((-.16,0),(.17,.05)))]; DT.tube([(x-.35,y-.05,z+2.2),(x,y-.32,z+2.12),(x+.38,y-.08,z+2.25)],.09,8,c='ffffff',rough=.5); DT.tube([(x+.40,y+.12,z+2.05),(x,y+.36,z+2.0),(x-.38,y+.1,z+2.08)],.09,8,c='ffffff',rough=.5); col(x,y,1.,.8,z-.2,z+2.8)
def gourds(x,y):
    z=G(x,y); DT.lathe(x,y,z,[(.18,0),(.18,.8),(.5,.95),(.62,1.2),(.35,1.5),(.48,1.75),(.30,2.1),(.36,2.3),(.12,2.6),(1e-3,2.7)],22,c='c9a13b',rough=.18,metal=.9); 
    for j in range(9): DT.lathe(x+2.2,y+.6,z+.15+j*.32,[(.42+.16*math.sin(j*1.1),0),(.50+.16*math.sin(j*1.1),.16),(.42+.16*math.sin(j*1.1+.6),.31)],18,c='7d2334' if j%2 else 'fbfaf6',rough=.3)
    for j in range(6): DT.lathe(x-2.2,y+.9,z+j*.38,[(.40,0),(.52,.19),(.40,.38)],4,c='fbfaf6' if j%2 else '8c2b3c',rough=.3)
    [col(x+a,y+b,1.1,1.1,z-.2,z+2.6) for a,b in((0,0),(2.2,.6),(-2.2,.9))]
def crowdbench(x,y,rz): push(x,y,G(x,y),rz); a=np.linspace(.4,2.74,30); DT.tube(np.stack([3.4*np.cos(a),3.4*np.sin(a)-1.5,.42+0*a],1),.36,10,c='d8342c',rough=.35,squash=(1.,.75)); pop(); [col(x+3.4*math.cos(t+math.radians(rz)),y+3.4*math.sin(t+math.radians(rz))-1.5,1.0,.7,G(x,y)-.2,G(x,y)+.62,math.degrees(t)+90) for t in np.linspace(.5,2.6,7)]
# ---------- 놀이터 ----------
def slide(x,y,z,rz,h=1.8,c='ff7f50',ln=3.2):
    push(x,y,z,rz); t=np.linspace(0,1,12); X=ln*t; Z=h*(1-t)**1.25+.22; 
    for i in range(11): a,b=(X[i],Z[i]),(X[i+1],Z[i+1]); DT.quad((a[0],-.28,a[1]),(b[0],-.28,b[1]),(b[0],.28,b[1]),(a[0],.28,a[1]),c=c,rough=.25); [DT.quad(*[(a[0],s*.28,a[1]),(b[0],s*.28,b[1]),(b[0],s*.31,b[1]+.20),(a[0],s*.31,a[1]+.20)][::s],c=c,rough=.25) for s in(1,-1)]
    pop()
def tower_play(x,y,rz,cs,h=1.8,roof=True):
    with L(x,y,rz=rz) as l:
        for a in(-.75,.75):
            for b in(-.75,.75): DT.cyl(a,b,0,.06,h+2.0,8,c=cs[0],rough=.35); l.col(a,b,.14,.14,-.2,h+2)
        DT.box(0,0,h-.06,1.6,1.6,.10,c='d8a46c',layer=8); l.col(0,0,1.6,1.6,h-.1,h+.04)
        if roof: DT.lathe(0,0,h+1.95,[(1.35,0),(.06,.95),(1e-3,1.0)],4,c=cs[1],rough=.4)
        for a,b,w,d in((0,.78,1.5,.05),(0,-.78,1.5,.05)): DT.box(a,b,h+.1,w,d,.72,c=cs[2],rough=.4); l.col(a,b,w,.12,h,h+.9)
        for i in range(7): DT.box(-1.0-i*.24+.12 if 0 else -.95-(6-i)*.22,0,h*(i+1)/7-.06,.24,1.0,.06,c=cs[3],rough=.5); l.col(-.95-(6-i)*.22,0,.25,1.0,-.2,h*(i+1)/7)
    slide(*l.w(.75,0),l.z,rz,h,cs[4]); 
def swing(x,y,rz,c='3fa7d6'):
    push(x,y,G(x,y),rz)
    for s in(-1.6,1.6): DT.tube([(s,-.8,0),(s,0,2.4)],.05,7,c=c,rough=.35); DT.tube([(s,.8,0),(s,0,2.4)],.05,7,c=c,rough=.35)
    DT.tube([(-1.6,0,2.4),(1.6,0,2.4)],.055,8,c=c,rough=.35)
    for s in(-.75,.75): DT.box(s,0,.45,.5,.2,.05,c='2c3033'); [DT.cyl(s+q,0,.48,.01,1.92,4,c='9aa0a4',metal=.6) for q in(-.22,.22)]
    pop(); r=math.radians(rz); [col(x+s*math.cos(r),y+s*math.sin(r),.15,1.6,G(x,y)-.2,G(x,y)+2.4,rz) for s in(-1.6,1.6)]
def dome(x,y,r=1.7,c='f2b233'):
    z=G(x,y)
    for e in(0,.45,.9): DT.tube([(x+r*math.cos(e)*math.cos(a),y+r*math.cos(e)*math.sin(a),z+r*math.sin(e)*.9) for a in np.linspace(0,2*np.pi,15)[:-1]],.035,6,closed=True,c=c,rough=.35)
    for i in range(8): DT.tube([(x+r*math.cos(e)*math.cos(i*.785),y+r*math.cos(e)*math.sin(i*.785),z+r*math.sin(e)*.9) for e in np.linspace(0,1.57,8)],.035,6,c=['e8604c','3fa7d6'][i%2],rough=.35)
    col(x,y,2.4,2.4,z-.2,z+.8); col(x,y,1.6,1.6,z,z+1.45)
def spring(x,y,c): z=G(x,y); a=np.linspace(0,18,50); DT.tube(np.stack([x+.10*np.cos(a),y+.10*np.sin(a),z+a/18*.42],1),.015,5,c='8d9498',metal=.7,rough=.3); DT.ball(x,y,z+.62,.26,12,.75,c=c,rough=.35); DT.ball(x+.26,y,z+.84,.15,10,c=c,rough=.35); col(x,y,.5,.4,z-.2,z+.7)
def tramp(x,y,r=1.5): z=G(x,y); DT.lathe(x,y,z,[(r+.25,.0),(r+.25,.07),(r,.09)],28,c='2f86c9',rough=.6); DT.lathe(x,y,z+.06,[(r,.0),(1e-3,-.0)],28,c='1d2226',rough=.8); EX.setdefault('tramp',[]).append([round(x,2),round(float(z),2),round(-y,2),r])
def whale(x,y,rz,s=1.):
    push(x,y,G(x,y),rz,s); t=np.linspace(0,1,18); DT.tube(np.stack([-3.2+6.4*t,0*t,.95+.35*np.sin(t*np.pi)+1.0*np.clip(.18-t,0,1)*4],1),np.interp(t,[0,.12,.45,.8,1],[.12,.35,1.25,1.15,.45]),16,c='3f8fd0',rough=.35,squash=(1.,.92)); DT.ball(1.5,0,.72,1.12,16,.7,c='f3f6f7',rough=.4)
    for q in(-1,1): DT.ball(2.35,q*.92,1.25,.12,8,c='16181a',rough=.2); DT.tube([(.6,q*1.0,.7),(.1,q*1.9,.35)],[.28,.05],8,c='3f8fd0',squash=(1,.4)); DT.tube([(-3.1,0,2.0),(-3.7,q*.9,2.5)],[.25,.06],8,c='3f8fd0',squash=(1,.4))
    pop(); col(x,y,4.6*s,2.0*s,G(x,y)-.2,G(x,y)+1.9*s,rz)
def watertower(x,y): 
    z=G(x,y); 
    for i in range(6): a=i*np.pi/3; DT.cyl(x+2.4*math.cos(a),y+2.4*math.sin(a),z,.07,3.2,8,c='f7f7f5',rough=.3); col(x+2.4*math.cos(a),y+2.4*math.sin(a),.2,.2,z-.2,z+3)
    DT.tube([(x+2.4*math.cos(a),y+2.4*math.sin(a),z+3.2) for a in np.linspace(0,2*np.pi,25)[:-1]],.09,8,closed=True,c='39a9dc',rough=.3); DT.lathe(x,y,z+3.3,[(.2,0),(.7,.45),(.75,.6)],16,c='ffb347',rough=.3); DT.cyl(x,y,z,.12,3.3,10,c='f7f7f5'); col(x,y,.3,.3,z-.2,z+3)
    for i in range(6): a=i*np.pi/3+.5; fall([(x+2.4*math.cos(a),y+2.4*math.sin(a),z+3.15),(x+2.5*math.cos(a),y+2.5*math.sin(a),z+.02)],.25)
    for i in range(5): jet(x+3.8*math.cos(i*1.257),y+3.8*math.sin(i*1.257),z,1.1,.05)
def play():
    CS=[['3b9ec9','ff9a4d','ffd35c','6cc3b8','ff6f61'],['5a7fd0','ffd35c','ff9a4d','8fd3a6','39b6c8'],['e8604c','3fa7d6','ffe08a','6fb06a','ffb347'],['7a63c8','ff8fa3','c9e88f','4fb0c6','ffb347']]
    for i,(x,y,a,b,t,s) in enumerate(PLAY):
        c=CS[i%4]
        if s==4: whale(x+3,y-2,15); tower_play(x-10,y+2,0,c); swing(x+13,y+3,0); parasol(x-16,y-5); parasol(x+17,y-5,'ff9a4d'); tramp(x-3,y+7,1.5); spring(x+8,y+6,'ffd35c'); continue
        if s==5: watertower(x,y+1); parasol(x-6,y-7,'4fb0e0'); parasol(x+6,y-6,'ffd35c'); continue
        if a>=14: tower_play(x-6,y+1,0,c); tower_play(x+3,y-2,180 if i%2 else 90,CS[(i+1)%4],1.4); swing(x+9,y+3,15); dome(x-1,y+6 if b>9 else y+4.5,1.6); spring(x+6,y-4.5,c[1]); spring(x+8,y-4,c[4]); tramp(x-10,y-4,1.4)
        else: tower_play(x-3,y,0 if i%2 else 45,c,1.6); dome(x+4.5,y+2,1.4,c[1]); spring(x+3.5,y-3,c[4]); spring(x+5.5,y-2.4,c[2]); swing(x-1,y+b*.62,0) if b>7.5 else tramp(x-7,y-2.5,1.3)
        parasol(x+a+1.5,y+1,['ff9a4d','4fb0e0','ffd35c'][i%3]); 
def court(x0,y0,x1,y1,wall_='2a4d9b',cage=True,line=True):
    z=G((x0+x1)/2,(y0+y1)/2)
    if line:
        k=dict(c='ffffff',rough=.7); q=lambda a,b,c_,d:DT.quad((a,b,z+.012),(c_,b,z+.012),(c_,d,z+.012),(a,d,z+.012),**k); m=1.0
        for a,b,c_,d in((x0+m,y0+m,x1-m,y0+m+.08),(x0+m,y1-m-.08,x1-m,y1-m),(x0+m,y0+m,x0+m+.08,y1-m),(x1-m-.08,y0+m,x1-m,y1-m),((x0+x1)/2-.04,y0+m,(x0+x1)/2+.04,y1-m)): q(a,b,c_,d)
        cx,cy=(x0+x1)/2,(y0+y1)/2; th=np.linspace(0,2*np.pi,33); [DT.quad((cx+2.6*math.cos(a),cy+2.6*math.sin(a),z+.012),(cx+2.68*math.cos(a),cy+2.68*math.sin(a),z+.012),(cx+2.68*math.cos(b),cy+2.68*math.sin(b),z+.012),(cx+2.6*math.cos(b),cy+2.6*math.sin(b),z+.012),**k) for a,b in zip(th[:-1],th[1:])]
    if cage:
        P=[(x0,y0),(x1,y0),(x1,y1),(x0,y1)]
        for i,(a,b) in enumerate(zip(P,P[1:]+P[:1])):
            a,b=np.array(a,float),np.array(b,float); d=b-a; Ln=np.linalg.norm(d); d/=Ln; an=math.degrees(math.atan2(d[1],d[0])); n=round(Ln/4)
            for j in range(n+1): DT.cyl(*(a+d*Ln*j/n),z,.05,4.2,6,c='2d3235',metal=.4,rough=.4)
            for h in(1.1,2.6,4.2): DT.tube([(*a,z+h),(*b,z+h)],.03,5,c='2d3235',metal=.4,rough=.4)
            for j in range(int(Ln/.8)): DT.tube([(*(a+d*(j*.8)),z+1.1),(*(a+d*(j*.8)),z+4.2)],.008,3,c='4a5155',cap=False)
            gp=i==0; seg=[(0,Ln)] if not gp else [(0,Ln/2-1.2),(Ln/2+1.2,Ln)]
            for u,v in seg: m=a+d*(u+v)/2; DT.box(*m,z,v-u,.06,1.05,an,c=wall_,rough=.5); col(*m,v-u,.15,z-.2,z+4.2,an)
        for sx in(-1,1):                                                    # 골대: 너비 4m, 높이 2.1m, 그물
            gx,cy,gw,gh=(x0+x1)/2+sx*((x1-x0)/2-1.0),(y0+y1)/2,2.,2.1; bk=lambda t:gx+sx*(.35+.5*(1-t))
            for s in(-1,1): DT.cyl(gx,cy+s*gw,z,.055,gh,8,c='ffffff',rough=.35); DT.tube([(gx,cy+s*gw,z+gh),(bk(1),cy+s*gw,z+gh),(bk(0),cy+s*gw,z+.02)],.03,5,c='e8ecee'); col(gx,cy+s*gw,.12,.12,z-.2,z+gh)
            DT.tube([(gx,cy-gw,z+gh),(gx,cy+gw,z+gh)],.055,8,c='ffffff',rough=.35); col(gx,cy,.12,2*gw,z+gh-.06,z+gh+.06); n=dict(c='f4f6f7',cap=False)
            for k in range(1,20): y=cy-gw+2*gw*k/20; DT.tube([(gx,y,z+gh),(bk(1),y,z+gh),(bk(0),y,z+.02)],.006,3,**n)
            for k in range(11): t=k/10; DT.tube([(bk(t),cy-gw,z+gh*t+.01),(bk(t),cy+gw,z+gh*t+.01)],.006,3,**n); [DT.tube([(gx,cy+s*gw,z+gh*t+.01),(bk(t),cy+s*gw,z+gh*t+.01)],.006,3,**n) for s in(-1,1)]
            EX.setdefault('goal',[]).append([round(gx,2),round(float(z),2),round(-cy,2),sx,gw,gh])
def hoop(x,y,sx):                                                       # 농구 골대. sx: 판이 있는 쪽(동쪽 1, 서쪽 -1)
    z=G(x,y); DT.tube([(x+sx*1.2,y,z),(x+sx*1.2,y,z+2.9),(x+sx*.42,y,z+3.35)],.08,8,c='2f4a7c',metal=.3,rough=.4); DT.box(x+sx*.38,y,z+2.9,.05,1.8,1.05,c='fbfcfd',rough=.2); [DT.box(x+sx*.352,y+a,z+b,.01,w,h,c='e4572e',rough=.5) for a,b,w,h in((0,3.12,.6,.05),(0,3.55,.6,.05),(-.28,3.12,.05,.48),(.28,3.12,.05,.48))]
    a=np.linspace(0,2*np.pi,25)[:-1]; R=.25; DT.tube([(x+R*math.cos(t),y+R*math.sin(t),z+3.05) for t in a],.018,6,closed=True,c='e8562a',rough=.4); DT.box(x+sx*.30,y,z+3.02,.12,.12,.05,c='e8562a')
    for i in range(12):
        t=i*np.pi/6
        for q in(-1,1): DT.tube([(x+R*(1-.4*k/4)*math.cos(t+q*k*.13),y+R*(1-.4*k/4)*math.sin(t+q*k*.13),z+3.04-.11*k) for k in range(5)],.006,3,c='ffffff',cap=False)
    col(x+sx*1.2,y,.18,.18,z-.2,z+3.); col(x+sx*.38,y,.06,1.8,z+2.9,z+3.95); EX.setdefault('hoop',[]).append([round(x,2),round(float(z+3.05),2),round(-y,2),sx])
# ---------- 육교 ----------
RC='c7403a'
def prail(P,h=1.05,c=RC,w=.07,cl=True,posts=1.6):                      # 점열(x,y,z)을 따라가는 난간
    P=np.array(P,float); n=len(P)
    for z,r,cc in((h,.035,c),(h*.55,.015,'e9ecec'),(h*.28,.015,'e9ecec')): DT.tube(P+[0,0,z],r,6 if r>.02 else 4,c=cc,rough=.35,cap=False)
    s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P[:,:2],axis=0),axis=1))]
    for v in np.linspace(0,s[-1],max(2,round(s[-1]/posts)+1)): q=[np.interp(v,s,P[:,i]) for i in range(3)]; DT.cyl(*q,.028,h,6,c=c,rough=.35)
    if cl:
        for v in np.arange(0,s[-1]-.01,.8): u=min(v+.8,s[-1]); p,q=[np.array([np.interp(t,s,P[:,i]) for i in range(3)]) for t in(v,u)]; m=(p+q)/2; col(m[0],m[1],u-v+.04,.10,min(p[2],q[2])-.4,max(p[2],q[2])+h+.1,math.degrees(math.atan2(q[1]-p[1],q[0]-p[0])))
def deckseg(Q,W,skirt=lambda x,y,z:False,rails=(1,-1)):                # Q: (x,y,z,dx,dy) 를 잇는 데크
    e=lambda q,o,h:(q[0]-q[4]*o,q[1]+q[3]*o,q[2]+h)
    for i,(a,b) in enumerate(zip(Q[:-1],Q[1:])):
        L_=math.hypot(b[0]-a[0],b[1]-a[1]); A.quad(e(a,-W/2,0),e(b,-W/2,0),e(b,W/2,0),e(a,W/2,0),[[0,i*L_],[0,(i+1)*L_],[W,(i+1)*L_],[W,i*L_]],c='d9a477',layer=8,rough=.6); m=((a[0]+b[0])/2,(a[1]+b[1])/2); g=G(*m); lowz=min(a[2],b[2]); un=lowz-g<2.2; sk=skirt(*m,lowz-g)
        A.quad(e(a,W/2,-.45),e(b,W/2,-.45),e(b,-W/2,-.45),e(a,-W/2,-.45),c='9a3430')
        for s in(-1,1):
            q=[e(a,s*W/2,-.45),e(b,s*W/2,-.45),e(b,s*W/2,.12),e(a,s*W/2,.12)]; A.quad(*(q if s<0 else q[::-1]),c=RC,rough=.35)
            if sk: q=[(*e(a,s*(W/2-.06),0)[:2],G(a[0],a[1])-.5),(*e(b,s*(W/2-.06),0)[:2],G(b[0],b[1])-.5),e(b,s*(W/2-.06),-.4),e(a,s*(W/2-.06),-.4)]; A.quad(*(q if s<0 else q[::-1]),layer=5,c='c9c4b8',rough=.7)
        col(*m,L_+.12,W,lowz-(3 if un else .5),(a[2]+b[2])/2+.02,math.degrees(math.atan2(a[4],a[3])))
    for s in rails: prail([e(q,s*(W/2-.08),0) for q in Q])
def bridge():
    zt=max(G(134,-61),G(140,-59))+5.5; za=G(83,-68.8)-.02; dz=(zt-za)/3
    for i,((x0,y0),(x1,y1)) in enumerate(LEG):                          # 되돌이 경사로 세 줄
        n=36; sg=1 if x1>x0 else -1; Q=[(x0+(x1-x0)*t,y0,za+dz*(i+t),sg,0) for t in np.linspace(0,1,n+1)]; deckseg(Q,2.6,(lambda x,y,z:True) if i==0 else (lambda x,y,z:False))
        if i:
            for x in((90.5,98,105.5) if i==1 else (88,95.5,103,110.5)): z=np.interp(x,sorted((x0,x1)),(za+dz*i,za+dz*(i+1))[::sg]); g=G(x,y0)-.3; A.cyl(x,y0,g,.30,z-.45-g,14,c='e9e6de',layer=5); A.box(x,y0,z-.75,.7,2.3,.32,c='e9e6de'); col(x,y0,.6,.6,g,z-.5)
    for j,(x0,y0,x1,y1) in enumerate(LAND):
        z=za+dz*(j+1); xc,yc=(x0+x1)/2,(y0+y1)/2; A.slab(box(x0,y0,x1,y1),z-.45,z+.004,c=RC,rough=.35,tk=dict(c='d9a477',layer=8,rough=.6)); col(xc,yc,x1-x0,y1-y0,z-(3 if j==0 else .5),z+.02); xo=x1-.08 if j==0 else x0+.08; xi=x0 if j==0 else x1; prail([(xi,y0+.08,z),(xo,y0+.08,z),(xo,y1-.08,z),(xi,y1-.08,z)]); g=G(xc,yc)-.3; A.cyl(xc,yc,g,.42,z-.45-g,16,c='e9e6de',layer=5); col(xc,yc,.8,.8,g,z-.5)
    P=spl(BR,10); l=LineString(P); Ln=l.length; S=np.arange(0,Ln+.01,.8); S[-1]=Ln; s1=next(s for s in S if l.interpolate(s).x>146); z1=G(*BR[-1])-.02; Q=[]
    for s in S: a=l.interpolate(s); b=l.interpolate(min(s+.3,Ln)); c_=l.interpolate(max(s-.3,0)); d=np.array([b.x-c_.x,b.y-c_.y]); d/=np.linalg.norm(d); Q.append((a.x,a.y,float(np.interp(s,[0,s1-3,s1+4,Ln],[zt,zt,zt-.18,z1])),d[0],d[1]))
    deckseg(Q,BW,lambda x,y,z:x>151.6)
    q=Q[0]; A.box(113.3,-63,zt-.75,1.,3.9,.32,c='e9e6de')
    for x,y in((114.2,-63),(148.6,-53.6)): z=float(np.interp(x,[q[0] for q in Q],[q[2] for q in Q])); g=G(x,y)-.3; A.cyl(x,y,g,.45,z-.45-g,16,c='e9e6de',layer=5); A.box(x,y,z-.85,1.1,3.7,.42,0 if x<120 else 32,c='e9e6de'); col(x,y,.9,.9,g,z-.5)
def bridge2():                                                         # 2단지 체육관 옆에서 안쪽 도로를 넘어 공원으로 내려가는 붉은 보도교
    zu=G(*FB[0])-.02; g0=max(G(-150,62),G(-160,62)); zt=max(g0+4.85,zu+.3); X=np.linspace(FB[0][0],FB[-1][0],49); deckseg([(x,62.,float(np.interp(-x,[132.6,147.5,169.8],[zu,zt,zt])),-1,0) for x in X],3.2)
    (ax,ay),(bx,by)=FLEG[0]; (cx,cy),(dx_,dy_)=FLEG[1]; ze=G(dx_,dy_)-.02; n=44; T=np.linspace(0,1,n+1); zm=zt-(zt-ze)*(by-ay)/((by-ay)+(cy-dy_))
    deckseg([(ax,ay+3.4+(by-ay-3.4)*t,zt+(zm-zt)*t,0,1) for t in T],2.6); deckseg([(cx,cy+(dy_-cy)*t,zm+(ze-zm)*t,0,-1) for t in T],2.6,lambda x,y,z:z<2.4)
    for j,((x0,y0,x1,y1),z) in enumerate(zip(FLAND,(zt,zm))):
        xc,yc=(x0+x1)/2,(y0+y1)/2; A.slab(box(x0,y0,x1,y1),z-.45,z+.004,c=RC,rough=.35,tk=dict(c='d9a477',layer=8,rough=.6)); col(xc,yc,x1-x0,y1-y0,z-.5,z+.02); prail([(x1,y0+.08,z),(x0+.08,y0+.08,z),(x0+.08,y1-.08,z)] if j==0 else [(x0+.08,y0,z),(x0+.08,y1-.08,z),(x1-.08,y1-.08,z),(x1-.08,y0,z)]); g=G(xc,yc)-.3; A.cyl(xc,yc,g,.38,z-.45-g,16,c='e9e6de',layer=5); col(xc,yc,.76,.76,g,z-.5)
    for x,y,z,w in [(-166.3,62,zt,3.)]+[(ax,y,float(np.interp(y,[ay+3.4,by],[zt,zm])),2.3) for y in(74,85,95)]+[(cx,y,float(np.interp(y,[dy_,cy],[ze,zm])),2.3) for y in(95,)]: g=G(x,y)-.3; A.cyl(x,y,g,.28,z-.45-g,14,c='e9e6de',layer=5); col(x,y,.56,.56,g,z-.5)
# ---------- 4단지 옹벽, 계단, 경사로 ----------
WS=dict(layer=5,c='e3dccb',rough=.75)
def coping(x0,y0,x1,y1,z,w=.42):                                       # 옹벽 머릿돌
    L_=math.hypot(x1-x0,y1-y0); A.box((x0+x1)/2,(y0+y1)/2,z-.16,L_+.01,w,.18,math.degrees(math.atan2(y1-y0,x1-x0)),c='fbf7ee',layer=5,rough=.6)
def planter(x0,y0,x1,y1,zb,zt):                                        # 옹벽 한 토막: 돌벽 + 윗면 흙
    A.box((x0+x1)/2,(y0+y1)/2,zb,x1-x0,y1-y0,zt-zb,0,'xXyY',**WS); A.quad((x0,y0,zt-.08),(x1,y0,zt-.08),(x1,y1,zt-.08),(x0,y1,zt-.08),layer=1,c='ffffff',rough=.9); col((x0+x1)/2,(y0+y1)/2,x1-x0,y1-y0,zb,zt)
def walls():
    f=lambda x,y:float(gz(x,y)); wt=lambda x0,y:wtop(f,x0,y)
    for x0,a,b in wallruns():                                          # 명일로를 따라가는 긴 옹벽
        n=max(1,round((b-a)/4)); Y=np.linspace(a,b,n+1); R_=[]
        for y0,y1 in zip(Y[:-1],Y[1:]):
            m=(y0+y1)/2; zt=wt(x0,m); zb=f(x0-.3,m)-.5; planter(x0,y0,x0+2,y1,zb,zt); coping(x0+.17,y0,x0+.17,y1,zt+.02); coping(x0+1.9,y0,x0+1.9,y1,zt+.02,.24)
            if zt-zb>1.6: A.box(x0-.06,y0,zb,.16,.7,zt-zb-.12,0,'xyYZ',**{**WS,'c':'cfc7b4'}); A.box(x0-.03,m,zb,.10,y1-y0,.95,0,'xZ',**{**WS,'c':'bdb5a3'})
        ys=[y for y in Y if wt(x0,y)-f(x0-.3,y)>.9]
        for i,(y0,y1) in enumerate(zip(ys[:-1],ys[1:])):
            if y1-y0<4.6: under=x0>0 and abs((y0+y1)/2+52)<5; prail([(x0+.17,y0,wt(x0,y0)+.02),(x0+.17,y1,wt(x0,y1)+.02)],.62 if under else 1.0,'4a5054',cl=False,posts=2.); col(x0+.17,(y0+y1)/2,.12,y1-y0+.05,wt(x0,y0)-.2,wt(x0,y0)+1.15)
    x0,a,b=XBR; zt=min(f(x0+2.4,a),f(x0+2.4,b))+.10; zb=f(x0-.3,(a+b)/2)-.5; A.box(x0+1,(a+b)/2,zb,2,b-a,zt-zb,0,'xXyYZ',**WS); col(x0+1,(a+b)/2,2,b-a,zb,zt); coping(x0+.17,a,x0+.17,b,zt+.04)
    for y0,y1 in((a+.1,60.4),(63.6,b-.1)): prail([(x0+.17,y0,zt),(x0+.17,y1,zt)],1.05,'4a5054',cl=False); col(x0+.17,(y0+y1)/2,.12,y1-y0,zt-.2,zt+1.15)
    for x0,a,b,x1 in CHEEK:                                            # 계단·경사로 옆 화단 벽
        south=any(abs(b-s[1])<.1 for s in STR) or (a==124) ; yo=a-1. if south else b+1.; both=(a,b)==(122,126); yo=123.4 if both else yo; n=max(1,round((x1-x0)/4)); X=np.linspace(x0,x1,n+1); zb0=f(x0-.5,(a+b)/2)
        if both: yo=None
        for u,v in zip(X[:-1],X[1:]):
            m=(u+v)/2; zt=(f(max(x1+1,m),yo) if x1-x0<20 else f(max(x0+2.4,m),yo))+.42 if yo is not None else f(163.5,123)+.42; zb=min(f(m,a),f(m,b),zb0)-.6; planter(u,a,v,b,zb,zt)
            for y,s in((a,1),(b,-1)): coping(u,y+s*.17,v,y+s*.17,zt+.02,.36)
        zt_=lambda m:(f(max(x1+1,m),yo) if x1-x0<20 else f(max(x0+2.4,m),yo))+.44 if yo is not None else f(163.5,123)+.44
        for y,s in((a,1),(b,-1)):                                      # 낮은 쪽을 내려다보는 변에 난간
            inner=both or (y==b)==south
            if not inner: continue
            P=[(x,y+s*.17,zt_(x)) for x in X]; P=[p for p in P if p[2]-f(p[0],y-s*1.)>.75]
            if len(P)>1: prail(P,1.0,'4a5054',cl=False,posts=2.); col((P[0][0]+P[-1][0])/2,y+s*.17,abs(P[-1][0]-P[0][0]),.12,P[0][2]-1.2,max(p[2] for p in P)+1.15)
        if x0<153: P=[(x0+.17,a+.17,zt_(x0)),(x0+.17,b-.17,zt_(x0))]; prail(P,1.0,'4a5054',cl=False,posts=2.); col(x0+.17,(a+b)/2,.12,b-a,P[0][2]-.2,P[0][2]+1.15)
    for x0,a,b in STR:                                                 # 돌계단
        ym=(a+b)/2; z0,z1=G(x0,ym),G(x0+RUN,ym); n=round((z1-z0)/.15); h=(z1-z0)/n; r=RUN/n
        for i in range(n): x=x0+i*r; z=z0+h*(i+1); A.quad((x,b,z-h-.02),(x,a,z-h-.02),(x,a,z),(x,b,z),layer=5,c='c4bfb3',rough=.65); A.quad((x,a,z),(x+r+.01,a,z),(x+r+.01,b,z),(x,b,z),layer=5,c='e6e2d7',rough=.6); DT.box(x+.05,ym,z+.001,.06,b-a,.006,c='6f6b62',rough=.7); col(x+r/2,ym,r+.01,b-a,z0-1,z)
        for y in ([a+.12,b-.12]+([ym] if b-a>6 else [])):
            P=[(x0+.1,y,z0),(x0+.35,y,z0+h),(x0+RUN-.2,y,z1),(x0+RUN+.5,y,z1)]; prail(P,.95,'4a5054',cl=y==ym,posts=1.6)
    x0,a,b,x1=RMP
    for x in np.arange(x0+5,x1-20,7.5):                                # 경사로 벽의 낮은 등
        for y,s in((a,1),(b,-1)): z=G(x,(a+b)/2); DT.box(x,y+s*.03,z+.55,.55,.05,.16,c='fff0cf',flag=4)
# ---------- 35층 라운지 ----------
def lounge():
    import pickle as pk; cx,cy,b,top=pk.load(open(H+'/work/bld.pkl','rb'))['tops']['301']; P=np.array(T['301']['poly']); x0,y0=P.min(0); x1,y1=P.max(0); zf=top-3.2; h=3.9
    with L(cx,cy,zf,0) as l:
        w,d=x1-x0,y1-y0; X,Y=w/2,d/2; A.slab(box(-X,-Y,X,Y),-.3,.0,side=False,c='d9d2c4',layer=5,rough=.35,flag=7); l.col(0,0,w,d,-4,.0); hole=Point(0,-Y*.35).buffer(3.4,quad_segs=8); rf=box(-X-.4,-Y-.4,X+.4,Y+.4).difference(hole); A.slab(rf,h,h+.4,c='f2f1ec',rough=.6,bot=False); A.slab(box(-X,-Y,X,Y).difference(hole),h-.02,h,top=False,side=False,c='efe0c6',flag=7); A.slab(rf.buffer(-.3),h+.41,h+.43,bot=False,side=False,layer=F_(22),rough=.8)
        for (a,b_) in(((-X,-Y),(X,-Y)),((X,-Y),(X,Y)),((X,Y),(-X,Y)),((-X,Y),(-X,-Y))):
            a,b_=np.array(a),np.array(b_); q=b_-a; Ln=np.linalg.norm(q); q/=Ln; an=math.degrees(math.atan2(q[1],q[0])); n=round(Ln/2.4); m=(a+b_)/2; A.box(*m,0,Ln,.16,.28,an,c='3c4245',rough=.4,metal=.3); A.box(*m,h-.35,Ln,.16,.35,an,c='3c4245',rough=.4,metal=.3); A.box(*m,h+.4,Ln+.5,.3,1.1,an,c='f2f1ec'); A.box(*m,1.0,Ln,.08,.06,an,c='3c4245',metal=.3,rough=.4); GL.quad((*a,.28),(*b_,.28),(*b_,h-.35),(*a,h-.35),c='cfe8ea',rough=.03,flag=1); l.col(*m,Ln,.3,-.5,h,an)
            for i in range(n+1): p=a+q*Ln*i/n; A.box(*p,0,.10,.18,h,an,c='3c4245',rough=.4,metal=.3)
            for i in range(4): p=a+q*Ln*(i+.5)/4+np.array([-q[1],q[0]])*.45; A.box(*p,0,.55,.10,h-.05,an,c='e9dfca',rough=.9,flag=7) if i%2 else None
        # 가운데 돌 정원과 천창
        c0=(0,-Y*.35); DT.lathe(*c0,0,[(3.4,0),(3.4,.42),(3.0,.46),(3.0,.10)],40,c='c79a63',layer=8,rough=.45,flag=7); DT.lathe(*c0,.09,[(3.0,0),(1e-3,.02)],30,c='33363a',rough=.9,flag=7); GL.slab(hole,h+.2,h+.24,side=False,c='d8eef2',rough=.05,flag=1); [DT.box(c0[0]+(i-1.5)*1.7,c0[1],h+.05,.12,6.8,.16,c='4a5054',metal=.3) for i in range(4)]
        for i,(a,b_,s,t) in enumerate(((-.8,.2,1.1,1.5),(.9,-.5,.8,.9),(.3,1.1,.7,.7),(-.2,-1.3,.5,.45))): rock(c0[0]+a,c0[1]+b_,.05,s,s*.8,t,90+i,20,c='8a8a8c',cl=False)
        for k in range(12): a=k*np.pi/6; l.col(c0[0]+3.2*math.cos(a),c0[1]+3.2*math.sin(a),.5,1.8,-.2,.45,math.degrees(a))
        l.col(*c0,3.0,3.0,-.2,1.2)
        # 바와 승강기
        A.box(0,Y*.62,0,8.5,3.4,h-.02,c='cdbda3',layer=5,rough=.5,flag=7); l.col(0,Y*.62,8.5,3.4,-.2,h); [DT.box(s*1.5,Y*.62-1.72,0,1.3,.06,2.3,c='b9b2a4',rough=.25,metal=.7,flag=7) for s in(-1,1)]; [DT.box(s*1.5,Y*.62-1.76,0,.02,.03,2.3,c='6d675c',flag=7) for s in(-1,1)]; sign('horizon',0,Y*.62-1.7,2.72,.42,0,'5b4a38',.05); DT.box(3.4,Y*.62-1.74,.9,.8,.05,1.1,c='2d3133',flag=7); sign('35',3.4,Y*.62-1.78,1.6,.10,0,'ffffff',.02)
        DT.box(-X+4.2,Y*.45,0,1.0,6.4,1.05,c='c79a63',layer=8,rough=.4,flag=7); DT.box(-X+4.2,Y*.45,1.05,1.2,6.6,.07,c='f4efe6',rough=.25,flag=7); l.col(-X+4.2,Y*.45,1.1,6.5,-.2,1.12); [globe(-X+4.2,Y*.45-2.4+i*1.2,2.2,.13,1.4) for i in range(5)]; [(DT.cyl(-X+5.4,Y*.45-2.4+i*1.2,0,.03,.72,6,c='3c4245',flag=7),DT.cyl(-X+5.4,Y*.45-2.4+i*1.2,.72,.20,.07,14,c='e9ddc6',flag=7)) for i in range(5)]
        for sx,sy,rz in((X-3.6,-Y+3.4,-45),(-X+3.6,-Y+3.4,45),(X-3.4,Y-4.6,-135)):
            a=np.linspace(-.9,.9,18)+math.pi/2; r=math.radians(rz); R=lambda p,q:(sx+p*math.cos(r)-q*math.sin(r),sy+p*math.sin(r)+q*math.cos(r)); DT.tube([(*R(2.0*math.cos(t),1.7-2.0*math.sin(t)-0),.28) for t in a],.40,10,c='efe6d6',rough=.9,squash=(1.,.62),flag=7); DT.tube([(*R(2.35*math.cos(t),1.7-2.35*math.sin(t)),.62) for t in a],.20,10,c='efe6d6',rough=.9,squash=(1.,1.25),flag=7); DT.cyl(*R(0,1.6),.30,.62,.05,22,c='2d3336',rough=.15,flag=7); DT.cyl(*R(0,1.6),0,.05,.30,8,c='2d3336',flag=7); q=R(.9,3.0); DT.box(*q,.25,.75,.75,.20,rz+20,c='c8483f',rough=.8,flag=7); DT.box(*R(1.05,3.35),.35,.75,.16,.55,rz+20,c='c8483f',rough=.8,flag=7); [DT.box(*R(-.7+k*.7,.05),.52,.42,.14,.34,rz,c=['b0383a','f3ead8','8d3a3c'][k],rough=.9,flag=7) for k in range(3)]; l.col(*R(0,-.2),3.2,.9,-.2,.5,rz); l.col(*R(0,1.6),1.1,1.1,-.2,.35); l.col(*q,.8,.8,-.2,.5,rz)
        EX['lounge']=dict(x=round(cx,2),z=round(-(cy+Y*.62-3.0),2),y=round(zf+.02,2),b=[round(float(v),1) for v in(x0,-y1,x1,-y0)],h=h)
    # 1층 승강기 표지
    dx,dy=x1-x0,0; EX['lounge']['door']=[round(float(cx),2),round(float(-(y1+3.2)),2)]; sign('ev',cx,y1+2.62,b+2.86,.24,180,'2d6fb0',.03)
def main():
    # 출발점 티하우스와 당산나무 마당
    tea(-5.2,8.9,0,19.,7.6,-4.8,door=((-1.2,-1),(4.6,-1)),stairx=3.6,sidey=1); 
    with L(1.4,-.6) as l: DT.lathe(0,0,0,[(2.7,0),(2.7,.42),(2.2,.46),(2.2,.2)],40,c='d6cfc0',layer=5,rough=.6); [l.col(2.45*math.cos(a),2.45*math.sin(a),.6,1.35,-.3,.45,math.degrees(a)) for a in np.arange(12)*np.pi/6]; l.col(0,0,1.5,1.5,-.3,5)
    plaque('dang',4.6,-3.0,20); pergola(-12.2,18.6,0,3.5,3.5,2.6,W_,9); col(-12.2,18.6,.01,.01,0,0); bench(-12.2,19.4,0); [parasol(a,b,c) for a,b,c in((9.5,8.5,'ffffff'),(12.8,3.0,'fff3da'),(-19,2.0,'ffffff'))]; bench(6.5,-6.8,200); bench(-4,-7.2,185)
    crag(-22,-24.5,13,4.5,3.8,3,17); crag(-28.2,-17,4,8,2.6,8,8); rocks_round(WATERS[0][1],5); z=G(-17,-15); fall([(-20.5,-23.4,z+2.6),(-20.2,-22.6,z+2.3),(-19.9,-22.2,z+1.2),(-19.6,-21.7,z+1.0),(-19.4,-21.3,z-.1)],1.3); [jet(a,b,z-.12,.9,.05) for a,b in((-14,-12),(-11,-16),(-20,-12))]
    # 휴휴원: 타원형 흰 건물과 폭포 못
    tea(62,280,8,14.5,8.6,-1.8,door=((1.5,-1),),stairx=1.2,sidey=1,r=4.2); hw=[g for n,g,*_ in WATERS if n=='huhu'][0]; crag(88,292.5,16,4,4.4,21,18); rocks_round(hw,22); z=G(85,283); [fall([(x_,291.4,z+h_),(x_,290.4,z+h_-.3),(x_-.1,289.6,z-.1)],w_) for x_,h_,w_ in((83,2.6,1.0),(87.5,3.2,1.4),(91.5,2.2,.8))]; plaque('hu',56,271.5,0)
    # 네이처가든 정자와 못
    with L(0,206,rz=0) as l: up=rrect(-6,-3.2,6,3.2,2.6); A.slab(up,2.75,2.95,c=W_,rough=.4); A.slab(up.buffer(-.5),2.73,2.75,top=False,side=False,c='d9b487',layer=8); [(DT.cyl(a,b,0,.08,2.75,10,c=W_),l.col(a,b,.2,.2,-.2,2.7)) for a in(-4.4,0,4.4) for b in(-2.1,2.1)]
    [bench(a,206.6,0) for a in(-3,3)]; nw=[g for n,g,*_ in WATERS if n=='nature'][0]; rocks_round(nw,31,1.4,(.3,.7)); plaque('nat',-10,200.6,30); ribbon(4,186,12); A.box(-9.5,206,G(-9.5,206)-.05,5,2.2,.10,c='d9a477',layer=8)
    # 투영의 정원
    b=[g for n,g,*_ in WATERS if n=='basin'][0]; z=G(-33,-104); 
    for i in range(6): e=affinity.scale(ell(-31.5,-104,5.8-i*.75,3.6-i*.5),1,1); DT.slab(e.difference(affinity.translate(ell(-31.5,-104,5.8-i*.75-.35,3.6-i*.5-.3),.12*i,0)).intersection(b.buffer(-.3)),z-.15,z+.05+.05*i,c='26282b',rough=.12)
    GL.box(-33,-104,z+.05,2.2,.08,1.15,0,'xXyYZ',c='d8eef2',rough=.05,flag=1); rock(-33,-104,z+1.1,1.5,1.25,2.2,55,30,c='d8c2a8'); rock(-29.4,-103,z+.35,.55,.5,.75,56,18,c='d8c2a8'); pergola(-47,-104,90,7.5,5.2,2.9,'34383b',18,sofa=True); plaque('mir',-43.4,-97.6,0)
    # 둔촌진경원
    jw=[g for n,g,*_ in WATERS if n=='jin'][0]; crag(-43,-273.5,24,4.5,5.2,41,24); crag(-57.5,-284,4.5,13,3.4,42,10); rocks_round(jw,43); z=G(-41,-285); [fall([(x_,-275.4,z+h_),(x_+.1,-276.4,z+h_-.4),(x_+.1,-277.2,z+h_*.45),(x_+.2,-277.9,z+h_*.35),(x_+.2,-278.6,z-.1)],w_) for x_,h_,w_ in((-41,4.4,1.9),(-47.5,3.0,1.0))]; [jet(a,b_,z-.1,1.7,.08) for a,b_ in((-50,-284),(-46,-286),(-36,-285),(-32.5,-285.5))]; pergola(-28,-292,0,8,5,2.9,W_,16,sofa=True); plaque('jin',-24,-287,-30)
    # 예원: 빨간 곡선 벤치와 거울 벽
    crowdbench(2,-189,0); A.box(2,-196.8,G(2,-196),9,.12,2.4,4,c='eef2f3',rough=.03,metal=1.); col(2,-196.8,9,.3,G(2,-196)-.2,G(2,-196)+2.4,4); plaque('ye',8.5,-186,10)
    # 거울 못과 사슴, 물 떨어지는 티하우스
    z=G(252,-71.5); deer(249,-71.5,z-.03,150,1.35,'e9edef',1.); deer(254,-76.5,z-.03,60,1.1,'e9edef',1.,False); t=tea(253,-56.,0,11.,6.6,-1.,door=((3.2,1),),stairx=.4,sidey=1,bar=-1); fall([(249.2,-60.55,z+3.55),(249.2,-60.75,z+3.3),(249.2,-60.9,z+.0)],2.6); fall([(251.7,-60.55,z+3.55),(251.7,-60.75,z+3.3),(251.7,-60.9,z+.0)],2.6); plaque('str',240,-53,0)
    # 4단지 중앙 광장: 흰 티하우스, 돌산 못, 버섯 조형, 하트
    tea(221,109,0,11.5,6.6,0,door=((-3.0,-1),),stairx=1.0,sidey=1,bar=1); pw=[g for n,g,*_ in WATERS if n=='pond3'][0]; crag(240.5,107.5,6,5,4.6,61,12); rocks_round(pw,62); z=G(236,98); fall([(238.6,105.4,z+2.9),(238.0,104.4,z+2.5),(237.6,103.6,z+.9),(237.2,102.6,z-.1)],1.1); deer(232,94.5,z-.02,200,1.0,'dfe4e6',1.); whitemush(209,96); heart(206,117.6,0,1.9); bench(202.4,117.7,180); bench(209.6,117.7,180); plaque('for',214,97.5,0)
    for i,(a,b_) in enumerate(((157,108),(160.5,104),(163,109.5),(166.5,105.5),(159.5,111.5))): totem(a,b_,i+3,4.2+.5*(i%3))
    # 그 밖의 작품과 정원
    hug(-34,428); plaque('man',-30.5,424.5,20); spheres(205,60); poly_family(-124,147); purple(254,-108); spire(-290,-276); gourds(388,262)
    z=G(200,268); deer(198,268,z,30,1.25,'ffffff'); deer(201.5,266.4,z,60,.75,'ffffff',horn=False); rock(207,271,z-.2,1.9,1.2,1.1,71,20,c='e9dcc4'); plaque('mem',194,262,0)
    for i in range(3): x=88+i*3.4; DT.tube([(x,-400,G(x,-400)-.1),(x+.5,-400,G(x,-400)+1.8),(x-.3,-400,G(x,-400)+3.4)],[.10,.5,.04],12,c=['c8483f','2d3336','e9edef'][i],rough=.2,metal=.4,squash=(1.,.25)); col(x,-400,.6,.6,G(x,-400)-.2,G(x,-400)+3)
    # 모자이크가든: 벽돌 화단
    for i,(a,b_,w_,d_) in enumerate(((-108,259,5,2),(-99,261,4,3),(-90,258,6,2),(-104,253,4,2),(-93,252.8,5,2.2))): z=G(a,b_); A.box(a,b_,z-.2,w_,d_,.75,layer=3 if i%2 else 2,c='f3d9a0' if i%2 else 'ffffff',rough=.7); col(a,b_,w_,d_,z-.3,z+.55); [DT.ball(a-w_/2+.5+k*(w_-1)/3,b_,z+.75,.42,10,.8,c=['e58aa9','f3c94e','8fc862','b79af2'][(i+k)%4],rough=.9) for k in range(4)]
    plaque('mos',-98.5,251.6,0)
    # 거울 원형 지붕들, 네 잎 모양 테두리
    for a,b_ in((173.5,107),(308,-130)):
        z=G(a,b_); DT.lathe(a,b_,z+2.7,[(3.5,0),(3.5,.2),(2.4,.2),(2.4,0),(3.5,0)],36,c=W_,rough=.4); [(DT.cyl(a+2.95*math.cos(k*1.571+.4),b_+2.95*math.sin(k*1.571+.4),z,.07,2.7,8,c=W_),col(a+2.95*math.cos(k*1.571+.4),b_+2.95*math.sin(k*1.571+.4),.2,.2,z-.2,z+2.7)) for k in range(4)]; bench(a,b_+.8,0)
    z=G(81,69); q=unary_union([ell(81+a,69+b_,4.0) for a,b_ in((-3.4,0),(3.4,0),(0,3.0),(0,-3.0))]); A.slab(q.difference(q.buffer(-.9)),z+2.8,z+3.02,c=W_,rough=.4); [(DT.cyl(81+a,69+b_,z,.08,2.8,8,c=W_),col(81+a,69+b_,.2,.2,z-.2,z+2.8)) for a in(-5.4,5.4) for b_ in(-2.,2.)]; [jet(81+1.6*math.cos(k*1.05),69+1.6*math.sin(k*1.05),z-.05,1.1,.05) for k in range(6)]
    # 3단지 축 길: 짙은 쉼터와 향나무
    a_,b_=np.array([-300.,-270.]),np.array([-158.,-140.]); d=(b_-a_)/np.linalg.norm(b_-a_); n=np.array([-d[1],d[0]]); an=math.degrees(math.atan2(d[1],d[0]))
    for s,sg in((150,1),(168,-1),(60,1),(78,-1)): p=a_+d*s+n*sg*8.; pergola(*p,an,7,3.4,2.8,'4a3a32',15,sofa=False); bench(*(p+n*sg*.6),an+(0 if sg>0 else 180))
    [rock(-170+i*1.1,-156+(i%2)*.8,G(-170,-156)-.25,.9,.7,.75,81+i,16) for i in range(5)]
    play(); court(-131,28,-98,62); court(296,302,319,320,cage=False); court(-101,-305,-79,-291,cage=False); court(203,410,232,440,cage=False); hoop(205.6,425,-1)
    bridge(); bridge2(); walls(); lounge()
    z=G(-108,-94.5); [jet(-108+3.*math.cos(k*.785),-94.5+2.*math.sin(k*.785),z-.05,1.5 if k%2 else 1.0,.06) for k in range(8)]; jet(-108,-94.5,z-.05,2.4,.09); [jet(x,-50.4,G(x,-50.4)-.05,.8,.045) for x in np.arange(190,226,5.)]
    rocks_round([g for n,g,*_ in WATERS if n=='pond5'][0],77,1.5,(.3,.7)); st_=[g for n,g,*_ in WATERS if n=='stream'][0]; rocks_round(max(st_.geoms,key=lambda g:g.area) if hasattr(st_,'geoms') else st_,78,1.7,(.22,.62))
    # 자전거 보관소(흰 둥근 덮개)
    for x,y,rz in((-160.6,-284.6,40),(-155,-279,40),(-43.7,-115.2,0),(-37,-115.2,0),(22.4,300,90),(-61,240,90),(231,60,90)):
        push(x,y,G(x,y),rz); a=np.linspace(0,1.9,10); V=np.array([[(u,-1.1+1.5*math.cos(t+.1),1.0+1.15*math.sin(t+.1)) for t in a] for u in(-2.6,2.6)]); DT.grid(V,c='f7f8f7',rough=.35); [DT.cyl(u,.35,0,.05,1.3,6,c=W_) for u in(-2.5,2.5)]
        for i in range(5): u=-2+i; [DT.tube([(u,v+.30*math.cos(t),.32+.30*math.sin(t)) for t in np.linspace(0,2*np.pi,13)[:-1]],.018,4,closed=True,c='22262a') for v in(-.95,.0)]; DT.tube([(u,-.95,.32),(u,-.55,.72),(u,-.1,.70),(u,.0,.32)],.02,5,c=['e8604c','3fa7d6','6cc3b8','ffd35c','7a63c8'][i],rough=.3); DT.box(u,-.62,.80,.12,.24,.05,c='2c3033')
        pop(); r=math.radians(rz); col(x,y,5.4,1.9,G(x,y)-.2,G(x,y)+1.0,rz)
    tr=np.load(H+'/work/veg.npz')['a'] if os.path.exists(H+'/work/veg.npz') else np.zeros((0,7)); im=cv2.imread(H+'/work/surf.png',0)
    for k,x,y,rz in furn():
        s=im[int((y-GY0)*2),int((x-GX0)*2)]
        if s not in(LAWN,BED,COVER,FOREST): continue
        (lamp if k=='lamp' else bench)(*((x,y,rz)))
    # 물 표면
    for n,g,d_,k in WATERS:
        for p in (g.geoms if hasattr(g,'geoms') else [g]):
            import triangle as TR; c_=np.array(p.simplify(.05).exterior.coords)[:-1]; o=TR.triangulate(dict(vertices=c_,segments=[[i,(i+1)%len(c_)] for i in range(len(c_))]),'pq20a3'); V=o['vertices']; z=np.array(gz(V[:,0],V[:,1]))+(.02 if k!='black' else .112); z=z if n in('stream','creek2') else np.full(len(z),z.mean()); dd=np.array([p.exterior.distance(Point(v)) for v in V]); EX['water'].append(dict(v=[[round(float(a),2),round(float(zz),3),round(float(-b),2),round(float(min(1,q/1.2))*d_,2)] for (a,b),zz,q in zip(V,z,dd)],f=o['triangles'].tolist(),k=k,flow=int(n in('stream','creek2'))))
if __name__=='__main__':
    import time; t0=time.time(); main(); pickle.dump(dict(A=A.get(),DT=DT.get(),GL=GL.get(),SN=SN.get(),col=list(COL),ex=EX),open(H+'/work/prop.pkl','wb')); print([len(m.get()[5]) for m in ALLM],len(COL),{k:len(v) for k,v in EX.items()},round(time.time()-t0,1))

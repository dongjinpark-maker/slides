# 건물: 85개 동, 낮은 건물, 문주·지하주차장 입구 → work/bld.pkl
from terr import *; from geo3 import *; import pickle, shapely
SG=json.load(open(H+'/work/sign.json')); h_=np.load(H+'/work/h.npy'); gz=sampler(h_)
F_=lambda i:16+i
TS={**{i:(2.,2.) for i in range(16)},4:(4.,4.),5:(2.4,2.4),7:(2.4,2.4),14:(2.4,2.4),**{F_(i):(15.,11.6) for i in range(5)},**{F_(i):(10.,11.6) for i in range(5,12)},**{F_(i):(12.,11.6) for i in range(12,16)},F_(16):(15.,5.8),F_(17):(8.,11.6),F_(18):(12.,3.6),F_(19):(12.,4.2),F_(20):(4.,4.),F_(21):(4.,4.),F_(22):(12.,12.),F_(23):(12.,8.7)}
A,DT,GL,SN=M(),M(),M(),M(); PL=M(); PAO=[]; COL=[]; ALLM=(A,DT,GL,SN)                   # 큰 모양, 잔모양, 유리, 글자
def col(x,y,w,d,z0,z1,rz=0): COL.append([round(float(v),2) for v in(x,y,w,d,rz,z0,z1)])
def push(*a,**k): [m.push(*a,**k) for m in ALLM]
def pop(): [m.pop() for m in ALLM]
def sign(k,x,y,z,h,rz=0,c='ffffff',o=.03,tilt=0,flag=0):                  # 벽에 붙는 글자. 바깥 방향이 로컬 -y 를 rz 만큼 돌린 쪽
    u0,v0,u1,v1,a=SG[k]; w=h*a; r=math.radians(rz); X=np.array([math.cos(r),math.sin(r),0]); Nn=np.array([math.sin(r),-math.cos(r),0]); p=np.array([x,y,z])+Nn*o; SN.quad(p-X*w/2,p+X*w/2,p+X*w/2+[0,0,h],p-X*w/2+[0,0,h],[[u0,v1],[u1,v1],[u1,v0],[u0,v0]],c=c,layer=0,rough=.5,flag=flag); return w
def wall(a,b,z0,z1,ly,tw,vz0,seg=4,m=None,half=True,flip=False,c='ffffff',th=None):   # a→b(반시계) 벽을 칸·층 묶음으로
    m=m or A; a,b=np.array(a),np.array(b); L=np.linalg.norm(b-a); n=max(1,round(L/tw*2)/2 if half else round(L/tw)); W=n*TS[ly][0]; k=max(1,math.ceil(n)); st=(seg*2.9) if seg else z1-z0; zs=[z0]; z=vz0+math.floor((z0-vz0)/st+1e-6)*st+st
    while z<z1-.5: zs.append(z); z+=st
    zs.append(z1)
    for i in range(k):
        s0,s1=min(i/n,1),min((i+1)/n,1); p,q=a+(b-a)*s0,a+(b-a)*s1; u0,u1=s0*W,s1*W
        for za,zb in zip(zs[:-1],zs[1:]): m.quad((*p,za),(*q,za),(*q,zb),(*p,zb),[[u0,za-vz0],[u1,za-vz0],[u1,zb-vz0],[u0,zb-vz0]],layer=ly,rough=.7,c=c)
def rects(P):                                                          # 직각 다각형 → 네모들
    g=Polygon(P); xs=sorted(set(np.round(np.array(P)[:,0],2))); O=[]
    for x0,x1 in zip(xs[:-1],xs[1:]):
        if x1-x0<.05: continue
        q=g.intersection(box(x0+.01,-9999,x1-.01,9999)); 
        for p in (q.geoms if hasattr(q,'geoms') else [q]):
            if p.area>.1: b=p.bounds; O.append((x0,b[1],x1,b[3]))
    return O
ZL=dict(LightGray=5,MediumGray=6,DarkGray=7,BlueGreen=8,Blue=9,Red=10,Purple=11); ZH=dict(LightGray='c9cdce',MediumGray='a3abb2',DarkGray='767f88',BlueGreen='4f8792',Blue='6a71a0',Red='9c5a52',Purple='94699a')
def portal(k,x,y,z,rz):                                                # 동 출입구: 밝은 석재 문틀, 따뜻한 안쪽 빛. 바깥이 로컬 +y
    push(x,y,z,rz); st=dict(c='e9e4d8',layer=5,rough=.55)
    DT.box(-3.0,1.3,-.4,.8,2.6,4.2,**st); DT.box(3.0,1.3,-.4,.8,2.6,4.2,**st); DT.box(0,1.3,3.8,6.8,2.6,1.0,**st); DT.box(0,1.3,3.74,5.2,2.5,.06,c='8a6848',rough=.45)
    DT.quad((2.6,.05,0),(-2.6,.05,0),(-2.6,.05,3.8),(2.6,.05,3.8),c='c79a68',layer=8,rough=.5); DT.quad((1.05,.10,0),(-1.05,.10,0),(-1.05,.10,2.6),(1.05,.10,2.6),c='ffe9c4',rough=.6,flag=7); [DT.box(s_*1.85,.09,.0,.06,.05,3.7,c='8a6240',rough=.5) for s_ in(-1.25,-1.,-.75,.75,1.,1.25)]; DT.box(1.95,.16,1.15,.34,.10,.55,c='2f3436',rough=.3,metal=.4); DT.box(-1.95,.16,1.0,.62,.12,.8,c='d8d9d6',rough=.35,metal=.5); DT.box(-2.52,1.3,0,.08,2.4,3.74,c='b48a5e',rough=.4); DT.box(2.52,1.3,0,.08,2.4,3.74,c='b48a5e',rough=.4)
    for s in(-1,1): GL.quad((s*.02+(.98 if s>0 else 0),.35,.02),(s*.02-(0 if s>0 else .98),.35,.02),(s*.02-(0 if s>0 else .98),.35,2.6),(s*.02+(.98 if s>0 else 0),.35,2.6),c='bfe0df',rough=.06,flag=1)
    DT.box(0,.35,2.6,2.3,.10,.10,c='3c4043',rough=.4,metal=.6); DT.box(-1.08,.35,0,.08,.10,2.6,c='3c4043',rough=.4,metal=.6); DT.box(1.08,.35,0,.08,.10,2.6,c='3c4043',rough=.4,metal=.6); DT.box(0,.9,3.70,3.2,.10,.05,c='fff0d0',flag=4)
    sign(k,0,2.6,4.02,.52,180,'4a4136',.02); DT.box(0,2.2,-.3,5.2,1.7,.36,c='dcdad2',layer=5,rough=.6)
    for s in(-1,1): DT.box(s*4.6,1.5,-.3,1.8,1.5,.75,c='cfcabd',layer=5,rough=.6)
    pop(); r=math.radians(rz); R=lambda a,b:(x+a*math.cos(r)-b*math.sin(r),y+a*math.sin(r)+b*math.cos(r))
    for a,b,w,d,t in((-3,1.3,.8,2.6,4.6),(3,1.3,.8,2.6,4.6),(-4.6,1.5,1.8,1.5,.45),(4.6,1.5,1.8,1.5,.45)): col(*R(a,b),w,d,z-1,z+t,rz)
TOPS={}
H1,H2=3.5,6.4                                                          # 필로티 안 높이: 1층만, 2층까지
def split(a,c,nr,g):                                                    # 변 a→c 가운데 g 에 닿는 구간들 (0..L)
    L=np.linalg.norm(c-a); o=a-nr*.3; r=LineString([o,c-nr*.3]).intersection(g); O=[]
    for q in (r.geoms if hasattr(r,'geoms') else [r]):
        if q.geom_type=='LineString' and q.length>1.: v=(np.array(q.coords)-o)@((c-a)/L); O.append((max(0.,float(v.min())),min(L,float(v.max()))))
    return sorted(O)
def rest(L,I):                                                          # 0..L 에서 구간들을 뺀 나머지
    O=[];p=0.
    for u,v in I: O.append((p,u)); p=v
    return [(u,v) for u,v in O+[(p,L)] if v-u>.05]
STN='d3cec2'; INW='f3efe6'
def pilotis(k,P,b,bot):                                                 # 뚫린 1층: 돌기둥, 천장과 등, 안쪽 벽, 승강기홀 앞 유리, 난간
    G=Polygon(P); q=PIL[k]; o1,o2,cl=q['o1'],q['o2'],q['c']; n0=len(PL.p)
    if o1.is_empty: return
    lo=o1.difference(o2) if not o2.is_empty else o1; PS=passage(k); st=dict(c=STN,layer=5,rough=.7); kk=int(k)
    # 천장과 매입등
    for g,h in((lo,H1),(o2,H2)):
        if g.is_empty: continue
        PL.slab(g,b+h,b+h+.02,top=False,side=False,c='efece4',layer=F_(20),rough=.8); x0,y0,x1,y1=g.bounds; gi=g.buffer(-.9,join_style=2)
        for x in np.arange(x0+1.7,x1,3.4):
            for y in np.arange(y0+1.8,y1,3.2):
                if gi.contains(Point(x,y)): DT.cyl(x,y,b+h-.03,.15,.03,10,c='fff0cf',flag=4)
    # 안쪽 벽(막힌 세대와 승강기홀)과 1·2층 높이가 갈리는 자리
    for a,c,n in edges(cl):
        m=(a+c)/2; L=np.linalg.norm(c-a)
        if G.exterior.distance(Point(m))<.06: continue
        two=(not o2.is_empty) and o2.contains(Point(m+n*.3)); h=H2 if two else H1; PL.quad((*a,b),(*c,b),(*c,b+h),(*a,b+h),layer=5,c=INW,rough=.6); PL.quad((*(a+n*.02),b),(*(c+n*.02),b),(*(c+n*.02),b+.16),(*(a+n*.02),b+.16),c='6d6a64',rough=.5)
        if L>3.4 and (n[1]<-.5 or n[0]>.5) and any(z[0].buffer(.1).contains(Point(m)) for z in q['cores']):      # 승강기홀의 유리면: 안쪽이 따뜻하게 밝다
            d=(c-a)/L; w=min(L-.8,4.6); e=lambda s,o:m+d*s+n*o; PL.quad((*e(-w/2,.03),b+.1),(*e(w/2,.03),b+.1),(*e(w/2,.03),b+2.75),(*e(-w/2,.03),b+2.75),c='f1ddba',rough=.7,flag=7); GL.quad((*e(-w/2,.12),b+.05),(*e(w/2,.12),b+.05),(*e(w/2,.12),b+2.8),(*e(-w/2,.12),b+2.8),c='cfe4e4',rough=.05,flag=1); an=math.degrees(math.atan2(d[1],d[0]))
            for s_ in np.linspace(-w/2,w/2,5): DT.box(*e(s_,.10),b,.07,.12,2.85,an,c='3c4043',rough=.4,metal=.5)
            DT.box(*e(0,.10),b+2.78,w+.07,.14,.10,an,c='3c4043',rough=.4,metal=.5); DT.box(*e(0,.06),b+.1,.9,.05,2.1,an,c='b48a5e',rough=.4,flag=7)
    if not o2.is_empty:
        for a,c,n in edges(o2):
            m=(a+c)/2
            if G.exterior.distance(Point(m))<.06 or cl.distance(Point(m))<.05: continue
            PL.quad((*c,b+H1),(*a,b+H1),(*a,b+H2),(*c,b+H2),layer=5,c=INW,rough=.6)
    # 바깥 변의 기둥, 들보, 난간
    for g,h in((lo,H1),(o2,H2)):
        for a,c,n in edges(g):
            m=(a+c)/2; L=np.linalg.norm(c-a)
            if G.exterior.distance(Point(m))>.06 or L<.6: continue
            d=(c-a)/L; an=math.degrees(math.atan2(d[1],d[0])); e=lambda s,o:a+d*s+n*o
            PL.quad((*e(L,-.9),b+h),(*e(0,-.9),b+h),(*e(0,-.9),b+h-.02),(*e(L,-.9),b+h-.02),c='cfcbc2')
            nb=bays(L); w=1.5; cw=(L-w)/nb
            for i in range(nb+1):
                s_=w/2+i*cw; dep=1.05 if i%2 else 1.35; p=e(s_,-dep/2+.10); PL.box(*p,bot,w if L>3 else min(w,L*.4),dep,b+h-bot,an,'xXyY',**st); col(*p,w,dep,b-1,b+h,an); PL.box(*e(s_,-dep/2+.10),b,w+.10,dep+.10,.22,an,'xXyYZ',c='9d988d',layer=5,rough=.6)
                if n[1]<-.5 and i%3==1 and h==H1: sign(k,*e(s_,.10),b+2.35,.36,0,'ffffff',.02)
            for i in range(nb):                                            # 드나들지 않는 칸: 유리 난간
                s0=w+i*cw+.0; s1=s0+cw-w; mm=e((s0+s1)/2,-.12)
                if n[1]>.5 or s1-s0<.8 or any(np.linalg.norm(mm-(z[0]-z[1]*.12))<1.6 and z[1]@n>.5 for z in PS): continue
                pa,pb=e(s0,-.12),e(s1,-.12); DT.box(*mm,b+1.05,s1-s0,.06,.05,an,c='f4f3ee',rough=.35,metal=.3); GL.quad((*pa,b+.10),(*pb,b+.10),(*pb,b+1.03),(*pa,b+1.03),c='cfe8ea',rough=.05,flag=1); DT.box(*mm,b,s1-s0,.08,.10,an,c='dcd9d0',rough=.5); col(*mm,s1-s0,.14,b-.4,b+1.25,an)
            # 안쪽의 내력벽: 두 칸마다 하나
            if n[1]<-.5 and L>9:
                for i in range(1,nb,2):
                    p=e(w/2+i*cw,-(3.6+1.5)); f=box(p[0]-.2,p[1]-1.5,p[0]+.2,p[1]+1.5)
                    if g.contains(f.buffer(.5)): PL.box(*p,b,.38,3.,h,0,'xXyY',c='c9c4b8',layer=5,rough=.65); col(*p,.38,3.,b-1,b+h)
    # 자전거 보관대나 긴 의자를 하나씩 둔다
    X=[r for r in pil.rects(lo) if r[2]-r[0]>9 and r[3]-r[1]>7][:1]
    for r in X:
        for j in(-1,1):
            x,y=(r[0]+r[2])/2+j*2.4,r[1]+2.6
            if lo.buffer(-1.).contains(Point(x,y)): DT.box(x,y,b,1.9,.46,.40,0,c='b98a56',layer=8,rough=.6,flag=0); col(x,y,1.9,.46,b-.3,b+.42)
    p,nn=np.concatenate(PL.p[n0:]),np.concatenate(PL.n[n0:]); z=p+nn*.45; pt=shapely.points(z[:,:2]); inn=shapely.contains(G,pt); ds=shapely.distance(G.exterior,pt); PAO.append(np.where(inn,.42+.40*np.exp(-ds/3.2),.80))      # 안으로 들어갈수록 어둡게
def tower(k,t):
    P=np.array(t['poly']); fl=t['fl']; x0,y0=P.min(0); x1,y1=P.max(0); cx,cy=(x0+x1)/2,(y0+y1)/2; b=float(gz(Polygon(P).representative_point().x,Polygon(P).representative_point().y)); zs=[float(v) for v in gz(P[:,0],P[:,1])]; b=max(zs+[b])+.12; bot=min(zs)-1.; g0=1.; st=b+g0+2*2.9; top=b+g0+fl*2.9; vz=b+g0; zone=t['zone'].split('+')[0]; two='+' in t['zone']; TOPS[k]=(cx,cy,b,top); ly3=dict(LightGray=2,MediumGray=0,DarkGray=1).get(zone,int(k)%3); lm=k in('301','302','303','304'); shop=k in('320','321'); st=b+g0+(3*2.9 if shop else 2*2.9); n=len(P); wingy=y0+(y1-y0)*.55
    BL=top-3.2 if k=='301' else top                                            # 301~304동 35층은 전망층으로 따로 만든다
    for i in range(n):
        a,c=P[i],P[(i+1)%n]; d=c-a; L=np.linalg.norm(d)
        if L<.3: continue
        d/=L; nr=np.array([d[1],-d[0]]); side='S' if nr[1]<-.5 else 'N' if nr[1]>.5 else 'E' if nr[0]>.5 else 'W'; wing=(a[1]+c[1])/2>wingy; zz=zone if (not two or wing) else 'LightGray'; m0=A
        # 1~2층: 막힌 곳은 돌벽과 창, 뚫린 곳은 들보 위만
        o1,o2=PIL[k]['o1'],PIL[k]['o2']; I2=split(a,c,nr,o2); I1=split(a,c,nr,o1); sc='f1eee6' if ly3!=1 else 'd8dadd'; e=lambda s_:a+d*s_; SL=F_(19) if shop else F_(16)
        for u,v in rest(L,I1): A.quad((*e(u),bot),(*e(v),bot),(*e(v),b+g0),(*e(u),b+g0),[[u,-1],[v,-1],[v,1.1],[u,1.1]],layer=5,c='bdb9ae',rough=.7); wall(e(u),e(v),b+g0,st,SL,12 if shop else 15,b+g0,2 if not shop else 0,c=sc)
        for u,v in I1:
            for p_,q_ in [(max(u,x_),min(v,y_)) for x_,y_ in rest(L,I2)]:
                if q_-p_>.05: A.quad((*e(p_),b+H1),(*e(q_),b+H1),(*e(q_),b+g0+2.9),(*e(p_),b+g0+2.9),layer=5,c=sc,rough=.7); wall(e(p_),e(q_),b+g0+2.9,st,F_(16),15,b+g0,2,c=sc)
        for u,v in I2: A.quad((*e(u),b+H2),(*e(v),b+H2),(*e(v),st),(*e(u),st),layer=5,c=sc,rough=.7)
        if lm: ly,tw=(F_(15),12) if side in 'ES' else (F_(12+(ly3%2)),12)
        elif t['kind']=='tower' and t['form'].startswith('타워'): ly,tw=(F_(12+ly3),12)
        elif L<16.5 and side in 'EW': ly,tw=F_(ZL[zz]),10
        elif side in 'S' or (side in 'EW'): ly,tw=F_(ly3),15
        else: ly,tw=F_(3+ly3%2),15
        wall(a,c,st,BL,ly,tw,vz); q=lambda p,o:(p[0]+nr[0]*o,p[1]+nr[1]*o); m=(a+c)/2; ang=math.degrees(math.atan2(d[1],d[0]))
        A.box(*q(m,.08),st-.25,L+.16,.32,.5,ang,c='eceae4',rough=.6)      # 석재 위 띠
        nt=max(1,round(L/tw*2)/2)
        if ly in(F_(0),F_(1),F_(2)) or F_(12)<=ly<=F_(14):
            for j in range(int(nt)+1):
                s=min(j/nt,1); p=a+(c-a)*s; A.box(*q(p,.12),st+.2,.42 if ly<F_(12) else .5,.26,BL-st+.6,ang,'xXyYZ',c='f3f3f0' if ly3!=1 else 'e4e7ea',rough=.6)
        if lm and side in 'ES':
            for j in range(int(L/3)+1): p=a+d*min(j*3,L); A.box(*q(p,.10),st+.2,.12,.22,BL-st,ang,'xXyYZ',c='e8edec',rough=.35,metal=.3)
        for sg in(0,1):                                                   # 난간벽
            pass
        if k=='301': continue
        A.box(*(q(m,-.12)),top,L+.02,.3,1.25,ang,'xXyYZ',c='f2f1ec',rough=.6); A.box(*q(m,.10),top-.12,L+.3,.24,.34,ang,c='f7f6f2' if ly3!=1 else 'cfd4d8',rough=.5)
        if side in 'EW' and L<16.5 and L>7: rz=90 if side=='E' else -90; s_=sign(k,*q(m,.0),top-9.2,3.0,rz,'ffffff' if zz!='LightGray' else '6b6f73',.10)
        if t['kind']=='tower' and side in 'ES' and not lm: sign(k,*q(m,.0),top-7.6,2.6,0 if side=='S' else 90,'5d6469' ,.42)
    pilotis(k,P,b,bot); q_=PIL[k]; G_=Polygon(P)
    for r in pil.rects(q_['c']): col((r[0]+r[2])/2,(r[1]+r[3])/2,r[2]-r[0],r[3]-r[1],bot,b+4.)
    for g,h in((G_.difference(q_['o2']) if not q_['o2'].is_empty else G_,H1),(q_['o2'],H2)):
        for r in pil.rects(g): col((r[0]+r[2])/2,(r[1]+r[3])/2,r[2]-r[0],r[3]-r[1],b+h-.04,BL)
    DO=[d_ for _,ds in q_['cores'] for d_ in ds]
    for x,y,rz in DO:
        if t['kind']!='tower' and rz==0: continue
        portal(k,x,y,b,rz)
    if k=='301': return
    A.slab(Polygon(P).buffer(-.1),top-.2,top+.02,bot=False,side=False,layer=F_(22),rough=.8)
    # 옥탑
    R=rects(P); rmain=max(R,key=lambda r:(r[2]-r[0])*(r[3]-r[1])); mx0,my0,mx1,my1=rmain; mw=mx1-mx0
    if t['kind']=='tower' and not t['form'].startswith('ㄱ'):
        A.box(cx,cy,top,9.5,10.5,5.6,layer=F_(20),c='e6e9ea'); A.box(cx,cy,top+5.6,10.3,11.3,.35,c='f5f5f2'); w,d=x1-x0-1,y1-y0-1; rc='f4f4f1' if ly3!=1 else '9aa3aa'
        for sx in(-1,1):
            for sy in(-1,1): A.box(cx+sx*w/2,cy+sy*d/2,top,.9,.9,4.6,c=rc)
            A.box(cx+sx*w/2,cy,top+4.0,.9,d,.9,c=rc); A.box(cx,cy+sx*d/2,top+4.0,w,.9,.9,c=rc)
            for j in range(1,4): A.box(cx+sx*w/2,cy-d/2+d*j/4,top,.45,.45,4.2,c=rc); A.box(cx-w/2+w*j/4,cy+sx*d/2,top,.45,.45,4.2,c=rc)
    else:
        for x,my1,rz_ in DO:
            if rz_: A.box(x-.0+2.4,my1,top,4.8,6.4,3.6,layer=F_(20),c='eceeee'); A.box(x+2.4,my1,top+3.6,5.4,7.,.3,c='f7f6f2'); continue
            A.box(x,my1-2.6,top,7.6,5.8,4.4,layer=F_(20),c='eceeee'); A.box(x,my1-2.6,top+4.4,8.2,6.4,.3,c='f7f6f2'); A.box(x,my1+.85,b,6.4,1.9,top-b+3.4,0,'xXYZ',layer=F_(20),c='ffffff') if 0 else wall((x+3.3,my1+1.7),(x-3.3,my1+1.7),st,top+3.2,F_(17),6.6,vz,4,half=False)
            for sx in(-1,1): A.quad(*(((x+sx*3.3,my1-.1,st),(x+sx*3.3,my1+1.7,st),(x+sx*3.3,my1+1.7,top+3.2),(x+sx*3.3,my1-.1,top+3.2))[::1 if sx>0 else -1]),[[0,0],[1.8,0],[1.8,90],[0,90]],layer=F_(20),c='e6e9ea') if 0 else A.box(x+sx*3.28,my1+.8,st,.06,1.8,top+3.2-st,0,'xX',c='e3e6e7',rough=.65)
            A.box(x,my1+.8,top+3.2,6.7,1.9,.25,c='f5f5f2'); A.box(x,my1+.8,st-.3,6.7,1.9,.32,c='e9e4d8'); col(x,my1+.85,6.6,1.8,st-.3,top+3); A.box(x,my1+.85,b-1,6.6,1.8,st-b+.8,layer=F_(16),c='e6e2d8') if 0 else None
            portal(k,x,my1,b,0); sign(k,x,my1+1.7,top-3.6,1.9,180,'6b7176',.06)
        if y1-rmain[3]>6 or my0-y0>6:                                         # 날개 옥탑
            for r in R:
                if r is not rmain and (r[3]-r[1])>14: A.box((r[0]+r[2])/2,(r[1]+r[3])/2+4,top,4.8,6.,4.2,layer=F_(20),c='eceeee'); A.box((r[0]+r[2])/2,(r[1]+r[3])/2+4,top+4.2,5.4,6.6,.3,c='f7f6f2')
def low():
    H1=dict(gym=('fit',9.6),kids=('gallery',8.6),lib=('kids',7.6),daycare=('kids',6.4),corner=('kids',9.2),school=('school',13.6),school1=('school1',12.8),station1=('st',23),station2=('st',23))
    for n,rs,h,ly,rf in LOW:
        if not h: continue
        U=unary_union([box(*r) for r in rs]); 
        for r in rs:
            x0,y0,x1,y1=r; P=[(x0,y0),(x1,y0),(x1,y1),(x0,y1)]; zc=max(float(gz(x,y)) for x,y in P)+.12; zb=min(float(gz(x,y)) for x,y in P)-1; tw=TS[F_(ly)][0]; tp=zc+h; mats='ffffff'
            for a,b in zip(P,P[1:]+P[:1]): a_,b_=np.array(a),np.array(b); A.quad((*a,zb),(*b,zb),(*b,zc),(*a,zc),layer=5,c='cfccc4'); wall(a,b,zc,tp,F_(ly),tw,zc,0 if h<9 else 3,c=mats)
            A.slab(box(*r).buffer(-.1),tp-.2,tp,bot=False,side=False,layer=F_(rf),rough=.8)
            for a,b in zip(P,P[1:]+P[:1]): a_,b_=np.array(a),np.array(b); L=np.linalg.norm(b_-a_); m=(a_+b_)/2; ang=math.degrees(math.atan2(*(b_-a_)[::-1])); nr=np.array([(b_-a_)[1],-(b_-a_)[0]])/L; A.box(*(m+nr*.05),tp-.25,L+.3,.45,1.1,ang,c='f6f4ee',rough=.5); A.box(*(m+nr*.25),zc+min(3.6,h-.6),L*.96,.9,.22,ang,c='f0eee6',rough=.5) if h>6 else None
            col((x0+x1)/2,(y0+y1)/2,x1-x0,y1-y0,zb,tp+.8)
        r=rs[0]; x0,y0,x1,y1=r; zc=float(gz((x0+x1)/2,(y0+y1)/2))+.12
        if n in H1: k,z=H1[n]; z=min(z,h-1.8); sz=1.5 if h>12 else .95; sign(k,x1,(y0+y1)/2,zc+z,sz,90,'ffffff' if ly in(18,19) else '55606a',.30); sign(k,(x0+x1)/2,y0,zc+z,sz,0,'ffffff' if ly in(18,19) else '55606a',.30); sign(k,x0,(y0+y1)/2,zc+z,sz,-90,'ffffff' if ly in(18,19) else '55606a',.30)
    # 체육관 정면 튀어나온 흰 상자 틀
    z=float(gz(-117,90)); A.box(-96.5,90,z+4.6,3.2,24,.5,c='fbfaf6'); A.box(-96.5,90,z+9.4,3.2,24,.5,c='fbfaf6'); A.box(-96.5,78,z+4.6,3.2,.5,5.2,c='fbfaf6'); A.box(-96.5,102,z+4.6,3.2,.5,5.2,c='fbfaf6')
def gate(x,y,rz,w=15.,cov=True):                                       # 문주: 비스듬한 화강석 다리, 구리빛 천장. 로컬 x 가 길을 가로지른다, 로컬 -y 가 바깥(도로)
    z=float(gz(x,y)); push(x,y,z,rz); st=dict(c='d6d4cc',layer=5,rough=.6); 
    A.slab(Polygon([(-w/2-1.6,-2.2),(-w/2+1.2,-2.2),(-w/2+1.2,2.2),(-w/2-1.6,2.2)]),-.6,.02,**st)
    for s in(-1,1):
        X=s*w/2; p=[(X+s*1.9,-.6),(X-s*.2,-.6),(X-s*.9,5.6),(X+s*1.9,5.6)]
        for yy,f in((-2.2,1),(2.2,-1)): q=[(a,yy,b) for a,b in p][::f*s*-1]; A.quad(*q,**st)
        for i in range(4): a,b=p[i],p[(i+1)%4]; q=[(a[0],-2.2,a[1]),(b[0],-2.2,b[1]),(b[0],2.2,b[1]),(a[0],2.2,a[1])]; A.quad(*(q if s<0 else q[::-1]),**st)
        r=math.radians(rz); col(x+math.cos(r)*(X+s*.7),y+math.sin(r)*(X+s*.7),2.6,4.4,z-1,z+7,rz)
    A.box(0,0,5.6,w+3.8,4.4,1.5,**st); A.box(0,0,5.5,w-1.4,4.2,.12,c='a87650',rough=.35,layer=8); A.box(0,-2.26,6.95,w+4,.2,.25,c='f7f5ee')
    for i in range(6): DT.box(-w/2+2.6+i*(w-5.2)/5,0,5.44,1.6,.10,.07,c='fff1d2',flag=4)
    for ry,o in((0,-2.2),(180,2.2)): sg=1 if ry==0 else -1; sign('FOREON',-sg*w*.16,o,5.86,.86,ry,'5b4a38',.06); sign('OLYMPIC PARK',sg*w*.22,o,5.92,.42,ry,'5b4a38',.06)
    DT.box(w/2-2.8,0,0,2.4,3.0,3.0,c='3d4448',rough=.35,metal=.3); GL.box(w/2-2.8,0,1.0,2.5,3.1,1.7,0,'xXyY',c='a8cfd0',rough=.05,flag=1); DT.box(w/2-2.8,0,3.0,2.9,3.5,.2,c='f3f1ea')
    for s in(-1,1): DT.box(s*1.1-.0,-3.4,0,.25,.25,1.05,c='f2f2f0',rough=.4); DT.box(s*1.1+s*2.2,-3.4,.9,4.2,.07,.10,c='f6f6f4',rough=.4); DT.box(s*1.1+s*3.,-3.4,.89,.6,.075,.12,c='e0503a',rough=.4)
    pop(); r=math.radians(rz); a,b=w/2-2.8,0; col(x+math.cos(r)*a,y+math.sin(r)*a,2.4,3.0,z-1,z+3.2,rz)
def parking(x,y,rz,w=11.,l=16.):                                       # 지하주차장 들어가는 곳: 유리 지붕 달린 상자. 로컬 -y 가 입구
    z=float(gz(x,y)); push(x,y,z,rz)
    for s in(-1,1): A.box(s*(w/2+.3),l/2,-.6,.6,l,3.9,c='dcdad3',layer=5,rough=.6); A.box(s*(w/2+.3),l/2,3.3,.7,l+.3,.25,c='f5f4ef')
    A.box(0,l+.3,-.6,w+1.2,.6,3.9,c='dcdad3',layer=5); A.box(0,.3,3.0,w+1.2,.7,1.15,c='efede6',layer=5,rough=.5); sign('P',-w/2+1.,-.05,3.18,.75,0,'2d6fb0',.03); sign('in',w*.22,-.05,3.28,.5,0,'3b8f5a',.03); sign('slow',-.4,-.05,3.33,.40,0,'55606a',.03)
    A.quad((-w/2,l,-.5),(w/2,l,-.5),(w/2,l,3.3),(-w/2,l,3.3),c='23272b',rough=.9); A.quad((-w/2,.8,.02),(w/2,.8,.02),(w/2,l,-.3),(-w/2,l,-.3),c='4b4e52',rough=.9); A.box(0,l*.72,.0,w,l*.55,3.25,0,'y',c='15181b',rough=.95)
    for i in range(7): DT.box(-w/2+i*w/6,l/2,3.36,.10,l,.12,c='f2f4f3',rough=.4,metal=.4)
    GL.quad((-w/2,0,3.44),(w/2,0,3.44),(w/2,l,3.44),(-w/2,l,3.44),c='bfe3e6',rough=.08,flag=1); pop(); r=math.radians(rz); R=lambda a,b:(x+a*math.cos(r)-b*math.sin(r),y+a*math.sin(r)+b*math.cos(r))
    for a,b,ww,d in((-w/2-.3,l/2,.6,l),(w/2+.3,l/2,.6,l),(0,l*.75,w,l*.5)): col(*R(a,b),ww,d,z-1,z+3.6,rz)
ZMAP={'BlueGreen':'Teal'}
if __name__=='__main__':
    import time; t0=time.time()
    for k,t in T.items(): tower(k,t)
    low()
    for a in((125,-51,90),(125.5,147.5,90),(-161,-103,180),(-147.5,150,0)): gate(*a)
    parking(98,-51,90,8); parking(84,147.5,90,11); parking(-147.5,180,0,11); parking(-159,-134,180,11)
    pickle.dump(dict(A=A.get(),DT=DT.get(),GL=GL.get(),SN=SN.get(),PL=PL.get(),pao=np.concatenate(PAO),col=COL,tops=TOPS,ts=TS),open(H+'/work/bld.pkl','wb')); print([len(m.get()[5]) for m in ALLM],len(COL),round(time.time()-t0,1))

# 도시 형상 모으기: 벽·바닥(라이트맵), 잔구조(볼륨 조명), 창, 간판, 발광, 데칼, 소품, 조명, 충돌
import numpy as np, math, json, os
MATS=[('asphalt','asphalt_01',3.0,0),('pave','concrete_pavement',3.0,0),('conc','concrete_wall_006',3.2,0),('slab','concrete_slab_wall_02',3.0,0),('tile','concrete_tile_facade',3.0,0),('brush','brushed_concrete_04',3.0,0),
('alley','hangar_concrete_floor',3.0,0),('granite','granite_tile',3.0,0),('facade','rectangular_facade_tiles_02',2.4,0),('brick','dark_brick_wall',2.0,0),('tread','metal_plate',1.6,0),('plate','metal_plate_02',2.0,0),
('paint','green_metal_rust',2.0,1),('rust','rusty_metal_sheet',2.0,0),('corr','corrugated_iron_02',2.0,0),('rib','factory_wall',2.6,1),('shutter','painted_metal_shutter',2.4,1),('rshutter','rusted_shutter',2.4,0),
('slate','grey_roof_tiles_02',2.0,0),('giwa','ceramic_roof_01',1.6,1),('plank','dark_wooden_planks',2.0,0),('wood','fine_grained_wood',1.4,1),('plaster','grey_plaster_03',3.0,1),('wplaster','worn_plaster_wall',3.0,0),
('stone','stone_pavers',2.6,0),('bitumen','bitumen',3.0,0),('rubber','rubber_tiles',2.0,0),('itile','interior_tiles',1.6,0),('grate','metal_grate_rusty',1.0,0),('ostone','old_stone_wall',2.6,0),('leather','fabric_leather_02',1.0,1),('cloth','scuba_suede',1.0,1)]
MI={m[0]:i for i,m in enumerate(MATS)}
UP=np.array([0.,1.,0.]); WH=(1.,1.,1.)
def V(*a): return np.array(a,dtype=float)
class Frame:
    def __init__(s,o,ux,n=None):
        s.o=np.array(o,float); s.ux=np.array(ux,float); s.ux/=np.linalg.norm(s.ux); s.n=np.cross(s.ux,UP) if n is None else np.array(n,float)
    def P(s,a,y=0.,d=0.): return s.o+s.ux*a+UP*y+s.n*d
    def rot(s): return math.atan2(s.n[0],s.n[2])        # +z 를 앞으로 하는 물건이 바깥을 보게 하는 회전
WORLD=Frame((0,0,0),(1,0,0))
def side(box,which):                                     # 건물 바닥 사각형(x0,z0,x1,z1)의 한 면 → 틀, 너비
    x0,z0,x1,z1=box
    return {'N':(Frame((x1,0,z0),(-1,0,0)),x1-x0),'S':(Frame((x0,0,z1),(1,0,0)),x1-x0),'E':(Frame((x1,0,z1),(0,0,-1)),z1-z0),'W':(Frame((x0,0,z0),(0,0,1)),z1-z0)}[which]
class City:
    def __init__(s,seed=2208):
        s.A=[]; s.B=[]; s.W=[]; s.S=[]; s.E=[]; s.D=[]; s.props=[]; s.lights=[]; s.col=[]; s.charts=[]; s.marks={}; s.nav=[]; s.rng=np.random.RandomState(seed); s.signs=json.load(open(os.path.join(os.path.dirname(__file__),'..','work','signs.json')))['signs']
    # ── 기본 면
    def chart(s,w,h,dens): s.charts.append([w,h,dens]); return len(s.charts)-1
    def quad(s,p0,p1,p2,p3,mat,tint=WH,uv=None,lm=None,flag=0,n=None):
        m=MATS[MI[mat]]; t=m[2]
        if n is None:
            n=np.cross(p1-p0,p3-p0); L=np.linalg.norm(n)
            if L<1e-9: n=np.cross(p2-p1,p3-p1); L=np.linalg.norm(n)
            if L<1e-9: return
            n=n/L
        if uv is None:
            a=np.abs(n); P=(p0,p1,p2,p3)
            if a[1]>0.7: uv=[(p[0],-p[2]) for p in P]
            elif a[0]>a[2]: uv=[(-p[2]*np.sign(n[0]),p[1]) for p in P]
            else: uv=[(p[0]*np.sign(n[2]),p[1]) for p in P]
        uv=[(u/t,v/t) for u,v in uv]
        r=(p0,p1,p2,p3,n,uv,MI[mat],tint,lm,flag); (s.A if lm is not None else s.B).append(r)
    def lquad(s,p0,p1,p2,p3,mat,tint=WH,dens=8,uv=None,flag=0):      # 자기만의 라이트맵 칸을 가진 면
        w=max(np.linalg.norm(p1-p0),np.linalg.norm(p2-p3)); h=max(np.linalg.norm(p3-p0),np.linalg.norm(p2-p1)); c=s.chart(w,h,dens)
        s.quad(p0,p1,p2,p3,mat,tint,uv,(c,0,0,w,h),flag)
    def grid(s,F,a0,a1,b0,b1,y,mat,tint=WH,dens=10,step=8.,up=1,flag=0):  # 수평면. 큰 바닥은 나눠서
        na=max(1,int(math.ceil((a1-a0)/step))); nb=max(1,int(math.ceil((b1-b0)/step)))
        for i in range(na):
            for j in range(nb):
                x0,x1=a0+(a1-a0)*i/na,a0+(a1-a0)*(i+1)/na; z0,z1=b0+(b1-b0)*j/nb,b0+(b1-b0)*(j+1)/nb
                q=[F.P(x0,y,z1),F.P(x1,y,z1),F.P(x1,y,z0),F.P(x0,y,z0)]
                if up<0: q=[q[3],q[2],q[1],q[0]]
                s.lquad(*q,mat,tint,dens,flag=flag)
    def box(s,F,a0,a1,y0,y1,d0,d1,mat,tint=WH,faces='FBLRTD',lm=0,top=None,uvs=1.,flag=0):
        P=F.P
        def q(p,uv):
            uv=[(u*uvs,v*uvs) for u,v in uv]
            if lm: s.lquad(*p,mat,tint,lm,uv,flag)
            else: s.quad(*p,mat,tint,uv,flag=flag)
        if 'F' in faces: q([P(a0,y0,d1),P(a1,y0,d1),P(a1,y1,d1),P(a0,y1,d1)],[(a0,y0),(a1,y0),(a1,y1),(a0,y1)])
        if 'B' in faces: q([P(a1,y0,d0),P(a0,y0,d0),P(a0,y1,d0),P(a1,y1,d0)],[(-a1,y0),(-a0,y0),(-a0,y1),(-a1,y1)])
        if 'R' in faces: q([P(a1,y0,d1),P(a1,y0,d0),P(a1,y1,d0),P(a1,y1,d1)],[(-d1,y0),(-d0,y0),(-d0,y1),(-d1,y1)])
        if 'L' in faces: q([P(a0,y0,d0),P(a0,y0,d1),P(a0,y1,d1),P(a0,y1,d0)],[(d0,y0),(d1,y0),(d1,y1),(d0,y1)])
        if 'T' in faces:
            m0=mat; 
            if top: mat=top
            q([P(a0,y1,d1),P(a1,y1,d1),P(a1,y1,d0),P(a0,y1,d0)],[(a0,-d1),(a1,-d1),(a1,-d0),(a0,-d0)]); mat=m0
        if 'D' in faces: q([P(a0,y0,d0),P(a1,y0,d0),P(a1,y0,d1),P(a0,y0,d1)],[(a0,d0),(a1,d0),(a1,d1),(a0,d1)])
    def tube(s,pts,r,mat,tint=WH,n=6,caps=False):          # 관·전선
        pts=[np.array(p,float) for p in pts]; R=[]
        for i,p in enumerate(pts):
            t=pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]; t/=np.linalg.norm(t)+1e-9
            u=np.cross(t,UP if abs(t[1])<0.95 else V(1,0,0)); u/=np.linalg.norm(u); v=np.cross(u,t)
            R.append([(p+(u*math.cos(2*math.pi*k/n)+v*math.sin(2*math.pi*k/n))*r,(u*math.cos(2*math.pi*k/n)+v*math.sin(2*math.pi*k/n))) for k in range(n)])
        L=0
        for i in range(len(pts)-1):
            l=np.linalg.norm(pts[i+1]-pts[i])
            for k in range(n):
                k2=(k+1)%n; c=2*math.pi*r
                s.quad(R[i][k][0],R[i][k2][0],R[i+1][k2][0],R[i+1][k][0],mat,tint,[(c*k/n,L),(c*(k+1)/n,L),(c*(k+1)/n,L+l),(c*k/n,L+l)],n=(R[i][k][1]+R[i][k2][1])/np.linalg.norm(R[i][k][1]+R[i][k2][1]))
            L+=l
    def cyl(s,x,z,y0,y1,r,mat,tint=WH,n=12,r1=None,cap=True,lm=0):
        r1=r if r1 is None else r1
        for k in range(n):
            a,b=2*math.pi*k/n,2*math.pi*(k+1)/n; ca,sa,cb,sb=math.cos(a),math.sin(a),math.cos(b),math.sin(b)
            q=[V(x+cb*r,y0,z+sb*r),V(x+ca*r,y0,z+sa*r),V(x+ca*r1,y1,z+sa*r1),V(x+cb*r1,y1,z+sb*r1)]; w=2*math.pi*r/n; uv=[((k+1)*w,y0),(k*w,y0),(k*w,y1),((k+1)*w,y1)]
            if lm: s.lquad(*q,mat,tint,lm,uv)
            else: s.quad(*q,mat,tint,uv)
            if cap: s.quad(V(x,y1,z),V(x+cb*r1,y1,z+sb*r1),V(x+ca*r1,y1,z+sa*r1),V(x,y1,z),mat,tint,[(0,0),(cb*r,sb*r),(ca*r,sa*r),(0,0)],n=UP)
    def wire(s,a,b,sag=0.5,r=0.018,seg=8):
        a,b=np.array(a,float),np.array(b,float); s.tube([a+(b-a)*t-UP*sag*4*t*(1-t) for t in np.linspace(0,1,seg+1)],r,'paint',(0.05,0.05,0.055),3)
    # ── 창·간판·발광·데칼
    def window(s,F,a0,a1,y0,y1,d,kind=0,lit=0.,col=(1,.8,.55),seed=None):
        s.W.append((F.P(a0,y0,d),F.P(a1,y0,d),F.P(a1,y1,d),F.P(a0,y1,d),F.n.copy(),(a1-a0,y1-y0),kind,lit,col,s.rng.rand() if seed is None else seed))
    def sign(s,name,F,a,y,d,scale=1.,both=False,flick=0,inten=1.,board=0.12,w=None,h=None):      # 가운데 (a,y)
        g=s.signs[name]; w=(w or g['w'])*scale; h=(h or g['h'])*scale; u=g['uv']
        def face(F,a,d): s.S.append((F.P(a-w/2,y-h/2,d),F.P(a+w/2,y-h/2,d),F.P(a+w/2,y+h/2,d),F.P(a-w/2,y+h/2,d),F.n.copy(),u,g['inten']*inten,flick,[c*inten for c in g['avg']]))
        face(F,a,d+0.004)
        if board: s.box(F,a-w/2-0.04,a+w/2+0.04,y-h/2-0.04,y+h/2+0.04,d-board,d,'paint',(0.07,0.07,0.08),'LRTDB')
        if both: face(Frame(F.P(a,0,d-board),-F.ux),0,0.004)
        return w,h
    def vsign(s,name,F,a,y,scale=1.,out=0.35,flick=0,inten=1.):                                  # 벽에서 튀어나온 양면 간판
        g=s.signs[name]; w=g['w']*scale; h=g['h']*scale; c=F.P(a,0,out+w/2); G=Frame(c,F.n)      # 옆을 보는 틀
        s.sign(name,G,0,y,0.07,scale,True,flick,inten,0.14)
        for yy in(y+h*0.32,y-h*0.32): s.box(F,a-0.03,a+0.03,yy-0.03,yy+0.03,0,out+0.05,'paint',(0.1,0.1,0.1),'LRTD')
    def decal(s,name,F,a,y,d,scale=1.,rot=0.,op=1.):
        g=s.signs[name]; w,h=g['w']*scale/2,g['h']*scale/2; c,q=math.cos(rot),math.sin(rot); r=lambda x,t:F.P(a+x*c-t*q,y+x*q+t*c,d)
        s.D.append((r(-w,-h),r(w,-h),r(w,h),r(-w,h),F.n.copy(),g['uv'],op))
    def gdecal(s,name,x,z,y,scale=1.,rot=0.,op=1.):       # 바닥 글자. rot=0 이면 북쪽(-z)을 보고 걷는 사람이 바로 읽는다
        g=s.signs[name]; w,h=g['w']*scale/2,g['h']*scale/2; c,q=math.cos(rot),math.sin(rot); r=lambda a,b:V(x+a*c-b*q,y,z+a*q+b*c)
        s.D.append((r(-w,h),r(w,h),r(w,-h),r(-w,-h),UP,g['uv'],op))
    def glow(s,p0,p1,p2,p3,col,inten=6.,flick=0): s.E.append((p0,p1,p2,p3,tuple(col),inten,flick))
    def glowbox(s,F,a0,a1,y0,y1,d0,d1,col,inten=6.,flick=0,faces='FLRTD'):
        P=F.P; g=lambda *q:s.glow(*q,col,inten,flick)
        if 'F' in faces: g(P(a0,y0,d1),P(a1,y0,d1),P(a1,y1,d1),P(a0,y1,d1))
        if 'B' in faces: g(P(a1,y0,d0),P(a0,y0,d0),P(a0,y1,d0),P(a1,y1,d0))
        if 'R' in faces: g(P(a1,y0,d1),P(a1,y0,d0),P(a1,y1,d0),P(a1,y1,d1))
        if 'L' in faces: g(P(a0,y0,d0),P(a0,y0,d1),P(a0,y1,d1),P(a0,y1,d0))
        if 'T' in faces: g(P(a0,y1,d1),P(a1,y1,d1),P(a1,y1,d0),P(a0,y1,d0))
        if 'D' in faces: g(P(a0,y0,d0),P(a1,y0,d0),P(a1,y0,d1),P(a0,y0,d1))
    # ── 소품·조명·충돌
    def prop(s,name,x,y,z,rot=0.,scale=1.,tint=WH,col=True,tilt=0.): s.props.append(dict(n=name,p=[float(x),float(y),float(z)],r=float(rot),s=float(scale),t=[float(v) for v in tint],c=bool(col),k=float(tilt)))
    def fprop(s,name,F,a,y,d,rot=0.,scale=1.,tint=WH,col=True): p=F.P(a,y,d); s.prop(name,*p,F.rot()+rot,scale,tint,col)
    def light(s,kind,p,col,power,r=0.1,dir=None,ang=60,size=(0,0),flick=0,vol=0.,name=None,rng=12.): s.lights.append(dict(k=kind,p=[float(v) for v in p],c=[float(v) for v in col],w=float(power),r=float(r),d=[float(v) for v in (dir if dir is not None else (0,-1,0))],a=float(ang),z=[float(v) for v in size],f=int(flick),v=float(vol),n=name,g=float(rng)))
    def cbox(s,x0,x1,y0,y1,z0,z1,rot=0.,kind=0): s.col.append([(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,(x1-x0)/2,(y1-y0)/2,(z1-z0)/2,rot,kind])
    def fcbox(s,F,a0,a1,y0,y1,d0,d1,kind=0): c=F.P((a0+a1)/2,(y0+y1)/2,(d0+d1)/2); s.col.append([c[0],c[1],c[2],(a1-a0)/2,(y1-y0)/2,(d1-d0)/2,F.rot(),kind])
    # ── 라이트맵 칸 배치
    def pack(s,size=2048,pad=2):
        lo,hi=0.3,2.0
        def tryk(k):
            C=sorted(range(len(s.charts)),key=lambda i:-s.charts[i][1]*s.charts[i][2]); R=[None]*len(s.charts); x=y=rh=0
            for i in C:
                w,h,d=s.charts[i]; W=max(2,int(math.ceil(w*d*k)))+1; H=max(2,int(math.ceil(h*d*k)))+1; sw=False
                if W+pad*2>size: W=size-pad*2
                if H+pad*2>size: H=size-pad*2
                if x+W+pad*2>size: x=0; y+=rh; rh=0
                if y+H+pad*2>size: return None
                R[i]=(x+pad,y+pad,W,H); x+=W+pad*2; rh=max(rh,H+pad*2)
            return R
        best=None
        for _ in range(12):
            k=(lo+hi)/2; r=tryk(k)
            if r: best,lo=(r,k),k
            else: hi=k
        s.lmrect,s.lmk=best; s.lmsize=size; return best[1]
    def lmuv(s,lm):                                       # 칸 안의 미터 좌표 → 0..1. 텍셀 중심에 맞춘다
        c,a0,b0,a1,b1=lm; x,y,W,H=s.lmrect[c]; w,h,_=s.charts[c]; f=lambda a,b:((x+0.5+(W-1)*a/w)/s.lmsize,(y+0.5+(H-1)*b/h)/s.lmsize)
        return [f(a0,b0),f(a1,b0),f(a1,b1),f(a0,b1)]

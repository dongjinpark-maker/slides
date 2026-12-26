# 나무·관목 심기 → work/veg.npz (종류, x, y, z, 크기, 회전, 색 흔들림)
from terr import *; import shapely; from tree import SP,SH; from furn import furn,BR,BW,BZ,WALLZ,wtop,LEG
NM=list(SP)+list(SH); ID={n:i for i,n in enumerate(NM)}; HT=json.load(open(H+'/work/veg/imp.json'))['sp']
def main():
    rng=np.random.default_rng(61); h=np.load(H+'/work/h.npy'); f=sampler(h); im=cv2.imread(H+'/work/surf.png',0); S=.5
    def kind(x,y): i=np.clip(((np.asarray(x)-GX0)/S).astype(int),0,im.shape[1]-1); j=np.clip(((np.asarray(y)-GY0)/S).astype(int),0,im.shape[0]-1); return im[j,i]
    D=lambda m:ND.distance_transform_edt(m)*S; at=lambda d,x,y:d[np.clip(((np.asarray(y)-GY0)/S).astype(int),0,im.shape[0]-1),np.clip(((np.asarray(x)-GX0)/S).astype(int),0,im.shape[1]-1)]
    BLD=np.zeros_like(im); [cv2.fillPoly(BLD,[np.int32(np.round((np.array(p.exterior.coords)-[GX0,GY0])/S*16-8))],1,cv2.LINE_8,4) for p in list(TP.values())+[box(*r) for n,rs,h_,*_ in LOW if h_ for r in rs]]
    hard=~np.isin(im,(LAWN,BED,COVER,FOREST,16)); dH=D(~hard); dB=D(BLD==0); pave=np.isin(im,(GRAY,TAN,FLAG,SLAB,WALK,DECK,BLACK)); dP=D(~pave); wat=np.isin(im,(PEB,)); dW=D(~wat); dRub=D(~np.isin(im,(RUB,TURF,SAND)))
    # 필로티 동도 나무와의 거리는 건물 전체로 잰다
    ins=cv2.fillPoly(np.zeros_like(im),[np.int32([((x-GX0)/S,(y-GY0)/S) for x,y in SITE.exterior.coords])],1)>0
    PT=[];keep=[]                                                    # 심은 나무 (x,y,반지름)
    grid={}
    def ok(x,y,r):
        gx,gy=int(x//10),int(y//10)
        for a in range(gx-2,gx+3):
            for b in range(gy-2,gy+3):
                for q in grid.get((a,b),()):
                    if (q[0]-x)**2+(q[1]-y)**2<(q[2]+r)**2: return False
        return True
    BLN=LineString(spl(BR))
    def put(n,x,y,s=1.,r=None,tint=None):
        if -186<x<-126 and 48<y<116 and BZ.distance(Point(x,y))<HT[n]['r']*s*.9: return
        if 60<x<205 and abs(y+57)<26 and (BLN.distance(Point(x,y))<HT[n]['r']*s+2.4 or BZ.distance(Point(x,y))<HT[n]['r']*s*.8): return          # 육교 위로 가지가 뻗지 않게
        r=r if r is not None else HT[n]['r']*s*.72; grid.setdefault((int(x//10),int(y//10)),[]).append((x,y,r)); PT.append((ID[n],x,y,float(f(x,y))+.12,s,rng.random()*6.283,rng.random() if tint is None else tint))
    pick=lambda d:list(d)[rng.choice(len(d),p=np.array(list(d.values()))/sum(d.values()))]
    put('dang',1.4,-.6,1.0,8.5)                                       # 당산나무
    clear=[(-9,8.5,11),(3,7.5,8),(-26,-15,9),(1,206,14),(62,280,13),(-33,-105,15),(252,-68,17),(221,108,10),(236,98,9),(0,-190,8),(-40,-284,9),(-34,428,5),(4,186,7),(254,-108,7),(388,262,6),(262,66,6),(160,106,6),(206,117,6),(-290,-276,9),(-28,-292,8),(-20,212,8),(84,284,12),(200,268,9),(-170,-156,5),(88,-400,6),(205,60,5)]
    from scipy.spatial import cKDTree; FT=cKDTree(np.array([(a,b) for _,a,b,_ in furn()])); BL_=unary_union([LineString(spl(BR)).buffer(3.6),BZ.buffer(.4),WALLZ.buffer(.35)]); from shapely.prepared import prep; BP=prep(BL_)
    ART=np.array([(205,60,6.5),(-34,428,5),(-124,147,5.5),(254,-108,5),(-290,-276,6),(388,262,5.5),(200,268,6),(206,118,5.5),(161,107,8),(173.5,107,4.5),(211,96,5),(4,186,6),(2,-190,8),(0,206,9),(92,-400,8)])
    def free(x,y,r_=1.15): return ((x-ART[:,0])**2+(y-ART[:,1])**2>ART[:,2]**2).all() and FT.query((x,y))[0]>r_ and not BP.contains(Point(x,y)) and all((x-a)**2+(y-b)**2>r*r for a,b,r in clear)
    # 가로수
    for key,w,off,sp,step in(('yangjae',40,4.5,'zel1',8),('south',46,4,'zel1',8),('mid',20,2.4,'zel2',7.5),('north',26,3,'zel1',8),('westmid',20,2.2,'zel2',8),('gate3',15,2.2,'zel2',8),('inner',15,2.0,'zel3',8)):
        L_=LineString(spl(ROADS[key][0]))
        for sg in(-1,1):
            o=L_.parallel_offset(w/2+off,'left' if sg>0 else 'right'); o=max(o.geoms,key=lambda g:g.length) if hasattr(o,'geoms') else o
            for s in np.arange(3,o.length,step):
                p=o.interpolate(s); x,y=p.x+rng.normal()*.2,p.y+rng.normal()*.2
                if key in('mid','inner') and sg>0 and any(a_-1<y<b_+1 for a_,b_ in wallgap(key=='inner')): continue
                if kind(x,y) in(WALK,16) and at(D_as,x,y)>1.2 and ok(x,y,2.2) and GX0+8<x<GX1-8 and GY0+8<y<GY1-8: put(sp,x,y,.92+.2*rng.random(),2.2)
    # 산책로 따라 줄지은 나무
    RW=[(NS_E,7.2,{'zel2':3,'zel3':2,'dog1':1},(2.1,)),(NS_W,7.4,{'map1':2,'zel3':3,'dog2':1},(2.1,)),(NS_4,6.8,{'meta1':3,'meta2':2},(2.1,)),(NS_5,7,{'zel2':2,'map1':1,'dog1':1},(2.1,)),(W1,8,{'pine1':2,'pine2':2},(2.1,)),
        (P2N,8.4,{'pine1':3,'pine2':3,'zel2':2},(1.9,6.4)),(P2S,8,{'zel2':3,'map1':1,'dog1':2},(1.9,6.2)),(P2L,3.6,{'map1':2,'dog2':2},(1.6,)),(P4N,12,{'zel1':1,'zel2':2},(1.6,)),(P4E,8,{'dog1':3,'zel2':2,'map1':1},(1.9,6.2)),(P4S,11,{'zel2':2,'zel1':1},(1.9,)),(P4T,9,{'dog1':2,'zel2':2},(1.9,)),(P4U,7,{'dog1':2,'pine2':1},(1.9,)),(np.array([(-300.,-270.),(-158.,-140.)]),9,{'pine1':2,'pine2':1},(2.1,))]
    for p,w,mix,OF in RW:
        L_=LineString(spl(p)) if len(p)>2 else LineString(p)
        for of in OF:
            for sg in(-1,1):
                o=L_.parallel_offset(w/2+of,'left' if sg>0 else 'right'); o=max(o.geoms,key=lambda g:g.length) if hasattr(o,'geoms') else o
                for s in np.arange(2+(of>3)*3.3,o.length,6.6):
                    q=o.interpolate(s+rng.normal()*.6); x,y=q.x,q.y; n=pick(mix)
                    if kind(x,y) in(COVER,LAWN,BED) and at(dH,x,y)>.9 and at(dB,x,y)>3 and free(x,y) and ok(x,y,2.3): put(n,x,y,.88+.3*rng.random(),2.3)
    for i in range(5): put('zel3' if i%2 else 'dog1',169+i*13.2+3.8,122.4,1.0,2.0)                    # 4단지 광장 풀밭의 나무
    # 숲의 산책로: 121·210동 사이에서 119·204동 사이로 이어지는 소나무 숲
    for _ in range(900):
        x,y=rng.uniform(-60,132),rng.uniform(113,176)
        if kind(x,y) in(COVER,LAWN) and at(dH,x,y)>1. and at(dB,x,y)>3.5 and free(x,y) and ok(x,y,2.0): put(pick({'pine1':3,'pine2':3,'pine3':1}),x,y,.8+.35*rng.random(),2.0)
    # 단지 안 정원
    area=[(-335,-400,410,475)]
    for r,n_,mix,md,mb in((3.0,9000,{'zel2':3,'zel3':3,'map1':3,'dog1':2,'pine1':1.6,'pine2':1.4,'meta2':.8},1.6,4.2),(1.9,12000,{'map2':3,'dog2':3,'zel3':1,'pine3':1.6,'map1':1},1.1,2.6),(1.0,3000,{'thuja':1},.8,1.4)):
        for _ in range(n_):
            x,y=rng.uniform(-335,408),rng.uniform(-420,474)
            if not at(ins,x,y): continue
            k=kind(x,y)
            if k not in(COVER,FOREST) and not(k==LAWN and rng.random()<.10): continue
            if at(dH,x,y)<md or at(dB,x,y)<mb or at(dW,x,y)<1.5 or at(dRub,x,y)<1.5 or not free(x,y) or not ok(x,y,r): continue
            n=pick(mix); put(n,x,y,(.8+.4*rng.random())*(.9 if at(dB,x,y)<6 else 1),r)
    # 단지 밖 숲(일자산 쪽)과 둘레
    for _ in range(9000):
        x,y=rng.uniform(140,634),rng.uniform(-634,470)
        if kind(x,y)==FOREST and not at(ins,x,y) and at(dH,x,y)>1.5 and at(dB,x,y)>4 and ok(x,y,2.9): put(pick({'zel1':4,'zel2':3,'zel3':1,'pine1':1.2,'meta1':.7}),x,y,1.0+.5*rng.random(),2.9)
    nt=len(PT); print('나무',nt)
    # 관목: 길가 울타리, 건물 화단, 꽃 무리
    grid.clear(); B0=len(PT)
    for a in PT: 
        if a[0]<14: grid.setdefault((int(a[1]//10),int(a[2]//10)),[]).append((a[1],a[2],.45))
    def rows(o,step,fn):
        for s in np.arange(step*.5,o.length,step):
            q=o.interpolate(s); q2=o.interpolate(min(s+.1,o.length)); fn(q.x,q.y,math.atan2(q2.y-q.y,q2.x-q.x))
    def hed(n,rs,cond):
        def g(x,y,a):
            if kind(x,y) in(COVER,BED,LAWN) and at(dH,x,y)>.35 and at(dW,x,y)>.8 and cond(x,y) and free(x,y) and ok(x,y,rs): grid.setdefault((int(x//10),int(y//10)),[]).append((x,y,rs)); PT.append((ID[n],x,y,float(f(x,y))+.14,.9+.2*rng.random(),-a+rng.choice([0,math.pi]),rng.random()))
        return g
    fl=ND.gaussian_filter(rng.normal(size=(im.shape[0]//8+1,im.shape[1]//8+1)),2.2); fl/=fl.std(); fv=lambda x,y:fl[int((y-GY0)/S/8),int((x-GX0)/S/8)]
    for k,P in TP.items(): rows(P.buffer(1.25,join_style=2).exterior,1.55,hed('hedge',.62,lambda x,y:True)); rows(P.buffer(2.6,join_style=2).exterior,1.25,lambda x,y,a:hed(['aza','hyd','rose','gold','box1'][int(abs(fv(x,y))*2.3)%5],.55,lambda x,y:rng.random()<.8)(x,y,rng.random()*6))
    for i,(p,w,c) in enumerate(PATHS):
        L_=LineString(spl(p)) if len(p)>2 else LineString(p)
        for sg in(-1,1):
            for off,den in((.75,.62),(1.75,.45)):
                o=L_.parallel_offset(w/2+off,'left' if sg>0 else 'right'); o=max(o.geoms,key=lambda g:g.length) if hasattr(o,'geoms') else o
                if o.is_empty: continue
                rows(o,1.18,lambda x,y,a:(lambda v:hed('hyd' if v>1.25 else 'rose' if v>.75 else 'aza' if v>.35 else 'gold' if v>-.05 else 'box1' if v>-.6 else 'hedge',.52,lambda x,y:rng.random()<den and v>-1.5)(x,y,a))(fv(x,y)))
    for _ in range(15000):
        x,y=rng.uniform(-335,408),rng.uniform(-420,474)
        if at(ins,x,y) and kind(x,y)==COVER and at(dH,x,y)>.8:
            v=fv(x,y); 
            if abs(v)<.35: continue
            hed('hyd' if v>1.4 else 'rose' if v>1. else 'aza' if v>.35 else 'gold' if v>-.7 else 'box1',.72,lambda x,y:rng.random()<.75)(x,y,rng.random()*6.28)
    from furn import wallruns,CHEEK
    def soil(x,y,z): 
        k=fv(x,y); PT.append((ID['rose' if k>.9 else 'aza' if k>.3 else 'hedge' if k>-.4 else 'gold' if k>-1 else 'hyd'],x+rng.normal()*.05,y+rng.normal()*.08,z-.12,.82+.2*rng.random(),rng.random()*6.28 if k>-.4 or k<-1 else (math.pi/2 if rng.random()<.5 else -math.pi/2),rng.random()))
    fs=lambda x,y:float(f(x,y))
    for x0,a,b in wallruns():
        for y in np.arange(a+.6,b-.3,1.12): z=wtop(fs,x0,y); [soil(x0+o,y,z) for o in(.72,1.42)] if z-fs(x0-.3,y)>.5 else None
    for x0,a,b,x1 in CHEEK:
        south=any(abs(b-s_[1])<.1 for s_ in STR) or a==124; both=(a,b)==(122,126); yo=a-1. if south else b+1.
        for x in np.arange(x0+.8,x1-.4,1.12):
            z=(fs(163.5,123) if both else fs(max(x1+1,x),yo) if x1-x0<20 else fs(max(x0+2.4,x),yo))+.42; [soil(x,a+o,z) for o in ((.8,1.6,2.4,3.2) if both else (.72,1.36))]
    print('관목',len(PT)-B0); a=np.array(PT); np.savez(H+'/work/veg.npz',a=a.astype('f4')); return a
if __name__=='__main__':
    import time; t=time.time(); im_=cv2.imread(H+'/work/surf.png',0); D_as=ND.distance_transform_edt(im_!=ASPH)*.5; a=main(); print(np.bincount(a[:,0].astype(int)).tolist(),round(time.time()-t,1),'초')

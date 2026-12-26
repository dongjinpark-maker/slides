# 단지 바깥: 가까운 건물은 단지와 같은 재질(work/city.pkl), 먼 건물은 상자 묶음, 산과 강은 높이 자료로(assets/city.bin, city.webp)
from terr import *; from geo3 import *; from ao import *; import gzip, pickle, time, shapely
from shapely.strtree import STRtree
from shapely import points, contains_xy
LOTTE=xy(37.5125,127.1025); NAM=xy(37.5512,126.9882); R_=22000.
PEAK=[(37.5512,126.9882,240,700),(37.6587,126.9780,830,2600),(37.6987,127.0155,730,2000),(37.4450,126.9640,625,2200),(37.6330,126.9560,500,1600)]
def dems():
    d=dem().copy(); r0,r1,c1=int((38-37.745)*3600),int((38-37.30)*3600),int(.42*3600); full=d.shape; d=d[r0:r1,:c1]; lo=ND.minimum_filter(d,5); lo=ND.gaussian_filter(lo,2.); raw=ND.gaussian_filter(d,.6); sl=ND.gaussian_filter(np.hypot(*np.gradient(ND.gaussian_filter(lo,2.5)))/30,1.5); g=np.clip((sl-.07)/.06,0,1)*np.clip((lo-30)/25,0,1); sd=ND.maximum_filter(d,3)-ND.minimum_filter(d,3); w=ND.binary_opening((sd<.02)&(d<22),iterations=2); w=ND.binary_dilation(w,iterations=2); return [np.asarray(q,'f4') for q in(d,lo*(1-g)+raw*g,g,w)]+[(r0,)]
def main():
    rg=np.random.default_rng(12); d,gr,gn,wt,(r0,)=dems(); T0=time.time(); top=ND.maximum_filter(d,3)-gr; tk=lambda s:print(s,round(time.time()-T0,1),flush=True)
    def S(a,x,y): la,lo=ll(np.asarray(x,float),np.asarray(y,float)); return ND.map_coordinates(a,[(38-la)*3600-r0,(lo-127)*3600],order=1,mode='nearest')
    def west(x,y,h):                                                    # 자료가 없는 서쪽은 낮은 평지에 산 다섯 개
        la,lo=ll(x,y); m=np.clip((127.002-lo)/.004,0,1); q=np.full(np.shape(x),18.); 
        for a,b,H_,s in PEAK: px,py=xy(a,b); r=np.hypot(x-px,y-py)/s; q=np.maximum(q,18+(H_-18)*np.exp(-r*r*1.4)*(.8+.2*np.sin(x*.004+y*.002)*np.sin(y*.005)))
        return h*(1-m)+q*m,m
    # 녹지: 지도 자료의 공원·숲
    GR=[]; WA=[]
    for e in osm('area'):
        t=e.get('tags',{}); g=[geom(e)] if e.get('geometry') else [[xy(p['lat'],p['lon']) for p in m['geometry'] if p] for m in e.get('members',[]) if m.get('geometry') and m.get('role')!='inner']
        for q in g:
            if len(q)<4: continue
            p=Polygon(q).buffer(0)
            if p.is_empty: continue
            if t.get('leisure') in('park','pitch','track','recreation_ground') or t.get('natural') in('wood','scrub','grassland') or t.get('landuse') in('forest','grass','farmland','cemetery','recreation_ground'): GR.append(p)
            if t.get('natural')=='water': WA.append(p)
    GU=unary_union(GR); WU=unary_union(WA); shapely.prepare(GU); shapely.prepare(WU); tk('자료'); print('녹지',round(GU.area/1e6,2),'물',round(WU.area/1e6,3))
    # 색 지도 1024² (한 변 44km, 가운데로 갈수록 촘촘하게)
    N=1024; w=np.linspace(-1,1,N); f=lambda u:np.sign(u)*(np.abs(u)*.12+np.abs(u)**2.6*.88)*R_; X,Y=np.meshgrid(f(w),f(w)); h,m=west(X,Y,S(gr,X,Y)); g=S(gn,X,Y)*(1-m)+np.clip((h-60)/40,0,1)*m; wa=(S(wt,X,Y)>.45)&(m<.5); g=np.maximum(g,contains_xy(GU,X,Y)*1.); wa|=contains_xy(WU,X,Y); n=lambda s:np.interp(ND.gaussian_filter(rg.normal(size=(N,N)),s),[-.2/s,.2/s],[0,1])[...,None]
    cy=np.array([.60,.61,.60])*(.80+.34*n(1.0)); ro=rg.random((N,N))[...,None]; cy=np.where(ro>.80,np.array([.44,.56,.33])*(.8+.4*n(1.)),cy); fo=np.array([.26,.44,.17])*(.78+.44*n(1.6)); c=cy*(1-g[...,None])+fo*g[...,None]; c=np.where(wa[...,None],np.array([.30,.50,.62]),c); im=(np.clip(c,0,1)*255).astype('u1')
    al=np.where(wa,0,255).astype('u1'); from PIL import Image; os.makedirs(H+'/assets',exist_ok=True); Image.fromarray(np.dstack([im,al])[::-1]).save(H+'/assets/city.webp',quality=88,method=6)
    # 땅 높이 격자
    K=256; w=np.linspace(-1,1,K+1); XX,YY=np.meshgrid(f(w),f(w)); hh,_=west(XX,YY,S(gr,XX,YY)); hw=(S(wt,XX,YY)>.45); inn=(np.abs(XX)<560)&(np.abs(YY)<560); hh=np.where(inn,-30,hh)
    # 건물
    T_=[]; B=[]; SB=SITE.union(unary_union(list(RD.values()))).buffer(5)
    for e in osm('bld'):
        if e['type']!='way' or not e.get('geometry'): continue
        q=geom(e)
        if len(q)<4: continue
        p=Polygon(q).buffer(0)
        if p.is_empty or p.area<25 or p.geom_type!='Polygon' or p.intersects(SB): continue
        t=e.get('tags',{}); x,y=p.centroid.x,p.centroid.y; k=t.get('building'); 
        try: fl=float(t.get('building:levels') or 0)
        except: fl=0
        H_=fl*2.95+1.5 if fl else max(6.,float(S(top,np.array([x]),np.array([y]))[0])*1.15) if k!='apartments' else 30.; B.append((p,H_,k))
    tr=STRtree([b[0] for b in B]); G=[]; tk('색');rw=unary_union([LineString(geom(e)).buffer(9) for e in osm('hwy') if e.get('geometry') and len(geom(e))>1 and e['tags'].get('highway') in('primary','secondary','tertiary','motorway','trunk')]); 
    from shapely.prepared import prep; rw=prep(rw); gp=prep(GU.buffer(12)); sp=prep(SB)
    for ring_,st in((2600,27.),(7500,62.)):
        u=np.arange(-ring_,ring_,st); a,b=np.meshgrid(u,u); a=a+rg.uniform(-.22,.22,a.shape)*st; b=b+rg.uniform(-.22,.22,b.shape)*st; r=np.maximum(np.abs(a),np.abs(b)); k=(r<ring_) if ring_==2600 else (r>=2600); a,b=a[k],b[k]; t=S(top,a,b); gg=S(gn,a,b); ww=S(wt,a,b); ok=(t>3.2)&(gg<.25)&(ww<.1); a,b,t=a[ok],b[ok],t[ok]; pr=rg.random(len(a))<(.82 if st<50 else .62); a,b,t=a[pr],b[pr],t[pr]; print('후보',len(a))
        for x,y,q in zip(a,b,t):
            pt=Point(x,y)
            if ring_==2600 and (gp.contains(pt) or rw.contains(pt) or sp.contains(pt.buffer(8)) or sp.intersects(pt.buffer(14))): continue
            tall=q>17; hgt=float(np.clip(q*(1.25 if tall else 1.05)+rg.normal()*2,5,105)); wd,dp=(rg.uniform(30,52),rg.uniform(11,14)) if tall and st>50 else (rg.uniform(18,24),rg.uniform(11,14)) if tall else (rg.uniform(10,17),rg.uniform(9,14)); wd*=1.5 if st>50 and not tall else 1; an=math.degrees(-.0)+(rg.choice([0,0,90]) if ring_==2600 else rg.choice([0,20,90,-15])); p=affinity.rotate(box(x-wd/2,y-dp/2,x+wd/2,y+dp/2),an)
            if ring_==2600 and len(tr.query(p.buffer(5),predicate='intersects')): continue
            G.append((p,hgt,'apartments' if tall else 'house'))
    tk('채움'); print('지도 건물',len(B),'채운 건물',len(G)); A_=M(); I=[]; near=0; cb=np.array([[p.centroid.x,p.centroid.y] for p,_,_ in B+G]); ZB=west(cb[:,0],cb[:,1],S(gr,cb[:,0],cb[:,1]))[0].tolist()
    lay=dict(apartments=(3,4,12,13,14),school=(23,)); hs=sampler(np.load(H+'/work/h.npy'))
    for i,(p,H_,k) in enumerate(B+G):
        x,y=p.centroid.x,p.centroid.y; x0,y0,x1,y1=p.bounds; r=rg.random()
        if x0>GX0+6 and x1<GX1-6 and y0>GY0+6 and y1<GY1-6:
            near+=1; z=hs(x,y); L=int(rg.choice(lay.get(k,(23,23,23,20) if H_<26 else (12,19,3)))); q=p.simplify(.4); q=q if q.geom_type=='Polygon' else p; tint=['ffffff','fbeedd','f1e3d2','e4e6e6','f0d9c9','d9c3b2'][i%6] if k!='apartments' else ['ffffff','fff4e6','f2f6fa'][i%3]; H2=round(H_/2.9)*2.9 if L in(3,4,12,13,14) else round(H_/3)*3+.6; A_.slab(Polygon(q.exterior.coords),z-1.5,z+H2,bot=False,top=False,c=tint,layer=16+(L-0) if L<16 else L+16,rough=.8); t2=Polygon(q.exterior.coords); A_.slab(t2,z+H2-.02,z+H2,bot=False,side=False,c=['8fb08a','b9bcbb','a7aaa8','6e8f6a'][i%4],layer=9,rough=.9); 
            t3=t2.buffer(-min(4,math.sqrt(p.area)*.28)); 
            if not t3.is_empty and t3.geom_type=='Polygon' and t3.area>9: A_.slab(t3,z+H2,z+H2+2.6,bot=False,c='e6e6e2',layer=36,rough=.8)
        else:
            m=p.minimum_rotated_rectangle; c=np.array(m.exterior.coords)[:4]; e1,e2=c[1]-c[0],c[2]-c[1]; l1,l2=np.linalg.norm(e1),np.linalg.norm(e2); 
            if l1<l2: e1,l1,l2=e2,l2,l1
            f_=min(1,p.area/max(m.area,1)); z=ZB[i]; I.append((x,y,z-6,l1,l2*max(.45,f_),H_+6,math.atan2(e1[1],e1[0]),(0 if k=='apartments' else 1)+r*.98))
    I=np.array(I,'f4'); I=I[np.argsort(-(I[:,5]-4)*np.sqrt(I[:,3])/np.hypot(I[:,0],I[:,1]))]; print('가까운',near,'먼',len(I)); J=dict(n=K+1,m=len(I),R=R_,lotte=[float(LOTTE[0]),float(-LOTTE[1]),float(S(gr,np.array([LOTTE[0]]),np.array([LOTTE[1]]))[0])],nam=[float(NAM[0]),float(-NAM[1])]); hb=np.round(hh*10).astype('i2').tobytes(); hb+=b'\0'*(-len(hb)%4); J['bo']=len(hb); open(H+'/assets/city.bin','wb').write(gzip.compress(hb+I.tobytes(),9,mtime=0)); json.dump(J,open(H+'/assets/city.json','w')); pickle.dump(A_.get(),open(H+'/work/city.pkl','wb')); print('면',len(A_.get()[5]),os.path.getsize(H+'/assets/city.bin')//1024,'KB',os.path.getsize(H+'/assets/city.webp')//1024,'KB')
if __name__=='__main__': import time; t=time.time(); main(); print(round(time.time()-t,1),'초')

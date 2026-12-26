# 바닥 메시: 면 경계를 한꺼번에 삼각 분할해 틈이 없게 하고, 높이가 다른 경계에는 경계석을 세운다 → work/ground.npz, surf.png
from terr import *; import triangle as TR, time, shapely
from shapely.strtree import STRtree
from geo3 import *
LV={LAWN:.17,BED:.19,COVER:.17,FOREST:.17,ASPH:0.,PEB:-.35,BLACK:.085,TURF:.12}; lev=lambda c:LV.get(c,.12)
CITY,ROADK=16,17
def outer():                                                      # 단지 밖: 둘레 도심 바닥(16)과 동쪽 숲(12)
    import cv2
    B=box(GX0+4,GY0+4,GX1-4,GY1-4); E=Polygon([(400,470),(640,470),(640,-640),(140,-640),(140,-285),(352,-262),(352,-60),(384,0),(400,95),(410,335)]); return B,E
def regions():
    R=flat(); B,E=outer(); u=unary_union([p for c,p,t in R]+[ALLT,LOWP]); rest=B.difference(u); W=unary_union(WALKS+list(RD.values())); O=[]
    for c,g in((FOREST,rest.intersection(E)),(CITY,rest.difference(E))):
        for p in (g.geoms if hasattr(g,'geoms') else [g]):
            if p.geom_type=='Polygon' and p.area>4: O.append((c,p,None))
    return R+O
def tri(R,h):
    t0=time.time(); G=1/16; ls=[]
    for p in [p for c,p,t in R]+list(TP.values())+[v['c'] for v in PIL.values()]+[box(*r) for n,rs,hh,*_ in LOW if hh for r in rs]:
        for g in (p.geoms if hasattr(p,'geoms') else [p]): ls.append(LineString(g.exterior.coords)); ls+=[LineString(i.coords) for i in g.interiors]
    for n,g,d,k in WATERS:                                              # 물 바닥이 깊어지는 선
        for o in(.5,1.2,3.):
            q=g.buffer(-o).simplify(.1)
            for z in (q.geoms if hasattr(q,'geoms') else [q]):
                if not z.is_empty and z.area>.5: ls.append(LineString(z.exterior.coords))
    U=shapely.union_all(np.array(ls,object),grid_size=G); U=shapely.union_all(np.array([l.segmentize(8) for l in U.geoms],object),grid_size=G)
    V={}; S=set()
    vi=lambda p:V.setdefault((round(p[0]*16),round(p[1]*16)),len(V))
    for l in (U.geoms if hasattr(U,'geoms') else [U]):
        c=l.coords
        for a,b in zip(c[:-1],c[1:]):
            i,j=vi(a),vi(b)
            if i!=j: S.add((min(i,j),max(i,j)))
    # 높이가 굽은 자리에는 점을 더 넣는다
    k=np.zeros(h.shape); k[1:-1]=np.abs(h[2:]+h[:-2]-2*h[1:-1]); k[:,1:-1]=np.maximum(k[:,1:-1],np.abs(h[:,2:]+h[:,:-2]-2*h[:,1:-1])); jj,ii=np.mgrid[0:h.shape[0],0:h.shape[1]]; want=(k>.045)|((k>.012)&(jj%2==0)&(ii%2==0))|((jj%4==0)&(ii%4==0)); want&=ras([SITE]); q=np.stack([ii[want]*GS+GX0,jj[want]*GS+GY0],1).astype(float); sg=[LineString(c) for l in (U.geoms if hasattr(U,'geoms') else [U]) for c in zip(l.coords[:-1],l.coords[1:])]; d=STRtree(sg).query_nearest(shapely.points(q),return_distance=True,all_matches=False); far=np.zeros(len(q),bool); far[d[0][0]]=d[1]>.9; q=q[far]
    P=np.vstack([np.array(list(V.keys()))/16.,q]); S=np.array(sorted(S)); print('더 넣은 점',len(q)); print('점',len(P),'선',len(S),round(time.time()-t0,1)); o=TR.triangulate(dict(vertices=P,segments=S),'pa90'); sl=np.linalg.norm(P[S[:,0]]-P[S[:,1]],axis=1); print('짧은 변',(sl<.15).sum(),'삼각',len(o['triangles']),round(time.time()-t0,1)); return o['vertices'],o['triangles']
def main():
    R=regions(); h=np.load(H+'/work/h.npy'); f=sampler(h); V,F=tri(R,h); C=V[F].mean(1); tree=STRtree([p for c,p,t in R]); own=np.full(len(F),-1); q=tree.query(shapely.points(C),predicate='intersects'); own[q[0]]=q[1]
    miss=np.where(own<0)[0]; inB=shapely.contains_xy(unary_union([SOLID,LOWP]).buffer(.05),C[miss]); miss=miss[~inB]
    if len(miss): n=tree.query_nearest(shapely.points(C[miss]),return_distance=True,all_matches=False); d=n[1]; own[miss[n[0][0]]]=np.where(d<1.2,n[0][1],-1)
    ok=own>=0; F=F[ok]; own=own[ok]; K=np.array([r[0] for r in R])[own]; TI=np.array([hexc(r[2] or 'ffffff') for r in R]); 
    a=V[F]; ar=(a[:,1,0]-a[:,0,0])*(a[:,2,1]-a[:,0,1])-(a[:,2,0]-a[:,0,0])*(a[:,1,1]-a[:,0,1]); F=np.where(ar[:,None]>0,F,F[:,::-1])
    L=np.array([LV.get(c,.12) if c<16 else 0. if c==18 else .02 for c in range(19)]); z=f(V[:,0],V[:,1])
    # 물 바닥은 가운데로 갈수록 깊게
    dep=np.zeros(len(V))
    for n,g,d,k in WATERS: pts=shapely.points(V); m=shapely.contains(g.buffer(.01),pts); dd=shapely.distance(g.exterior if g.geom_type=='Polygon' else g.boundary,pts[m]); dep[m]=-np.clip(dd/1.2,0,1)*d
    key=F*18+K[:,None]; tid=own[:,None]*np.ones(3,int); kk=np.stack([F.ravel(),K.repeat(3),np.where(np.array([r[2] is not None for r in R])[own],own,-1).repeat(3)],1); u,inv=np.unique(kk,axis=0,return_inverse=True); vi,kc,ow=u.T; X=V[vi]; Lz=L[kc].copy(); wet=np.isin(kc,(PEB,))&(dep[vi]<-1e-4); Lz[wet]=0.02+dep[vi][wet]; Lz[np.isin(kc,(BLACK,))]=.085; edge=np.isin(kc,(PEB,))&~wet; Lz[edge]=.0
    P=np.c_[X,z[vi]+Lz]; e=1.; N=nrm(np.c_[-(f(X[:,0]+e,X[:,1])-f(X[:,0]-e,X[:,1]))/2,-(f(X[:,0],X[:,1]+e)-f(X[:,0],X[:,1]-e))/2,np.ones(len(X))]); col=np.where(ow[:,None]>=0,TI[ow],1.); FF=inv.reshape(-1,3); print('바닥 꼭짓점',len(P),'면',len(FF))
    # 경계석: 이웃한 두 삼각형의 높이 종류가 다르면
    E=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1); tk=np.tile(np.arange(len(F)),3); o=np.lexsort((E[:,1],E[:,0])); E,tk=E[o],tk[o]; same=(E[1:]==E[:-1]).all(1); i=np.where(same)[0]; ea,t1,t2=E[i],tk[i],tk[i+1]; k1,k2=K[t1],K[t2]; soft=np.array([LAWN,BED,COVER,FOREST]); s1,s2=np.isin(k1,soft),np.isin(k2,soft); m1=np.isin(k1,(PEB,)); m2=np.isin(k2,(PEB,)); road1,road2=k1==ASPH,k2==ASPH; cb=((s1!=s2)|(road1!=road2))&~m1&~m2; M_=M(); CC=C[ok]
    for (a_,b_),ta,tb in zip(ea[cb],t1[cb],t2[cb]):
        ka,kb=K[ta],K[tb]; hi,lo=(ta,tb) if L[ka]>=L[kb] else (tb,ta)
        if K[hi]>=16 or K[lo]>=16: continue
        A,B=V[a_],V[b_]; d=B-A; l=np.linalg.norm(d); 
        if l<.02: continue
        d/=l; n=np.array([-d[1],d[0]]); n=n if (CC[hi]-A)@n>0 else -n; w=.16 if K[lo]==ASPH else .11; za,zb=z[a_],z[b_]; tp=L[K[hi]]+.03; bt=L[K[lo]]-.08; c='c3c6c6' if K[lo]==ASPH else 'cfd0cc'
        if d[0]*n[1]-d[1]*n[0]<0: A,B,za,zb=B,A,zb,za; d=-d
        p=lambda q,zz,o_:(q[0]+n[0]*o_,q[1]+n[1]*o_,zz); kw=dict(c=c,layer=21+16,rough=.75); M_.quad(p(A,za+bt,0),p(B,zb+bt,0),p(B,zb+tp,0),p(A,za+tp,0),**kw); M_.quad(p(A,za+tp,0),p(B,zb+tp,0),p(B,zb+tp,w),p(A,za+tp,w),**kw)
        if K[hi]!=ASPH and K[lo]!=ASPH: M_.quad(p(B,zb+tp-.05,w),p(A,za+tp-.05,w),p(A,za+tp,w),p(B,zb+tp,w),**kw)
    cu=M_.get(); print('경계석',len(cu[5])); rg=np.random.default_rng(1); a=rg.dirichlet([1,1,1],len(F)); q=(V[F]*a[:,:,None]).sum(1); zz=(z[F]*a).sum(1)-f(q[:,0],q[:,1]); ins_=shapely.contains_xy(SITE,q); print('그린 바닥과 걷는 높이 차: 95%%',np.percentile(np.abs(zz[ins_]),[50,95,99.5]).round(3))
    # 표면 지도 0.5m: 발소리, 풀 심기, 갈 수 있는 곳
    S=.5; nx,ny=int((GX1-GX0)/S),int((GY1-GY0)/S); im=np.full((ny,nx),255,'u1'); 
    for c,p,t in R: qf=lambda r:np.int32(np.round(np.stack([(np.array(r)[:,0]-GX0)/S*16-8,(np.array(r)[:,1]-GY0)/S*16-8],1))); cv2.fillPoly(im,[qf(p.exterior.coords)]+[qf(i.coords) for i in p.interiors],int(c),cv2.LINE_8,4)
    for g,b in((unary_union([SOLID,LOWP]),40),):
        for p in g.geoms: cv2.fillPoly(im,[np.int32(np.round(np.stack([(np.array(r.coords)[:,0]-GX0)/S*16-8,(np.array(r.coords)[:,1]-GY0)/S*16-8],1))) for r in [p.exterior,*p.interiors]],b,cv2.LINE_8,4)
    cv2.imwrite(H+'/work/surf.png',im); np.savez(H+'/work/ground.npz',p=P,n=N,c=col,k=kc,f=FF,cp=cu[0],cn=cu[1],cu=cu[2],cc=cu[3],cm=cu[4],cf=cu[5]); print('끝',im.shape)
if __name__=='__main__': t=time.time(); main(); print(round(time.time()-t,1),'초')

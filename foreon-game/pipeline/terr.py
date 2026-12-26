# 땅 높이: DEM에서 건물·나무를 걷어 낸 완만한 경사 + 평평해야 할 자리(건물, 광장, 연못) + 둔덕. 2m 격자
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from plan import *; import tifffile
from scipy import ndimage as ND; import cv2
GX0,GY0,GX1,GY1,GS=-600,-640,640,720,2
NX,NY=(GX1-GX0)//GS+1,(GY1-GY0)//GS+1
def dem():
    a=tifffile.imread(H+'/../foreon-walk/ref/dem/Copernicus_DSM_COG_10_N37_00_E127_00_DEM.tif').astype('f4'); return a
_D=dem()
def demxy(a,x,y): la,lo=ll(np.asarray(x,float),np.asarray(y,float)); return ND.map_coordinates(a,[(38-la)*3600,(lo-127)*3600],order=1)
def ras(gs,s=GS):                                                # 면들을 격자에 칠한다
    m=np.zeros((NY,NX),'u1'); k=8
    for g in gs:
        for p in (g.geoms if hasattr(g,'geoms') else [g]):
            if p.geom_type!='Polygon' or p.is_empty: continue
            q=lambda c:np.int32(np.round(np.stack([(np.array(c)[:,0]-GX0)/s*256,(np.array(c)[:,1]-GY0)/s*256],1))); cv2.fillPoly(m,[q(p.exterior.coords)]+[q(i.coords) for i in p.interiors],255,cv2.LINE_8,8)
    return m>0
sm=lambda t:(lambda u:u*u*(3-2*u))(np.clip(t,0,1))
def base(y): return np.interp(y,[-700,-440,-330,-150,0,470,760],[30.6,31.4,31.7,30.8,29.0,23.4,22.6])     # 1·2·3단지 땅: 북쪽으로 100m 에 1.2m 씩 낮아진다
def westd(x): return np.interp(x,[-380,-340,-170,-135],[-1.9,-1.5,-.1,0.])                                # 양재대로 쪽으로 낮아지는 만큼(약 1.5%)
def build(R):
    from scipy.sparse import coo_matrix; from scipy.sparse.linalg import spsolve
    X,Y=np.meshgrid(np.arange(NX)*GS+GX0,np.arange(NY)*GS+GY0); lo=ND.gaussian_filter(ND.minimum_filter(_D,5),1.8); out=demxy(lo,X,Y); XW=np.vectorize(xw)(Y[:,0])[:,None]
    rowW=(Y>=WY0)&(Y<=WY1); Bs=rowW&(X>=XW+2); As=rowW&(X<=XW)                                          # 옹벽 동쪽(B)과 서쪽(A)
    s=ND.gaussian_filter1d(np.clip((X-XW-2-4)/78,0,1),3,axis=1); lift=np.where(Bs,1.,np.where(As,0.,s))*np.where(Y>334,1-sm((Y-334)/110),np.where(Y<-272,1-sm((-272-Y)/90),1.)); D=base(Y)+westd(X)+LIFT*lift
    XX=np.vectorize(xx)(Y[:,0])[:,None]; rowX=(Y>=XY0)&(Y<=XY1); Bx=rowX&(X>=XX+2)&(X<60); Ax=rowX&(X<=XX); side2=np.where(Bx,2,np.where(Ax,1,0))                       # 양재대로 쪽 옹벽: 동쪽(B)이 한 층 높다
    up=np.where(X>=XX+2,1.,np.where(Y>200,np.clip((X+300)/152,0,1)*sm((Y-396)/58),np.where(Y<-200,np.clip((X+270)/122,0,1)*sm((-262-Y)/80),0.))); D=D-LIFT*(1-up)                 # 남북 양 끝의 길은 옆으로 완만하게 이어진다
    ds=ND.distance_transform_edt(~ras([SITE.buffer(26),box(100,-300,300,340)]))*GS; t=sm(ds/115); D=D*(1-t)+out*t                              # 단지 밖은 원래 지형으로 이어진다
    F=[(P.buffer(1.6),9) for P in TP.values()]+[(box(*r).buffer(2),8) for n,rs,hh,*_ in LOW for r in rs]+[(g.buffer(2.5),6) for n,g,d,k in WATERS if n not in('stream','creek2')]+[(g.buffer(1.5),5) for g in TEAP[1:]]+[(Polygon([(-26,-10),(20,-10),(20,18),(-26,18)]).union(WATERS[0][1].buffer(3)),9),(ell(-263,74,50),12),(rect(200,88,246,114),8),(rect(-52,-112,-22,-99),6),(rect(66,-201,119,-166),8),(rect(-250,152,-218,210),8),(rect(296,302,319,320),6),(rect(-101,-305,-79,-291),6),(rect(-131,28,-98,62),8),(rect(203,410,232,440),6)]
    side=np.where(Bs,2,np.where(As,1,0)); s12=side+4*side2
    pad=np.zeros((NY,NX),bool); gd=np.sqrt(((np.gradient(base(Y),GS,axis=0))**2)+(np.gradient(westd(X),GS,axis=1))**2)
    for g,w in F:                                                 # 건물·광장·연못 자리는 그 자리 가운데 높이로 평평하게
        x0,y0,x1,y1=g.bounds; m=w*1.6; i0,i1=max(int((x0-m-GX0)/GS),0),min(int((x1+m-GX0)/GS)+2,NX); j0,j1=max(int((y0-m-GY0)/GS),0),min(int((y1+m-GY0)/GS)+2,NY); q=np.s_[j0:j1,i0:i1]; sub=ras([g])[q]
        if not sub.any(): continue
        sd=s12[q]; k=np.bincount(sd[sub]).argmax(); sub&=sd==k; d=ND.distance_transform_edt(~sub)*GS; c=D[q][sub].mean(); D[q][sub]=c; pad[q]|=sub
    green=ras([p for c,p,t in R if c in(LAWN,BED,COVER,FOREST)]); hard=ras([p for c,p,t in R if c not in(LAWN,BED,COVER,FOREST)])
    free=~pad&ras([SITE.buffer(-1)]); al=np.where(hard|~green,(GS/16.)**2,1e-4); al[hard&(((Y>326)&(Y<336))|((Y>-275)&(Y<-266)))&(X>146)&(X<250)]=1.                    # 길은 설계 높이에 느슨하게 묶고(16m), 녹지는 묶지 않는다
    h=D.copy(); idx=np.full(h.shape,-1); idx[free]=np.arange(free.sum()); jj,ii=np.where(free); n=len(jj); dg=al[free].copy(); rhs=al[free]*D[free]; I=[];J=[]      # 녹지만 둘레 높이에서 팽팽하게 이어 가장 완만하게 채운다
    for dj,di in((0,1),(0,-1),(1,0),(-1,0)):
        a,b=jj+dj,ii+di; ok=(side[jj,ii]*side[a,b]!=2)&(side2[jj,ii]*side2[a,b]!=2); dg+=ok; f_=ok&free[a,b]; fx=ok&~free[a,b]; rhs[fx]+=D[a[fx],b[fx]]; I.append(np.where(f_)[0]); J.append(idx[a[f_],b[f_]])
    I,J=np.concatenate(I),np.concatenate(J); dg=np.maximum(dg,1e-6); K=coo_matrix((np.r_[dg,-np.ones(len(I))],(np.r_[np.arange(n),I],np.r_[np.arange(n),J])),shape=(n,n)).tocsr(); h[free]=spsolve(K,rhs)
    # 계단과 경사로 자리
    at=lambda x:int((x-GX0)/GS); 
    for x0,a,b in STR:
        for y in range(a,b+1,2): j=int((y-GY0)/GS); za,zb=h[j,at(x0)],h[j,at(x0+RUN)]; [h.__setitem__((j,at(x0)+i),za+(zb-za)*i*GS/RUN-.4) for i in range(1,RUN//GS)]
    x0,a,b,x1=RMP
    for y in range(a,b+1,2): j=int((y-GY0)/GS); za,zb=h[j,at(x0)],h[j,at(x1)]; n_=(x1-x0)//GS; h[j,at(x0):at(x1)+1]=za+(zb-za)*np.arange(n_+1)/n_
    # 녹지의 낮은 둔덕
    nb=ND.distance_transform_edt(green&~hard&~pad&ras([SITE])&~ras([box(x-1,a,x+3,b) for x,a,b in wallruns()]+[box(x0,a,x1,b) for x0,a,b,x1 in CHEEK]+[FZ.buffer(3)]))*GS; rng=np.random.default_rng(5); n1=ND.gaussian_filter(rng.normal(size=(NY,NX)),11/GS); n1/=n1.std(); h=h+np.clip(.45+.55*n1,0,1.6)*np.clip((nb-2.)/7,0,1)**1.3*.75
    return h.astype('f4')
def sampler(h):
    def f(x,y): x=np.asarray(x,float); y=np.asarray(y,float); r=ND.map_coordinates(h,[np.atleast_1d((y-GY0)/GS),np.atleast_1d((x-GX0)/GS)],order=1,mode='nearest'); return float(r[0]) if x.ndim==0 else r
    return f
def slope(h):                                                      # 길마다 경사(%)를 잰다
    f=sampler(h); O=[]
    for i,(p,w,c) in enumerate(PATHS): l=LineString(spl(p)) if len(p)>2 else LineString(p); s=np.arange(0,l.length,2.); q=np.array([(a.x,a.y) for a in (l.interpolate(v) for v in s)]); z=f(q[:,0],q[:,1]); g=np.abs(z[2:]-z[:-2])/4*100; k=int(g.argmax()); O.append((i,round(l.length),round(float(g.mean()),1),round(float(g.max()),1),q[k+1].round().tolist(),round(float(np.ptp(z)),1)))
    return O
if __name__=='__main__':
    import time; t=time.time(); R=flat(); h=build(R); np.save(H+'/work/h.npy',h); print(h.shape,h.min(),h.max(),round(time.time()-t,1),'초'); f=sampler(h); im=(np.clip((h-18)/22,0,1)*255).astype('u1')[::-1]; cv2.imwrite(H+'/work/h.png',cv2.applyColorMap(im,cv2.COLORMAP_VIRIDIS))
    print('길 번호, 길이, 평균 경사%, 최대 경사%, 자리, 높이 차'); [print(*o,end=' | ') for o in slope(h)]; print(); print({k:round(f(P.centroid.x,P.centroid.y),1) for k,P in TP.items()})

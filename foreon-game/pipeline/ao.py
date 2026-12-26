# 하늘이 보이는 정도(하늘빛 가림)와 햇빛 닿는 바닥 → work/ao.png(R 가림, G 둘레 햇빛 바닥). 점마다 쓰는 함수 vis()
from terr import *; import numba as nb
EL,AZ=54.3,104.9; _a=math.radians(105.83-AZ); SUN=np.array([math.cos(math.radians(EL))*math.cos(_a),math.cos(math.radians(EL))*math.sin(_a),math.sin(math.radians(EL))])      # 게임 좌표의 해 방향 (x 동쪽, y 북쪽, z 위)
def field():
    h=np.load(H+'/work/h.npy'); S=1; nx,ny=GX1-GX0,GY1-GY0; X,Y=np.meshgrid(np.arange(nx)+GX0+.5,np.arange(ny)+GY0+.5); g=sampler(h)(X.ravel(),Y.ravel()).reshape(X.shape); hf=g.copy()
    def fill(P,z): m=np.zeros(hf.shape,'u1'); cv2.fillPoly(m,[np.int32(np.round((np.array(P)-[GX0,GY0])*16-8))],1,cv2.LINE_8,4); hf[m>0]=np.maximum(hf[m>0],z)
    for k,t in T.items(): P=t['poly']; fill(P,float(sampler(h)(P[:,0],P[:,1]).max())+t['fl']*2.9+2.2)
    for n,rs,hh,*_ in LOW:
        for r in rs: fill([(r[0],r[1]),(r[2],r[1]),(r[2],r[3]),(r[0],r[3])],float(sampler(h)((r[0]+r[2])/2,(r[1]+r[3])/2))+hh)
    v=np.load(H+'/work/veg.npz')['a'] if os.path.exists(H+'/work/veg.npz') else np.zeros((0,7)); from veg import HT,NM; tr=np.zeros(hf.shape,'f4')     # 나무 갓: 반쯤 비치는 층
    for a in v:
        n=NM[int(a[0])]; 
        if n not in HT or a[0]>=14: continue
        r=HT[n]['r']*a[4]*.8; z=a[3]+HT[n]['h']*a[4]*.8; i0,i1,j0,j1=int(a[1]-r-GX0),int(a[1]+r-GX0)+2,int(a[2]-r-GY0),int(a[2]+r-GY0)+2; i0,j0=max(i0,0),max(j0,0); s=np.s_[j0:j1,i0:i1]; m=((X[s]-a[1])**2+(Y[s]-a[2])**2)<r*r; tr[s]=np.where(m,np.maximum(tr[s],z),tr[s])
    return g.astype('f4'),hf.astype('f4'),tr
DS=np.array([1.5,2.6,4,6,9,13,18,25,34,46,62,84,115,150],'f4')
@nb.njit(parallel=True,fastmath=True)
def vis(P,N,hf,tr,DS,na=20,ne=9):
    n=P.shape[0]; O=np.ones(n,np.float32); H_,W=hf.shape
    for i in nb.prange(n):
        x,y,z=P[i]; nx,ny,nz=N[i]; s=0.; t=0.
        for a in range(na):
            th=(a+.5)*2*np.pi/na; c,d=np.cos(th),np.sin(th); hm=-9.; ht=-9.
            for q in DS:
                u=int(x+c*q-GX0); v=int(y+d*q-GY0)
                if u<0 or v<0 or u>=W or v>=H_: break
                k=(hf[v,u]-z)/q; hm=max(hm,k); k=(tr[v,u]-z)/q; ht=max(ht,k)
            for e in range(ne):
                el=(e+.5)*np.pi/2/ne; ce,se=np.cos(el),np.sin(el); w=nx*c*ce+ny*d*ce+nz*se
                if w<=0: continue
                w*=ce; t+=w; tn=se/ce
                if tn>hm: s+=w*(1. if tn>ht else .45)
        O[i]=s/max(t,1e-6)
    return O
@nb.njit(parallel=True,fastmath=True)
def sunv(P,hf,tr,s):
    n=P.shape[0]; O=np.ones(n,np.float32); H_,W=hf.shape; L=np.hypot(s[0],s[1])
    for i in nb.prange(n):
        x,y,z=P[i]; q=1.5; o=1.
        while q<170:
            u=int(x+s[0]/L*q-GX0); v=int(y+s[1]/L*q-GY0)
            if u<0 or v<0 or u>=W or v>=H_: break
            zz=z+q*s[2]/L
            if hf[v,u]>zz: o=0.; break
            if tr[v,u]>zz and tr[v,u]-6.5<zz: o=min(o,.25)
            q+=1.
        O[i]=o
    return O
def main():
    import time; t=time.time(); g,hf,tr=field(); np.savez(H+'/work/field.npz',g=g,hf=hf,tr=tr); ny,nx=g.shape; X,Y=np.meshgrid(np.arange(nx)+GX0+.5,np.arange(ny)+GY0+.5); P=np.stack([X,Y,g+.3],2).reshape(-1,3).astype('f4'); N=np.tile(np.array([0,0,1],'f4'),(len(P),1)); a=vis(P,N,hf,tr,DS).reshape(g.shape); s=sunv(P,hf,tr,SUN.astype('f4')).reshape(g.shape); b=hf-g>2; w=~b
    fillb=lambda a,sg:ND.gaussian_filter(a*w,sg)/np.maximum(ND.gaussian_filter(w.astype('f4'),sg),1e-3); a=np.where(b,fillb(a,1.5),ND.gaussian_filter(a,.6)); sb=fillb(s,7); o1=np.zeros(g.shape,'u1')
    for v_ in PIL.values():                                      # 필로티 안쪽 바닥: 바깥 변에서 멀수록 어둡다
        for p in (v_['o1'].geoms if hasattr(v_['o1'],'geoms') else [v_['o1']]):
            if not p.is_empty: cv2.fillPoly(o1,[np.int32(np.round((np.array(p.exterior.coords)-[GX0,GY0])*16-8))],1,cv2.LINE_8,4)
    di=ND.distance_transform_edt(b); a=np.where(o1>0,a*(.52+.40*np.exp(-di/3.)),a); sb=np.where(o1>0,sb*np.exp(-di/9),sb); im=np.dstack([s*0,sb,a]); cv2.imwrite(H+'/work/ao.png',(np.clip(im,0,1)*255+.5).astype('u1')); print('해 닿는 바닥',s[w].mean().round(3),'하늘',a[w].mean().round(3),round(time.time()-t,1),'초')
if __name__=='__main__': main()

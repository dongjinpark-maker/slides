# 세계 묶기: 모든 모양을 64m 칸으로 나눠 24바이트 꼭짓점으로 → assets/world.bin(gz) + world.json, veg.bin
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from geo import *; import numpy as np, gzip, pickle, glob, cv2; from ao import vis,DS,SUN; from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
CS=64.; SC=163.835
class Bin:
    def __init__(s): s.b=[]; s.n=0
    def add(s,a): a=np.ascontiguousarray(a); r=[s.n,int(a.size)]; q=a.tobytes(); q+=b'\0'*(-len(q)%4); s.b.append(q); s.n+=len(q); return r
    def save(s,f): d=b''.join(s.b); z=gzip.compress(d,9,mtime=0); open(f,'wb').write(z); print(os.path.basename(f),round(len(d)/1e6,1),'→',round(len(z)/1e6,2),'MB')
def load():
    fd=np.load(H+'/work/field.npz'); O={}; S=pickle.load(open(H+'/work/bld.pkl','rb')); TS=S['ts']; COL=list(S['col']); EX={}
    def norm(g,ao=None,off=1.3):
        p,n,u,c,m,f=g; u=u.copy(); 
        for l in np.unique(m[:,0]):
            if l in TS: q=m[:,0]==l; u[q]/=TS[l]
        u[:,1]*=-1
        # 32칸을 넘는 줄무늬는 삼각형마다 되돌린다(반복 무늬)
        lab=connected_components(coo_matrix((np.ones(len(f)*2),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),shape=(len(p),len(p))),directed=False)[1]; cn=np.maximum(np.bincount(lab),1); k=np.stack([np.round(np.bincount(lab,u[:,i])/cn) for i in(0,1)],1); u=u-k[lab]
        a=vis((p+n*[off,off,.4]).astype('f4'),n.astype('f4'),fd['hf'],fd['tr'],DS) if ao is None else ao; a=np.maximum(a,.44*(np.abs(n[:,2])<.5)).astype('f4') if ao is None else a; return dict(p=p,n=n,u=u,c=c,m=m,f=f,ao=a)
    O['A']=[norm(S['A'])]; O['D']=[norm(S['DT'],off=.6)]; O['G']=[norm(S['GL'],off=.6)]; O['S']=[]
    if S.get('PL'): O['A'].append(norm(S['PL'],S['pao']))
    s=S['SN']; sg=lambda s:dict(p=s[0],n=s[1],u=s[2]*8,c=s[3],m=s[4],f=s[5],ao=np.ones(len(s[0]))); O['S'].append(sg(s))
    g=np.load(H+'/work/ground.npz'); k=g['k']; m=np.stack([np.where(k<16,k,np.where(k==16,7,np.where(k==18,9,6))),np.full(len(k),200),np.zeros(len(k)),np.full(len(k),5)],1); O['A'].insert(0,dict(p=g['p'],n=g['n'],u=np.zeros((len(k),2)),c=np.where((k==16)[:,None],g['c']*np.array([.42,.43,.42]),g['c']),m=m,f=g['f'],ao=np.ones(len(k)))); cp=(g['cp'],g['cn'],g['cu'],g['cc'],g['cm'],g['cf']); O['D'].append(norm(cp,off=.3))
    if os.path.exists(H+'/work/city.pkl'): O['A'].append(norm(pickle.load(open(H+'/work/city.pkl','rb')),None,.6))
    if os.path.exists(H+'/work/prop.pkl'):
        P=pickle.load(open(H+'/work/prop.pkl','rb')); COL+=P['col']; EX=P['ex']
        for a,b in(('A','A'),('DT','D'),('GL','G')):
            if P[a]: O[b].append(norm(P[a],P['ao'].get(a) if P.get('ao') else None,.5))
        if P['SN']: O['S'].append(sg(P['SN']))
    return O,COL,EX,S
def main():
    O,COL,EX,S=load(); B=Bin(); J=dict(sc=SC,cs=CS,chunks=[]); tv=tf=0
    for ty,L in O.items():
        base=0; A={k:[] for k in 'pnucm'}; A['ao']=[]; F=[]
        for g in L:
            for k in A: A[k].append(np.asarray(g[k],'f8'))
            F.append(g['f']+base); base+=len(g['p'])
        A={k:np.concatenate(v) for k,v in A.items()}; F=np.concatenate(F).astype(int); C=A['p'][F].mean(1); cs=CS if ty!='S' else 128.; key=np.floor(C[:,:2]/cs).astype(int); u,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.reshape(-1)
        for i,(a,b) in enumerate(u):
            f=F[inv==i]; vi,ff=np.unique(f,return_inverse=True); ff=ff.reshape(-1,3); p=A['p'][vi]; z0=round(float(p[:,2].min()+p[:,2].max())/2,1); o=np.array([(a+.5)*cs,(b+.5)*cs,z0]); q=(p-o)/SC; assert np.abs(q).max()<1.001,(ty,a,b,np.abs(q).max()); q=np.clip(q,-1,1); n=A['n'][vi]; c=np.sqrt(np.clip(A['c'][vi],0,1)); m=A['m'][vi].copy(); m[m[:,0]>=16,0]=m[m[:,0]>=16,0]
            pos=np.zeros((len(vi),4),'i2'); pos[:,0]=np.round(q[:,0]*32767); pos[:,1]=np.round(q[:,2]*32767); pos[:,2]=np.round(-q[:,1]*32767)          # three.js 축: x, 높이, -y
            nn=np.zeros((len(vi),4),'i1'); nn[:,0]=np.round(n[:,0]*127); nn[:,1]=np.round(n[:,2]*127); nn[:,2]=np.round(-n[:,1]*127); uu=np.clip(np.round(A['u'][vi]*1024),-32767,32767).astype('i2'); cc=np.round(np.c_[c,np.clip(A['ao'][vi],0,1)]*255).astype('u1'); mm=m.astype('u1')
            hv=p[:,2]; J['chunks'].append(dict(t=ty,o=[float(o[0]),z0,float(-o[1])],b=[round(float(v),1) for v in(p[:,0].min(),hv.min(),-p[:,1].max(),p[:,0].max(),hv.max(),-p[:,1].min())],p=B.add(pos),n=B.add(nn),u=B.add(uu),c=B.add(cc),m=B.add(mm),i=B.add(ff.astype('u4' if len(vi)>65535 else 'u2')),l=int(len(vi)>65535))); tv+=len(vi); tf+=len(ff)
    h=np.load(H+'/work/h.npy'); from terr import GX0,GY0,GS; J['h']=dict(x0=GX0,y0=GY0,s=GS,w=h.shape[1],h=h.shape[0],d=B.add(np.round(h*500).astype('u2'))); sf=cv2.imread(H+'/work/surf.png',0); J['surf']=dict(x0=GX0,y0=GY0,s=.5,w=sf.shape[1],h=sf.shape[0],d=B.add(sf)); J['col']=COL; J['ex']=EX; J['tops']={k:[round(float(a),1) for a in v] for k,v in S['tops'].items()}; J['sun']=[float(SUN[0]),float(SUN[2]),float(-SUN[1])]
    import cv2 as c2; c2.imwrite(H+'/assets/ao.png',c2.imread(H+'/work/ao.png')[::-1]); import shutil; shutil.copy(H+'/work/tx/sign.png',H+'/assets/tex/sign.png'); B.save(H+'/assets/world.bin'); json.dump(J,open(H+'/assets/world.json','w'),separators=(',',':'),ensure_ascii=False); print('꼭짓점',tv,'면',tf,'칸',len(J['chunks']))
def veg():
    from tree import SP,SH; B=Bin(); J=dict(sp=[]); imp=json.load(open(H+'/work/veg/imp.json')); J['imp']=dict(n=imp['n'],az=imp['az'])
    for n in list(SP)+list(SH):
        e=dict(n=n,**imp['sp'][n],lod=[])
        for l in(0,1):
            d=np.load(f'{H}/work/veg/tree_{n}_{l}.npz'); v=d['v']; s=float(np.abs(v).max())*1.001; N=len(v); p=np.zeros((N,4),'i2'); p[:,0]=np.round(v[:,0]/s*32767); p[:,1]=np.round(v[:,2]/s*32767); p[:,2]=np.round(-v[:,1]/s*32767); nn=np.zeros((N,4),'i1'); q=d['n']; nn[:,0]=np.round(q[:,0]*127); nn[:,1]=np.round(q[:,2]*127); nn[:,2]=np.round(-q[:,1]*127); u=np.clip(np.round(d['u']*4096),-32767,32767).astype('i2'); core=(d['u'][:,0]<-.5); k=np.stack([np.where(core,128,d['k']*255),d['ao']*255,d['r']*255,np.zeros(N)],1).clip(0,255).astype('u1'); e['lod'].append(dict(s=s,p=B.add(p),n=B.add(nn),u=B.add(u),k=B.add(k),i=B.add(d['f'].astype('u2' if N<65536 else 'u4')),l=int(N>=65536)))
        J['sp'].append(e)
    a=np.load(H+'/work/veg.npz')['a']; o=np.argsort(np.floor(a[:,1]/32)*1000+np.floor(a[:,2]/32),kind='stable'); a=a[o]; q=np.zeros((len(a),4),'f4'); q[:,0]=a[:,1]; q[:,1]=a[:,3]; q[:,2]=-a[:,2]; q[:,3]=a[:,4]; r=np.stack([a[:,0],a[:,5]/6.2832*255,a[:,6]*255,a[:,0]*0],1).clip(0,255).astype('u1'); J['inst']=dict(n=len(a),p=B.add(q),r=B.add(r)); B.save(H+'/assets/veg.bin'); json.dump(J,open(H+'/assets/veg.json','w'),separators=(',',':'))
if __name__=='__main__':
    import time; t=time.time(); w=sys.argv[1:] or['world','veg']; [dict(world=main,veg=veg)[k]() for k in w]; print(round(time.time()-t,1),'초')

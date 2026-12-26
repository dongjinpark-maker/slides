# work/ch/*.npz → assets/char.bin, char.json, tex/char_{a,n}.ktx2. 손가락은 걷는 동작의 느슨한 모양으로 굳히고 뼈를 22개로 줄인다
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); sys.path.insert(1,os.path.expanduser('~/claude_work/bakmang-208/pipeline'))
from geo import *; import numpy as np, glob; from pack import Bin; from skel import BONES,BI,PI,quat; from PIL import Image
AV=['Female_Adult_03','Female_Adult_04','Female_Adult_05','Female_Adult_12','Male_Adult_04','Male_Adult_07','Male_Adult_09','Male_Adult_10','Male_Adult_18']; TXR=os.path.expanduser('~/claude_work/tools/gamekit/src/rocketbox/Assets/Avatars/Adults/')
KEEP=[b for b in BONES if 'Finger' not in b and 'Eye' not in b]; KI={b:i for i,b in enumerate(KEEP)}; par=[-1 if PI[BI[b]]<0 else KI[BONES[PI[BI[b]]]] for b in KEEP]
def up(b):
    while b not in KI: b=BONES[PI[BI[b]]]
    return KI[b]
MAP=np.array([up(b) for b in BONES]); un=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-9)
def main():
    B=Bin(); J=dict(bones=KEEP,par=par,av=[],clips=dict(m={},f={})); lay=[]; an={g:np.load(f'{H}/work/ch/anim_{g}.npz') for g in 'mf'}
    for a in AV:
        g='f' if a[0]=='F' else 'm'; e=dict(n=a,g=g,lod=[]); td=TXR+a+'/Textures/'; fs=sorted(os.path.basename(f) for f in glob.glob(td+'*_color.tga')); lm={}
        for part in('body','head','opacity'):
            f=[x for x in fs if part in x]
            if f: lm[part]=len(lay); lay.append((td+f[0],td+f[0].replace('_color','_normal'),part))
        for l in(0,1):
            d=np.load(f'{H}/work/ch/{a}_{l}.npz'); R,P=d['R'],d['P']; X,bi,bw=d['X'],d['bi'].copy(),d['bw'].copy(); bad=np.where(bw.sum(1)<1e-6)[0]; good=np.where(bw.sum(1)>=1e-6)[0]
            if len(bad): from scipy.spatial import cKDTree; j=good[cKDTree(X[good]).query(X[bad])[1]]; bi[bad]=bi[j]; bw[bad]=bw[j]; print(a,l,'무게 없는 점',len(bad))
            Rw=an[g]['walk_R'][0]; NR,NP=R.copy(),P.copy()
            for i,b in enumerate(BONES):
                if 'Finger' in b: p=PI[i]; hand=BI[b[0]+' Hand']; NR[i]=R[hand]@Rw[hand].T@Rw[i]; NP[i]=NP[p]+NR[p]@R[p].T@(P[i]-P[p])
            M=np.einsum('nij,nkj->nik',NR,R); V=np.zeros_like(X); NN=np.zeros((len(X),3,3))
            for k in range(4): b=bi[:,k]; w=bw[:,k][:,None]; V+=w*(np.einsum('nij,nj->ni',M[b],X-P[b])+NP[b]); NN+=w[...,None]*M[b]
            hb=MAP[bi]; W=np.zeros((len(X),len(KEEP))); np.add.at(W,(np.repeat(np.arange(len(X)),4),hb.reshape(-1)),bw.reshape(-1)); o=np.argsort(-W,1)[:,:4]; ww=np.take_along_axis(W,o,1); ww/=ww.sum(1,keepdims=True)
            T=d['T'].reshape(-1); lv=d['lv'][T]; mt=np.repeat(d['tm'],3); names=[str(m).split('_',1)[1] for m in d['mats']]; ly=np.array([lm.get(n if n in lm else 'body',0) for n in names])[mt]; op=np.array([n=='opacity' for n in names])[mt]; N=un(np.einsum('nij,nj->ni',NN[lv],d['N'][T])); uv=d['uv'][T]; key=np.concatenate([lv[:,None],np.round(uv*4096),np.round(N*24),ly[:,None]],1).astype(int); _,fi,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); v=lv[fi]; F=inv.reshape(-1,3); n=len(fi); sc=2.2
            p=np.zeros((n,4),'i2'); p[:,:3]=np.round(V[v]/sc*32767); nn=np.zeros((n,4),'i1'); nn[:,:3]=np.round(N[fi]*127); u=np.round(np.c_[uv[fi,0],1-uv[fi,1]]*8192).clip(-32767,32767).astype('i2'); bb=o[v].astype('u1'); wq=np.round(ww[v]*255).astype(int); wq[:,0]+=255-wq.sum(1); m=np.zeros((n,4),'u1'); m[:,0]=ly[fi]; m[:,1]=op[fi]; m[:,2]=[('head' in names[k])+0 for k in mt[fi]]
            of=np.argsort(op.reshape(-1,3)[:,0],kind='stable'); e['lod'].append(dict(n=n,p=B.add(p),nn=B.add(nn),u=B.add(u),b=B.add(bb),w=B.add(wq.clip(0,255).astype('u1')),m=B.add(m),i=B.add(F[of].astype('u2'))))
            if l==0: e['s']=sc; e['P']=np.round(P[[BI[b] for b in KEEP]],4).tolist(); e['r']=np.round(quat(R[[BI[b] for b in KEEP]]),5).tolist(); e['off']=[np.round(P[BI[b]] if PI[BI[b]]<0 else R[BI[KEEP[par[i]]]].T@(P[BI[b]]-P[BI[KEEP[par[i]]]]),4).tolist() for i,b in enumerate(KEEP)]; e['h']=round(float(V[:,1].max()),3)
        J['av'].append(e)
    for g in 'mf':
        d=an[g]
        for k in sorted(set(x[:-2] for x in d.files)):
            R=d[k+'_R'][:,[BI[b] for b in KEEP]]; p=d[k+'_p'].copy(); fps=float(d[k+'_f'][0]); n=len(R); mv=k in('walk','stroll','run','sprint'); L=R.copy()
            for i,b in enumerate(KEEP):
                if par[i]>=0: L[:,i]=np.einsum('nji,njk->nik',R[:,par[i]],R[:,i])
            q=quat(L); 
            for i in range(1,n): s=(q[i]*q[i-1]).sum(-1,keepdims=True)<0; q[i]=np.where(s,-q[i],q[i])
            sp=0.
            if mv: sp=float(p[-1,2]-p[0,2])/((n-1)/fps); t=np.linspace(0,1,n); p[:,2]-=p[0,2]+(p[-1,2]-p[0,2])*t; p[:,0]-=p[:,0].mean()
            else:                                                   # 이어 붙는 곳을 부드럽게
                c=min(10,n//4); 
                for j in range(c): w=(j+1)/(c+1); s=np.where((q[n-c+j]*q[0]).sum(-1,keepdims=True)<0,-1,1); q[n-c+j]=q[n-c+j]*(1-w)+q[0]*s*w; p[n-c+j]=p[n-c+j]*(1-w)+p[0]*w
                q/=np.linalg.norm(q,axis=-1,keepdims=True)
            a=np.concatenate([p*4096,np.zeros((n,1)),(q*32767).reshape(n,-1)],1); J['clips'][g][k]=dict(f=n,r=fps,sp=round(sp,3),d=B.add(np.round(a).clip(-32767,32767).astype('i2')))
    os.makedirs(H+'/work/tx/ch',exist_ok=True); O=[]
    for i,(c,n,part) in enumerate(lay):
        im=Image.open(c); al=im.split()[-1] if im.mode=='RGBA' else None; rgb=im.convert('RGB').resize((1024,1024),Image.LANCZOS); al=(al.resize((1024,1024),Image.LANCZOS) if al and part=='opacity' else Image.new('L',(1024,1024),255)); rgb.putalpha(al); f=f'{H}/work/tx/ch/a{i:02d}.png'; rgb.save(f); 
        q=Image.open(n).convert('RGB').resize((512,512),Image.LANCZOS) if os.path.exists(n) else Image.new('RGB',(512,512),(128,128,255)); q.save(f'{H}/work/tx/ch/n{i:02d}.png')
    J['layers']=len(lay); B.save(H+'/assets/char.bin'); json.dump(J,open(H+'/assets/char.json','w'),separators=(',',':')); print(len(lay),'층',{a['n']:(a['h'],a['lod'][0]['n'],a['lod'][1]['n']) for a in J['av']}); print({g:{k:c['sp'] for k,c in J['clips'][g].items() if c['sp']} for g in 'mf'})
    W=Image.new('RGB',(9*300,3*300)); 
    for i,(c,n,part) in enumerate(lay): W.paste(Image.open(f'{H}/work/tx/ch/a{i:02d}.png').convert('RGB').resize((300,300)),(AV.index(c.split('/')[-3])*300,['body','head','opacity'].index(part)*300))
    W.save(H+'/work/ch.jpg',quality=85)
main()

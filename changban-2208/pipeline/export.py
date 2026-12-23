# 도시 → 실행용 이진 파일. 결과: assets/city.bin(gz), assets/city.json, assets/tex/lm*.ktx2, assets/vol.bin
import os, sys, json, gzip, math, struct, subprocess, numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import city as CT; from geo import MATS
from tex import ktx, KT, ENV
H=os.path.abspath(os.path.dirname(__file__)+'/..'); A=H+'/assets'; W=H+'/work'; os.makedirs(A,exist_ok=True)
SC=70.                                                    # 위치 양자화: 1/70 m
CH=16.                                                    # 조각 크기
def pad(a): return np.concatenate([a,np.zeros((len(a),1),a.dtype)],1)
def pos16(P): q=np.round(P.reshape(-1,3)*SC); assert np.abs(q).max()<32767,np.abs(q).max(); return pad(q.astype('<i2'))
def n8(n): return pad(np.clip(np.round(n.reshape(-1,3)*127),-127,127).astype('i1'))
def tint8(t): return np.clip(np.round(np.sqrt(np.clip(t,0,2)/2)*255),0,255).astype('u1')
class Bin:
    def __init__(s): s.b=bytearray(); s.t={}
    def add(s,k,a): 
        while len(s.b)%4: s.b.append(0)
        s.t[k]=dict(o=len(s.b),n=int(a.size),t={'f4':'f32','i2':'i16','u2':'u16','i1':'i8','u1':'u8','u4':'u32'}[a.dtype.str[1:]]); s.b+=a.tobytes()
def chunks(cen,extra=None):                               # 조각별로 정렬
    k=np.floor(cen[:,0]/CH).astype(int)*1000+np.floor(cen[:,2]/CH).astype(int); o=np.argsort(k,kind='stable'); u,st=np.unique(k[o],return_index=True); return o,list(zip(st,list(st[1:])+[len(k)]))
def quads(c,L,kind):
    P=np.array([q[:4] for q in L]); N=np.array([q[4] for q in L]); uv=np.array([q[5] for q in L]); mt=np.array([q[6] for q in L]); ti=np.array([q[7] for q in L],'f8').copy(); paint=np.array([m[3] for m in MATS])[mt]; ti[paint==1]*=2
    uv=uv-np.floor(uv.min(1,keepdims=True)); mx=np.abs(uv).max((1,2)); uv=uv*np.minimum(1,46/np.maximum(mx,1e-6))[:,None,None]; cen=P.mean(1); o,cs=chunks(cen); P,N,uv,mt,ti=P[o],N[o],uv[o],mt[o],ti[o]; assert np.abs(uv).max()<46.7,np.abs(uv).max()
    r=dict(pos=pos16(P),nrm=n8(np.repeat(N,4,0)),uv=np.round(uv*700).astype('<i2').reshape(-1,2),mt=np.concatenate([np.repeat(tint8(ti),4,0),np.repeat(mt[:,None],4,0).astype('u1')],1))
    if kind=='A': lm=np.array([c.lmuv(L[i][8]) for i in o]); r['lm']=np.round(lm*65535).astype('<u2').reshape(-1,2)
    info=[[int(a),int(b-a)]+[round(float(v),2) for v in (*P[a:b].reshape(-1,3).min(0),*P[a:b].reshape(-1,3).max(0))] for a,b in cs]; return r,info
def main(bake=True):
    c=CT.make(); c.pack(json.load(open(W+'/bake/bake.json'))['size'] if os.path.exists(W+'/bake/bake.json') else 2048); B=Bin(); M={}
    for k in 'AB':
        r,i=quads(c,getattr(c,k),k); M[k]=i
        for q,a in r.items(): B.add(k+'.'+q,a)
    # 창
    P=np.array([q[:4] for q in c.W]); o,cs=chunks(P.mean(1)); P=P[o]; L=[c.W[i] for i in o]; B.add('W.pos',pos16(P)); B.add('W.nrm',n8(np.repeat(np.array([q[4] for q in L]),4,0))); B.add('W.wh',np.repeat(np.array([[q[5][0]*100,q[5][1]*100] for q in L]).round().astype('<u2'),4,0))
    B.add('W.st',np.repeat(np.array([[q[6],int(q[7]*255),int(q[9]*255),0,*(int(v*255) for v in q[8]),0] for q in L]).astype('u1'),4,0)); M['W']=[[int(a),int(b-a)]+[round(float(v),2) for v in (*P[a:b].reshape(-1,3).min(0),*P[a:b].reshape(-1,3).max(0))] for a,b in cs]
    fl=lambda u:[(u[0],u[3]),(u[2],u[3]),(u[2],u[1]),(u[0],u[1])]
    B.add('S.pos',pos16(np.array([q[:4] for q in c.S]))); B.add('S.nrm',n8(np.repeat(np.array([q[4] for q in c.S]),4,0))); B.add('S.uv',np.round(np.array([fl(q[5]) for q in c.S])*65535).astype('<u2').reshape(-1,2)); B.add('S.p',np.repeat(np.array([[min(255,q[6]*20),q[7],(i*37)%255,0] for i,q in enumerate(c.S)]).astype('u1'),4,0))
    P=np.array([q[:4] for q in c.E]); o,cs=chunks(P.mean(1)); P=P[o]; L=[c.E[i] for i in o]; B.add('E.pos',pos16(P)); B.add('E.col',np.repeat(np.array([[*(min(255,int(v*255)) for v in q[4]),min(255,int(q[5]*6))] for q in L]).astype('u1'),4,0)); B.add('E.fl',np.repeat(np.array([[q[6],int(abs(q[0][0]*31+q[0][2]*17))%255] for q in L]).astype('u1'),4,0)); M['E']=[[int(a),int(b-a)]+[round(float(v),2) for v in (*P[a:b].reshape(-1,3).min(0),*P[a:b].reshape(-1,3).max(0))] for a,b in cs]
    B.add('D.pos',pos16(np.array([q[:4] for q in c.D]))); B.add('D.nrm',n8(np.repeat(np.array([q[4] for q in c.D]),4,0))); B.add('D.uv',np.round(np.array([fl(q[5]) for q in c.D])*65535).astype('<u2').reshape(-1,2)); B.add('D.op',np.repeat(np.array([int(q[6]*255) for q in c.D]).astype('u1'),4))
    # 소품 메시
    Z=np.load(W+'/props.npz'); PI=json.load(open(W+'/props.json')); used=sorted({p['n'] for p in c.props}); M['props']={}; vo=io=0; V=[];I=[]
    for n in used:
        v,i=Z[n+'/v'],Z[n+'/i']; V.append(v); I.append(i+0); inf=PI['props'][n]; M['props'][n]=dict(v=vo,nv=len(v),i=io,ni=len(i),lo=inf['lo'],hi=inf['hi']); vo+=len(v); io+=len(i)
    V=np.concatenate(V); I=np.concatenate(I); B.add('P.pos',pad(np.round(V[:,:3]*4000).clip(-32767,32767).astype('<i2'))); assert np.abs(V[:,:3]).max()*4000<32767; B.add('P.nrm',n8(V[:,3:6])); uv=V[:,6:8].copy(); B.add('P.uv',np.round(np.stack([uv[:,0],1-uv[:,1]],1)*8000).clip(-32767,32767).astype('<i2')); B.add('P.lay',V[:,8].astype('u1')); B.add('P.idx',I.astype('<u2'))
    J=dict(scale=SC,mats=[m[0] for m in MATS],meshes=M,arr=B.t,place=[[p['n'],*(round(v,3) for v in p['p']),round(p['r'],3),round(p['s'],3),*(round(v,2) for v in p['t']),int(p['c'])] for p in c.props],lights=[[l['k'],*[round(v,2) for v in l['p']],*[round(v,3) for v in l['c']],round(l['w'],1),*[round(v,3) for v in l['d']],l['a'],l['f'],l['v'],l['g'],*l['z']] for l in c.lights],col=[[round(float(v),3) for v in b] for b in c.col],marks=c.marks)
    # 볼륨: 6방향 → L1 (평균색 + 밝기 방향)
    if bake and os.path.exists(W+'/bake/vol.npy'):
        v=np.load(W+'/bake/vol.npy').astype('f8'); bad=np.load(W+'/bake/volbad.npy'); info=json.load(open(W+'/bake/bake.json'))['vol']; bad=bad|(v.sum((3,4))<1e-5)
        for _ in range(4):                                # 벽 속 점은 이웃 값으로 채운다
            s=np.zeros_like(v); n=np.zeros(bad.shape)
            for ax in range(3):
                for d in(-1,1):
                    sv=np.roll(v,d,ax); sb=np.roll(bad,d,ax); ix=[slice(None)]*3; ix[ax]=0 if d==1 else -1; sb[tuple(ix)]=True; s+=sv*(~sb)[...,None,None]; n+=~sb
            f=bad&(n>0); v[f]=s[f]/n[f][:,None,None]; bad=bad&~f
        lum=v@np.array([.3,.55,.15]); L0=v.mean(3); m=lum.mean(3)+1e-6; D=np.stack([(lum[...,0]-lum[...,1]),(lum[...,2]-lum[...,3]),(lum[...,4]-lum[...,5])],-1)/(2*m[...,None])
        a=np.sqrt(np.clip(L0/6,0,1)); b=np.clip(D*.5+.5,0,1); q=lambda x:np.round(x*255).astype('u1').transpose(2,1,0,3); open(A+'/vol.bin','wb').write(gzip.compress(np.concatenate([q(a),np.full(q(a).shape[:3]+(1,),255,'u1')],3).tobytes()+np.concatenate([q(b),np.full(q(b).shape[:3]+(1,),255,'u1')],3).tobytes(),9)); J['vol']=info; print('볼륨 최대',L0.max(),'99%',np.percentile(L0,99))
    if bake and os.path.exists(W+'/bake/lm.npy'):
        from PIL import Image
        lm=np.load(W+'/bake/lm.npy').astype('f4'); print('라이트맵 99.5%',np.percentile(lm,99.5),'최대',lm.max()); r=np.random.RandomState(1); Image.fromarray(np.round(np.clip(np.sqrt(np.clip(lm,0,8)/8)*255+r.rand(*lm.shape)-.5,0,255)).astype('u1')).save(W+'/lm.png')
        dr=np.load(W+'/bake/lmdir.npy').astype('f4'); dr=dr/(dr.mean(-1,keepdims=True)+1e-4); Image.fromarray(np.round(np.clip(dr/3*255,0,255)).astype('u1')).save(W+'/lmd.png')
        ktx(A+'/tex/lm.ktx2',[W+'/lm.png'],'R8G8B8_UNORM',['--encode','uastc','--uastc-quality','1','--uastc-rdo','--uastc-rdo-l','.5','--zstd','18']); ktx(A+'/tex/lmd.ktx2',[W+'/lmd.png'],'R8G8B8_UNORM',['--encode','basis-lz','--clevel','2','--qlevel','200'])
    open(A+'/city.bin','wb').write(gzip.compress(bytes(B.b),9)); json.dump(J,open(A+'/city.json','w'),ensure_ascii=False,separators=(',',':')); print('city.bin',len(B.b)//1024,'→',os.path.getsize(A+'/city.bin')//1024,'KB  json',os.path.getsize(A+'/city.json')//1024,'KB')
if __name__=='__main__': main()

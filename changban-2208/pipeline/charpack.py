# work/ch_*.npz → assets/chars.bin, assets/chars.json, assets/tex/char_{a,n}.ktx2, assets/anim.bin
import os, sys, glob, json, gzip, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ND
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from tex import ktx, srgb, lin; from skel import quat
H=os.path.abspath(os.path.dirname(__file__)+'/..'); W=H+'/work'; A=H+'/assets'; K=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit')); RB=K+'/src/rocketbox/Assets/Avatars/'; T=W+'/tex'; S=1024
ORDER='grunt gunner heavy xiahou zhanghe zhangfei liubei caocao jianyong hwata mizhu lady civ1 civ2 civ3 civ4 civ5 civ6 civ7 arms saber spear zspear serpent qinggang xbow shield rifle pod'.split(); GEN=8
def nrm(h,k):  dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; dy=(np.roll(h,1,0)-np.roll(h,-1,0))*k; n=np.dstack([-dx,-dy,np.ones_like(h)]); return n/np.linalg.norm(n,axis=2,keepdims=True)*.5+.5
def noise(s,b,seed):  r=np.random.RandomState(seed).rand(s,s); f=ND.gaussian_filter(r,b,mode='wrap'); f-=f.min(); return f/f.max()
def save(p,a): Image.fromarray((np.clip(a,0,1)*255+.5).astype('u1')).save(p)
def gen():
    y,x=np.mgrid[0:S,0:S]/S; n1=noise(S,2,1); n2=noise(S,14,2); n3=noise(S,60,3); sc=ND.gaussian_filter(np.random.RandomState(4).rand(S,S),(.6,9),mode='wrap'); sc=(sc-sc.min())/(sc.max()-sc.min()); sc2=np.clip((sc-.72)*6,0,1); O=[]
    # 찰갑: 위가 둥근 작은 판을 엮은 모양 (반복 1 = 25cm)
    nx,ny=10,6; u=x*nx; v=y*ny; row=np.floor(v); fu=(u+.0)%1; fv=v%1; e=np.minimum(np.minimum(fu,1-fu)*1.0,1.); d=np.clip(e/.10,0,1); arch=np.clip((fv-(.10+.34*(2*np.abs(fu-.5))**2.4))/.07,0,1); h=d**.5*arch*(.55+.45*(1-fv))+.25*np.exp(-((fu-.5)/.16)**2)*arch; holes=np.zeros_like(x)
    for hx,hy in((.32,.40),(.68,.40),(.32,.52),(.68,.52)): holes+=np.exp(-(((fu-hx)/.05)**2+((fv-hy)/.035)**2))
    lace=np.clip(np.exp(-((np.abs(fu-.5)-.18)/.045)**2)*((fv>.36)&(fv<.56)),0,1); a=.55+.25*n2+.12*n3-.35*(1-d*arch)-.4*holes+.05*sc2; a=np.where(lace>.4,.34,a); col=np.repeat(a[...,None],3,2); col=np.where(lace[...,None]>.4,np.array([.55,.20,.14])*(.7+.5*n1[...,None]),col); r=.38+.25*n2+.3*lace-.12*sc2; O.append((col,nrm(ND.gaussian_filter(h+lace*.25,1.1,mode='wrap'),5.),r))
    a=.58+.16*n2+.10*n3+.08*sc2; r=.30+.28*n2-.10*sc2+.10*n1; O.append((np.repeat(a[...,None],3,2),nrm(ND.gaussian_filter(n1*.12+sc2*.10+n3*.8,.8,mode='wrap'),2.2),r))    # 긁힌 쇠
    w=(np.sin(x*2*np.pi*128)*np.sin(y*2*np.pi*128)); a=.52+.10*w+.18*n2+.1*n1; O.append((np.repeat(a[...,None],3,2),nrm(w*.10+n2*3.2+n3*6,1.6),np.full((S,S),.86)))                                        # 천
    cr=noise(S,3,8); vor=ND.gaussian_filter(np.abs(cr-.5),1); a=.5+.35*n2-.5*np.clip(.05-vor,0,1)*8+.08*n1; O.append((np.repeat(a[...,None],3,2),nrm(cr*1.6+n2*2,2.),.52+.25*n2))                       # 가죽
    qx=(x*4)%1-.5; qy=(y*4+.5*(np.floor(x*4)%2))%1-.5; rr=np.hypot(qx,qy); th=np.arctan2(qy,qx); pat=((np.abs(rr-.36)<.028)|(np.abs(rr-.27)<.018)|(np.abs(np.sin(th*3+rr*22))<.22)&(rr<.24)|(rr<.05)).astype(float); pat=ND.gaussian_filter(pat,1.); tw=np.sin((x+y)*2*np.pi*170)*.5+.5; a=.50+.20*pat+.05*tw+.14*n2; O.append((np.repeat(a[...,None],3,2),nrm(pat*.5+tw*.06+n2*2.6+n3*5,1.6),.66-.26*pat+.1*n1))    # 무늬 비단
    c1=((np.floor(x*96)+np.floor(y*96))%2); a=.48+.12*c1+.1*n2; O.append((np.repeat(a[...,None],3,2),nrm(ND.gaussian_filter(c1,.8,mode='wrap')*.30+n2,1.8),.36+.12*c1+.12*n2))                       # 섬유판
    q=np.abs(((x+y)*18)%1-.5)+np.abs(((x-y)*18)%1-.5); a=.35+.5*np.clip(q-.2,0,1)+.1*n1; O.append((np.repeat(a[...,None],3,2),nrm(ND.gaussian_filter(q,1.2,mode='wrap')*1.6,3.),.72+.15*n1)); O.append(O[2])
    for i,(c,n,r) in enumerate(O): save(f'{T}/ga{i:02d}.png',np.clip(c,0,1)**(1/2.2)); save(f'{T}/gn{i:02d}.png',np.dstack([n[...,0],n[...,1],np.clip(r,0,1)]))
PAINT={'Police_Male_02/body':[(95,65,112,79),(77,97,97,109)],'Police_Female_01/body':[(82,82,105,95),(20,99,40,112),(160,99,180,112),(98,160,118,198)]}   # 글자가 있던 자리(198 기준)
def imp(spec):
    av,part=spec.split('/'); d=glob.glob(RB+'*/'+av+'/Textures')[0]; f=[x for x in os.listdir(d) if x.lower().endswith('.tga')]; pick=lambda k:next((d+'/'+x for x in sorted(f) if ('_'+part+'_'+k) in x),None); im=Image.open(pick('color')); hair=part=='opacity' and im.mode=='RGBA' and np.asarray(im.getchannel('A')).min()<200 and av not in('Police_Male_02',)
    c=np.asarray(im.convert('RGB').resize((S,S),Image.LANCZOS)).astype('f4')/255; al=np.asarray(im.getchannel('A').resize((S,S),Image.LANCZOS)).astype('f4')/255 if im.mode=='RGBA' else None
    for q in PAINT.get(spec,[]): x0,y0,x1,y1=(int(v/198*S) for v in q); z=c[y0:y1,x0:x1]; m=np.median(z.reshape(-1,3),0); l=z.max(2); k=ND.gaussian_filter((l>m.max()+.06).astype('f4'),3)*3; k=np.clip(k,0,1)[...,None]; c[y0:y1,x0:x1]=z*(1-k)+m*k*(1+.1*np.random.RandomState(1).randn(*z.shape[:2]))[...,None]
    n=np.asarray(Image.open(pick('normal')).convert('RGB').resize((S,S),Image.LANCZOS)).astype('f4')/255 if pick('normal') else np.ones((S,S,3),'f4')*.5
    sp=np.asarray(Image.open(pick('specular')).convert('L').resize((S,S),Image.LANCZOS)).astype('f4')/255 if pick('specular') else np.zeros((S,S),'f4')
    if hair:
        w=al>.35; 
        if w.any(): idx=ND.distance_transform_edt(~w,return_distances=False,return_indices=True); c=c[idx[0],idx[1]]
        b=al
    else: b=np.clip(.92-.62*np.sqrt(sp),.18,1)
    k=spec.replace('/','_'); save(f'{T}/ch_{k}_a.png',c); save(f'{T}/ch_{k}_n.png',np.dstack([n[...,0],n[...,1],b])); return 2 if hair else 1 if part=='head' else 3 if part=='opacity' and av.startswith('Police') else 0
def main():
    gen(); L=[]; types=[0]*GEN; Bf=bytearray(); J=dict(ch={},gen=GEN)
    def put(a):
        while len(Bf)%4: Bf.append(0)
        o=len(Bf); Bf.extend(a.tobytes()); return o
    for n in ORDER:
        if not os.path.exists(f'{W}/ch_{n}.npz'): print('없음',n); continue
        z=np.load(f'{W}/ch_{n}.npz'); tx=[str(t) for t in z['tex']]; mp={}
        for i,t in enumerate(tx):
            if t not in L: L.append(t); types.append(imp(t))
            mp[GEN+i]=GEN+L.index(t)
        p=z['p']; lay=z['m'][:,0].astype(int); hair=lay>=100; hv=np.where(hair,lay-100,0); l2=np.array([mp.get(v,v) for v in np.where(hair,2,lay)]); nv=len(p); m=np.stack([l2,np.round(z['m'][:,1]*255),np.round(z['m'][:,2]*255),np.round(np.clip(z['m'][:,3],0,1)*200)],1).clip(0,255).astype('u1'); t=np.zeros((nv,4),'u1'); t[:,:3]=np.round(np.sqrt(np.clip(z['t'],0,2)/2)*255); t[:,3]=np.where(hair,np.clip(hv+1,1,255),0)
        uv=z['uv'].copy(); uv[:,1]=np.where(l2>=GEN,1-uv[:,1],uv[:,1]); g=l2<GEN; uv[g]-=np.floor(uv[g].min(0)) if g.any() else 0; assert np.abs(uv).max()<30,np.abs(uv).max(); q=np.zeros((nv,4),'<i2'); q[:,:3]=np.round(p*8000).clip(-32767,32767); q[:,3]=z['f']; nn=np.zeros((nv,4),'i1'); nn[:,:3]=np.round(z['n']*127).clip(-127,127); nn[:,3]=np.round(z['ao']*127); bw=np.round(z['bw']*255); bw[:,0]+=255-bw.sum(1); md=z['md']; ms=float(np.abs(md).max()) if md.size else 0.
        e=dict(nv=nv,ni=len(z['i']),pos=put(q),nrm=put(nn),uv=put(np.round(uv*1000).clip(-32767,32767).astype('<i2')),bi=put(z['bi'].astype('u1')),bw=put(bw.astype('u1')),m=put(m),t=put(t),idx=put(z['i'].astype('<u2')),lo=p.min(0).round(3).tolist(),hi=p.max(0).round(3).tolist()); assert nv<65536
        if md.shape[1]: d=np.zeros((md.shape[0],md.shape[1]+1,4),'i1'); d[:,1:,:3]=np.round(md/ms*127); e.update(md=put(d),mn=md.shape[1]+1,mk=md.shape[0],ms=round(ms,5))
        if z['P'].size: e['p']=z['P'].round(4).tolist(); e['r']=quat(z['R']).round(5).tolist()
        J['ch'][n]=e
    J['types']=types; open(A+'/chars.bin','wb').write(gzip.compress(bytes(Bf),9)); json.dump(J,open(A+'/chars.json','w'),separators=(',',':')); print('층',GEN+len(L),'chars.bin',len(Bf)//1024,'→',os.path.getsize(A+'/chars.bin')//1024,'KB'); json.dump([GEN,L],open(W+'/charlayers.json','w'))
    # 동작
    raw=b'';C=[];B0=None
    for k in('ual','rb'):
        j=json.load(open(f'{W}/anim_{k}.json')); r=open(f'{W}/anim_{k}.raw','rb').read()
        for c in j['clips']: c['o']+=len(raw)//2; c.setdefault('h',.9195 if c['n'].startswith('f_') else .895); C.append(c)
        raw+=r; B0=j
    open(A+'/anim.bin','wb').write(gzip.compress(raw,9)); json.dump(dict(clips=C,bones=B0['bones'],par=B0['par'],rest=B0['rest']),open(A+'/anim.json','w'),separators=(',',':')); print('동작',len(C),len(raw)//1024,'→',os.path.getsize(A+'/anim.bin')//1024,'KB')
def texs():
    G_,L=json.load(open(W+'/charlayers.json')); import concurrent.futures as cf; a=[f'{T}/ga{i:02d}.png' for i in range(G_)]+[f"{T}/ch_{x.replace('/','_')}_a.png" for x in L]; n=[f'{T}/gn{i:02d}.png' for i in range(G_)]+[f"{T}/ch_{x.replace('/','_')}_n.png" for x in L]; LZ=lambda q:['--encode','basis-lz','--clevel','1','--qlevel',str(q)]
    with cf.ThreadPoolExecutor(2) as e: list(e.map(lambda j:ktx(*j),[(A+'/tex/char_a.ktx2',a,'R8G8B8_SRGB',LZ(160)),(A+'/tex/char_n.ktx2',n,'R8G8B8_UNORM',LZ(170))]))
if __name__=='__main__': (texs if 'tex' in sys.argv else main)()

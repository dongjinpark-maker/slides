# work/ch_*.npz → assets/chars.bin, assets/chars.json, assets/tex/char_{a,n}.ktx2, 말 걸음 → assets/horse.bin
import os, sys, glob, json, gzip, math, subprocess, numpy as np
from PIL import Image
from scipy import ndimage as ND
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from skel import quat, BI, BONES
H=os.path.abspath(os.path.dirname(__file__)+'/..'); W=H+'/work'; A=H+'/assets'; K=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit')); RB=K+'/src/rocketbox/Assets/Avatars/'; T=W+'/tex'; S=1024; os.makedirs(T,exist_ok=True); os.makedirs(A+'/tex',exist_ok=True)
KT=K+'/KTX-Software-4.4.2-Linux-x86_64'; ENV=dict(os.environ,LD_LIBRARY_PATH=KT+'/lib')
def ktx(out,files,fmt,enc): c=[KT+'/bin/ktx','create','--format',fmt,'--assign-tf','srgb' if 'SRGB' in fmt else 'linear','--generate-mipmap']+(['--layers',str(len(files))] if len(files)>1 else [])+enc+files+[out]; r=subprocess.run(c,env=ENV,capture_output=True,text=True); print(os.path.basename(out),os.path.getsize(out)//1024 if os.path.exists(out) else 0,'KB',(r.stderr or r.stdout).strip()[:300])
GEN=11; CROWD=['sh','sp','el','fl']; HERO='zhao liao xiahou guan xuchu fei w_zhao w_glaive w_serpent w_dao w_qing w_scab w_greend w_spear w_saber'.split()
CB=['Pelvis','Spine','Spine1','Spine2','Neck','Head']+[s+' '+n for s in 'LR' for n in('Clavicle','UpperArm','Forearm','Hand','Thigh','Calf','Foot')]; CM={BI[n]:i for i,n in enumerate(CB)}
for n in BONES:
    if BI[n] not in CM: CM[BI[n]]=CM[BI['Head']] if 'Eye' in n else CM[BI[n[0]+' Foot']] if 'Toe' in n else CM[BI[n[0]+' Hand']]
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

def extra():                                               # 8 방패 그림, 9 말 털, 10 말 갈기
    fit=lambda im:np.asarray(im.convert('RGB').resize((S,S),Image.LANCZOS)).astype('f4')/255
    c=fit(Image.open(W+'/img/shield.png')); l=c.mean(2); save(f'{T}/ga08.png',c); n=nrm(ND.gaussian_filter(l,1.),2.2); save(f'{T}/gn08.png',np.dstack([n[...,0],n[...,1],np.clip(.62-.25*(l>.45),0,1)]))
    D=K+'/src/horse/rt/horse/'; c=fit(Image.open(D+'HorseMain2k00.png')); ao=fit(Image.open(D+'HorseMain2k00AO00.png'))[...,0]; l=c@np.array([.3,.59,.11]); m=np.median(l[l>.08]); g=np.clip(l/m*.52,0,1)*(.55+.45*ao); save(f'{T}/ga09.png',np.repeat(g[...,None],3,2)); n=fit(Image.open(D+'HorseMain2k00Norm00.png')); save(f'{T}/gn09.png',np.dstack([n[...,0],n[...,1],np.full((S,S),.56)]))
    im=Image.open(D+'Hair12Main2k.png'); al=np.asarray(im.convert('RGBA').getchannel('A').resize((S,S),Image.LANCZOS)).astype('f4')/255; c=fit(im); l=c.mean(2); w=al>.35
    if w.any() and not w.all(): idx=ND.distance_transform_edt(~w,return_distances=False,return_indices=True); l=l[idx[0],idx[1]]
    l=np.clip(l/np.median(l)*.5,0,1); print('갈기 투명도',al.min(),al.mean()); save(f'{T}/ga10.png',np.repeat(l[...,None],3,2)); n=fit(Image.open(D+'Hair12Main2kNorm.png')); save(f'{T}/gn10.png',np.dstack([n[...,0],n[...,1],al]))
def fists(p,n,bi,bw,P,R):                                 # 군중은 손가락 뼈를 쓰지 않으므로 쥔 모양으로 굳힌다
    p,n=p.copy(),n.copy(); un=lambda v:v/np.linalg.norm(v)
    def ax(a,t): a=un(np.array(a,float)); k=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]); return np.eye(3)+math.sin(t)*k+(1-math.cos(t))*(k@k)
    M={}
    for s in 'LR':
        b=lambda k:P[BI[s+' '+k]]; h=b('Hand'); a=un(b('Finger2')-h); u0=b('Finger1')-b('Finger4'); up=un(u0-a*(u0@a)); pn=un(np.cross(a,up)); pn=pn if pn@np.array([-1. if s=='L' else 1.,0,0])>0 else -pn; axis=un(np.cross(a,pn))
        for f in range(5):
            Rt=np.eye(3); Tt=np.zeros(3)
            for q,an in ((('',18),('1',30),('2',42)) if f==0 else (('',62),('1',88),('2',52))): o=P[BI[f'{s} Finger{f}{q}']]; r=ax(axis if f else -up*(1 if s=='L' else -1),math.radians(an)); o2=Rt@o+Tt; Rt=r@Rt; Tt=o2-Rt@o; M[BI[f'{s} Finger{f}{q}']]=(Rt,Tt)
    q=np.zeros_like(p); m=np.zeros_like(n)
    for k in range(4):
        for b in np.unique(bi[:,k]):
            s=bi[:,k]==b; Rt,Tt=M.get(int(b),(np.eye(3),np.zeros(3))); q[s]+=bw[s,k:k+1]*(p[s]@Rt.T+Tt); m[s]+=bw[s,k:k+1]*(n[s]@Rt.T)
    return q,m/np.maximum(np.linalg.norm(m,axis=1,keepdims=True),1e-9)
def main():
    gen(); extra(); L=[]; types=[0]*GEN; types[10]=2; Bf=bytearray(); J=dict(ch={},gen=GEN); AV={}; lin=lambda a:np.where(a<.04045,a/12.92,((a+.055)/1.055)**2.4)
    def put(a):
        while len(Bf)%4: Bf.append(0)
        o=len(Bf); Bf.extend(a.tobytes()); return o
    def small(i):
        if i not in AV: f=f'{T}/ga{i:02d}.png' if i<GEN else f"{T}/ch_{L[i-GEN].replace('/','_')}_a.png"; AV[i]=lin(np.asarray(Image.open(f).convert('RGB').resize((96,96),Image.BOX)).astype('f4')/255)
        return AV[i]
    for n in CROWD+['horse']+HERO:
        for lod in range(4 if n in CROWD+['horse'] else 1):
            z=np.load(f'{W}/ch_{n}{"" if not lod else "_"+str(lod)}.npz'); tx=[str(t) for t in z['tex']]; mp={}
            for i,t in enumerate(tx):
                if t not in L: L.append(t); types.append(imp(t))
                mp[8+i]=GEN+L.index(t)                      # cast 에서는 8번부터가 가져온 그림
            p,nn=z['p'],z['n']; lay=z['m'][:,0].astype(int); fac=z['m'][:,3]; hair=lay>=100; hv=np.where(hair,lay-100,0); sh=(lay==8)&(fac>8.5)&(n!='horse')
            l2=np.array([v if (n=='horse' or s) else mp.get(v,v) for v,s in zip(np.where(hair,2,lay),sh)]); fl=np.where(fac>8.5,1,np.where(fac>7.5,2,0)); nv=len(p); tn=np.clip(z['t'],0,2).copy(); bi=z['bi'].copy(); bw=z['bw'].copy(); uv=z['uv'].copy()
            if n in CROWD: p,nn=fists(p,nn,bi,bw,z['P'],z['R']); bi=np.vectorize(CM.get)(bi)
            if lod>=2:
                cm=small(2).mean((0,1)); u=np.floor((uv%1)*96).astype(int).clip(0,95)
                for i in np.unique(l2):
                    if i in(2,8,10): continue
                    s=l2==i; a=small(i)[95-u[s,1] if i>=9 else u[s,1],u[s,0]] if i>=9 else small(i).mean((0,1))[None]; k=1.75 if i<9 else 1.75 if i==9 else 1.; tn[s]=np.clip(tn[s]*a*k/(cm*1.75),0,2)
                l2=np.where((l2==8)|(l2==10),l2,2)
            m=np.stack([l2,np.round(z['m'][:,1]*255),np.round(np.clip(z['m'][:,2],0,1)*255),fl],1).clip(0,255).astype('u1'); t=np.zeros((nv,4),'u1'); t[:,:3]=np.round(np.sqrt(tn/2)*255); t[:,3]=np.where(hair,np.clip(hv+1,1,255),0)
            uv[:,1]=np.where(l2>=8,1-uv[:,1],uv[:,1]); g=l2<8; uv[g]-=np.floor(uv[g].min(0)) if g.any() else 0; uv=np.clip(uv,-32,32); q=np.zeros((nv,4),'<i2'); q[:,:3]=np.round(p*8000).clip(-32767,32767); n8=np.zeros((nv,4),'i1'); n8[:,:3]=np.round(nn*127).clip(-127,127); n8[:,3]=np.round(z['ao']*127).clip(0,127); b8=np.round(bw*255); b8[:,0]+=255-b8.sum(1); assert nv<65536
            e=dict(nv=nv,ni=len(z['i']),pos=put(q),nrm=put(n8),uv=put(np.round(uv*1000).astype('<i2')),bi=put(bi.astype('u1')),bw=put(b8.astype('u1')),m=put(m),t=put(t),idx=put(z['i'].astype('<u2')))
            if z['P'].size and lod==0: e['p']=z['P'].round(4).tolist(); e['r']=(quat(z['R']) if n!='horse' else np.tile([0,0,0,1.],(len(z['P']),1))).round(5).tolist()
            J['ch'][n+(str(lod) if lod else '')]=e
    J['types']=types; J['cb']=[BI[n] for n in CB]; h=json.load(open(W+'/horse_anim.json')); J['horse']=h; raw=open(W+'/horse_anim.raw','rb').read(); h['at']=put(np.frombuffer(raw,'<f4')); open(A+'/chars.bin','wb').write(gzip.compress(bytes(Bf),9)); json.dump(J,open(A+'/chars.json','w'),separators=(',',':')); print('층',GEN+len(L),L,'chars.bin',len(Bf)//1024,'→',os.path.getsize(A+'/chars.bin')//1024,'KB'); json.dump([GEN,L],open(W+'/charlayers.json','w'))
def texs():
    G_,L=json.load(open(W+'/charlayers.json')); import concurrent.futures as cf; a=[f'{T}/ga{i:02d}.png' for i in range(G_)]+[f"{T}/ch_{x.replace('/','_')}_a.png" for x in L]; n=[f'{T}/gn{i:02d}.png' for i in range(G_)]+[f"{T}/ch_{x.replace('/','_')}_n.png" for x in L]; LZ=lambda q:['--encode','basis-lz','--clevel','1','--qlevel',str(q)]
    with cf.ThreadPoolExecutor(2) as e: list(e.map(lambda j:ktx(*j),[(A+'/tex/char_a.ktx2',a,'R8G8B8_SRGB',LZ(170)),(A+'/tex/char_n.ktx2',n,'R8G8B8_UNORM',LZ(180))]))
if __name__=='__main__': (texs if 'tex' in sys.argv else main)()

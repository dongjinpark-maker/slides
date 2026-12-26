# 차 네 종류(승용차, SUV, 버스, 트럭) → assets/car.bin + car.json. 앞이 +x, 바닥이 z=0
from geo3 import *; import sys,os,json; from geo import H; from pack import Bin
def loft(m,S,c,rough,metal,flag=0):                                       # S: [(x, 아래 높이, 위 높이, 아래 반너비, 위 반너비)]
    R=[]
    for x,z0,z1,w0,w1 in S:
        a=[(-w0*.92,z0),(-w0,z0+.10),(-w0,(z0+z1)/2),(-w1,z1-.08),(-w1+.10,z1),(w1-.10,z1),(w1,z1-.08),(w0,(z0+z1)/2),(w0,z0+.10),(w0*.92,z0),(-w0*.92,z0)]; R.append([(x,y,z) for y,z in a])
    m.grid(np.array(R)[:, ::-1],c=c,rough=rough,metal=metal,flag=flag)
    for i,q in((0,1),(-1,-1)): p=np.array(R[i][:-1]); k=p.mean(0); [m.quad(*( [k,p[j],p[(j+1)%len(p)],p[(j+1)%len(p)]] if q>0 else [k,p[(j+1)%len(p)],p[j],p[j]]),c=c,rough=rough,metal=metal,flag=flag) for j in range(len(p))]
def wheel(m,x,y,r=.33):
    m.push(x,y,r); a=np.linspace(0,2*np.pi,19); s=1 if y>0 else -1
    for k in range(18): p=lambda t,o,q=1.:(r*q*math.cos(a[t]),o*s,r*q*math.sin(a[t])); m.quad(*[p(k,-.11),p(k+1,-.11),p(k+1,.11),p(k,.11)],c='1a1b1c',rough=.9); m.quad(*[p(k,.11),p(k+1,.11),p(k+1,.11,.66),p(k,.11,.66)],c='1a1b1c',rough=.9); m.quad(*[p(k,.08,.66),p(k+1,.08,.66),p(k+1,.12,.01),p(k,.12,.01)],c='b9bdc0' if k%3 else '4b4f52',rough=.3,metal=.7)
    m.pop()
def lights(m,x,w,z,front,wd=.36): c='fff6e0' if front else 'c4161c'; s=1 if front else -1; [m.box(x*s,y*(w-wd/2-.03),z,.06,wd,.13,c=c,rough=.15,flag=0) for y in(-1,1)]; m.box(x*s,0,z-.24,.05,.5,.12,c='f4f4f0')
def sedan(c,suv=0):
    b,g=M(),M(); h=.18*suv; k=dict(rough=.22,metal=.25); L=2.3
    loft(b,[(-L,.42,.74+h*.6,.72,.66),(-L+.12,.28,.92+h*.8,.84,.76),(-1.35,.24,1.0+h,.90,.80),(0,.22,.96+h,.91,.82),(1.0,.22,.94+h*.9,.90,.80),(1.85,.24,.82+h*.8,.87,.74),(L-.05,.30,.70+h*.6,.78,.66),(L+.05,.42,.60+h*.5,.70,.60)],c,**k)
    tp=1.44+.24*suv; r0=-1.95 if suv else -1.55; loft(b,[(r0-.25*(1-suv),.93+h,.97+h,.72,.70),(r0+.30,tp-.10,tp-.02,.60,.56),(-.3,tp-.06,tp+.02,.62,.58),(.35,tp-.08,tp-.01,.60,.56),(1.15,.90+h,.94+h,.70,.68)][1:4],c,**k)
    loft(b,[(r0-.35*(1-suv),.92+h,.98+h,.74,.72),(r0+.28,.92+h,tp-.05,.80,.58),(-.3,.92+h,tp-.02,.82,.60),(.38,.92+h,tp-.05,.80,.58),(1.25,.90+h,.94+h,.72,.68)],'1c262b',.05,.0)
    for y in(-1,1): [b.quad(*([(x,y*.795,.95+h),(x+.09,y*.795,.95+h),(x+.09,y*.600,tp-.05),(x,y*.600,tp-.05)][::-y]),c=c,**k) for x in(-.42,)]; b.box(.95,y*.93,.98+h,.12,.16,.11,c=c,**k)
    [wheel(b,x,y*.80,.33+.04*suv) for x in(-1.38,1.42) for y in(-1,1)]; lights(b,L-.02,.72,.66+h*.7,True); lights(b,L-.02,.76,.74+h*.7,False); b.box(L+.02,0,.38,.06,1.0,.18,c='17191a'); return b
def bus(c):
    b=M(); L=5.4; loft(b,[(-L,.38,2.95,1.2,1.12),(-L+.15,.32,3.05,1.24,1.16),(L-.2,.32,3.05,1.24,1.16),(L,.38,2.8,1.2,1.08)],c,.3,.1); 
    for y in(-1,1): b.box(0,y*1.235,1.35,10.0,.03,1.15,c='1c262b',rough=.05); b.box(0,y*1.25,.75,10.4,.02,.16,c='ffffff'); [b.box(x,y*1.25,1.35,.06,.03,1.15,c='22282b') for x in np.arange(-4.4,4.5,1.45)]
    b.box(L+.0,0,1.2,.06,2.1,1.5,c='1c262b',rough=.05); b.box(L+.02,0,2.72,.05,1.5,.22,c='ffb02e'); b.box(-L,0,1.6,.06,1.9,1.1,c='1c262b',rough=.05); [wheel(b,x,y*1.10,.48) for x in(-2.9,3.4) for y in(-1,1)]; lights(b,L+.02,1.1,.7,True); lights(b,L,1.1,.8,False); return b
def truck(c):
    b=M(); loft(b,[(.75,.45,1.95,.86,.80),(1.5,.40,2.0,.88,.80),(2.2,.40,1.25,.88,.82),(2.45,.45,1.05,.84,.78)],c,.3,.1); b.box(1.80,0,1.28,.62,1.45,.52,c='1c262b',rough=.05); b.box(-.95,0,.62,3.3,1.72,1.75,c='f3f4f2',rough=.5); b.box(0,0,.42,4.4,.9,.2,c='2a2d2f'); [wheel(b,x,y*.76,.34) for x in(-1.4,1.65) for y in(-1,1)]; lights(b,2.42,.78,.7,True); lights(b,2.6,.8,.6,False); return b
if __name__=='__main__':
    B=Bin(); J=[]
    for n,m,l in((f'sedan{i}',sedan(c),4.6) for i,c in enumerate(('f6f6f4','2b2d30','9aa0a5','2d4f86'))): J.append((n,m,l))
    for i,c in enumerate(('ffffff','55595d','7a1f24')): J.append((f'suv{i}',sedan(c,1),4.7))
    J+=[('bus0',bus('2f7ec7'),11.),('bus1',bus('58a83c'),11.),('truck',truck('f3f4f2'),5.)]; O=[]
    for n,m,l in J:
        p,nn,u,c,mm,f=m.get(); s=6.; k=len(p); P=np.zeros((k,4),'i2'); P[:,0]=np.round(p[:,0]/s*32767); P[:,1]=np.round(p[:,2]/s*32767); P[:,2]=np.round(-p[:,1]/s*32767); N=np.zeros((k,4),'i1'); N[:,0]=np.round(nn[:,0]*127); N[:,1]=np.round(nn[:,2]*127); N[:,2]=np.round(-nn[:,1]*127); ao=np.clip(.35+p[:,2]*.9,.35,1); O.append(dict(n=n,l=l,s=s,p=B.add(P),nn=B.add(N),u=B.add(np.zeros((k,2),'i2')),c=B.add(np.round(np.c_[np.sqrt(np.clip(c,0,1)),ao]*255).astype('u1')),m=B.add(mm.astype('u1')),i=B.add(f.astype('u2')))); print(n,k,len(f))
    B.save(H+'/assets/car.bin'); json.dump(O,open(H+'/assets/car.json','w'),separators=(',',':'))

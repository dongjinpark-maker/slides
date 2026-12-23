# 건물·지붕·노점·가로 시설을 만드는 함수
import math, numpy as np
from geo import *
WARM=(1,.60,.26); AMB=(1,.72,.38); COLD=(.72,.86,1); RED=(1,.10,.05); CYAN=(.12,.82,1); PINK=(1,.16,.50); JADE=(.12,1,.62); VIO=(.5,.22,1); WHT=(1,.93,.84)
DK=(.10,.10,.11); STEEL=(.30,.31,.33); LAC=(.46,.07,.05)
STY={
 'block':dict(m='conc',t=(.92,.90,.86),bw=3.2,fh=3.0,win=(1.7,1.5,.85),ac=.45,pipe=.35,balc=.22,trim='paint',tt=(.22,.23,.24)),
 'slab':dict(m='slab',t=(.86,.86,.88),bw=3.4,fh=3.1,win=(2.2,1.5,.9),ac=.35,pipe=.25,balc=.35,trim='paint',tt=(.30,.26,.22)),
 'dark':dict(m='tile',t=(1,1,1.04),bw=2.6,fh=3.2,win=(2.2,2.0,.7),ac=.0,pipe=.0,balc=.0,trim='paint',tt=(.08,.085,.10),fin=.5),
 'brick':dict(m='brick',t=(1.25,1.1,1.0),bw=2.9,fh=3.0,win=(1.2,1.7,.75),ac=.5,pipe=.4,balc=.15,trim='paint',tt=(.16,.12,.10)),
 'facade':dict(m='facade',t=(.95,.92,.9),bw=3.0,fh=3.1,win=(1.9,1.6,.8),ac=.3,pipe=.3,balc=.2,trim='paint',tt=(.34,.32,.28)),
 'ind':dict(m='corr',t=(.9,.92,.95),bw=4.0,fh=3.4,win=(2.6,1.2,1.4),ac=.2,pipe=.6,balc=.0,trim='paint',tt=(.36,.24,.12)),
 'wplaster':dict(m='wplaster',t=(.95,.93,.9),bw=3.0,fh=2.9,win=(1.4,1.4,.9),ac=.55,pipe=.45,balc=.25,trim='paint',tt=(.20,.27,.25)),
}
LITC=[(1,.74,.42),(1,.80,.55),(.78,.90,1),(1,.62,.30),(.55,.95,1),(1,.45,.62)]
def railing(c,F,a0,a1,y,d0,d1,h=1.0,tint=(.13,.13,.14),bars=True):
    b=lambda *q:c.box(F,*q,'paint',tint,'FBLRT')
    for yy in(y+h-0.04,y+0.08): b(a0,a1,yy,yy+0.04,d1-0.04,d1); 
    for a in(a0,a1-0.04):
        for yy in(y+h-0.04,y+0.08): b(a,a+0.04,yy,yy+0.04,d0,d1-0.04)
        b(a,a+0.04,y,y+h,d1-0.04,d1)
    if bars:
        n=int((a1-a0)/0.16)
        for i in range(1,n): x=a0+(a1-a0)*i/n; c.box(F,x-0.008,x+0.008,y+0.1,y+h-0.04,d1-0.028,d1-0.012,'paint',tint,'FLR')
def cell(c,F,ch,yb,a0,a1,y0,y1,st,rich,litp,sh):        # 창 하나가 있는 벽 칸
    r=c.rng; bw=a1-a0; w,h,s=st['win']; w=min(w,bw-0.4); x0=(a0+a1-w)/2; x1=x0+w; b0=y0+s; b1=min(b0+h,y1-0.25); t=st['t']; m=st['m']; D=-0.18
    def wq(p0,p1,q0,q1):
        if p1-p0<1e-3 or q1-q0<1e-3: return
        c.quad(F.P(p0,q0),F.P(p1,q0),F.P(p1,q1),F.P(p0,q1),m,t,[(p0,q0),(p1,q0),(p1,q1),(p0,q1)],(ch,p0,q0-yb,p1,q1-yb))
    balc=rich and r.rand()<st['balc'] and y0>3.5
    if balc: b0=y0+0.05; b1=y0+2.25
    wq(a0,x0,y0,y1); wq(x1,a1,y0,y1); wq(x0,x1,y0,b0); wq(x0,x1,b1,y1)
    lit=0. if r.rand()>litp else 0.35+0.65*r.rand()**1.5; col=LITC[r.choice(6,p=[.34,.22,.18,.14,.07,.05])]
    if rich:
        tt=st['tt']; P=F.P; R=lambda *q:c.quad(*q,m,tuple(v*.8 for v in t))
        R(P(x0,b0),P(x0,b0,D),P(x0,b1,D),P(x0,b1)); R(P(x1,b0,D),P(x1,b0),P(x1,b1),P(x1,b1,D)); R(P(x0,b1,D),P(x1,b1,D),P(x1,b1),P(x0,b1)); R(P(x0,b0),P(x1,b0),P(x1,b0,D),P(x0,b0,D))
        f=0.06; nm=2 if w>1.5 else 1
        for i in range(nm+1): xx=x0+(w-f)*i/nm; c.box(F,xx,xx+f,b0,b1,D-0.02,D+0.05,'paint',tt,'FLR')
        c.box(F,x0,x1,b1-f,b1,D-0.02,D+0.045,'paint',tt,'FD'); c.box(F,x0,x1,b0,b0+f,D-0.02,D+0.045,'paint',tt,'FT')
        if not balc: c.box(F,x0-0.08,x1+0.08,b0-0.07,b0,0,0.09,'brush',(.8,.8,.8),'FLRTD')
        c.window(F,x0,x1,b0,b1,D,0,lit,col)
        if balc:
            dd=0.95; c.box(F,a0+0.15,a1-0.15,y0-0.12,y0+0.02,0,dd,'conc',(.8,.8,.8)); railing(c,F,a0+0.15,a1-0.15,y0,0,dd)
            if r.rand()<.6: c.fprop('exterior_aircon_unit',F,a0+0.62,y0+0.02,0.03,scale=.95)
            if r.rand()<.55:                             # 빨래
                c.tube([F.P(a0+.25,y0+2.05,.7),F.P(a1-.25,y0+2.05,.7)],.008,'paint',STEEL,3); x=a0+0.5
                while x<a1-0.7:
                    ww=.35+.3*r.rand(); hh=.5+.5*r.rand(); q=[(.55,.12,.10),(.7,.68,.62),(.12,.22,.34),(.18,.18,.2),(.5,.42,.2)][r.randint(5)]
                    for sgn in(1,-1):
                        pp=[F.P(x,y0+2.04-hh,.7+.012*sgn),F.P(x+ww,y0+2.04-hh,.7+.012*sgn),F.P(x+ww,y0+2.04,.7+.004*sgn),F.P(x,y0+2.04,.7+.004*sgn)]
                        c.quad(*(pp if sgn>0 else [pp[1],pp[0],pp[3],pp[2]]),'cloth',q)
                    x+=ww+.08+.3*r.rand()
        elif r.rand()<st['ac']:
            if r.rand()<.5 and s>.8: c.fprop('exterior_aircon_unit',F,(x0+x1)/2+(r.rand()-.5)*.4,b0-0.95,0.04,scale=.92); c.box(F,(x0+x1)/2-.4,(x0+x1)/2+.4,b0-0.99,b0-0.95,0,.42,'paint',DK)
            else: c.box(F,x0+.1,x0+.9,b1+.02,b1+.08,0,.6,'paint',tuple(v*.8 for v in tt),'FLRTD')
        if r.rand()<.22 and not balc:                    # 방범창
            for i in range(int(w/.13)+1): xx=x0+.13*i; c.box(F,xx,xx+.014,b0,b1,.05,.064,'paint',DK,'FLR')
            for yy in(b0+.1,b1-.1): c.box(F,x0-.03,x1+.03,yy,yy+.02,.0,.066,'paint',DK,'FTD')
    else: c.window(F,x0,x1,b0,b1,0.012,0,lit,col)
def facade(c,F,W,H,sty,ground=None,gh=3.9,litp=.42,rich=20.,signs=(),dens=(8,3.2),y0=0.,strip=None):
    st=STY[sty]; r=c.rng; n=max(1,int(round(W/st['bw']))); bw=W/n; nf=max(0,int((H-gh)/st['fh'])); fh=(H-gh)/nf if nf else 0
    ytop=y0+gh+fh*min(nf,2); chl=c.chart(W,ytop-y0,dens[0]); chh=c.chart(W,max(.5,y0+H-ytop),dens[1]) if nf>2 else None
    g=ground or ['wall']*n
    if isinstance(g,str): g=[g]*n
    g=(list(g)*n)[:n] if len(g)<n else g[:n]
    for i in range(n): ground_bay(c,F,chl,y0,i*bw,(i+1)*bw,y0,y0+gh,st,g[i])
    if gh>3: c.box(F,0,W,y0+gh-0.16,y0+gh+0.06,0,0.14,'brush',(.75,.75,.76),'FTD')
    for f in range(nf):
        yy=y0+gh+f*fh; ch,yb=(chl,y0) if f<2 else (chh,ytop)
        for i in range(n): cell(c,F,ch,yb,i*bw,(i+1)*bw,yy,yy+fh,st,yy-y0<rich,litp,0)
        if yy-y0<rich and r.rand()<.4: c.box(F,0,W,yy+fh-0.10,yy+fh,0,0.10,'brush',(.7,.7,.7),'FTD')
    # 세로 배관, 전선함
    for i in range(1,n):
        if r.rand()<st['pipe']:
            a=i*bw+(r.rand()-.5)*.2; h=y0+gh+fh*min(nf,3+r.randint(6)); q=.045+.05*r.rand(); tt=[(.35,.33,.3),(.2,.21,.22),(.42,.28,.16)][r.randint(3)]
            c.tube([F.P(a,y0+(.1 if g[min(i,n-1)] in('wall','shutter') and g[i-1] in('wall','shutter') else gh+.1),.03+q),F.P(a,h,.03+q)],q,'paint',tt,7)
            for yy in np.arange(y0+gh+.5,h,2.4): c.box(F,a-q-.03,a+q+.03,yy,yy+.05,0,.05+2*q,'paint',DK,'FLRTD')
    if st.get('fin'):
        for i in range(0,n+1,2): 
            c.box(F,i*bw-.07,i*bw+.07,y0+gh,y0+H,0,.32,'paint',(.06,.06,.07),'FLRT')
    if strip: c.glowbox(F,.1,W-.1,y0+gh+.09,y0+gh+.15,.10,.16,strip,5.,faces='FTD')
    c.box(F,0,W,y0+H,y0+H+.9,-.25,0.06,st['m'],st['t'],'FBTD')
def ground_bay(c,F,ch,yb,a0,a1,y0,y1,st,k):
    r=c.rng; m,t=st['m'],st['t']; w=a1-a0
    def wq(p0,p1,q0,q1):
        if p1-p0>1e-3 and q1-q0>1e-3: c.quad(F.P(p0,q0),F.P(p1,q0),F.P(p1,q1),F.P(p0,q1),m,t,[(p0,q0),(p1,q0),(p1,q1),(p0,q1)],(ch,p0,q0-yb,p1,q1-yb))
    if k=='open': wq(a0,a1,y1-.9,y1); return
    if k=='wall':
        wq(a0,a1,y0,y1); q=r.rand()
        if q<.16: c.fprop('utility_box_0%d'%(1+r.randint(2)),F,a0+w*(.3+.4*r.rand()),y0,.24); 
        elif q<.42:
            for i in range(1+r.randint(3)): c.decal(['p_wanted1','p_curfew','p_circus'][r.randint(3)],F,a0+.5+i*.86,y0+1.55+.15*r.rand(),.012,.9,(r.rand()-.5)*.08)
        elif q<.52: c.decal(['d_graf1','d_graf2'][r.randint(2)],F,a0+w/2,y0+1.5,.01,.8)
        elif q<.66: c.box(F,a0+.4,a0+1.1,y0+1.2,y0+2.0,0,.22,'paint',(.25,.28,.27)); c.tube([F.P(a0+.75,y0+2.0,.1),F.P(a0+.75,y1,.1)],.03,'paint',STEEL,6)
        c.box(F,a0,a1,y0,y0+.22,0,.03,'brush',(.5,.5,.5),'FT')
        return
    p=.35; dw=w-2*p; hh=2.75
    wq(a0,a0+p,y0,y1); wq(a1-p,a1,y0,y1); wq(a0+p,a1-p,y0+hh,y1)
    x0,x1=a0+p,a1-p; D=-.22; P=F.P
    c.quad(P(x0,y0),P(x0,y0,D),P(x0,y0+hh,D),P(x0,y0+hh),m,t); c.quad(P(x1,y0,D),P(x1,y0),P(x1,y0+hh),P(x1,y0+hh,D),m,t); c.quad(P(x0,y0+hh,D),P(x1,y0+hh,D),P(x1,y0+hh),P(x0,y0+hh),m,t)
    if k=='shutter':
        tt=[(.42,.45,.46),(.20,.32,.36),(.40,.16,.12),(.36,.34,.28)][r.randint(4)]; c.lquad(P(x0,y0,D),P(x1,y0,D),P(x1,y0+hh,D),P(x0,y0+hh,D),'rshutter' if r.rand()<.3 else 'shutter',tt,8,[(0,0),(dw,0),(dw,hh),(0,hh)])
        c.box(F,x0,x1,y0+hh-.28,y0+hh,D,.02,'paint',tuple(v*.7 for v in tt),'FD')
        if r.rand()<.4: c.decal(['d_graf1','d_graf2','d_num'][r.randint(3)],F,(x0+x1)/2,y0+1.2,D+.012,.75)
        if r.rand()<.5: c.fprop('industrial_wall_lamp',F,(x0+x1)/2,y0+hh+.35,0.); c.light('point',F.P((x0+x1)/2,y0+hh+.2,.35),WARM,26,.06,rng=6)
    elif k=='door':
        dx=(x0+x1)/2; wq2=lambda q0,q1:c.lquad(P(q0,y0,D),P(q1,y0,D),P(q1,y0+hh,D),P(q0,y0+hh,D),m,t,6)
        wq2(x0,dx-.5); wq2(dx+.5,x1); c.lquad(P(dx-.5,y0+2.15,D),P(dx+.5,y0+2.15,D),P(dx+.5,y0+hh,D),P(dx-.5,y0+hh,D),m,t,6)
        c.lquad(P(dx-.5,y0,D-.05),P(dx+.5,y0,D-.05),P(dx+.5,y0+2.15,D-.05),P(dx-.5,y0+2.15,D-.05),'paint',(.24,.30,.30),8)
        for q in((dx-.55,dx-.5),(dx+.5,dx+.55)): c.box(F,*q,y0,y0+2.2,D-.05,D+.05,'paint',DK,'FLR')
        c.box(F,dx+.32,dx+.36,y0+.95,y0+1.15,D-.05,D+.03,'paint',STEEL,'FLRTD'); c.fprop('industrial_wall_lamp',F,dx,y0+2.5,D+.0); c.light('point',F.P(dx,y0+2.4,.25),COLD if r.rand()<.4 else WARM,30,.06,rng=6)
    elif k in('glass','glassdim'):
        c.window(F,x0,x1,y0+.45,y0+hh,D,1,1. if k=='glass' else .35,[AMB,COLD,(1,.5,.7),(.6,1,.85)][r.randint(4)]); c.box(F,x0,x1,y0,y0+.45,D,D+.06,'paint',st['tt'],'FT')
        for i in range(4): xx=x0+(dw-.05)*i/3; c.box(F,xx,xx+.05,y0+.45,y0+hh,D-.01,D+.05,'paint',DK,'FLR')
        c.light('area',F.P((x0+x1)/2,y0+1.7,D+.12),AMB if k=='glass' else COLD,60 if k=='glass' else 14,dir=F.n,size=(dw,1.8),rng=6)
    elif k=='shop': shop(c,F,x0,x1,y0,y0+hh,D,m,t)
def shop(c,F,x0,x1,y0,y1,D,m,t,depth=2.8,kind=None):    # 안이 실제로 있는 가게
    r=c.rng; P=F.P; d=D-depth; q=lambda *a:c.lquad(*a,dens=7); col=[AMB,WARM,COLD,(1,.55,.45)][r.randint(4)]; k=kind or ['food','parts','med','liquor'][r.randint(4)]
    q(P(x0,y0+.02,D),P(x1,y0+.02,D),P(x1,y0+.02,d),P(x0,y0+.02,d),'itile',(.6,.58,.55)); q(P(x0,y1,d),P(x1,y1,d),P(x1,y1,D),P(x0,y1,D),'plaster',(.5,.5,.5)); q(P(x0,y0,d),P(x1,y0,d),P(x1,y1,d),P(x0,y1,d),'plaster',(.62,.58,.5) if k!='med' else (.5,.62,.6)); q(P(x0,y0,D),P(x0,y0,d),P(x0,y1,d),P(x0,y1,D),'plaster',(.55,.5,.44)); q(P(x1,y0,d),P(x1,y0,D),P(x1,y1,D),P(x1,y1,d),'plaster',(.55,.5,.44))
    cx=(x0+x1)/2; c.glowbox(F,cx-.6,cx+.6,y1-.1,y1-.05,(D+d)/2-.08,(D+d)/2+.08,col,9.,faces='FBLRD'); c.light('area',P(cx,y1-.13,(D+d)/2),col,110,dir=(0,-1,0),size=(1.2,.3),rng=7)
    c.box(F,x0+.05,x1-.75,y0,y0+.95,D-.55,D-.05,'wood',(.34,.16,.10),'FBLRT',top='plate')
    for yy in(.6,1.1,1.6,2.1):
        c.box(F,x0+.05,x1-.05,y0+yy,y0+yy+.03,d,d+.38,'wood',(.30,.2,.14),'FTD'); x=x0+.12
        while x<x1-.25:
            w=.08+.2*r.rand(); h=.12+.26*r.rand(); cc={'food':[(.7,.2,.1),(.8,.7,.5),(.2,.35,.15)],'parts':[(.25,.27,.3),(.5,.4,.15),(.15,.2,.3)],'med':[(.8,.85,.85),(.2,.6,.5),(.7,.2,.2)],'liquor':[(.3,.12,.06),(.12,.25,.14),(.6,.45,.2)]}[k][r.randint(3)]
            if r.rand()<.85: c.box(F,x,x+w,y0+yy+.03,y0+yy+.03+h,d+.05,d+.3,'paint',tuple(v*(.7+.5*r.rand()) for v in cc),'FLRT')
            x+=w+.03
    if k=='food':
        for i in range(2+r.randint(2)): c.fprop(['pot_enamel_01','brass_pot_01'][r.randint(2)],F,x0+.4+i*.5,y0+.95,D-.3,r.rand()*6,1.2,col=False)
        c.marks.setdefault('steam',[]).append([*P(x0+.6,y0+1.3,D-.3),.5])
    else: c.fprop('television_02',F,x0+.4,y0+.95,D-.32,.2,col=False)
    c.fcbox(F,x0,x1-.7,y0,y0+1.,D-.6,D); c.fcbox(F,x1-.7,x1,y0,y0+2.4,D-.2,D)
def roof_top(c,b,H,sty,rich=True):
    x0,z0,x1,z1=b; r=c.rng; c.grid(WORLD,x0,x1,z0,z1,H,'bitumen',dens=1.5,step=30)
    if not rich: return
    for i in range(int((x1-x0)*(z1-z0)/60)+1):
        x,z=x0+1.5+(x1-x0-3)*r.rand(),z0+1.5+(z1-z0-3)*r.rand(); q=r.rand()
        if q<.4: h=1+1.5*r.rand(); c.box(WORLD,x-1.2,x+1.2,H,H+h,z-.9,z+.9,'paint',(.3,.32,.33),'FBLRT')
        elif q<.7: c.cyl(x,z,H+.8,H+2.8,1.0,'paint',(.34,.36,.36),12); c.box(WORLD,x-.8,x+.8,H,H+.8,z-.8,z+.8,'paint',DK,'FBLR')
        else: c.tube([V(x,H,z),V(x,H+5+4*r.rand(),z)],.05,'paint',DK,5); c.glowbox(WORLD,x-.09,x+.09,H+5,H+5.18,z-.09,z+.09,RED,14.,2,'FBLRT')
def building(c,b,H,sty,ground={},litp=.42,crown=None,strip=None,rich=20.,gh=3.9,solid=True,roof=True,dens=(8,3.2),sides='NSEW'):
    x0,z0,x1,z1=b
    for w in sides:
        F,W=side(b,w)
        if w in ground: facade(c,F,W,H,sty,ground[w],gh,litp,rich,dens=dens,strip=strip)
        else:                                            # 거리에서 잘 안 보이는 면
            st=STY[sty]; y=0.; c.lquad(F.P(0,0),F.P(W,0),F.P(W,H),F.P(0,H),st['m'],st['t'],1.6,[(0,0),(W,0),(W,H),(0,H)]); n=int(W/3.4)
            for f in range(1,int(H/3.1)):
                for i in range(n):
                    if c.rng.rand()<.75: a=(i+.5)*W/n; lit=c.rng.rand()<litp; c.window(F,a-.7,a+.7,f*3.1+.9,f*3.1+2.3,.012,0,(.3+.7*c.rng.rand()) if lit else 0.,LITC[c.rng.randint(5)])
    if roof: roof_top(c,b,H,sty)
    if crown: crown_top(c,b,H,crown)
    if solid: c.cbox(x0,x1,0,H,z0,z1)
def giwa(c,x0,x1,z0,z1,y,out,h,tint=(.17,.18,.20),lift=.55,tile=.30,seg=7,glow=None,soffit=True):   # 우진각 기와지붕
    X0,X1,Z0,Z1=x0-out,x1+out,z0-out,z1+out; W,D=X1-X0,Z1-Z0; half=min(W,D)/2
    def prof(t): return h*(.62*t+.38*t*t)
    for sd in range(4):
        L=W if sd%2==0 else D; N=max(4,int(L/tile)); tl=L/N
        o,ux,inn=[(V(X0,0,Z1),V(1,0,0),V(0,0,-1)),(V(X1,0,Z1),V(0,0,-1),V(-1,0,0)),(V(X1,0,Z0),V(-1,0,0),V(0,0,1)),(V(X0,0,Z0),V(0,0,1),V(1,0,0))][sd]
        def pt(s,t,b=0.):
            e=min(s,L-s)/L; up=lift*max(0,1-e/.28)**2.2*(1-t)**2; return o+ux*s+inn*(t*half)+UP*(y+prof(t)+up+b)
        cs=[(0.,0.),(.18,0.),(.32,.055),(.5,.085),(.68,.055),(.82,0.),(1.,0.)] if tile<.5 else [(0.,0.),(.25,0.),(.5,.12),(.75,0.),(1.,0.)]
        for i in range(N):
            sm=(i+.5)*tl; tm=min(1.,min(sm,L-sm)/half); ns=max(1,int(math.ceil(seg*tm)))
            for j in range(ns):
                t0,t1=tm*j/ns,tm*(j+1)/ns
                for a,b in zip(cs[:-1],cs[1:]):
                    s0,s1=(i+a[0])*tl,(i+b[0])*tl; c.quad(pt(s0,t0,a[1]),pt(s1,t0,b[1]),pt(s1,t1,b[1]),pt(s0,t1,a[1]),'giwa',tint,[(a[0]*tl,t0*half),(b[0]*tl,t0*half),(b[0]*tl,t1*half),(a[0]*tl,t1*half)])
            c.quad(pt(i*tl,0,-.14),pt((i+1)*tl,0,-.14),pt((i+1)*tl,0,.05),pt(i*tl,0,.05),'giwa',tuple(v*.8 for v in tint))
            if soffit: c.quad(pt((i+1)*tl,0,-.14),pt(i*tl,0,-.14),pt(i*tl,min(1,out/half),-.16),pt((i+1)*tl,min(1,out/half),-.16),'wood',(.26,.08,.05))
            if glow and i%1==0: c.glow(pt(i*tl,0,-.18),pt((i+1)*tl,0,-.18),pt((i+1)*tl,0,-.145),pt(i*tl,0,-.145),glow,6.)
        hip=[pt(half*t,t,.06) for t in np.linspace(0,1,8)]; c.tube(hip,.13,'giwa',tuple(v*.9 for v in tint),7)
    if W>D: a,b=V(X0+half,y+h+.12,(Z0+Z1)/2),V(X1-half,y+h+.12,(Z0+Z1)/2)
    else: a,b=V((X0+X1)/2,y+h+.12,Z0+half),V((X0+X1)/2,y+h+.12,Z1-half)
    dv=(b-a)/(np.linalg.norm(b-a)+1e-9); F=Frame(a,dv if np.linalg.norm(b-a)>.1 else (1,0,0)); LL=np.linalg.norm(b-a)
    c.box(F,-.2,LL+.2,-.15,.28,-.14,.14,'giwa',tuple(v*.8 for v in tint))
    for e,sg in((-.2,-1),(LL+.2,1)): c.box(F,min(e,e+sg*.22),max(e,e+sg*.22),-.1,.62,-.12,.12,'giwa',tuple(v*.8 for v in tint))
def crown_top(c,b,H,kind):                               # 고층 꼭대기의 누각
    x0,z0,x1,z1=b; m=2.2; a=(x0+m,z0+m,x1-m,z1-m); y=H
    for lv in range(2):
        s=lv*1.8; q=(a[0]+s,a[1]+s,a[2]-s,a[3]-s)
        for w in 'NSEW':
            F,W=side(q,w); c.box(F,0,W,y,y+3.2,-.3,0,'wood',(.30,.05,.04),'F'); n=max(2,int(W/2.2))
            for i in range(n+1): c.box(F,W*i/n-.14,W*i/n+.14,y,y+3.2,0,.2,'wood',LAC,'FLR')
            for i in range(n): c.window(F,W*i/n+.3,W*(i+1)/n-.3,y+.6,y+2.6,.03,2,.9,(1,.62,.28))
        giwa(c,q[0],q[2],q[1],q[3],y+3.2,1.6,2.4 if lv else 1.6,tile=.8,seg=3,lift=.9,glow=kind,soffit=False); y+=4.6
def lamp(c,x,z,rot=0.,h=6.2,col=COLD,power=700,arm=1.6,flick=0,vol=.5,cone=68):
    F=Frame((x,0,z),(math.cos(rot),0,-math.sin(rot))); c.cyl(x,z,0,.5,.13,'paint',(.12,.13,.14),8,.10); c.tube([V(x,.4,z),V(x,h-.4,z),F.P(0,h-.05,.35),F.P(0,h,arm)],.055,'paint',(.12,.13,.14),7); c.box(F,-.13,.13,h-.05,h+.06,arm-.35,arm+.45,'paint',(.12,.13,.14)); c.glowbox(F,-.09,.09,h-.075,h-.05,arm-.28,arm+.38,col,20.,flick,'D')
    c.light('spot',F.P(0,h-.12,arm+.05),col,power,.10,(0,-1,0),cone,flick=flick,vol=vol,rng=13); c.cbox(x-.12,x+.12,0,h,z-.12,z+.12)
def lantern(c,p,col=(1,.30,.12),s=1.,power=16,light=True): # 종이 등
    p=np.array(p,float); n=10; R=.19*s; prof=[(0.,.55),(.12,.85),(.3,1.),(.5,1.),(.68,.85),(.8,.55)]; hh=.5*s
    for (t0,r0),(t1,r1) in zip(prof[:-1],prof[1:]):
        for k in range(n):
            a,b=2*math.pi*k/n,2*math.pi*(k+1)/n; f=lambda an,t,r:p+V(math.cos(an)*R*r,-hh+(t/.8)*hh,math.sin(an)*R*r); c.glow(f(b,t0,r0),f(a,t0,r0),f(a,t1,r1),f(b,t1,r1),col,3.2,3)
    c.cyl(p[0],p[2],p[1],p[1]+.05*s,.11*s,'paint',(.12,.06,.03),8); c.cyl(p[0],p[2],p[1]-hh-.05*s,p[1]-hh,.11*s,'paint',(.12,.06,.03),8); c.tube([p-UP*(hh+.05*s),p-UP*(hh+.32*s)],.018*s,'cloth',(.5,.06,.04),4)
    if light: c.light('point',p-UP*hh*.5,(1,.52,.28),power,.16*s,rng=5)
def awning(c,F,a0,a1,y,d,drop=.55,tint=(.45,.08,.06),n=8,stripe=None):
    for i in range(n):
        x0,x1=a0+(a1-a0)*i/n,a0+(a1-a0)*(i+1)/n; t=stripe if stripe and i%2 else tint; prev=None
        for j in range(5):
            u=j/4; dd=d*u; yy=y-drop*u-.10*math.sin(math.pi*u); 
            if prev:
                q=[F.P(x0,yy,dd),F.P(x1,yy,dd),F.P(x1,prev[1],prev[0]),F.P(x0,prev[1],prev[0])]; c.quad(*q,'cloth',t); c.quad(q[1],q[0],q[3],q[2],'cloth',tuple(v*.7 for v in t))
            prev=(dd,yy)
        c.quad(F.P(x0,y-drop-.22,d),F.P(x1,y-drop-.22,d),F.P(x1,y-drop,d),F.P(x0,y-drop,d),'cloth',t)
    c.tube([F.P(a0,y-drop,d),F.P(a1,y-drop,d)],.02,'paint',STEEL,5)
def stall(c,F,a0,a1,kind,tint=None):                     # 벽 앞 노점. d: 0..1.5
    r=c.rng; w=a1-a0; t=tint or [(.42,.07,.05),(.10,.20,.26),(.44,.30,.08),(.12,.26,.16)][r.randint(4)]; dd=1.45
    for a in(a0+.05,a1-.05): c.tube([F.P(a,0,dd),F.P(a,2.25,dd)],.03,'paint',STEEL,6)
    awning(c,F,a0-.1,a1+.1,2.75,dd+.35,.45,t,8,(.55,.52,.46) if r.rand()<.4 else None)
    c.box(F,a0+.1,a1-.1,0,.88,dd-.6,dd-.05,'wood',(.28,.15,.09),'FBLRT',top='plate'); c.fcbox(F,a0,a1,0,1.,.0,dd)
    c.glowbox(F,a0+.3,a1-.3,2.18,2.22,dd-.35,dd-.29,AMB,9.,faces='FBD'); c.light('area',F.P((a0+a1)/2,2.15,dd-.32),AMB,46,dir=(0,-1,0),size=(w-.6,.1),rng=5)
    if kind=='noodle':
        for i in range(3): c.fprop(['pot_enamel_01','brass_pot_01'][i%2],F,a0+.4+i*.42,.88,dd-.32,r.rand()*6,1.35,col=False)
        c.marks.setdefault('steam',[]).append([*F.P(a0+.8,1.25,dd-.32),.8])
        for i in range(max(1,int(w/.8))): c.fprop('metal_stool_02',F,a0+.4+i*.8,0,dd+.45+.1*r.rand(),r.rand()*6,col=False)
        c.sign('h_noodle2',F,(a0+a1)/2,2.62,dd+.36,min(1,(w)/2.6))
        for i in range(int(w/.7)): lantern(c,F.P(a0+.35+i*.7,2.08,dd+.32),s=.8,power=5,light=i%2==0)
    elif kind=='parts':
        c.sign('h_cable',F,(a0+a1)/2,2.62,dd+.36,min(1,w/2.8)); c.fprop('television_02',F,a0+.45,.88,dd-.32,.2,col=False); c.fprop('metal_tool_chest',F,a1-.5,.88,dd-.33,0,.85,col=False)
        for i in range(int(w/.32)): x=a0+.25+i*.32; yy=1.35+.35*(i%2); arm(c,F,x,yy,.35)
    elif kind=='fruit':
        for i in range(int((w-.2)/.45)):
            for k in range(2): 
                x=a0+.33+i*.45; dq=dd-.18-.33*k; yy=.88+.12*k; c.fprop('plastic_crate_02',F,x,yy,dq,1.57,.85,col=False); q=[(.75,.18,.05),(.85,.45,.06),(.35,.55,.12),(.8,.7,.2)][r.randint(4)]
                for _ in range(9): fx,fd=x+(r.rand()-.5)*.26,dq+(r.rand()-.5)*.34; ball(c,F.P(fx,yy+.17+.04*r.rand(),fd),.05,q)
        c.fprop('hand_truck',F,a1+.3,0,.6,1.2)
    else:
        for i in range(int(w/.5)): lantern(c,F.P(a0+.3+i*.5,2.1,dd-.1-.5*(i%2)),s=.9,power=6,light=i%2==0,col=[(1,.30,.12),(1,.6,.2),(.3,1,.6)][i%3])
        for i in range(int(w/.4)): c.fprop('cardboard_box_01',F,a0+.3+i*.4,.88,dd-.3,r.rand(),.75,col=False)
def ball(c,p,r,t):                                         # 둥근 것 하나
    n=7; la=[-1.2,-.45,.45,1.2]; P=[[p+V(math.cos(2*math.pi*k/n)*math.cos(a),math.sin(a),math.sin(2*math.pi*k/n)*math.cos(a))*r for k in range(n)] for a in la]
    for a in range(3):
        for k in range(n): b=(k+1)%n; q=(P[a][b],P[a][k],P[a+1][k],P[a+1][b]); m=(q[0]+q[1]+q[2]+q[3])/4-p; c.quad(*q,'plaster',tuple(v*(.85+.15*a/2) for v in t),[(0,0),(.1,0),(.1,.1),(0,.1)],n=m/np.linalg.norm(m))

def arm(c,F,a,y,d):                                      # 걸려 있는 의수
    t=[(.55,.56,.58),(.16,.17,.19),(.62,.45,.30)][c.rng.randint(3)]
    c.tube([F.P(a,y+.55,d),F.P(a,y+.28,d+.02)],.045,'paint',t,8); c.tube([F.P(a,y+.27,d+.02),F.P(a+.01,y,d+.05)],.036,'paint',tuple(v*.8 for v in t),8); ball(c,F.P(a,y+.275,d+.02),.05,DK); c.box(F,a-.035,a+.04,y-.09,y,d+.035,d+.07,'paint',t)
    for i in range(4): c.tube([F.P(a-.026+i*.02,y-.09,d+.05),F.P(a-.03+i*.022,y-.17,d+.065)],.008,'paint',t,4)
    c.glowbox(F,a-.012,a+.012,y+.3,y+.45,d+.045,d+.052,[CYAN,RED,JADE][c.rng.randint(3)],5.,faces='F')

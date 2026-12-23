# 음악 8곡 → assets/music/*.mp3. 다섯 음 음계(라 단조)를 바탕으로 뜯는 현, 피리, 북, 신시사이저를 합성한다
import os, sys, subprocess, numpy as np, soundfile as sf, imageio_ffmpeg, concurrent.futures as cf
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from syn import *; import syn
H=os.path.abspath(os.path.dirname(__file__)+'/..'); O=H+'/assets/music'; W=H+'/work/music'; os.makedirs(O,exist_ok=True); os.makedirs(W,exist_ok=True); FF=imageio_ffmpeg.get_ffmpeg_exe()
N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def hz(n): return 440*2**((n-69)/12)
def m(s): k=N[s[0]]; i=1; 
def m(s):
    k=N[s[0]]; r=s[1:]
    if r[0]=='b': k-=1; r=r[1:]
    elif r[0]=='#': k+=1; r=r[1:]
    return k+12*(int(r)+1)
class Track:
    def __init__(s,bpm,bars,beats=4,tail=4.,seed=1): s.b=60/bpm; s.L=int(bars*beats*s.b*SR); s.x=np.zeros((s.L+int(tail*SR),2)); s.w=np.zeros_like(s.x); s.bars=bars; s.beats=beats; s.r=np.random.RandomState(seed); syn.R.seed(seed)
    def put(s,y,beat,v=1.,pan=0.,send=.25):
        i=int(max(0,beat*s.b+s.r.uniform(-.004,.004))*SR); y=y[:max(0,len(s.x)-i)]; l,r=np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)
        if y.ndim==1: y=np.stack([y*l,y*r],1)*1.2
        s.x[i:i+len(y)]+=y*v; s.w[i:i+len(y)]+=y*v*send
    def out(s,name,loop=True,rv=(2.6,2.4),gain=.9,br='112k'):
        I=ir(rv[0],rv[1],180,6500,9)*1.3; w=np.stack([fftconvolve(s.w[:,c],I[:,c])[:len(s.x)] for c in(0,1)],1); y=s.x+w; 
        if loop: t=y[s.L:]; y=y[:s.L].copy(); y[:len(t)]+=t
        y=np.stack([hp(y[:,c],32) for c in(0,1)],1); e=np.sqrt(lp((y**2).mean(1),6,1).clip(1e-9)); g=np.minimum(1,(.20/e))**.45; y=np.tanh(y*g[:,None]*1.25); y=y/np.abs(y).max()*gain; f=f'{W}/{name}.wav'; sf.write(f,y,SR); subprocess.run([FF,'-y','-loglevel','error','-i',f,'-af','loudnorm=I=-18:TP=-1.5:LRA=9','-ar','44100','-c:a','libmp3lame','-b:a',br,f'{O}/{name}.mp3'],check=True); print(name,round(len(y)/SR,1),'초',os.path.getsize(f'{O}/{name}.mp3')//1024,'KB',flush=True)
# 악기
_pc={}
def zheng(n,d=2.6,br=.55,bend=0):
    k=(n,round(d,2),br,bend)
    if k not in _pc:
        y=pluck(hz(n),d,br,.9975 if n<62 else .9955,n)+.35*pluck(hz(n)*1.003,d,br*.8,.996,n+7); y=y+.10*bp(nz(d),1800,6000)*ex(d,60)
        if bend: t=T(d); q=np.cumsum(2**((bend*np.clip((t-.10)/.16,0,1)*np.exp(-np.clip(t-.4,0,9)*0))/12)); y=np.interp(q,np.arange(len(y)),y)
        _pc[k]=y*.5
    return _pc[k]
def flute(n,d,v=1.,vib=.010,slide=0):
    t=T(d+.35); f=hz(n)*2**(slide*np.exp(-t*14)/12)*(1+vib*np.sin(2*np.pi*5.2*t)*np.clip((t-.25)/.5,0,1)); e=np.clip(t/.09,0,1)*np.clip((d+.30-t)/.28,0,1); y=sine(f,d+.35)+.32*sine(f*2,d+.35,1)+.12*sine(f*3,d+.35,2)+.05*sine(f*4,d+.35); b=bp(nz(d+.35),hz(n)*1.4,hz(n)*4)*.10*(1+2*np.exp(-t*18)); return (y*(1+.10*np.sin(2*np.pi*5.2*t+1))+b)*e*.33*v
def pad(ns,d,cut=900,a=1.2,seed=0):
    o=[]
    for c in(0,1): r=np.random.RandomState(seed+c); y=sum(saw(hz(n)*2**(r.uniform(-.09,.09)/12),d+1.6,22)+saw(hz(n)*2**(r.uniform(-.09,.09)/12),d+1.6,22) for n in ns); o.append(lp(y,cut,2))
    t=T(d+1.6); return np.stack(o,1)[:len(t)]*(np.clip(t/a,0,1)*np.clip((d+1.6-t)/1.6,0,1))[:,None]*.09
def bass(n,d,cut=700,res=1.,dist=1.): t=T(d); y=saw(hz(n),d,40)*.7+np.sign(sine(hz(n)*.5,d))*.18; e=np.exp(-t*5.5); y=lp(y,cut,2)*(1-.0)+lp(y,cut*3,2)*e*.6*res; return np.tanh(y*1.6*dist)*np.clip(t/.004,0,1)*np.clip((d-t)/.03,0,1)*.42
def sub(n,d): return sine(hz(n),d)*np.clip(T(d)/.03,0,1)*np.clip((d-T(d))/.12,0,1)*.5
def taiko(v=1.,f=62,d=1.0): t=T(d); return (sine(f*(1+1.1*np.exp(-t*26)),d)*np.exp(-t*5.4)*1.1+lp(nz(d),420)*np.exp(-t*26)*1.5+bp(nz(d),700,2600)*np.exp(-t*70)*.5)*v*.8
def tom(v=1.,f=120): t=T(.5); return (sine(f*(1+.6*np.exp(-t*30)),.5)*np.exp(-t*9)+bp(nz(.5),300,1800)*np.exp(-t*50)*.5)*v*.6
def rim(v=1.): return (modal([820,1240,1710],.12,[60,75,90])+bp(nz(.12),1500,7000)*ex(.12,80)*.7)*v*.4
def hat(v=1.,d=.06): return hp(nz(d),7000)*ex(d,70)*v*.22
def snare(v=1.): t=T(.28); return (bp(nz(.28),900,7500)*np.exp(-t*17)*.8+sine(185*np.exp(-t*6)+20,.28)*np.exp(-t*20)*.7)*v*.5
def gong(d=5.,f=88): r=np.random.RandomState(4); fs=[f*q for q in(1,1.48,2.02,2.7,3.4,4.3,5.2,6.6,7.9)]; t=T(d); return modal(fs,d,[.6+.35*i for i in range(9)],[1,.8,.7,.6,.5,.4,.3,.25,.2])*np.clip(t/.03,0,1)*.28
def clk(v=1.): return modal([2600,3900],.05,[110,140])*v*.25
def riser(d): t=T(d); return bp(nz(d),400,5000)*(t/d)**2.4*.35+saw(110*2**(t/d),d,14)*(t/d)**3*.12
sc=[62,65,67,69,72]                                      # 레 파 솔 라 도
def explore():
    q=Track(76,16,seed=3); ch=[(38,50,57,62),(34,50,53,65),(36,48,55,64),(38,50,57,60)]
    for b in range(0,16,2): c=ch[b//2%4]; q.put(pad(c[1:],8*q.b,620,1.6,b),b*4,.8,0,.5); q.put(sub(c[0],7.6*q.b),b*4,.55)
    M=[(0,69,3),(1.5,72,2),(3,74,3),(6,72,1.5),(7,69,2),(9,67,3),(11,69,1),(12,65,4),(18,62,2),(19.5,65,2),(21,67,3),(24,69,2),(25,72,1),(26,69,1),(27,67,3),(30,62,3)]
    for r in(0,1):
        for t,n,d in M: q.put(zheng(n-(12 if r and n>70 else 0),d*q.b+1.2,.5,2 if n in(67,72) and d>=2 else 0),r*32+t,.62,-.25 if n<68 else .2,.55)
        for t in range(0,32,2): q.put(zheng([38,45,50,45][t//2%4]+[0,-4,-2,0][t//8%4]*(1 if t//2%4 in(0,2) else 0),2.4,.25),r*32+t+(.5 if t%4 else 0),.34,.35,.4)
    for t,n,d in((32,81,3.5),(36,79,1.5),(38,77,1.6),(40,74,5),(48,77,2),(50,79,2),(52,81,2.5),(55,84,1),(56,81,6)): q.put(flute(n,d*q.b,.5,slide=-1),t,.55,.15,.8)
    for b in range(64): (b%4==2) and q.put(clk(.7),b+.0,.3,.5,.5); (b%8==0) and q.put(taiko(.5,52,1.2),b,.32,0,.4)
    q.out('explore')
def title():
    q=Track(64,16,seed=5); ch=[(38,50,57,65),(36,48,55,64),(34,46,53,62),(33,45,52,60)]
    for b in range(0,16,2): c=ch[b//2%4]; q.put(pad(c[1:],8*q.b,760,2.2,b+9),b*4,.9,0,.6); q.put(sub(c[0],7.6*q.b),b*4,.6); q.put(taiko(.8,50,1.6),b*4,.42,0,.6); q.put(taiko(.5,50,1.6),b*4+.5,.30,0,.6)
    for t,n,d in((0,69,3),(3,74,1),(4,77,4),(8,76,3),(11,74,1),(12,72,4),(16,70,3),(19,72,1),(20,74,4),(24,73,2),(26,69,2),(28,76,4)):
        q.put(flute(n,d*q.b*.96,.8,slide=-1),t+32,.62,.1,.9); q.put(zheng(n-12,4,.5),t,.55,-.2,.7); (d>=3) and q.put(zheng(n,3,.6,2),t+1.5,.34,.35,.7)
    for t in range(0,64,1): q.put(zheng([50,57,62,65,69,65,62,57][t%8]+[0,-2,-4,-5][t//8%4],1.6,.2),t+.5,.16,.5*np.sin(t),.6)
    q.put(gong(6),0,.5,0,.5); q.out('title')
def tense():
    q=Track(92,16,seed=7); rt=[38,38,34,36]
    for b in range(16):
        r=rt[b//4%4]
        for i in range(8): q.put(bass(r+(12 if i in(3,6) else 0),q.b*.42,260+90*(i%3),.5),b*4+i*.5,.34 if i else .46,0,.08)
        q.put(taiko(.8,48,1.3),b*4,.40,0,.4); (b%2) and q.put(tom(.6,92),b*4+2.5,.35,-.3,.4); (b%2) and q.put(tom(.7,80),b*4+3,.35,.3,.4)
        for i in range(4): q.put(hat(.6),b*4+i+.5,.45,.3,.15)
        (b%4==3) and [q.put(rim(.6),b*4+3+k*.25,.35,.4-.2*k,.4) for k in range(4)]
    for b in range(0,16,4): r=rt[b//4%4]; q.put(pad((r+12,r+19,r+24+(3 if r==38 else 4)),16*q.b,520,2.4,b),b*4,.75,0,.4)
    for t,n in((2,62),(5.5,65),(10,60),(18,62),(21.5,67),(26,69),(34,65),(37.5,62),(42,58),(50,60),(53,64),(58,57)): q.put(zheng(n,3,.4,-1 if n%2 else 1),t,.45,(-1)**n*.4,.8)
    q.out('tense')
def fight():
    q=Track(128,16,seed=11); rt=[38,38,41,36,38,38,34,33]
    for b in range(16):
        r=rt[b//2%8]; pt=[0,0,12,0,0,10,12,0,0,0,12,0,7,0,10,12]
        for i in range(16): (i%4!=1) and q.put(bass(r+pt[i],q.b*.23,420+380*((i*5+b)%4)/3,1.,1.5),b*4+i*.25,.42,0,.05)
        for t,v in((0,1),(1.5,.7),(2.5,.9),(3.25,.55)): q.put(taiko(v,56,.8),b*4+t,.62,0,.25)
        q.put(snare(.9),b*4+1,.55,0,.25); q.put(snare(1.),b*4+3,.60,0,.25); 
        for i in range(8): q.put(hat(.9 if i%2 else .55),b*4+i*.5,.5,.25,.1)
        if b%4==3: [q.put(tom(.8,150-14*k),b*4+2+k*.25,.5,-.5+k*.14,.3) for k in range(8)]
        (b%4==0) and q.put(gong(4,110),b*4,.36,0,.4)
    rif=[(0,74),(.5,72),(.75,74),(1.5,77),(2,74),(2.5,72),(3,69),(3.5,67)]
    for b in range(0,16):
        if b%4<3: 
            for t,n in rif: q.put(zheng(n+[0,0,3,-2][b//4%4]-(12 if b%2 else 0),.5,.85),b*4+t,.42,.3*(-1)**b,.3)
        else: [q.put(zheng([74,77,79,81][k%4]+(12 if k>7 else 0),.3,.9),b*4+k*.25,.34,.2,.35) for k in range(16)]
    for b in range(0,16,2): r=rt[b//2%8]; q.put(pad((r+12,r+19,r+24),8*q.b,1100,.2,b),b*4,.5,0,.25)
    q.out('fight',rv=(1.6,3.6))
def boss():
    q=Track(140,20,seed=13); rt=[38,38,39,38,34,36,38,38,41,39]
    for b in range(20):
        r=rt[b//2%10]
        for i in range(16): v=[1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,1][i]; v and q.put(bass(r-(0 if i%8 else 0)+(12 if i in(6,14) else 0),q.b*.24,520+300*(i%5)/4,1.,2.),b*4+i*.25,.44,0,.04)
        for t,v in((0,1),(.75,.6),(1.5,.9),(2,.7),(2.75,.8),(3.5,.6)): q.put(taiko(v,52,.8),b*4+t,.64,0,.22)
        q.put(snare(1),b*4+1,.55,0,.25); q.put(snare(1),b*4+3,.62,0,.25)
        for i in range(16): q.put(hat(.35+.5*(i%4==2)),b*4+i*.25,.42,.3*(-1)**i,.08)
        if b%4==3: [q.put(tom(.9,170-9*k),b*4+1+k*.25,.5,-.6+k*.1,.3) for k in range(12)]
        (b%4==0) and q.put(gong(5,82),b*4,.5,0,.5)
    for b in range(0,20,2): r=rt[b//2%10]; q.put(pad((r+12,r+19,r+24,r+27),8*q.b,1500,.15,b),b*4,.55,0,.3)
    for t,n,d in((16,74,2),(18,77,1),(19,79,1),(20,81,3),(23,79,1),(24,77,2),(26,74,2),(28,75,4),(32,74,2),(34,72,2),(36,70,3),(39,72,1),(40,74,6),(48,81,2),(50,84,1),(51,81,1),(52,79,3),(55,77,1),(56,79,2),(58,75,2),(60,74,4)): q.put(flute(n,d*q.b*.95,1.,.014,-2),t,.42,.1,.6); q.put(zheng(n,1.4,.9),t,.42,-.3,.4)
    for b in list(range(0,4))+list(range(16,20)): [q.put(zheng([62,65,69,74,69,65][k%6]+rt[b//2%10]-38,.35,.9),b*4+k*.25,.30,.35*np.sin(k),.3) for k in range(16)]
    q.out('boss',rv=(1.8,3.4))
def sad():
    q=Track(58,12,seed=17); ch=[(34,53,58,62),(36,52,55,60),(33,52,57,60),(38,53,57,62),(34,53,58,65),(36,55,60,64)]
    for b in range(0,12,2): c=ch[b//2]; q.put(pad(c[1:],8*q.b,560,2.6,b+3),b*4,.95,0,.7); q.put(sub(c[0],7.4*q.b),b*4,.5)
    for t,n,d in((2,69,1.5),(3.5,72,.5),(4,74,3),(8,72,2),(10,69,1),(11,67,1),(12,69,3.5),(18,65,1),(19,67,1),(20,69,2),(22,72,2),(24,74,3),(27,76,1),(28,77,2),(30,76,1),(31,74,1),(32,72,3),(36,69,2),(38,67,1),(39,69,1),(40,62,6)): q.put(flute(n,d*q.b*.97,.9,.012,-1),t,.62,.05,.95)
    for t in range(0,48,2): c=ch[t//8]; q.put(zheng(c[1+(t//2)%3]+(12 if t%8==6 else 0),4,.25),t+.02,.42,.3*np.sin(t),.7); q.put(zheng(c[1+(t//2+1)%3],3.4,.2),t+1,.24,-.3,.7)
    q.out('sad',rv=(3.4,1.9))
def bridge():
    q=Track(150,20,seed=19); rt=[38,34,36,38,41,36,34,36,38,38]
    for b in range(20):
        r=rt[b//2%10]
        for i in range(4): [q.put(bass(r+(12 if i==3 and k==2 else 0),q.b*(.42 if k==0 else .22),640,1.,1.4),b*4+i+t,.42,0,.05) for k,t in enumerate((0,.5,.75))]; [q.put(tom(v,88+18*(i%2)),b*4+i+t,.36,.35*(-1)**i,.2) for t,v in((0,.9),(.5,.5),(.75,.6))]
        q.put(taiko(1,54,.9),b*4,.66,0,.3); q.put(taiko(.7,54,.8),b*4+2.5,.55,0,.3); q.put(snare(.9),b*4+1,.45,0,.25); q.put(snare(1.),b*4+3,.52,0,.25); [q.put(hat(.6),b*4+i*.5,.42,.3,.1) for i in range(8)]
        (b%8==0) and q.put(gong(5,98),b*4,.45,0,.5); (b%8==7) and q.put(riser(4*q.b),b*4,.5,0,.3)
    for b in range(0,20,2): r=rt[b//2%10]; q.put(pad((r+12,r+19,r+24,r+28 if r in(34,36,41) else r+27),8*q.b,1700,.12,b),b*4,.62,0,.35)
    M=[(0,74,2),(2,77,1),(3,79,1),(4,81,3),(7,79,1),(8,77,2),(10,74,1),(11,72,1),(12,74,4),(16,77,2),(18,79,1),(19,81,1),(20,84,3),(23,81,1),(24,79,2),(26,77,1),(27,79,1),(28,81,4),(32,86,3),(35,84,1),(36,81,2),(38,79,2),(40,77,3),(43,79,1),(44,76,4),(48,74,2),(50,77,2),(52,79,2),(54,81,2),(56,84,4),(60,86,4),(64,81,2),(66,79,2),(68,77,2),(70,76,2),(72,74,6)]
    for t,n,d in M: q.put(flute(n,d*q.b*.96,1.1,.013,-2),t,.44,.08,.6); q.put(zheng(n-12,1.2,.9),t,.42,-.35,.4); (d>=2) and q.put(zheng(n,.9,.9),t+1,.26,.4,.4)
    q.out('bridge',rv=(1.9,3.0))
def end():
    q=Track(70,20,seed=23,tail=5); ch=[(41,53,57,60),(36,52,55,60),(38,53,57,62),(34,53,58,62),(41,53,60,65),(36,55,60,64),(34,53,58,65),(36,52,55,60),(41,53,57,60),(41,53,57,65)]
    for b in range(0,20,2): c=ch[b//2]; q.put(pad(c[1:],8*q.b,900,1.8,b+5),b*4,.9,0,.6); q.put(sub(c[0],7.6*q.b),b*4,.5); b>=8 and b<18 and q.put(taiko(.6,52,1.4),b*4,.42,0,.5)
    for t in range(0,72): c=ch[t//8]; q.put(zheng(c[1+t%3]+(12 if t%4==3 else 0),2.6,.4),t,.30 if t%2 else .40,.4*np.sin(t*1.3),.55)
    for t,n,d in((8,72,2),(10,74,1),(11,72,1),(12,69,4),(16,67,2),(18,69,1),(19,72,1),(20,74,4),(24,77,3),(27,76,1),(28,74,4),(32,81,3),(35,79,1),(36,77,2),(38,76,2),(40,79,3),(43,77,1),(44,76,4),(48,77,2),(50,79,2),(52,82,2),(54,81,2),(56,79,3),(59,76,1),(60,72,4),(64,69,2),(66,72,2),(68,77,8)): q.put(flute(n,d*q.b*.96,.95,.012,-1),t,.55,.05,.8)
    q.put(gong(6,87),72,.4,0,.5); q.out('end',False,rv=(3.,2.1))
F_=dict(title=title,explore=explore,tense=tense,fight=fight,boss=boss,sad=sad,bridge=bridge,end=end)
def go(n): F_[n]()
if __name__=='__main__':
    w=sys.argv[1:] or list(F_)
    with cf.ProcessPoolExecutor(6) as e: list(e.map(go,w))

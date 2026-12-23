# 효과음 → assets/sfx/*.mp3
import os, sys, subprocess, numpy as np, soundfile as sf, imageio_ffmpeg, concurrent.futures as cf
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from syn import *
H=os.path.abspath(os.path.dirname(__file__)+'/..'); O=H+'/assets/sfx'; W=H+'/work/sfx'; os.makedirs(O,exist_ok=True); os.makedirs(W,exist_ok=True); FF=imageio_ffmpeg.get_ffmpeg_exe(); S={}
def put(n,x,p=.9,st=False,br='64k'): S[n]=(norm(x,p),br)
def clang(f0,d,b=1.,n=9,seed=0): r=np.random.RandomState(seed); fs=[f0*q*(1+r.uniform(-.03,.03)) for q in(1,1.52,2.14,2.76,3.61,4.45,5.63,6.9,8.3)][:n]; return modal(fs,d,[4+i*2.4 for i in range(n)],[1/(1+i*.45)*b for i in range(n)])
for i in range(6): R.seed(i); a=bp(nz(.16),90,420)*ex(.16,42)*2.4; b=bp(nz(.22),1500,6500)*ex(.22,26,.012)*.5; c=sum((at(bp(nz(.03),2500,8000)*ex(.03,160)*.4,R.uniform(.02,.14)) for _ in range(5)),np.zeros(1)) if 0 else mix(*[at(bp(nz(.03),2500,8000)*ex(.03,160)*.35,R.uniform(.02,.14)) for _ in range(5)]); put(f'step{i}',mix(a,b,c),.7)
for i in range(4): R.seed(20+i); put(f'astep{i}',mix(bp(nz(.14),70,300)*ex(.14,38)*2.5,at(clang(900+i*130,.16,.25,5,i)*ex(.16,24),.012),bp(nz(.2),1400,5000)*ex(.2,30,.01)*.3),.7)
for i in range(4): R.seed(40+i); d=.30; t=T(d); f=500+1700*np.exp(-((t-.11)/.055)**2); x=nz(d); y=np.zeros_like(x); [y.__iadd__(bp(x,f0*.8,f0*1.25)*np.exp(-((f-f0)/(f0*.35))**2)) for f0 in(500,800,1200,1700,2300)]; put(f'swing{i}',y*np.exp(-((t-.12)/.075)**2),.75)
for i in range(3): R.seed(50+i); d=.42; t=T(d); x=bp(nz(d),900,5200)*np.exp(-((t-.12)/.06)**2)*.8; h=sine(210+90*np.exp(-((t-.13)/.09)**2),d)+.5*sine(422+180*np.exp(-((t-.13)/.09)**2),d); put(f'sword{i}',x+h*np.exp(-((t-.13)/.10)**2)*.5,.8)
for i in range(4): R.seed(60+i); put(f'hit{i}',mix(bp(nz(.18),60,260)*ex(.18,28)*4,clang(420+70*i,.35,.45,7,i)*ex(.35,11),bp(nz(.1),800,4200)*ex(.1,55)*1.2,sine(70*np.exp(-T(.2)*9)+40,.2)*ex(.2,18)*1.3))
for i in range(3): R.seed(70+i); put(f'clang{i}',mix(clang(780+160*i,.9,.8,9,10+i),bp(nz(.05),2000,9000)*ex(.05,90)*1.5,bp(nz(.12),120,500)*ex(.12,40)))
put('parry',mix(clang(1560,1.5,.8,9,3),at(clang(2090,1.2,.5,7,4),.02),bp(nz(.07),3000,12000)*ex(.07,70)*1.6,sine(120*np.exp(-T(.3)*6),.3)*ex(.3,12)*.9))
put('break',mix(clang(310,1.1,.8,9,5),bp(nz(.4),300,3000)*ex(.4,11)*1.4,sine(90*np.exp(-T(.5)*5)+35,.5)*ex(.5,7)*1.6))
put('shield',mix(clang(260,.6,.6,8,6)*ex(.6,7),bp(nz(.2),80,400)*ex(.2,24)*3))
put('xfire',mix(bp(nz(.09),700,5000)*ex(.09,60)*1.2,sine(190*np.exp(-T(.28)*7)+60,.28)*ex(.28,16)*1.1,pluck(150,.35,.9,.985,2)*.6*ex(.35,9),clang(1300,.2,.2,5,7)*ex(.2,30)))
put('xload',mix(at(clang(1700,.08,.4,4,8)*ex(.08,70),0),at(bp(nz(.2),900,3500)*ex(.2,20,.05)*.5,.12),at(clang(1100,.1,.6,5,9)*ex(.1,50),.38),at(clang(2100,.07,.4,4,1)*ex(.07,70),.5)),.7)
for i in range(2): R.seed(90+i); put(f'bolt{i}',mix(bp(nz(.07),400,3000)*ex(.07,70)*1.6,pluck(320+90*i,.3,.8,.97,i)*.6*ex(.3,14),bp(nz(.1),90,300)*ex(.1,45)*2),.8)
for i in range(3): R.seed(100+i); put(f'shot{i}',mix(bp(nz(.05),500,9000)*ex(.05,70,.0005)*3.2,bp(nz(.35),60,900)*ex(.35,14,.001)*3.4,sine(150*np.exp(-T(.2)*14)+45,.2)*ex(.2,18)*2,at(bp(nz(.6),300,2200)*ex(.6,7,.02)*.35,.05)))
for i in range(3): R.seed(110+i); d=.35; t=T(d); f=(2600-900*i*.4)*np.exp(-t*3.2)+500; put(f'ric{i}',sine(f,d)*ex(d,9)*.6+bp(nz(d),1500,7000)*ex(d,26)*.7,.6)
for i in range(2): d=.24; t=T(d); put(f'whiz{i}',bp(nz(d),1200+500*i,4800)*np.exp(-((t-.07)/.035)**2)+.4*sine(1900-4200*t,d)*np.exp(-((t-.07)/.03)**2),.6)
d=.4; t=T(d); put('dash',bp(nz(d),200,2600)*np.exp(-((t-.09)/.07)**2)*1.2+sine(300-420*t,d)*np.exp(-((t-.08)/.06)**2)*.3,.8); put('land',mix(bp(nz(.2),60,320)*ex(.2,24)*3,bp(nz(.26),1300,6000)*ex(.26,18,.01)*.6),.8); put('jump',bp(nz(.18),300,2200)*ex(.18,22,.02),.5)
d=.55; t=T(d); put('netin',(sine(180+900*t**1.4,d)+.5*sine(362+1800*t**1.4,d))*ex(d,4,.06)*.6+bp(nz(d),2000,8000)*ex(d,9,.03)*.3,.7); put('netout',(sine(980-1500*t,d)*.6+.4*sine(490-760*t,d))*ex(d,8,.01),.55)
blip=lambda f,d=.09,k=34:(sine(f,d)+.35*sine(f*2.01,d)+.15*sine(f*3.02,d))*ex(d,k)
put('tick',blip(1250,.05,70),.45); put('hover',blip(880,.05,80),.3); put('click',mix(blip(660),at(blip(990),.05)),.5); put('lock',mix(blip(1480,.06),at(blip(1480,.06),.08)),.45)
put('hackok',mix(*[at(blip(f,.12,22),i*.055) for i,f in enumerate((740,988,1318,1760))],at(bp(nz(.3),1000,7000)*ex(.3,14)*.25,.1)),.6); put('hackno',mix(blip(330,.14,16),at(blip(247,.2,12),.12)),.6)
put('over',mix(*[at(bp(nz(.05),1500,9000)*ex(.05,60)*R.uniform(.6,1.4),i*.045+R.uniform(0,.02)) for i in range(11)],sine(95,.6)*ex(.6,6)*.9*np.sign(np.sin(2*np.pi*31*T(.6)))),.8)
d=.9; t=T(d); put('spot',(saw(220+330*t/d,d,14)*.5+saw(223+334*t/d,d,14)*.5)*np.clip(t/.05,0,1)*np.exp(-np.clip(t-.6,0,1)*14),.5); put('alert',mix(clang(196,1.4,.6,8,12)*1.2,saw(98,1.2,20)*ex(1.2,4,.004)*.7,bp(nz(.3),100,2500)*ex(.3,14)),.9)
put('heart',mix(sine(58*np.exp(-T(.2)*4)+22,.2)*ex(.2,16,.008),at(sine(50*np.exp(-T(.24)*4)+20,.24)*ex(.24,15,.008)*.75,.24)),.9)
for i in range(3): R.seed(130+i); put(f'hurt{i}',mix(bp(nz(.2),70,420)*ex(.2,20)*3.2,sine(110*np.exp(-T(.24)*8)+40,.24)*ex(.24,13)*1.6,bp(nz(.09),900,3600)*ex(.09,50)),.9)
put('coin',mix(clang(2640,.5,.5,5,14)*ex(.5,8),at(clang(3300,.5,.5,5,15)*ex(.5,8),.06)),.45); put('heal',mix(*[at(blip(f,.5,6),i*.09)*.6 for i,f in enumerate((523,659,784,1046))]),.5); put('up',mix(*[at(pluck(f,1.2,.7,.997,i),i*.08) for i,f in enumerate((293,440,587,880))]),.7); put('save',mix(pluck(440,1.,.6,.996,3),at(pluck(659,1.,.6,.996,4),.12)),.5)
d=1.3; t=T(d); put('door',mix(bp(nz(d),120,900)*np.exp(-((t-.5)/.35)**2)*1.2,at(bp(nz(.2),60,300)*ex(.2,20)*4,1.05),clang(150,1.3,.2,6,16)*.4)); put('unlock',mix(clang(1200,.12,.6,5,17)*ex(.12,40),at(clang(800,.16,.8,6,18)*ex(.16,30),.13)),.7)
for i in range(2): R.seed(150+i); d=5.; t=T(d); e=np.clip(t/.05,0,1)*(np.exp(-t*.9)+.4*np.exp(-((t-1.3)/.6)**2)); put(f'thunder{i}',lp(np.cumsum(nz(d))*.02-lp(np.cumsum(nz(d))*.0,20),160)*0+lp(nz(d),110+60*i,2)*e*4+bp(nz(d),150,900)*np.exp(-t*3.4)*.5)
put('boom',mix(sine(130*np.exp(-T(1.6)*4)+28,1.6)*ex(1.6,2.8)*2,bp(nz(1.6),50,700)*ex(1.6,4)*2,at(bp(nz(1.2),300,3000)*ex(1.2,5,.05)*.6,.05),clang(98,1.6,.4,8,20)))
def vowel(f0,d,F,br=.05): n=int(d*SR); g=saw(f0,d,38); o=sum(bp(g,f*.88,f*1.12)*a for f,a in F); return o+bp(nz(d),2000,6000)*br
def cry(d,f0,k=1.): t=T(d); u=t/d; f=f0*(1+.28*np.sin(np.pi*u)**.7-.12*u)*(1+.012*np.sin(2*np.pi*6.5*t)); e=np.clip(t/.05,0,1)*np.clip((d-t)/.12,0,1); v=vowel(f,d,((1050,1.),(1600,.8),(3100,.55),(4300,.25)))*e; return v*(1+.25*np.sin(2*np.pi*33*t)*(u>.5))
R.seed(3); c=[]; [c.extend([cry(R.uniform(.65,1.15),R.uniform(430,500)),hp(nz(.22)*np.sin(np.pi*T(.22)/.22)**2,900)*.05,np.zeros(int(.12*SR))]) for _ in range(6)]; put('cry',np.concatenate(c),.7)
c=[cry(.22,360)*.6,np.zeros(int(.2*SR)),cry(.34,330)*.5,np.zeros(int(.4*SR)),cry(.26,390)*.5]; put('coo',lp(np.concatenate(c),2600),.4)
# 반복음
R.seed(9); d=10.5; r=np.stack([hp(nz(d),700)*.5+bp(nz(d),200,1200)*.35 for _ in(0,1)],1); k=np.zeros((int(d*SR),2)); 
for _ in range(2600): i=R.randint(0,len(k)-900); q=bp(R.randn(700),R.uniform(900,2500),R.uniform(3500,9000),1)*np.exp(-np.arange(700)/R.uniform(60,220)); pa=R.rand(); g=R.uniform(.2,1.2)**2; k[i:i+700,0]+=q*pa*g; k[i:i+700,1]+=q*(1-pa)*g
put('rain',loop(r*.5+k*.55),.55,1,'80k'); d=12.5; b=np.stack([lp(nz(d),140,2)*3+bp(nz(d),180,420)*.35 for _ in(0,1)],1); b+=np.stack([sine(55,d)*.12+sine(82.6,d)*.08+sine(110.4,d)*.05]*2,1); put('city',loop(b),.5,1,'56k')
R.seed(12); d=6.5; t=T(d); put('neon',loop(np.stack([(saw(120,d,40)*.35+saw(240.3,d,20)*.2)*(1+.25*np.sin(2*np.pi*.7*t)+.3*lp(nz(d),9)*3)+hp(nz(d),4000)*.05]*2,1)[:,0]),.4); put('fire',loop(lp(nz(6.5),500)*.6+mix(np.zeros(int(6.5*SR)),*[at(bp(nz(.03),800,7000)*ex(.03,150)*R.uniform(.5,3),R.uniform(0,6.3)) for _ in range(90)])[:int(6.5*SR)]),.6); put('steam',loop(hp(nz(4.5),1800)*(1+.3*lp(nz(4.5),3)*8)),.4)
d=4.5; t=T(d); put('drone',loop(saw(96+2*np.sin(2*np.pi*.9*t),d,30)*.5+saw(144.7+2*np.sin(2*np.pi*1.3*t),d,24)*.4+bp(nz(d),700,3000)*.18),.5); put('siren',loop(lp(saw(440+160*np.sign(np.sin(2*np.pi*.9*t)),d,16),2600)*.6,.3),.4); put('holo',loop((sine(174,d)+.5*sine(261.4,d)+.4*sine(522.5,d))*(.7+.3*np.sign(np.sin(2*np.pi*13*t)))*.4+hp(nz(d),5000)*.05),.35)
# 시장 웅성거림: 합성한 시민 대사를 겹쳐 흐리게
vs=[H+f'/work/voice/n{i}.wav' for i in range(1,9)]; vs=[v for v in vs if os.path.exists(v)]
if vs:
    R.seed(21); d=14.5; m=np.zeros((int(d*SR),2)); 
    for _ in range(46): x,_sr=sf.read(vs[R.randint(len(vs))]); q=R.uniform(.86,1.16); x=np.interp(np.arange(0,len(x),q),np.arange(len(x)),x); i=R.randint(0,max(1,len(m)-len(x)-1)); x=x[:len(m)-i]; x=lp(bp(x,250,2600),1500); p=R.rand(); g=R.uniform(.15,.6); m[i:i+len(x),0]+=x*g*p; m[i:i+len(x),1]+=x*g*(1-p)
    put('crowd',loop(rev(m,ir(.8,6),1.)[:int(d*SR)]),.5,1,'64k')
def w(kv): n,(x,b)=kv; f=f'{W}/{n}.wav'; sf.write(f,x,SR); subprocess.run([FF,'-y','-loglevel','error','-i',f,'-ar','44100','-c:a','libmp3lame','-b:a',b,f'{O}/{n}.mp3'],check=True)
with cf.ThreadPoolExecutor(8) as e: list(e.map(w,S.items()))
print(len(S),'개',sum(os.path.getsize(O+'/'+f) for f in os.listdir(O))//1024,'KB')

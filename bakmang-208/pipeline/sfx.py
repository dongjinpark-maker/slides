# 효과음 → assets/sfx. 발소리·칼소리는 장판에서 만든 것을 쓰고, 전장 소리는 새로 만든다(음성 재료가 먼저 있어야 한다)
import os, sys, glob, shutil, subprocess, numpy as np, soundfile as sf, imageio_ffmpeg, concurrent.futures as cf
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from syn import *
H=os.path.abspath(os.path.dirname(__file__)+'/..'); O=H+'/assets/sfx'; W=H+'/work/sfx'; os.makedirs(O,exist_ok=True); os.makedirs(W,exist_ok=True); FF=imageio_ffmpeg.get_ffmpeg_exe(); S={}; OLD=os.path.expanduser('~/claude_work/changban-2208/assets/sfx/')
for n in 'step0 step1 step2 step3 step4 step5 swing0 swing1 swing2 swing3 sword0 sword1 sword2 hit0 hit1 hit2 hit3 clang0 clang1 clang2 parry break shield dash land heart hurt0 hurt1 hurt2 fire'.split(): shutil.copy(OLD+n+'.mp3',O)
def put(n,x,p=.9,br='64k'): S[n]=(norm(x,p),br)
def clang(f0,d,b=1.,n=9,seed=0): r=np.random.RandomState(seed); fs=[f0*q*(1+r.uniform(-.03,.03)) for q in(1,1.52,2.14,2.76,3.61,4.45,5.63,6.9,8.3)][:n]; return modal(fs,d,[4+i*2.4 for i in range(n)],[1/(1+i*.45)*b for i in range(n)])
def hoof(v=1.): return mix(sine(95*np.exp(-T(.16)*14)+48,.16)*ex(.16,26)*1.6,bp(nz(.13),110,700)*ex(.13,38)*2.6,bp(nz(.12),1400,5200)*ex(.12,34,.006)*.35)*v
R.seed(1); st=.46; n=10; g=mix(*[at(hoof(v*R.uniform(.8,1.15)),i*st+o*st+R.uniform(0,.008)) for i in range(n) for o,v in((0,.8),(.13,.7),(.40,.9),(.56,1.))]); put('gallop',g[:int(n*st*SR)],.85)
R.seed(2); d=8.5; m=np.zeros((int(d*SR),2)); 
for _ in range(620): h=hoof(R.uniform(.25,1.)); h=lp(h,R.uniform(500,2600)); i=R.randint(0,len(m)-len(h)); p=R.rand(); m[i:i+len(h),0]+=h*p; m[i:i+len(h),1]+=h*(1-p)
put('cavalry',loop(m+np.stack([lp(nz(d),90)*5]*2,1)),.8,'80k')
Y=[sf.read(f) for f in sorted(glob.glob(H+'/work/voice/y*.wav'))]
def shout(d,cnt,lo,hi,seed,cl=None):
    R.seed(seed); m=np.zeros((int(d*SR),2))
    for _ in range(cnt):
        x,sr=Y[R.randint(len(Y))]; q=R.uniform(.74,1.30)*sr/SR; x=np.interp(np.arange(0,len(x)-1,q),np.arange(len(x)),x); x=bp(x,lo,R.uniform(hi*.6,hi)); i=int((R.rand()**(1 if cl is None else cl))*max(1,len(m)-len(x)-1)); x=x[:len(m)-i]; p=R.rand(); v=R.uniform(.2,1.)**1.6; m[i:i+len(x),0]+=x*v*p; m[i:i+len(x),1]+=x*v*(1-p)
    return m
I=ir(1.6,3.2,200,4200,4); put('roar',(rev(shout(3.4,150,180,3400,5,1.7),I,.8))[:int(4.2*SR)]*np.minimum(1,np.linspace(4.2,0,int(4.2*SR))/1.2)[:,None],.95,'80k'); put('cheer',rev(np.concatenate([shout(2.2,120,180,3600,6,1.5)]*1),I,.6),.95,'80k'); put('crowd',loop(rev(shout(12.5,300,160,2100,7),I,.9)[:int(12.5*SR)]),.7,'72k')
R.seed(8); d=12.5; b=shout(d,130,200,2600,9)*.8
for _ in range(130): x=lp(clang(R.uniform(500,1700),.5,.5,7,R.randint(99))*ex(.5,9)+bp(nz(.5),200,1500)*ex(.5,30),R.uniform(1200,5200))*R.uniform(.05,.42); i=R.randint(0,len(b)-len(x)); p=R.rand(); b[i:i+len(x),0]+=x*p; b[i:i+len(x),1]+=x*(1-p)
put('battle',loop(rev(b,I,.6)[:int(d*SR)]),.75,'80k')
def drum(v=1.,f=46,d=1.8): t=T(d); return (sine(f*(1+1.2*np.exp(-t*20)),d)*np.exp(-t*3.1)*1.5+lp(nz(d),300)*np.exp(-t*18)*2.2+bp(nz(d),500,2200)*np.exp(-t*60)*.6)*v
put('drum',rev(drum(),I,.4),.95); put('wardrum',rev(mix(*[at(drum(v,f,1.2),k*.75/1.) for k,(v,f) in enumerate(((1,46),(.5,58),(.6,58),(1,46),(.5,58),(.85,52),(.6,58),(.6,58)))]),I,.35)[:int(6.0*SR)],.9)
def horn(f,d): t=T(d); fr=f*(1-.10*np.exp(-t*9))*(1+.006*np.sin(2*np.pi*4.6*t)); y=saw(fr,d,26); e=np.clip(t/.18,0,1)*np.clip((d-t)/.5,0,1); return lp(y,500+900*0,2)*e*1.4+lp(y,1500)*e**2*.5+bp(nz(d),300,1400)*e*.05
put('horn',rev(mix(horn(98,2.6),horn(98.7,2.6)*.7,at(horn(146.8,2.4)*.8,1.5)),I,.8),.9)
t=T(6.); put('gong',rev(modal([82*q for q in(1,1.48,2.02,2.7,3.4,4.3,5.2,6.6,7.9)],6.,[.6+.35*i for i in range(9)],[1,.8,.7,.6,.5,.4,.3,.25,.2])*np.clip(t/.02,0,1)+bp(nz(6.),200,1800)*np.exp(-t*8)*.4,I,.4),.9)
for i in range(3): R.seed(30+i); put(f'stab{i}',mix(bp(nz(.16),90,420)*ex(.16,34)*3.4,bp(nz(.10),1200,5200)*ex(.10,52)*1.1,at(bp(nz(.14),250,1200)*ex(.14,26)*1.3,.03),clang(520+90*i,.25,.22,6,i)*ex(.25,18)))
for i in range(3): R.seed(40+i); put(f'fall{i}',mix(bp(nz(.30),50,260)*ex(.30,15)*4,at(clang(330+80*i,.3,.3,7,20+i)*ex(.3,14),.05),at(bp(nz(.3),900,4200)*ex(.3,16,.01)*.5,.03)),.8)
for i in range(3): R.seed(50+i); d=.42; t=T(d); put(f'whoosh{i}',mix(bp(nz(d),160,900)*np.exp(-((t-.15)/.07)**2)*2.2,bp(nz(d),900,3000)*np.exp(-((t-.17)/.05)**2)*.7),.85)
R.seed(60); put('smash',mix(sine(110*np.exp(-T(.7)*7)+34,.7)*ex(.7,5)*1.8,bp(nz(.6),120,1800)*ex(.6,9)*2.2,clang(240,.7,.5,8,5)*ex(.7,7),*[at(clang(R.uniform(500,1500),.3,.25,6,k)*ex(.3,12),R.uniform(.02,.25)) for k in range(6)]))
R.seed(61); put('volley',mix(*[at(mix(bp(nz(.06),400,2600)*ex(.06,70)*1.2,at(bp(nz(.35),1400,4200)*np.exp(-((T(.35)-.1)/.07)**2)*.7,.04)),R.uniform(0,.5)) for _ in range(34)]),.8); put('arrow',mix(bp(nz(.05),900,5200)*ex(.05,80)*1.6,bp(nz(.10),120,500)*ex(.10,42)*2,pluck(170,.3,.6,.98,3)*.5*ex(.3,12)),.8)
def neigh(d,seed):
    R.seed(seed); t=T(d); u=t/d; f=(980-560*u**.8)*(1+.10*np.sin(2*np.pi*(11+3*u)*t)*np.clip(u*4,0,1)); g=saw(f,d,20); y=bp(g,700,1500)*1.+bp(g,1900,3300)*.7+bp(nz(d),1200,5000)*.28*(1+np.sin(2*np.pi*(11+3*u)*t)); return y*np.clip(t/.06,0,1)*np.clip((d-t)/.3,0,1)
put('neigh0',rev(neigh(1.35,3),I,.3),.7); put('neigh1',rev(neigh(.95,4),I,.3),.65)
# 전자음: 제목이 지직거릴 때, 청강검, 가르기, 느려질 때
R.seed(70); d=1.6; t=T(d); gate=(np.interp(t*17,np.arange(40),R.rand(40))>.42).astype(float); gate[t>1.05]=1; y=(saw(55*(1+.004*np.sin(2*np.pi*.8*t)),d,60)*.5+saw(110.4,d,40)*.35+.3*np.sign(sine(220,d)))*lp(gate,240); put('neon',mix(lp(y,300+3000*0+2600)*np.clip((d-t)/.4,0,1),hp(nz(d),4500)*gate*.10*np.clip((1.1-t)*4,0,1),at(sine(880*np.exp(-T(.5)*3)+440,.5)*ex(.5,6)*.25,1.02)),.7)
d=1.5; t=T(d); put('draw',mix(bp(nz(.5),2500,9000)*np.exp(-((T(.5)-.16)/.12)**2)*.9,at(clang(1870,1.3,.5,8,9)*ex(1.3,3),.2),at((sine(110,1.1)+.6*sine(220.8,1.1)+.4*np.sin(2*np.pi*331*T(1.1)+2.5*np.sin(2*np.pi*55*T(1.1))))*np.clip(T(1.1)/.3,0,1)*ex(1.1,2.2)*.5,.3)),.8)
R.seed(71); d=1.8; t=T(d); fm=np.sin(2*np.pi*np.cumsum(2400*np.exp(-t*5)+70)/SR+6*np.exp(-t*4)*np.sin(2*np.pi*180*t)); put('cut',rev(mix(fm*ex(d,3.2)*.9,bp(nz(d),1500,11000)*np.exp(-t*9)*1.4,sine(150*np.exp(-t*3)+30,d)*ex(d,2.4)*1.6,at(clang(1320,1.4,.6,9,12)*ex(1.4,3.4),.02),at(bp(nz(.9),200,2600)*ex(.9,5,.03)*.7,.16)),I,.45),.95)
d=1.0; t=T(d); put('slowin',(sine(420*np.exp(-t*3.6)+38,d)*1.2+bp(nz(d),80,900)*.5)*np.clip(t/.02,0,1)*ex(d,2.6),.8); put('slowout',(sine(46+420*(t/d)**3,d)+bp(nz(d),200,3000)*(t/d)**2*.6)*(t/d)**1.5*np.clip((d-t)/.05,0,1),.6)
put('hum',loop(np.stack([(sine(110,4.5)+.5*sine(165.3,4.5)+.35*sine(330.7,4.5))*(.8+.2*np.sin(2*np.pi*2*T(4.5)))]*2,1)[:,0],.4),.35,'48k')
# 화면: 도장, 종이, 나무
put('stamp',mix(sine(130*np.exp(-T(.4)*16)+55,.4)*ex(.4,12)*1.8,bp(nz(.12),200,1600)*ex(.12,45)*2),.9); R.seed(80); put('paper',bp(nz(.5),1200,7000)*np.clip(np.interp(T(.5)*26,np.arange(16),R.rand(16)),0,1)*np.exp(-((T(.5)-.2)/.14)**2),.4); put('hover',modal([620,1310],.10,[55,70])*ex(.1,30),.35); put('click',mix(modal([330,720,1190],.18,[34,44,60]),bp(nz(.03),800,4000)*ex(.03,130)*.6),.6)
R.seed(81); d=10.5; w_=np.stack([bp(nz(d),120,700)*(.55+.45*np.sin(2*np.pi*.13*T(d)+c))+bp(nz(d),900,2600)*.10*(.5+.5*np.sin(2*np.pi*.21*T(d)+c*2)) for c in(0,1.2)],1); put('wind',loop(w_),.4,'56k')
def w(kv): n,(x,b)=kv; f=f'{W}/{n}.wav'; sf.write(f,x,SR); subprocess.run([FF,'-y','-loglevel','error','-i',f,'-ar','44100','-c:a','libmp3lame','-b:a',b,f'{O}/{n}.mp3'],check=True)
with cf.ThreadPoolExecutor(6) as e: list(e.map(w,S.items()))
print(len(os.listdir(O)),'개',sum(os.path.getsize(O+'/'+f) for f in os.listdir(O))//1024,'KB')

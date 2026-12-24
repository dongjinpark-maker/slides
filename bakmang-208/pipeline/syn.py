# 소리 합성 기본 도구
import numpy as np
from scipy.signal import butter, sosfilt, lfilter, fftconvolve
SR=44100; R=np.random.RandomState(7)
T=lambda d:np.arange(int(d*SR))/SR
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo/(SR/2),min(hi,SR*.49)/(SR/2)],'band',output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,min(f,SR*.49)/(SR/2),'low',output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f/(SR/2),'high',output='sos'),x)
nz=lambda d:R.randn(int(d*SR))
ex=lambda d,k,a=.002:np.exp(-T(d)*k)*np.clip(T(d)/a,0,1)
def sine(f,d,ph=0): f=np.broadcast_to(np.asarray(f,float),(int(d*SR),)); return np.sin(2*np.pi*np.cumsum(f)/SR+ph)
def saw(f,d,h=30): f=np.broadcast_to(np.asarray(f,float),(int(d*SR),)); p=np.cumsum(f)/SR; o=np.zeros(len(p)); m=f.max(); [o.__iadd__(np.sin(2*np.pi*p*k)/k) for k in range(1,h) if m*k<SR*.45]; return o*.6
def modal(fs,d,ks,am=None): t=T(d); return sum((am[i] if am else 1/(i+1))*np.sin(2*np.pi*f*t+i)*np.exp(-t*k) for i,(f,k) in enumerate(zip(fs,ks)))
def mix(*a): n=max(len(x) for x in a); o=np.zeros(n); [o[:len(x)].__iadd__(x) for x in a]; return o
def at(x,t): return np.concatenate([np.zeros(int(t*SR)),x])
def ir(d,k,lo=200,hi=7000,seed=1): r=np.random.RandomState(seed); n=int(d*SR); return np.stack([bp(r.randn(n),lo,hi)*np.exp(-np.arange(n)/SR*k)*np.clip(np.arange(n)/SR/.006,0,1) for _ in(0,1)],1)*.05
def rev(x,I,w=.3): x=x if x.ndim==2 else np.stack([x,x],1); n=len(x)+len(I); o=np.zeros((n,2)); o[:len(x)]=x; [o[:,c].__iadd__(np.pad(fftconvolve(x[:,c],I[:,c]),(0,1))[:n]*w) for c in(0,1)]; return o
def loop(x,xf=.5):                                       # 앞뒤를 겹쳐 이음매 없는 반복
    n=int(xf*SR); a=x[:-n].copy(); w=np.linspace(0,1,n); w=w[:,None] if x.ndim==2 else w; a[:n]=a[:n]*np.sqrt(w)+x[-n:]*np.sqrt(1-w); return a
def pluck(f,d,br=.5,dk=.996,seed=0):                      # 뜯는 현(카플러스-스트롱)
    r=np.random.RandomState(seed); n=int(d*SR); p=max(2,int(round(SR/f-.5))); e=lp(r.randn(p),1500+7000*br,1) if p>8 else r.randn(p); x=np.zeros(n); x[:p]=e; y=lfilter([1],np.concatenate([[1],np.zeros(p-1),[-dk*.5,-dk*.5]]),x); return y*np.clip((d-T(d))/.02,0,1)[:n]/(np.abs(y).max()+1e-9)
def norm(x,p=.9): return x/(np.abs(x).max()+1e-9)*p

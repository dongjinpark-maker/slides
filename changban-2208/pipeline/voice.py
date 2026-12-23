# 대본 → 음성(mp3). 결과: assets/voice/<아이디>.mp3, src/data/lines.json. 인자: 다시 만들 아이디(없으면 빠진 것만)
import os, sys, json, subprocess, numpy as np, concurrent.futures as cf
H=os.path.abspath(os.path.dirname(__file__)+'/..'); K=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit')); sys.path.insert(0,K+'/src/tts/py'); import soundfile as sf, imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe(); O=H+'/assets/voice'; W=H+'/work/voice'; os.makedirs(O,exist_ok=True); os.makedirs(W,exist_ok=True)
# 말하는 이 → 목소리 번호, 빠르기, 높낮이(반음), 거르개
CH={'조운':('M1',1.08,0,''),'장비':('M3',1.10,-2.2,'loud'),'간옹':('M4',.98,1.0,''),'화타':('M5',1.0,-1.0,''),'미축':('M2',1.08,1.6,''),'하후은':('M2',1.02,-1.8,''),'장합':('M5',1.04,.8,'helm'),'조조':('M4',.92,-2.6,'holo'),'위장':('M1',1.1,-2.,'radio'),'유비':('M4',.96,-.8,''),'미부인':('F1',.98,0,''),'시민':(None,1.08,0,''),'위병':(None,1.12,0,'helm'),'방송':('F3',1.0,-1.5,'pa')}
FX={'':'highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80','loud':'highpass=f=60,acompressor=threshold=-24dB:ratio=5:attack=3:release=60,bass=g=3:f=140','helm':'highpass=f=260,lowpass=f=4200,acompressor=threshold=-26dB:ratio=6,volume=2dB,asoftclip=type=tanh','radio':'highpass=f=380,lowpass=f=3200,acompressor=threshold=-26dB:ratio=8,volume=4dB,asoftclip=type=tanh','holo':'highpass=f=110,lowpass=f=6000,aecho=.85:.7:23|41:.22|.14,acompressor=threshold=-22dB:ratio=4','pa':'highpass=f=420,lowpass=f=3600,aecho=.8:.75:90|170:.35|.2,acompressor=threshold=-24dB:ratio=5'}
L=[l.rstrip('\n').split('|') for l in open(H+'/src/data/lines.txt') if l.strip() and l[0]!='#']; json.dump({i:[w,t] for i,w,t in L},open(H+'/src/data/lines.json','w'),ensure_ascii=False,indent=0)
def one(a):
    import helper; i,w,t=a; global T
    if 'T' not in globals(): T=helper.load_text_to_speech(K+'/src/tts/assets/onnx',False)
    v,sp,st,fx=CH[w]; n=sum(map(ord,i)); v=v or (('F2','M2','F4','M4','F5')[n%5] if w=='시민' else ('M1','M3','M5','M2')[n%4]); v={'t2':'F2','t4':'F2'}.get(i,v); np.random.seed(n); style=helper.load_voice_style([f'{K}/src/tts/assets/voice_styles/{v}.json']); wav,d=T(t,'ko',style,10,sp); wav=wav[0,:int(T.sample_rate*d[0].item())]; r=np.abs(wav); k=np.where(r>.012)[0]; wav=wav[max(0,k[0]-1500):k[-1]+4000]; f=f'{W}/{i}.wav'; sf.write(f,wav,T.sample_rate); p=2**(st/12); sr=T.sample_rate
    flt=(f'asetrate={int(sr*p)},aresample={sr},atempo={1/p:.4f},' if st else '')+FX[fx]+',loudnorm=I=-17:TP=-1.5:LRA=7'; subprocess.run([FF,'-y','-loglevel','error','-i',f,'-af',flt,'-ac','1','-ar','32000','-c:a','libmp3lame','-b:a','56k',f'{O}/{i}.mp3'],check=True); return i,v,round(len(wav)/sr,2)
if __name__=='__main__':
    want=sys.argv[1:]; J=[l for l in L if (l[0] in want if want else not os.path.exists(f'{O}/{l[0]}.mp3'))]
    with cf.ProcessPoolExecutor(3) as e: r=list(e.map(one,J,chunksize=4))
    print(len(r),'줄',round(sum(x[2] for x in r)),'초',sum(os.path.getsize(O+'/'+f) for f in os.listdir(O))//1024,'KB'); print(' '.join(f'{i}:{d}' for i,_,d in r))

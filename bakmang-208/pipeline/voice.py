# 대본 → 음성(mp3). 결과: assets/voice/<아이디>.mp3, src/data/lines.json, 함성 재료 work/voice/y*.wav
import os, sys, json, subprocess, numpy as np, concurrent.futures as cf
H=os.path.abspath(os.path.dirname(__file__)+'/..'); K=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit')); sys.path.insert(0,K+'/src/tts/py'); import soundfile as sf, imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe(); O=H+'/assets/voice'; W=H+'/work/voice'; os.makedirs(O,exist_ok=True); os.makedirs(W,exist_ok=True)
CH={'유비':('M4',1.0,-.8,''),'조운':('M1',1.10,0,'loud'),'하후은':('M2',1.08,-1.2,'loud'),'허저':('M3',1.0,-3.0,'loud'),'조조':('M4',.96,-2.6,''),'장료':('M5',1.08,-1.4,'loud'),'관평':('M2',1.06,.8,'loud'),'장비':('M3',1.10,-2.0,'loud'),'병사':(None,1.14,0,'far'),'함성':(None,1.0,0,'')}
FX={'':'highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80','loud':'highpass=f=60,acompressor=threshold=-24dB:ratio=5:attack=3:release=60,bass=g=3:f=140,asoftclip=type=tanh','far':'highpass=f=240,lowpass=f=5200,acompressor=threshold=-26dB:ratio=6,aecho=.8:.6:60|110:.2|.12'}
L=[l.rstrip('\n').split('|') for l in open(H+'/src/data/lines.txt') if l.strip() and l[0]!='#']; json.dump({i:[w,t] for i,w,t in L},open(H+'/src/data/lines.json','w'),ensure_ascii=False,indent=0)
Y=[(f'y{k}{v}','함성',t,f'M{v}') for k,t in enumerate(('와아아아아!','이야아아아!','하아아아!','죽여라아!')) for v in(1,2,3,5)]
def one(a):
    import helper; i,w,t=a[:3]; global T
    if 'T' not in globals(): T=helper.load_text_to_speech(K+'/src/tts/assets/onnx',False)
    v,sp,st,fx=CH[w]; n=sum(map(ord,i)); v=a[3] if len(a)>3 else v or ('M1','M3','M5','M2')[n%4]; np.random.seed(n); style=helper.load_voice_style([f'{K}/src/tts/assets/voice_styles/{v}.json']); wav,d=T(t,'ko',style,10,sp); wav=wav[0,:int(T.sample_rate*d[0].item())]; r=np.abs(wav); k=np.where(r>.012)[0]; wav=wav[max(0,k[0]-1200):k[-1]+3500]; f=f'{W}/{i}.wav'; sf.write(f,wav,T.sample_rate)
    if w=='함성': return i,round(len(wav)/T.sample_rate,2)
    p=2**(st/12); sr=T.sample_rate; flt=(f'asetrate={int(sr*p)},aresample={sr},atempo={1/p:.4f},' if st else '')+FX[fx]+',loudnorm=I=-16:TP=-1.5:LRA=7'; subprocess.run([FF,'-y','-loglevel','error','-i',f,'-af',flt,'-ac','1','-ar','32000','-c:a','libmp3lame','-b:a','56k',f'{O}/{i}.mp3'],check=True); return i,round(len(wav)/sr,2)
if __name__=='__main__':
    want=sys.argv[1:]; J=[l for l in L if (l[0] in want if want else not os.path.exists(f'{O}/{l[0]}.mp3'))]+([] if want else [y for y in Y if not os.path.exists(f'{W}/{y[0]}.wav')])
    with cf.ProcessPoolExecutor(4) as e: r=list(e.map(one,J,chunksize=3))
    print(len(r),'줄',' '.join(f'{i}:{d}' for i,d in r))

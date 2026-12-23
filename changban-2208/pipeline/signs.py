# 간판·포스터·바닥 글자 아틀라스. 결과: work/signs.png(RGBA), work/signs.json(이름 → 위치, 크기, 평균 밝기)
import os, json, math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
K=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit')); FD=K+'/src/fonts/'
W=os.path.join(os.path.dirname(__file__),'..','work'); os.makedirs(W,exist_ok=True)
F=dict(han='DelaGothicOne-Regular.ttf',brush='YujiBoku-Regular.ttf',reggae='ReggaeOne-Regular.ttf',serif='NotoSerifKR[wght].ttf',sans='NotoSansKR[wght].ttf',bhs='BlackHanSans-Regular.ttf',dh='DoHyeon-Regular.ttf',gugi='Gugi-Regular.ttf',orbit='Orbit-Regular.ttf',gas='GasoekOne-Regular.ttf',nb='NanumBrushScript-Regular.ttf',en='ChakraPetch-SemiBold.ttf',ramp='RampartOne-Regular.ttf')
def font(k,s,w=800):
    f=ImageFont.truetype(FD+F[k],int(s))
    if '[wght]' in F[k]: f.set_variation_by_axes([w])
    return f
PX=128
C=dict(red=(255,46,36),orange=(255,120,30),amber=(255,176,60),yellow=(255,222,90),green=(60,255,140),jade=(40,240,190),cyan=(50,220,255),blue=(60,110,255),violet=(160,80,255),pink=(255,60,150),white=(255,244,230),cold=(210,235,255),black=(8,8,10))
S=[]; rnd=random.Random(7)
_cm={}
def has(k,c):
    if k not in _cm:
        from fontTools.ttLib import TTFont
        _cm[k]=TTFont(FD+F[k]).getBestCmap()
    return ord(c) in _cm[k]
def runs(t,k):                       # 글꼴에 없는 글자는 다른 글꼴로 나눠 그린다
    r=[]
    for c in t:
        q=k if has(k,c) else ('han' if has('han',c) and ord(c)>0x2E80 else 'sans')
        if r and r[-1][0]==q: r[-1][1]+=c
        else: r.append([q,c])
    return r
def meas(t,k,s,wg):
    x=0; top=1e9; bot=-1e9; o=[]
    for q,u in runs(t,k):
        f=font(q,s,wg); b=f.getbbox(u,anchor='ls'); o.append((q,u,x)); x+=f.getlength(u); top=min(top,b[1]); bot=max(bot,b[3])
    return x,top,bot,o
def center(d,t,k,box,fill,wg=800,stroke=0,sf=None):
    x0,y0,x1,y1=box; w,h=x1-x0,y1-y0; s=h*1.3
    while s>6:
        L,top,bot,o=meas(t,k,s,wg)
        if L<=w and bot-top<=h: break
        s*=0.95
    X=x0+(w-L)/2; Y=y0+(h-(bot-top))/2-top
    for q,u,x in o: d.text((X+x,Y),u,font=font(q,s,wg),fill=fill,anchor='ls',stroke_width=stroke,stroke_fill=sf)
def vert(d,t,k,box,fill,wg=800,stroke=0,sf=None):
    x0,y0,x1,y1=box; n=len(t); h=(y1-y0)/n
    for i,c in enumerate(t): center(d,c,k,(x0,y0+h*i+h*0.04,x1,y0+h*(i+1)-h*0.04),fill,wg,stroke,sf)
def put(name,im,wm,hm,kind,inten): S.append(dict(name=name,im=im,w=wm,h=hm,kind=kind,inten=inten))
def grime(im,a=0.25,seed=0):
    r=np.random.RandomState(seed+len(S)); w,h=im.size
    n=Image.fromarray((r.rand(max(2,h//24),max(2,w//24))*255).astype('uint8')).resize((w,h),Image.BICUBIC); m=np.asarray(n)/255.
    s=np.asarray(Image.fromarray((r.rand(1,max(2,w//6))*255).astype('uint8')).resize((w,h),Image.BICUBIC))/255.
    A=np.asarray(im).astype('f4'); A[...,:3]*=(1-a*(0.6*m+0.4*s))[...,None]; return Image.fromarray(A.clip(0,255).astype('uint8'),'RGBA')
def box(name,w,h,bg,draw,inten=2.2,edge=None):          # 뒤에서 빛나는 상자 간판
    im=Image.new('RGBA',(int(w*PX),int(h*PX)),bg+(255,)); X,Y=im.size
    g=np.asarray(im).astype('f4').copy(); yy,xx=np.mgrid[0:Y,0:X]; e=np.minimum(np.minimum(xx,X-1-xx),np.minimum(yy,Y-1-yy))/ (0.22*min(X,Y)); g[...,:3]*=(0.62+0.38*np.clip(e,0,1))[...,None]
    im=Image.fromarray(g.astype('uint8'),'RGBA'); d=ImageDraw.Draw(im); draw(d,X,Y)
    if edge: d.rectangle((3,3,X-4,Y-4),outline=edge+(255,),width=max(3,X//60 if X<Y else Y//40))
    put(name,grime(im),w,h,'box',inten)
def neon(name,w,h,draw,inten=5.0,back=(10,10,13)):       # 네온관: 어두운 판 위에 빛나는 글자
    X,Y=int(w*PX),int(h*PX); t=Image.new('RGB',(X,Y),(0,0,0)); d=ImageDraw.Draw(t); draw(d,X,Y)
    a=np.asarray(t).astype('f4')/255; core=np.asarray(t.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))).astype('f4')/255
    g1=np.asarray(t.filter(ImageFilter.GaussianBlur(5))).astype('f4')/255; g2=np.asarray(t.filter(ImageFilter.GaussianBlur(16))).astype('f4')/255
    o=0.55*a+0.28*g1+0.22*g2+core.max(-1,keepdims=True)*0.35+np.array(back)/255*0.5
    im=Image.fromarray((o.clip(0,1)*255).astype('uint8')).convert('RGBA'); put(name,im,w,h,'neon',inten)
def tube(d,t,k,bx,c,vertical=False,wg=700,sw=None):       # 글자 윤곽을 관처럼
    (vert if vertical else center)(d,t,k,bx,c,wg)
def paint(name,w,h,draw,ppm=64):
    im=Image.new('RGBA',(int(w*ppm),int(h*ppm)),(0,0,0,0)); d=ImageDraw.Draw(im); draw(d,*im.size)
    r=np.random.RandomState(len(S)); A=np.asarray(im).astype('f4').copy(); X,Y=im.size
    n=np.asarray(Image.fromarray((r.rand(Y//6+2,X//6+2)*255).astype('uint8')).resize((X,Y),Image.BICUBIC))/255.; n2=r.rand(Y,X)
    A[...,3]*=np.clip((n*0.6+n2*0.3+0.12)*1.9,0,1); put(name,Image.fromarray(A.astype('uint8'),'RGBA'),w,h,'paint',0)

# 세로 간판
VS=[('v_jang','當陽酒家','han','red'),('v_myeon','牛肉麵','han','amber'),('v_yak','藥','brush','green'),('v_cha','茶湯','brush','jade'),('v_yeogwan','旅館','serif','pink'),('v_jeondang','典當','han','yellow'),('v_hwata','華佗義體','han','cyan'),('v_mugi','武器修理','reggae','orange'),('v_yong','龍虎拳館','brush','red'),('v_kor1','장판국밥','bhs','amber'),('v_kor2','의체수리','gas','cyan'),('v_kor3','노래방','gas','violet'),('v_kor4','당양여관','bhs','pink'),('v_kor5','칼갈이','bhs','white')]
for n,t,k,c in VS:
    h=0.95*len(t)+0.3
    if n in('v_jang','v_yak','v_hwata','v_yeogwan','v_kor3','v_yong'): neon(n,1.0,h,lambda d,X,Y,t=t,k=k,c=c:(d.rounded_rectangle((8,8,X-9,Y-9),14,outline=C[c],width=5),vert(d,t,k,(24,24,X-24,Y-24),C[c])),6.0)
    else:
        bg=C[c]; box(n,0.9,h,tuple(int(v*0.92) for v in bg) if c!='white' else (235,230,215),lambda d,X,Y,t=t,k=k:vert(d,t,k,(14,14,X-14,Y-14),(16,8,8,255)),2.4,edge=(30,20,20))
# 가로 간판
box('h_guk',4.2,0.95,(196,40,28),lambda d,X,Y:(center(d,'장판 국밥',"bhs",(20,12,X*0.66,Y-12),(255,236,190,255)),center(d,'24時',"han",(X*0.70,18,X-24,Y-18),(255,210,80,255))),2.2)
box('h_myeon',3.6,0.9,(240,190,70),lambda d,X,Y:(center(d,'荊州牛肉麵',"han",(20,10,X-20,Y*0.68),(120,16,10,255)),center(d,'형주 소고기 국수',"dh",(20,Y*0.68,X-20,Y-8),(60,20,10,255))),2.0)
box('h_yak',3.2,0.9,(30,120,84),lambda d,X,Y:(center(d,'藥',"brush",(8,4,Y,Y-4),(240,255,240,255)),center(d,'당양 약방',"dh",(Y+10,16,X-16,Y-16),(240,255,240,255))),2.0)
box('h_jeon',3.4,0.85,(250,214,60),lambda d,X,Y:center(d,'전당포 典當',"bhs",(20,10,X-20,Y-10),(20,14,10,255)),2.0)
neon('h_hwata',3.8,1.0,lambda d,X,Y:(center(d,'華佗 시술소',"sans",(26,16,X*0.80,Y-16),C['cyan'],900),d.ellipse((X*0.84,20,X*0.84+Y-40,Y-20),outline=C['red'],width=7),d.rectangle((X*0.84+(Y-40)/2-5,36,X*0.84+(Y-40)/2+5,Y-36),fill=C['red']),d.rectangle((X*0.84+16,Y/2-5,X*0.84+Y-56,Y/2+5),fill=C['red'])),6)
neon('h_gangho',4.4,1.1,lambda d,X,Y:center(d,'江湖酒館',"brush",(26,10,X-26,Y-10),C['pink']),6)
neon('h_open',1.4,0.5,lambda d,X,Y:(d.rounded_rectangle((6,6,X-7,Y-7),12,outline=C['blue'],width=4),center(d,'영업중',"gugi",(20,14,X-20,Y-14),C['red'])),5)
neon('h_mandu',2.0,0.7,lambda d,X,Y:center(d,'만두 饅頭',"dh",(16,10,X-16,Y-10),C['amber']),5)
box('h_cable',2.6,0.6,(225,235,240),lambda d,X,Y:center(d,'신경선 · 의체 부품',"dh",(12,10,X-12,Y-10),(20,40,90,255)),1.8)
box('h_noodle2',2.4,0.6,(210,60,40),lambda d,X,Y:center(d,'국수 · 만두 · 술',"bhs",(12,8,X-12,Y-8),(255,240,210,255)),2.0)
# 큰 화면(LED). 위 군 선전물, 상점 광고
def led(name,w,h,draw,inten=2.6,ppm=80):
    im=Image.new('RGBA',(int(w*ppm),int(h*ppm)),(6,8,12,255)); d=ImageDraw.Draw(im); draw(d,im,*im.size); A=np.asarray(im).astype('f4').copy()
    A[::3,:,:3]*=0.72; put(name,Image.fromarray(A.astype('uint8'),'RGBA'),w,h,'led',inten)
def wei(d,im,X,Y):
    d.rectangle((0,0,X,Y),fill=(24,4,6)); 
    for i in range(40): d.rectangle((0,Y*i/40,X,Y*(i+1)/40),fill=(int(120-70*i/40),int(10-4*i/40),12))
    vert(d,'魏',"han",(X*0.12,Y*0.05,X*0.88,Y*0.52),(255,214,150,255)); center(d,'봉쇄 구역',"bhs",(X*0.1,Y*0.56,X*0.9,Y*0.68),(255,240,220,255)); center(d,'封鎖中',"han",(X*0.1,Y*0.70,X*0.9,Y*0.82),(255,90,60,255)); center(d,'통행증 없는 자는 구금한다',"sans",(X*0.08,Y*0.86,X*0.92,Y*0.93),(255,220,200,255))
led('led_wei',5,8,wei)
def wei2(d,im,X,Y):
    d.rectangle((0,0,X,Y),fill=(70,8,10)); center(d,'魏',"han",(X*0.03,Y*0.12,X*0.24,Y*0.88),(255,205,140,255)); center(d,'당양 지구 전면 봉쇄',"bhs",(X*0.28,Y*0.14,X*0.97,Y*0.52),(255,240,225,255)); center(d,'유비 일당을 신고하면 포상금 5,000전',"sans",(X*0.28,Y*0.60,X*0.97,Y*0.82),(255,190,150,255))
led('led_wei2',10,2.6,wei2)
def tea(d,im,X,Y):
    for i in range(60): d.rectangle((0,Y*i/60,X,Y*(i+1)/60),fill=(int(8+10*i/60),int(60+110*i/60),int(70+80*i/60)))
    d.ellipse((X*0.56,Y*0.16,X*0.94,Y*0.16+X*0.38),fill=(255,226,150)); center(d,'龍井',"brush",(X*0.05,Y*0.06,X*0.55,Y*0.62),(245,255,240,255)); center(d,'잠이 오지 않는 밤에, 용정',"nb",(X*0.05,Y*0.70,X*0.95,Y*0.90),(245,255,240,255))
led('led_tea',9,5,tea)
def arm(d,im,X,Y):
    d.rectangle((0,0,X,Y),fill=(10,12,22))
    for i in range(14): d.polygon([(X*(0.1*i-0.4),Y),(X*(0.1*i-0.36),Y),(X*(0.1*i+0.1),0),(X*(0.1*i+0.06),0)],fill=(18+i*3,24+i*2,60+i*8))
    center(d,'팔 하나 더',"gas",(X*0.05,Y*0.10,X*0.95,Y*0.50),(255,70,150,255)); center(d,'화타 의체 · 할부 가능',"dh",(X*0.08,Y*0.60,X*0.92,Y*0.76),(180,240,255,255)); center(d,'HUATUO CYBERWARE',"en",(X*0.08,Y*0.82,X*0.92,Y*0.92),(130,170,220,255))
led('led_arm',7,4,arm)
def news(d,im,X,Y):
    d.rectangle((0,0,X,Y),fill=(4,6,10)); f=font('dh',Y*0.62); d.text((10,Y*0.12),'속보  장판교 통제   |   조조 승상 당양 도착   |   외출 금지   |   속보  피란민 십만 명 이동',font=f,fill=(255,150,40,255))
led('led_news',18,0.8,news,3.0,64)
def sul(d,im,X,Y):
    for i in range(50): d.rectangle((0,Y*i/50,X,Y*(i+1)/50),fill=(int(60+150*i/50),int(8+30*i/50),int(70-30*i/50)))
    vert(d,'杜康',"brush",(X*0.16,Y*0.05,X*0.84,Y*0.66),(255,244,214,255)); center(d,'근심을 푸는 것은',"nb",(X*0.06,Y*0.70,X*0.94,Y*0.81),(255,230,200,255)); center(d,'오직 두강뿐',"nb",(X*0.06,Y*0.82,X*0.94,Y*0.93),(255,230,200,255))
led('led_sul',4,7,sul)
# 벽보(빛 없음)
def poster(name,w,h,bg,draw):
    im=Image.new('RGBA',(int(w*160),int(h*160)),bg+(255,)); d=ImageDraw.Draw(im); draw(d,*im.size); im=grime(im,0.5,3); put(name,im,w,h,'poster',0)
poster('p_wanted1',0.8,1.1,(214,200,170),lambda d,X,Y:(center(d,'수배',"bhs",(10,8,X-10,Y*0.24),(150,16,12,255)),d.rectangle((X*0.14,Y*0.27,X*0.86,Y*0.72),fill=(60,54,48)),d.ellipse((X*0.36,Y*0.32,X*0.64,Y*0.52),fill=(150,140,120)),d.pieslice((X*0.2,Y*0.52,X*0.8,Y*0.95),180,360,fill=(150,140,120)),d.rectangle((0,Y*0.72,X,Y),fill=(214,200,170)),center(d,'유비 劉備',"serif",(10,Y*0.73,X-10,Y*0.87),(30,20,16,255)),center(d,'포상 5,000전',"dh",(20,Y*0.88,X-20,Y*0.97),(150,16,12,255))))
poster('p_curfew',0.8,1.1,(180,40,30),lambda d,X,Y:(vert(d,'禁足',"han",(X*0.2,Y*0.04,X*0.8,Y*0.66),(250,236,210,255)),center(d,'해가 진 뒤 외출 금지',"dh",(10,Y*0.72,X-10,Y*0.82),(250,236,210,255)),center(d,'위 군 당양 사령부',"dh",(10,Y*0.86,X-10,Y*0.94),(250,236,210,255))))
poster('p_circus',0.8,1.1,(230,190,80),lambda d,X,Y:(center(d,'龍',"brush",(X*0.08,Y*0.04,X*0.92,Y*0.62),(130,20,16,255)),center(d,'용호권관 수련생 모집',"bhs",(10,Y*0.68,X-10,Y*0.80),(40,14,10,255)),center(d,'첫 달 무료',"dh",(20,Y*0.84,X-20,Y*0.94),(40,14,10,255))))
poster('p_menu',0.6,1.0,(236,226,204),lambda d,X,Y:[center(d,t,"nb",(12,Y*0.05+i*Y*0.155,X-12,Y*0.05+(i+1)*Y*0.155-6),(40,20,14,255)) for i,t in enumerate(['국밥  6전','소고기국수  8전','만두  4전','두강주  9전','용정차  3전','외상 사절'])])
# 바닥·벽 페인트
paint('d_wei',3,3,lambda d,X,Y:(d.ellipse((6,6,X-7,Y-7),outline=(200,40,30,255),width=10),center(d,'魏',"han",(34,34,X-34,Y-34),(200,40,30,255))))
paint('d_stop',4,1.6,lambda d,X,Y:center(d,'정지',"bhs",(6,6,X-6,Y-6),(225,220,205,255)))
paint('d_gate',5,1.2,lambda d,X,Y:center(d,'검문 檢問',"bhs",(6,6,X-6,Y-6),(230,180,50,255)))
paint('d_arrow',1.2,4,lambda d,X,Y:(d.rectangle((X*0.38,Y*0.35,X*0.62,Y*0.98),fill=(225,220,205,255)),d.polygon([(X*0.5,4),(X*0.95,Y*0.38),(X*0.05,Y*0.38)],fill=(225,220,205,255))))
paint('d_graf1',3.6,2.0,lambda d,X,Y:(center(d,'劉',"brush",(4,4,X*0.5,Y-4),(60,200,150,255)),center(d,'돌아온다',"nb",(X*0.48,Y*0.2,X-4,Y*0.8),(60,200,150,255))))
paint('d_graf2',3.0,1.6,lambda d,X,Y:center(d,'曹賊',"brush",(4,4,X-4,Y-4),(220,60,50,255)))
paint('d_num',2.4,1.6,lambda d,X,Y:center(d,'08',"en",(4,4,X-4,Y-4),(220,214,200,255)))
paint('d_haz',4,0.5,lambda d,X,Y:[d.polygon([(i*32,Y),(i*32+16,Y),(i*32+16+Y,0),(i*32+Y,0)],fill=(220,170,30,255)) for i in range(-1,X//32+1)])
# 다리와 사당 현판
box('b_bridge',7.0,1.9,(18,14,14),lambda d,X,Y:(d.rectangle((10,10,X-11,Y-11),outline=(210,160,80,255),width=8),center(d,'橋坂長',"brush",(50,14,X-50,Y-14),(255,196,96,255))),3.0)
box('b_shrine',3.6,1.1,(24,14,10),lambda d,X,Y:(d.rectangle((8,8,X-9,Y-9),outline=(170,120,60,255),width=6),center(d,'祠忠昭',"brush",(30,8,X-30,Y-8),(230,180,100,255))),0.9)
box('b_gate',4.0,0.8,(150,18,14),lambda d,X,Y:center(d,'당양 제3검문소',"bhs",(16,10,X-16,Y-10),(255,236,214,255)),2.6)

def pack(AW=4096):
    o=sorted(S,key=lambda s:-s['im'].size[1]); x=y=rowh=0; P=6
    for s in o:
        w,h=s['im'].size
        if x+w+P*2>AW: x=0; y+=rowh; rowh=0
        s['x'],s['y']=x+P,y+P; x+=w+P*2; rowh=max(rowh,h+P*2)
    H=y+rowh; AH=1024
    while AH<H: AH+=512
    A=Image.new('RGBA',(AW,AH),(0,0,0,0)); M={}
    for s in o:
        im=s['im']; w,h=im.size
        A.paste(im.resize((w+P*2,h+P*2)).crop((0,0,w+P*2,h+P*2)),(s['x']-P,s['y']-P)) if s['kind']!='paint' else None
        A.paste(im,(s['x'],s['y'])); a=np.asarray(im).astype('f4')/255; lin=(a[...,:3]**2.2).mean((0,1))*s['inten']
        M[s['name']]=dict(uv=[s['x']/AW,s['y']/AH,(s['x']+w)/AW,(s['y']+h)/AH],w=s['w'],h=s['h'],kind=s['kind'],inten=s['inten'],avg=[round(float(v),4) for v in lin])
    A.save(W+'/signs.png'); json.dump(dict(size=[AW,AH],signs=M),open(W+'/signs.json','w'),ensure_ascii=False); print(A.size,'사용 높이',H,len(S),'개')
if __name__=='__main__': pack()

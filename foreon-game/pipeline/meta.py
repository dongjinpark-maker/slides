# 게임 자료: 장소 목록, 지도 그림, 걷는 길, 찻길, 갈 수 있는 범위 → assets/game.json, assets/map.webp
from plan import *; from furn import BR,BW,LEG,LAND; import sys; from PIL import Image, ImageDraw
SPOTS=[('tea','209동 앞 티하우스',-5.2,8.9,17.5,'당산나무 옆 흰 2층 건물. 1층은 유리로 둘러싼 찻집이고, 북쪽 바깥 계단으로 2층 테라스에 올라갈 수 있습니다.'),
('dang','당산나무 마당',1.4,-.6,5,'206동, 207동, 209동 사이 마당 한가운데의 큰 나무. 둥근 돌 화단이 둘러싸고 있습니다.'),
('rock','돌산과 연못',-17,-15,10,'티하우스 앞 연못. 북한산을 닮은 흰 돌산에서 물이 떨어집니다.'),
('mir','투영의 정원',-35,-104,13,'검은 돌로 만든 얕은 수반과 물 위에 얹힌 바위. 옆의 검은 퍼걸러에 앉을 자리가 있습니다.'),
('water','물길 산책로',52,-77,13,'2단지 남쪽의 폭 8m 주 산책로. 옆으로 물길이 흐르고, 동쪽 끝에서 육교를 건너 4단지로 이어집니다.'),
('forest','숲의 산책로',66,131,14,'2단지 북쪽의 폭 8m 주 산책로. 소나무 숲을 지나 명일로까지 이어집니다.'),
('jin','둔촌진경원',-40,-285,13,'바위 협곡과 폭포, 분수가 있는 정원입니다.'),
('ye','예원',2,-190,9,'빨간 곡선 벤치와 거울 벽이 있는 작은 정원입니다.'),
('nat','네이처가든',0,205,11,'연못가의 흰 정자. 바로 앞에 파란 리본 조형물 ‘공간 이동’이 있습니다.'),
('hu','휴휴원',64,281,13,'타원형 흰 건물과 폭포가 떨어지는 연못이 있는 정원입니다.'),
('man','만추원',-34,427,9,'서로 안고 있는 흰 조각 ‘가족’이 서 있습니다.'),
('mos','모자이크가든',-98,256,11,'벽돌 화단에 여러 색 꽃을 나눠 심은 1단지 정원입니다.'),
('fam','다면체 인물상',-124,147,8,'면을 깎아 만든 흰 인물상이 받침대 위에 서 있습니다.'),
('for','포레스트웨이가든 티하우스',221,106,13,'4단지 가운데의 흰 티하우스와 석가산, 연못가의 사슴 조각.'),
('heart','빨간 하트 벤치',206,117.6,6,'가운데가 뚫린 빨간 하트와 양옆 벤치. 사진 찍는 자리입니다.'),
('wind','바람의 탑',161,107,7,'구슬과 원뿔을 쌓은 기둥 다섯 개가 모여 있습니다.'),
('sph','8개의 대칭정원',205,60,7,'검정과 구리색 구 여덟 개를 쌓은 작품입니다.'),
('str','스트림웨이가든 거울못',252,-70,14,'거울처럼 하늘을 비추는 검은 못, 스테인리스 사슴, 지붕에서 물이 떨어지는 티하우스.'),
('mem','메모리얼가든',200,267,10,'흰 사슴 어미와 새끼가 서 있는 4단지 북쪽 정원입니다.'),
('eye','대칭행렬: 눈빛',388,262,8,'금색과 자주색 조형물이 서 있는 단지 동쪽 끝자리입니다.'),
('wplay','물놀이터',327,-77,10,'가운데 물통에서 물이 쏟아지는 놀이터입니다.'),
('whale','4단지 큰 놀이터',360,148,15,'파란 고래 놀이기구가 있는 단지에서 가장 넓은 놀이터입니다.'),
('bridge','보행 육교',134,-61,9,'명일로 위를 건너 2단지와 4단지를 잇는 붉은 다리.'),
('futsal','풋살장',-114,45,15,'철망으로 둘러싼 인조잔디 구장입니다.'),
('lawn','둥근 잔디 공원',-263,74,22,'지름 약 90m의 둥근 잔디밭. 양재대로 쪽 단지 입구에 있습니다.'),
('axis','3단지 축 길',-229,-205,16,'회색과 흰색 줄무늬 돌을 깐 길. 양옆에 짙은 쉼터가 이어집니다.'),
('sky','35층 스카이 라운지 호라이즌',-279.1,-300,14,'301동 35층. 올림픽공원과 롯데월드타워, 한강 쪽이 내려다보입니다.')]
# 넣은 사람이 지은 이름이 아니라 자료에서 읽은 이름: 투영의 정원, 둔촌진경원, 예원, 네이처가든, 휴휴원, 만추원, 모자이크가든, 메모리얼가든, 포레스트웨이가든, 스트림웨이가든, 바람의 탑, 8개의 대칭정원, 대칭행렬: 눈빛, 호라이즌
V=dict(str=[253,-85.5],sph=[205,52],bridge=[117,-63.1,1],jin=[-30,-291.5],mir=[-33,-95.5],heart=[206,112.6],mem=[190,262],futsal=[-114.5,26.4],rock=[-10,-3.5],water=[30,-82.3],forest=[40,133.4])     # 이동했을 때 설 자리
X0,X1,Y0,Y1=-420,470,-500,560
# 도토리 60개: 옥상 24, 필로티 10, 정원과 길가 14, 하늘 8, 낮은 지붕 4. 셋째 값 r=지붕 위, 0=땅, 숫자=땅에서 띄운 높이
def acorns():
    import random,cv2; from terr import GX0,GY0; rd=random.Random(7); O=[]; W=H+'/assets/world.json'; col=json.load(open(W))['col'] if os.path.exists(W) else []
    for k in '104 106 109 113 117 120 123 201 204 206 209 302 304 307 311 314 318 320 403 407 411 414 421 429'.split(): p=TP[k].representative_point(); O.append((p.x,p.y,'r'))
    pk=[k for k in '107 112 121 205 207 308 313 402 416 427 110 210 310 423'.split() if k in PIL and PIL[k]['o1'].area>40][:10]
    for k in pk: g=PIL[k]['o1']; g=max(g.geoms,key=lambda q:q.area) if hasattr(g,'geoms') else g; p=g.representative_point(); O.append((p.x,p.y,0))
    im=cv2.imread(H+'/work/surf.png',0); sp={s[0]:s for s in SPOTS}
    for i in 'rock mir water forest jin ye nat hu man mos for mem str axis'.split():
        _,_,x,y,r,_=sp[i]
        for t in range(3000):
            a,d=rd.random()*6.283,5+rd.random()*(11+t/150); u,v=x+d*math.cos(a),y+d*math.sin(a); c=im[int((v-GY0)*2)-2:int((v-GY0)*2)+3,int((u-GX0)*2)-2:int((u-GX0)*2)+3]
            if np.isin(c,(LAWN,BED,COVER,FOREST) if t<900 else (LAWN,BED,COVER,FOREST,GRAY,TAN,FLAG,SLAB)).all() and not any(math.hypot(u-o[0],v-o[1])<18 for o in O) and not any(math.hypot(u-q[0],v-q[1])<2.6+max(q[2],q[3])/2 for q in col): O.append((u,v,0)); break
    O+=[(-17,-15,9),(124,-52,16),(-263,74,60),(70,70,52),(222,100,28),(-229,-205,20),(127,140,13),(327,-77,14)]; O+=[(*[(r[0]+r[2])/2 for r in [q[1][0]]],*[(r[1]+r[3])/2 for r in [q[1][0]]],'r') for q in LOW if q[0] in('gym','hall','lib')]+[(-5.2,8.9,'r')]
    assert len(O)==60,len(O); print('도토리',len(O)); return [[round(float(a),1),round(float(b),1),c] for a,b,c in O]
def main():
    R=flat(); S=2.4; W,H_=int((X1-X0)*S),int((Y1-Y0)*S); im=Image.new('RGB',(W,H_),'#dfe3dc'); d=ImageDraw.Draw(im); q=lambda c:[((x-X0)*S,(Y1-y)*S) for x,y in c]
    C={0:'#b7dc8a',1:'#c6dfa0',2:'#e3e5e3',3:'#f3e8cc',4:'#dde4e2',5:'#f4f4f0',6:'#c9ccd1',7:'#e6e6e2',8:'#e2c6a0',9:'#f0c49a',10:'#f3e4bd',11:'#8fd0ec',12:'#9cc87a',13:'#93cf7c',14:'#5b86a6',15:'#a9d183',18:'#ffffff'}
    import cv2; ar=np.array(im); hx=lambda k:tuple(int(k[i:i+2],16) for i in(1,3,5))
    for c,p,t in R:
        k=hx(C[c]); 
        if t and c!=18: r=[int(t[i:i+2],16) for i in(0,2,4)]; k=tuple(int(v*.6+255*.4) for v in r)
        cv2.fillPoly(ar,[np.int32(np.round(np.array(q(z.coords))*16)) for z in [p.exterior,*p.interiors]],k,cv2.LINE_AA,4)
    im=Image.fromarray(ar); d=ImageDraw.Draw(im)
    d.line(q(spl(BR)),fill='#d2564c',width=int(BW*S)); [d.line(q(l_),fill='#d2564c',width=int(2.5*S)) for l_ in LEG]; [d.rectangle([(a-X0)*S,(Y1-e)*S,(c-X0)*S,(Y1-b)*S],fill='#d2564c') for a,b,c,e in LAND+FLAND]; d.line(q(FB),fill='#d2564c',width=int(3.4*S)); [d.line(q(l_),fill='#d2564c',width=int(2.5*S)) for l_ in FLEG]
    for x,a,b in wallruns(): d.line(q([(x+1,a),(x+1,b)]),fill='#8d8674',width=int(1.6*S))
    for x,a,b in STR: [d.line(q([(x+k,a),(x+k,b)]),fill='#8d8674',width=2) for k in np.arange(0,RUN+.1,1.)]
    v=np.load(H+'/work/veg.npz')['a']; tr=v[v[:,0]<14]
    for t in tr[::1]: r=1.5*S; x,y=(t[1]-X0)*S,(Y1-t[2])*S; d.ellipse([x-r,y-r,x+r,y+r],fill='#86bd5f' if t[0] not in(8,9,10) else '#5f9d62')
    for n,rs,h,*_ in LOW:
        for r in rs:
            if h: d.rectangle([(r[0]-X0)*S,(Y1-r[3])*S,(r[2]-X0)*S,(Y1-r[1])*S],fill='#f7dcc0',outline='#c9a987',width=2)
    for k,P in TP.items(): d.polygon(q(affinity.translate(P,1.6,-1.6).exterior.coords),fill='#a9b3a4'); d.polygon(q(P.exterior.coords),fill='#ffffff',outline='#7d8c96',width=3)
    im=im.resize((int(W/2),int(H_/2)),Image.LANCZOS); im.save(H+'/assets/map.webp',quality=86); print(im.size,os.path.getsize(H+'/assets/map.webp')//1024,'KB')
    bd=SITE.buffer(5).simplify(1.); sim=lambda l:[[round(a,1),round(b,1)] for a,b in l.simplify(.15).coords]; P=[]
    for p,w,c in PATHS+[([(-300,-270),(-158,-140)],9.1,0)]: l=LineString(spl(p)) if len(p)>2 else LineString(p); P.append(dict(w=w,p=sim(l)))
    ln={'yangjae':5,'south':5,'mid':3,'north':4,'westmid':3,'inner':2,'gate3':2}; RO=[]
    for k,n in ln.items(): p,w=ROADS[k]; RO.append(dict(n=k,w=w,l=n,p=sim(LineString(spl(p))),x=[round(cross_at(a,b)[3],1) for a,b in XW if a==k]))
    json.dump(dict(acorn=acorns(),map=[X0,Y0,X1,Y1],spots=[dict(id=i,n=n,x=x,y=y,r=r,t=t,**({'v':V[i]} if i in V else {})) for i,n,x,y,r,t in SPOTS],bound=[[round(a,1),round(b,1)] for a,b in bd.exterior.coords[:-1]],paths=P,roads=RO,dong={k:[round(p.centroid.x,1),round(p.centroid.y,1)] for k,p in TP.items()},dbox={k:[round(v,1) for v in p.bounds] for k,p in TP.items()},names={n:[(r[0]+r[2])/2,(r[1]+r[3])/2] for n,rs,h,*_ in LOW if rs for r in rs[:1]}),open(H+'/assets/game.json','w'),ensure_ascii=False,separators=(',',':')); print(len(SPOTS),'곳', [x['n'] for x in RO])
main()

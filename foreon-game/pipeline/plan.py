# 바닥 평면 만들기: 종류별 면(shapely). 뒤에 칠한 것이 앞을 덮는다. 종류 번호는 tx.py 의 g00~g15
from site_ import *
import random, pil
LAWN,BED,GRAY,TAN,FLAG,SLAB,ASPH,WALK,DECK,RUB,SAND,PEB,FOREST,TURF,BLACK,COVER=range(16)
def spl(P,n=10,closed=False):                                    # 부드러운 곡선
    P=np.array(P,float); m=len(P); Q=[]
    for i in range(m if closed else m-1):
        a,b,c,d=[P[(i+k)%m] if closed else P[min(max(i+k,0),m-1)] for k in(-1,0,1,2)]
        for t in np.arange(n)/n: Q.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    if not closed: Q.append(P[-1])
    return np.array(Q)
def path(P,w,curve=True,closed=False): q=spl(P,10,closed) if curve and len(P)>2 else np.array(P,float); l=LineString(np.vstack([q,q[:1]]) if closed else q); return l.buffer(w/2,join_style=1,cap_style=1 if curve else 2,quad_segs=6)
def rect(x0,y0,x1,y1,r=0): b=box(min(x0,x1),min(y0,y1),max(x0,x1),max(y0,y1)); return b.buffer(-r).buffer(r,quad_segs=5) if r else b
def ell(x,y,a,b=None,rot=0): return affinity.rotate(affinity.scale(Point(x,y).buffer(1,quad_segs=12),a,b or a),rot)
def blob(x,y,a,b=None,seed=0,k=.18): r=random.Random(seed*7+int(x*3+y*5)); n=9; b=b or a; return Polygon(spl([(x+a*math.cos(t)*(1+k*(r.random()*2-1)),y+b*math.sin(t)*(1+k*(r.random()*2-1))) for t in [i*2*math.pi/n for i in range(n)]],6,True))
T=towers(); TP={k:Polygon(t['poly']) for k,t in T.items()}; ALLT=unary_union(list(TP.values())); PIL=pil.make(); OPEN1=unary_union([v['o1'] for v in PIL.values()]); SOLID=ALLT.difference(OPEN1).buffer(-.01,join_style=2).buffer(.01,join_style=2)      # 필로티 자리와 막힌 자리
L=[]                                                             # (종류, 면, 색조)
def add(c,g,tint=None): L.append((c,g,tint))
# ----- 큰 길 (항공사진에서 읽음) -----
ROADS=dict(yangjae=([(-338,640),(-350,470),(-356,300),(-359,100),(-360,-100),(-362,-300),(-372,-420),(-385,-560)],40),south=([(-520,-318),(-340,-363),(-150,-405),(0,-434),(130,-457),(330,-497),(520,-540)],46),mid=([(140,640),(138.5,470),(138,300),(137,150),(135.5,0),(134,-100),(131,-200),(128,-300),(126,-400),(124,-470)],20),north=([(-350,499),(-240,489),(-100,476),(40,470),(140,467),(260,466),(360,462),(440,436),(520,400)],26),westmid=([(-340,133),(-250,134),(-160,133)],20),inner=([(-155,140),(-156,60),(-158,-20),(-160,-92)],15),gate3=([(-340,-92),(-250,-92),(-158,-92)],15),school=([(18,-217),(70,-218),(122,-219)],9),east=([(424,340),(412,280),(405,180),(398,90),(388,40),(380,0),(366,-30)],5.5))
RD={k:path(p,w,True) for k,(p,w) in ROADS.items()}
WALKS=[path(ROADS[k][0],ROADS[k][1]+2*s,True) for k,s in(('yangjae',9),('south',8),('mid',5.5),('north',6),('westmid',4.5),('inner',4),('gate3',4.5),('school',3))]
SITE=Polygon([(-331,470),(148,452),(410,335),(400,95),(384,0),(352,-60),(352,-262),(148,-285),(120,-430),(-60,-395),(-200,-372),(-330,-335)])
# ----- 4단지 단차: 명일로 동쪽 보도 끝의 옹벽. 좌표는 땅 높이 격자(2m)에 맞춘다 -----
LIFT=3.9; WY0,WY1=-266,326                                       # 4단지 땅은 같은 줄의 2단지보다 한 층(3.9m) 높다
WSEG=[(152,113,WY1),(150,-52,113),(148,-140,-52),(146,WY0,-140)]  # (옹벽 서쪽 면 x, y0, y1). 두께 2m
def xw(y): return 152 if y>=113 else 150 if y>=-52 else 148 if y>=-140 else 146
STR4=[(152,114,122),(152,238,242),(150,30,34),(148,-114,-110)]; RUN=10     # 계단 (x, y0, y1): 동쪽으로 10m 가며 올라간다
RMP=(152,126,132,232)                                            # 완만한 경사로 (x0, y0, y1, x1): 80m 에 3.9m
CHEEK=[(152,122,126,162),(162,124,126,232),(152,132,134,232),(150,112,114,162)]+[(x,a-2,a,x+RUN) for x,a,b in STR4[1:]]+[(x,b,b+2,x+RUN) for x,a,b in STR4[1:]]      # 계단·경사로 옆 화단 벽 (x0,y0,y1,x1)
# ----- 1·2·3단지 단차: 양재대로 쪽(101~106·201·301~308동)이 안쪽보다 한 층 낮다. 안쪽 도로 동쪽 보도 끝의 옹벽 -----
XSEG=[(-146,138,446),(-144,-140,140),(-146,-336,-140)]; XY0,XY1=-336,446
def xx(y): return -144 if -140<=y<140 else -146
STX=[(-154,318,322),(-154,266,270),(-144,126,134),(-144,30,34),(-144,-98,-90),(-146,-176,-172),(-146,-244,-240)]                  # 계단
XBR=(-144,58,66)                                                 # 보도교가 넘어가는 자리: 화단 없이 평평한 옹벽
FB=[(-132.6,62),(-139,62),(-148,62),(-158,62),(-169.8,62)]; FLEG=[((-171.5,60.4),(-171.5,104)),((-175.2,104),(-175.2,58))]; FLAND=[(-173.1,60.2,-169.7,63.8),(-176.8,103.8,-169.9,107.4)]; FZ=box(-178,55.5,-168.6,108.5)   # 공원으로 건너가는 붉은 보도교와 내려가는 경사로
def wallgap(w=0):                                                # 옹벽이 끊기는 y 구간. w=0 4단지, 1 양재대로 쪽
    return [(a-2,b+2) for x,a,b in STX]+[XBR[1:]] if w else [(112,134)]+[(a-2,b+2) for x,a,b in STR4[1:]]
def wallruns():
    O=[]
    for w,S in enumerate((WSEG,XSEG)):
        for x,a,b in S:
            r=[(a,b)]
            for u,v in wallgap(w): r=[q for s,t in r for q in((s,min(t,u)),(max(s,v),t)) if q[1]-q[0]>.5]
            O+=[(x,s,t) for s,t in r]
    return O
STR=STR4+STX; CHEEK+=[(x,a-2,a,x+RUN) for x,a,b in STX]+[(x,b,b+2,x+RUN) for x,a,b in STX]
Z4=unary_union([box(x,a,460,b) for x,a,b in WSEG])               # 옹벽 동쪽
# ----- 산책로 -----
NS_E=[(30,462),(30,400),(29,330),(27,270),(25,215),(24,150),(22,95),(20.5,40),(20,0),(19.5,-35),(18.5,-70),(17.5,-110),(17,-160),(17.5,-200),(15,-228)]
NS_W=[(-52,462),(-53,400),(-54,340),(-55,270),(-56,200),(-57,140),(-57,90),(-60,30),(-61,-10),(-61,-40),(-63.4,-90),(-64.8,-128),(-66.3,-190),(-67.5,-250),(-70,-310),(-72,-362)]
NS_4=[(240,331),(239,280),(238,215),(237,140),(236,75),(234.8,25),(233.95,6),(233.9,-6),(233.2,-20),(232.3,-38),(231,-60),(230.6,-95),(230,-118),(229.2,-145),(228.7,-165),(229.3,-195),(229.7,-215),(229.8,-262)]
NS_5=[(322,331),(321,265),(320,200),(319,130),(317,60),(315,0),(311,-45),(302,-100),(300.6,-140),(299.8,-170),(298.6,-215),(272,-262)]
W1=[(-138,466),(-137,380),(-137,300),(-139,245)]
# 주 산책로(폭은 조경 계획도와 항공사진에서 읽음): 2단지 북쪽·남쪽, 4단지 북쪽·남쪽
P2N=[(-105,130),(-84,129),(-58,128),(-20,128),(12,129),(34,133),(70,134),(100,132),(123,130)]
P2S=[(-106,-95),(-84,-95),(-50,-94.5),(-18,-94),(2,-91.5),(20,-86),(40,-78.5),(62,-72),(80,-69.6)]
P2L=[(18,-98),(34,-94),(60,-87.5),(84,-82.5),(104,-77.5),(124,-74)]      # 남쪽 산책로 아래, 물길 건너의 나란한 길
P4N=[(162,118),(232,118)]; P4E=[(232,122),(248,126),(262,125.5),(290,124.5),(306,121),(322,117.5),(345,117),(370,121),(398,131)]
P4S=[(156,-43),(196,-43),(233,-43.5)]; P4T=[(233,-45),(254,-46),(280,-46.5),(311,-48)]; P4U=[(311,-47),(330,-48.5),(352,-47)]
PROM=[(P2N,8.4,TAN),(P2S,8,TAN),(P4N,12,TAN),(P4E,8,TAN),(P4S,11,TAN),(P4T,9,TAN),(P4U,7,TAN)]
RED='d9a698'                                                      # 붉은 보행로(소방차 길)
PATHS=[(NS_E,7.2,GRAY),(NS_W,7.4,GRAY),(NS_4,6,GRAY),(NS_5,7,GRAY),(W1,8,GRAY)]+PROM+[(P2L,3.6,FLAG),([(RMP[0],129),(RMP[3],129)],5.6,TAN),([(148,331),(240,331),(322,331),(405,327)],7,WALK),([(-52,402),(30,400),(128,399)],5.4,GRAY),([(-136,402),(-52,402)],5,GRAY),([(-136,452),(-90,449),(-52,452)],4.5,GRAY),
 ([(-54,341),(-20,342),(29,336)],5,GRAY),([(-56,203),(-24,216),(0,222),(26,224)],3.2,FLAG),([(-59,28),(-40,20),(-26,13)],4,GRAY),
 ([(-136,-146),(-136,-108),(-130,-98)],3.6,GRAY),([(-72,-362),(-40,-371),(0,-384),(45,-398),(112,-414)],5,WALK),([(-70,-340),(-36,-340)],4,GRAY),([(15,-228),(17,-262),(14,-300),(18,-340),(13,-372),(11,-388)],5,GRAY),([(15,-228),(60,-232),(66,-300),(60,-335),(50,-344)],3.6,GRAY),
 ([(150,-270),(230,-269),(292,-272),(345,-262)],5,WALK),([(166,-238),(229,-240)],4,GRAY),([(163,240),(238,241),(262,240)],4.6,GRAY),
 ([(320,265),(365,262),(400,266)],4,GRAY),([(320,205),(400,206)],4.6,GRAY),([(316,20),(365,18)],4,GRAY),([(400,322),(384,290),(392,240),(400,200),(394,150),(376,110),(374,60),(368,20),(358,-20),(350,-60),(345,-120),(348,-190),(340,-250)],2.8,SAND),
 ([(-268,-112),(-246,-128),(-262,-160),(-300,-164)],3.6,GRAY),([(-268,-112),(-262,-200),(-262,-228),(-270,-300),(-214,-314),(-210,-268)],3.6,GRAY),([(-330,-120),(-325,-200),(-322,-260),(-290,-318),(-250,-332),(-190,-352),(-140,-345),(-72,-362)],5,WALK),([(-149.6,-104),(-149.6,-200),(-149.4,-290),(-151,-346)],4.4,GRAY),([(-162,141),(-162,236),(-158.2,258),(-157.6,330),(-155,356),(-152,398)],2.6,GRAY),([(-134,130),(-112,130)],8,TAN),([(-134,-94),(-114,-94.5)],8,TAN),([(-175.2,58),(-171,53.5),(-166,53.5)],3,TAN),
 ([(-243,466),(-240,400),(-239,330),(-236,280)],7,GRAY),([(-240,392),(-228,368),(-190,362),(-173,337),(-159.5,320)],4,GRAY),([(-160,320),(-138,320)],4,GRAY),([(-134,63.4),(-128,64.7),(-112,64.7),(-96,64.7),(-78,66),(-58.5,66)],2.4,GRAY),([(-236,280),(-200,274),(-150,268),(-138,268)],5,TAN),([(-243,466),(-190,455),(-138,452)],4,GRAY)]
REDS=[([(-57,143),(24,143)],5),([(-28,50),(-27,20),(-26.5,-3)],5),([(-28,48),(0,49),(21,47)],5),([(-62,-70),(18.5,-70)],5),([(-24,49),(-24,84)],4)]
# 낮은 건물: (이름, 네모들, 높이, 외벽, 지붕)
LOW=[('gym',[(-136,67,-98,112)],9.5,19,22),('school',[(52,-150,96,-138),(54,-135,73,-116),(103,-148,122,-102),(29,-160,53,-138),(27,-181,52,-168)],17,18,22),('schoolgym',[(27,-205,62,-184)],12,18,20),('school1',[(-249,238,-214,256),(-249,211,-217,226),(-213,164,-199,226),(-199,206,-165,217),(-199,178,-165,191),(-201,238,-190,262)],16,23,22),('school1gym',[(-213,143,-189,165)],12,23,22),('school1r',[(-186,217,-166,236)],10,20,20),
 ('station1',[(-306,389,-284,454)],27,19,22),('station2',[(-309,274,-286,353)],27,19,22),('stdeck',[(-284,410,-271,444),(-284,295,-272,324),(-306,353,-275,389)],6.5,19,20),('kids',[(-324,176,-272,196),(-331,160,-316,172)],11,23,22),('hall',[(-210,14,-173,51)],15,21,22),('court',[(-330,-18,-291,4)],12,23,20),('old',[(-323,-76,-291,-34),(-277,-44,-256,-31)],12,23,20),
 ('201b',[(-204,-79,-177,-65),(-226,-78,-209,-65)],7,19,22),('corner',[(106,405,122,438)],11,19,20),('lib',[(279,-14,304,18)],9.5,19,20),('daycare',[(71,-256,104,-238)],8,23,22),('dome',[],0,20,20)]
LOWP=unary_union([box(*r) for n,rs,h,*_ in LOW if h for r in rs])
def clearpath(p,w,least=.5):                                       # 건물 모서리에 걸리는 길은 모서리를 돌아가게 하고 부드럽게 편다. 양끝은 그대로
    from shapely.ops import substring
    l=LineString(spl(p)) if len(p)>2 else LineString(p); U=unary_union([g for g in [*TP.values(),*LOWP.geoms] if g.distance(l)<30])
    if U.is_empty or l.distance(U)-w/2>=least: return p
    best=None
    for gap in(1.6,1.2,.9,.6):
        O=U.buffer(w/2+gap); O=list(getattr(O,'geoms',[O])); m=l
        for o in O:
            i=m.intersection(o)
            if i.is_empty or i.length<.05: continue
            for sg in [g for g in getattr(i,'geoms',[i]) if g.geom_type=='LineString' and g.length>.05]:
                a,b=Point(sg.coords[0]),Point(sg.coords[-1]); sa,sb=sorted((m.project(a),m.project(b)))
                if sa<.3 or sb>m.length-.3: continue                  # 길 끝이 건물 옆이면 그대로
                R=LineString(o.exterior.coords); ta,tb=R.project(m.interpolate(sa)),R.project(m.interpolate(sb)); L=R.length; d=(tb-ta)%L
                arc=[R.interpolate((ta+(d if d<=L/2 else d-L)*k/24)%L).coords[0] for k in range(25)]
                m=LineString([*substring(m,0,sa).coords[:-1],*arc,*substring(m,sb,m.length).coords[1:]])
        n=max(4,int(m.length/3)); q=np.array([m.interpolate(v,normalized=True).coords[0] for v in np.linspace(0,1,n+1)])
        from shapely.ops import nearest_points
        D=w/2+gap
        for it in range(260):
            q[1:-1]+=.45*((q[:-2]+q[2:])/2-q[1:-1])
            for i in range(1,n):
                P=Point(q[i]); d=U.distance(P)
                if 0<d<D: v=q[i]-np.array(nearest_points(U,P)[0].coords[0]); q[i]=q[i]+v/d*(D-d)*.8
        c=LineString(spl([tuple(v) for v in q])).distance(U)-w/2; r=m.length/l.length
        if best is None or (c>=.3 and r<1.3 and not best[0]>=.3): best=(c if r<1.3 else -9,q)
        if c>=.3 and r<1.3: break
    return [tuple(round(float(c),2) for c in v) for v in best[1]]
PATHS=[(p if i<4 or (w==5.6 and c==TAN) else clearpath(p,w),w,c) for i,(p,w,c) in enumerate(PATHS)]
def core_side(k):                                                # 승강기실이 놓이는 면과 자리
    P=T[k]['poly']; w,h=np.ptp(P,axis=0); return 'W' if h>w*1.3 else 'N'
def layout():
    add(COVER,SITE)
    # 공원
    pc=(-263,74); add(TAN,ell(*pc,50)); add(LAWN,ell(*pc,45.5))
    for a in(0,45,128): d=np.array([math.cos(math.radians(a)),math.sin(math.radians(a))])*47; add(SLAB,path([np.array(pc)-d,np.array(pc)+d],2.6,False))
    add(SLAB,ell(-287,43,8.5)); add(TAN,path([(-332,118),(-318,80),(-316,55),(-300,26),(-262,20),(-226,30),(-212,66),(-206,92),(-196,112)],4)); add(FOREST,Polygon([(-212,60),(-196,96),(-172,66),(-172,56),(-210,56)])); add(DECK,path([(-196,96),(-187,74),(-181,57),(-179.6,51.5)],2.4,False)); add(GRAY,path([(-232,112),(-214,100),(-218,84),(-208,74)],2.4))
    # 건물 둘레 화단과 앞길
    for k,t in T.items():
        P=TP[k]; x0,y0,x1,y1=P.bounds
        add(BED,P.buffer(2.2,join_style=2)); 
        if t['kind']=='tower': add(GRAY,P.buffer(6.4,join_style=1).difference(P.buffer(3.2,join_style=2)))
        elif core_side(k)=='N': top=y1; add(GRAY,path([(x0-6,top+6.5),(x1+6,top+6.5)],4.6,False),RED)
        else: add(GRAY,path([(x0-6.5,y0-5),(x0-6.5,y1+5)],4.4,False),RED)
    # 잔디밭 (동 사이 앞뜰)
    for i,(x0,y0,x1,y1) in enumerate([(34,-14,112,20),(34,52,112,84),(34,196,60,232),(86,196,118,234),(36,262,118,300),(40,330,56,366),(98,330,120,368),(-128,-20,-72,-2),(-128,16,-80,34),(-126,196,-72,212),(-124,262,-70,278),(-122,326,-70,344),(-14,226,18,254),(-26,18,12,44),(-48,350,-4,392),(-48,410,-20,446),(44,404,78,414),(166,-24,214,-10),(166,40,226,58),(172,214,226,236) if 0 else (168,190,226,204),(172,250,232,276),(176,304,220,326),(250,70,232,60),(332,40,360,84),(330,-20,356,18),(326,-100,336,-56),(318,-160,334,-126),(312,-226,332,-190),(340,130,392,168),(334,196,392,224),(246,-120,262,-96),(172,-112,222,-90),(170,-178,214,-156),(172,-262,222,-246),(-130,-130,-80,-112),(-130,-200,-78,-176),(-130,-268,-80,-240),(-236,-190,-200,-172),(-250,-250,-236,-214),(-200,-262,-180,-250),(-56,-240,-24,-206),(-14,-300,14,-270),(-6,-200,12,-168),(-210,410,-180,440),(-172,350,-146,372)]): add(LAWN,blob((x0+x1)/2,(y0+y1)/2,abs(x1-x0)/2*1.02,abs(y1-y0)/2*1.05,i))
    add(TURF,rect(-131,28,-98,62,3)); add(LAWN,ell(172,424,15,14)); add(LAWN,blob(196,356,14,18,3)); add(FOREST,Polygon(spl([(196,398),(236,406),(276,402),(282,350),(262,336),(206,338),(188,360)],8,True)))
    # 굽은 정원길
    for p,w,c in [([(24,-14),(44,-8),(62,-16),(84,-8),(104,-15),(124,-10)],2.6,FLAG),([(22,18),(40,12),(60,20),(78,10),(100,16),(124,14)],2.4,FLAG),([(22,60),(42,70),(60,60),(74,76),(100,74),(122,64)],2.6,FLAG),([(26,212),(42,206),(54,214),(72,226),(94,212),(124,214)],2.6,FLAG),([(27,280),(48,274),(66,266),(90,284),(124,272)],2.6,FLAG),([(29,348),(46,342),(62,356),(76,362),(98,344),(126,352)],2.6,FLAG),
     ([(-140,-6),(-118,-14),(-96,-8),(-80,-18),(-62,-14)],2.4,FLAG),([(-138,196),(-116,206),(-92,200),(-70,208),(-56,200)],2.4,FLAG),([(-138,268),(-112,262),(-90,274),(-55,268)],2.4,FLAG),([(-137,336),(-110,328),(-86,340),(-54,334)],2.4,FLAG),([(-48,300),(-20,286),(0,300),(26,292)],2.4,FLAG),([(-50,380),(-30,364),(-14,380),(4,378),(28,372)],2.6,FLAG),
     ([(160,-9),(172,-17),(196,-14),(222,-20),(234,-14)],2.4,FLAG),([(160,50),(178,44),(204,50),(236,46)],2.4,FLAG),([(160,180),(178,196),(204,184),(238,192)],2.4,FLAG),([(160,262),(180,256),(206,268),(238,258)],2.4,FLAG),([(160,-101),(180,-98),(204,-106),(232,-96)],2.4,FLAG),([(160,-172),(180,-162),(206,-174),(230,-166)],2.4,FLAG),([(262,122),(268,100),(262,60),(270,20),(258,-12)],2.6,FLAG),([(322,60),(342,50),(362,58),(376,66)],2.2,FLAG),([(318,-6),(336,-2),(352,8),(370,16)],2.2,FLAG),([(304,-132),(320,-140),(334,-134),(346,-140)],2.2,FLAG),([(302,-200),(318,-204),(332,-196),(347,-200)],2.2,FLAG),
     ([(-146,-126),(-118,-118),(-96,-124),(-66,-114)],2.4,FLAG),([(-148,-190),(-116,-182),(-94,-194),(-67,-184)],2.4,FLAG),([(-148,-250),(-120,-246),(-96,-258),(-68,-246)],2.4,FLAG),([(-66,-228),(-40,-222),(-22,-232),(15,-226)],2.6,FLAG),([(-68,-262),(-40,-256),(-10,-268),(16,-258)],2.6,FLAG)]: add(c,path(p,w))
    for p,w in REDS: add(GRAY,path(p,w),RED)
    for p,w,c in PATHS: add(c,path(p,w))
    pave()
    # 주 산책로의 광장과 화단
    add(TAN,ell(-105,130,9.5)); add(LAWN,ell(-105,130,3.2)); add(TAN,ell(121,131,8.5,9.5)); add(SLAB,ell(-108,-94.5,12,8.5)); add(RUB,ell(-38,121,1,1)) if 0 else None
    for i in range(5): x=169+i*13.2; add(LAWN,Polygon([(x,124),(x+8.4,124),(x+5.2,119.6),(x+2.2,119.6)]).buffer(.3))
    for x,y,r in((331,117.3,1.9),(362,119.4,1.9)): add(BED,ell(x,y,r))
    for i in range(4): x=166+i*15.; add(LAWN,rect(x,-45.2,x+7.5,-41.4,1.2)) if i>1 else None
    add(GRAY,path([(79,-69),(90,-80.5)],3.2)); add(FLAG,path([(29,132),(52,122.5),(80,123),(104,121.5),(121,126)],2.4))
    # ----- 209동 앞 티하우스 마당 -----
    add(TAN,Polygon(spl([(-28,16),(-14,20),(8,19),(20,12),(20,-8),(8,-12),(-4,-9),(-14,0),(-28,2)],8,True))); add(SLAB,Polygon([(-17,-.5),(7.5,-6),(9,14.5),(-14,17)])); add(LAWN,ell(1.4,-.6,2.35,2.35))
    # 물길: 수반 자리, 계곡
    add(SLAB,rect(-52,-112,-22,-94,2)); add(BLACK,rect(-42,-111,-24,-97,1)); add(TAN,ell(19,-87,10,8.5))
    add(TAN,Polygon(spl([(156,98),(180,90),(200,88),(226,92),(230,104),(231,117),(196,119),(157,116)],8,True))); add(SLAB,Polygon([(241,-50),(262,-50),(262,-84),(241,-84)]))
    add(SLAB,ell(0,206,13,9)); add(TAN,ell(2,121,17,9)); add(SLAB,ell(80,68,14,11)); add(TAN,rect(-140,268,-128,300,3))
    add(TAN,Polygon([(-282,262),(-246,262),(-246,150),(-262,150),(-262,250),(-282,252)])); add(TAN,rect(-332,262,-246,470)); add(SLAB,rect(60,-388,116,-330)); add(TAN,rect(105,-336,120,-398)); add(TAN,Polygon([(60,-404),(116,-420),(112,-394),(58,-392)])); add(WALK,Polygon([(20,-102),(60,-91.5),(120,-90),(124,-160),(20,-165)])); add(SAND,rect(66,-201,119,-166,1)); add(SAND,rect(-250,152,-218,210,1)); add(RUB,rect(27,-137,51,-120),'7fc0d8')
    add(ASPH,rect(-286,-86,-254,-46)); add(ASPH,rect(-330,-86,-286,-30)); add(TAN,rect(-332,-30,-250,8)); add(LAWN,blob(-300,24,28,7,4)); add(TAN,rect(-214,8,-168,54,2)); add(SAND,Polygon([(278,340),(400,332),(402,432),(290,446)]))
    add(SLAB,ell(62,280,11,8.5)); add(SLAB,ell(-124,147,7.5)); add(GRAY,path([(-122,146),(-110,137)],3,False)); add(SLAB,ell(-290,-276,9)); add(SLAB,ell(2,-190,8,6)); add(FLAG,ell(-34,428,5)); add(SLAB,ell(4,186,6,5)); add(GRAY,rect(-36,-296,-20,-288,2)); add(TAN,ell(254,-108,6)); add(SLAB,ell(388,262,6)); add(TAN,ell(262,66,6,5))
    a,b=np.array([-300.,-270.]),np.array([-158.,-140.]); d=(b-a)/np.linalg.norm(b-a); n=np.array([-d[1],d[0]])                                # 3단지 축 길: 회색·흰색 줄무늬
    for i in range(7): o=n*(i-3)*1.3; add(SLAB if i%2 else BLACK if i==0 else GRAY,path([a+o,b+o],1.3,False)) if i%2==0 else add(SLAB,path([a+o,b+o],1.3,False))
    # 놀이터
    for x,y,a,b,t,s in PLAY: g=blob(x,y,a,b,s,.10); add(RUB,g.buffer(.0),t); add(RUB,blob(x+a*.25,y-b*.2,a*.45,b*.5,s+3),PT2[s%4]); add(RUB,blob(x-a*.45,y+b*.25,a*.28,b*.36,s+5),PT2[(s+1)%4])
    add(RUB,rect(203,410,232,440,3),'8ccf9a'); add(RUB,ell(219,428,8,11),'f0b070'); add(TURF,rect(296,302,319,320)); add(TURF,rect(-101,-305,-79,-291)); add(DECK,rect(-22,384,-6,396,1)); add(DECK,rect(330,150,342,158)); add(RUB,rect(-310,214,-276,250,3),'f2a29a'); add(RUB,blob(-298,232,8,9,3),'8fd0a0')
    # 티하우스 바닥
    for g in TEAP: add(SLAB,g)
    # 물
    for n,g,d,k in WATERS: add(PEB if k!='black' else BLACK,g)
    add(DECK,box(-82,64.6,-73,67.4))                              # 보도교에서 오는 길이 실개천을 건너는 나무 바닥
    add(LAWN,box(-131,22.6,-98,28.5)); add(TURF,rect(-131,28,-98,62,3)); add(GRAY,box(-116.2,21,-112.8,28.2))   # 구장 안으로 들어온 길을 덮고, 문 앞에 길을 낸다
    # 도로
    for w in WALKS: add(WALK,w.difference(Z4))
    add(WALK,unary_union([box(135,a,x,b) for x,a,b in WSEG]+[box(135,b_,153,b_+3) for b_ in(WY1,)]))
    add(WALK,box(-151,-100,-144,140)); add(SLAB,box(XBR[0],XBR[1],XBR[0]+4,XBR[2])); add(SLAB,box(-140.5,59.5,-131.5,64.5))
    for x,a,b in wallruns(): add(BED,box(x,a,x+2,b))
    for x0,a,b,x1 in CHEEK: add(BED,box(x0,a,x1,b))
    for x,a,b in STR: add(SLAB,box(x,a,x+RUN,b))
    add(TAN,box(RMP[0],RMP[1],RMP[3],RMP[2]))
    for r in RD.values(): add(ASPH,r)
    marks()
    # 지하주차장 드나드는 길
    for a in RAMPS: add(ASPH,a)
    add(SLAB,OPEN1)                                              # 필로티 바닥
def edges(g):                                                    # 직각 면의 바깥 변: (시작, 끝, 바깥 방향)
    O=[]
    for q in (g.geoms if hasattr(g,'geoms') else [g]):
        if q.is_empty: continue
        for j,r in enumerate([q.exterior,*q.interiors]):
            P=np.array(r.coords)[:-1]; P=P if (.5*np.sum(P[:,0]*np.roll(P[:,1],-1)-np.roll(P[:,0],-1)*P[:,1])>0)==(j==0) else P[::-1]
            for a,b in zip(P,np.roll(P,-1,0)):
                L_=np.linalg.norm(b-a)
                if L_>.05: d=(b-a)/L_; O.append((a,b,np.array([d[1],-d[0]])))
    return O
def facade(k):                                                   # 필로티가 바깥으로 뚫린 변만: (a, b, 바깥 방향, 2층까지 뚫림)
    G=TP[k]; O=[]; E=G.exterior
    for g,two in((PIL[k]['o1'],0),(PIL[k]['o2'],1)):
        for a,b,n in edges(g):
            if E.distance(Point((a+b)/2))<.05 and np.linalg.norm(b-a)>1.2: O.append((a,b,n,two))
    return O
def bays(L_): return max(1,round(L_/6.4))
def passage(k):                                                  # 남·동·서쪽에서 드나드는 칸: (가운데, 바깥 방향, 폭)
    O=[]
    for a,b,n,two in facade(k):
        if two or n[1]>.5: continue
        L_=np.linalg.norm(b-a); m=bays(L_); c=(L_-1.5)/m
        for i in ([m//2] if m<6 else [m//5,m//2,m-1-m//5]): O.append((a+(b-a)/L_*(.75+(i+.5)*c),n,min(c-1.5,4.2)))
    return O
def pave():                                                      # 필로티 앞: 북쪽은 앞길까지 돌을 깔고, 다른 쪽은 드나드는 칸만
    for k in TP:
        if int(k) in(320,321): continue
        top=TP[k].bounds[3]
        for a,b,n,two in facade(k):
            if two or n[1]<.5: continue
            x0,x1=sorted((a[0],b[0])); y=a[1]; add(SLAB,box(x0+.4,y,x1-.4,y+(4.6 if y>top-1 else 6.)))
            if y<top-1 and x1-x0>6: xc=(x0+x1)/2; add(GRAY,box(xc-1.6,y+5.9,xc+1.6,top+6.5),RED)
        for c,n,w in passage(k): t=np.array([-n[1],n[0]]); q=c+n*(4.4 if n[1]<-.5 else 3.8); add(SLAB,Polygon([c-t*w/2-n*.1,c+t*w/2-n*.1,q+t*w/2,q-t*w/2]))
        x0,y0,x1,y1=TP[k].bounds; S=[c for c,n,w in passage(k) if n[1]<-.5]
        if S: u=min(c[0] for c in S)-3; v=max(c[0] for c in S)+3; yy=min(c[1] for c in S); add(FLAG,path([(max(u-6,x0),yy-5.),(u,yy-5.),(v,yy-5.),(min(v+6,x1),yy-5.)],2.4,False))
MARK=18
XW=[('mid',470-8),('mid',331),('mid',240),('mid',127),('mid',32),('mid',-112),('mid',-270),('mid',-440),('inner',100),('inner',0),('westmid',-250),('gate3',-300),('north',-40),('north',300),('school',90)]     # 횡단보도: (길, y 또는 x)
def cross_at(k,v): p,w=ROADS[k]; l=LineString(spl(p)); vert=abs(p[0][1]-p[-1][1])>abs(p[0][0]-p[-1][0]); q=l.intersection(LineString([(-900,v),(900,v)]) if vert else LineString([(v,-900),(v,900)])); q=q if q.geom_type=='Point' else list(q.geoms)[0]; s=l.project(q); a,b=l.interpolate(max(s-.5,0)),l.interpolate(s+.5); d=np.array([b.x-a.x,b.y-a.y]); return np.array([q.x,q.y]),d/np.linalg.norm(d),w,s
def marks():
    W,Y='f6f6f2','f0b429'; MK={W:[],Y:[]}; XZ=[]; import shapely; rc={k:shapely.prepare(v) for k,v in RD.items()}
    def quad(c,d,l,w,t,clip): n=np.array([-d[1],d[0]]); g=Polygon([c-d*l/2-n*w/2,c+d*l/2-n*w/2,c+d*l/2+n*w/2,c-d*l/2+n*w/2]); MK[t].append(g.intersection(clip) if clip is not None else g)
    for k,v in XW:
        c,d,w,s=cross_at(k,v); n=np.array([-d[1],d[0]]); XZ.append((k,s)); m=int((w-1)/1.0)
        for i in range(m): quad(c+n*(i-(m-1)/2)*1.0,d,4.,.5,W,RD[k])
        for sg in(-1,1): quad(c+d*sg*4.4-n*sg*w/4,d,.375,w/2-.8,W,RD[k])
    for k,(p,w) in ROADS.items():
        if k=='east': continue
        l=LineString(spl(p)); ln={'yangjae':5,'south':5,'mid':3,'north':4,'westmid':3,'inner':2,'gate3':2,'school':1}[k]; lw=w/2/ln; oth=unary_union([RD[j] for j in RD if j!=k]).buffer(1.5); xs=[s for kk,s in XZ if kk==k]; clip=RD[k].difference(oth)
        for s in np.arange(3,l.length-3,4.):
            if any(abs(s-x)<6.5 for x in xs): continue
            a,b=l.interpolate(s-.5),l.interpolate(s+.5); d=np.array([b.x-a.x,b.y-a.y]); d/=np.linalg.norm(d); n=np.array([-d[1],d[0]]); c=np.array([l.interpolate(s).x,l.interpolate(s).y])
            for o in((-.19,.19) if w>12 else (0,)): quad(c+n*o,d,4.02,.125,Y,clip)
            if int(s/4)%2==0:
                for i in range(1,ln):
                    for sg in(-1,1): quad(c+n*sg*i*lw,d,3.2,.125,W,clip)
            pass
    for t in(Y,W): g=unary_union(MK[t]); add(MARK,g if t==W else g.difference(unary_union(MK[W])),t)
PT2=['f6c667','ef8f7a','7fc7e6','b7a4e0']
PLAY=[(72,212,15,11,'6cc3b8',1),(78,347,18,11,'79b7e8',2),(198,102,13,9,'7fc7e6',3),(360,148,22,12,'8fd3a6',4),(327,-78,10,11,'63b3ee',5),(272,-238,8,12,'f3b56b',6),(-34,-354,14,9,'ef8f7a',7),(-238,-304,12,8,'f3b56b',8),(190,-172,16,8,'8fd3a6',9),(206,-96,0.1,0.1,'8fd3a6',10),(-92,-158,12,7,'79b7e8',11),(66,6,12,8,'f6c667',12),(-98,333,12,6.5,'6cc3b8',13)]
PLAY=[p for p in PLAY if p[2]>1]
stream=[(112,-73.6),(100,-75),(86,-76.6),(72,-79),(58,-82),(46,-85),(36,-88.6),(30,-90.6)]
WATERS=[('pond1',Polygon(spl([(-25,-7),(-17,-5),(-9,-8),(-6,-15),(-9,-22),(-17,-24),(-25,-22),(-28,-15)],8,True)),.45,'rock'),('basin',rect(-40,-110,-26,-100,.8),.06,'black'),('fount1',ell(-108,-94.5,4.6,3.2),.12,'black'),('pond5',Polygon(spl([(-44,121),(-38,118.5),(-31,119),(-28,121.5),(-33,123.6),(-40,123.8)],8,True)),.35,'rock'),('band4',rect(186,-51.6,227,-49.2,.8),.12,'black'),('stream',unary_union([LineString(spl(stream)).buffer(1.35),ell(31,-90.4,4.2,2.3),ell(104,-74.6,4.4,1.9)]),.25,'rock'),('pond3',Polygon(spl([(229,106),(237,108),(243,102),(243,94),(237,88),(230,90),(227,97)],8,True)),.4,'rock'),('mirror',Polygon([(243,-62.5),(257.5,-62.5),(257.5,-81.5),(244,-81.5)]),.12,'black'),('pond4',Polygon(spl([(224,374),(238,380),(250,376),(250,366),(238,362),(226,364)],8,True)),.4,'rock'),('creek2',LineString(spl([(-76,92),(-74,78),(-78,62),(-73,48),(-76,34)])).buffer(1.3),.2,'rock'),('fount',ell(81,69,3.4),.12,'black'),('huhu',Polygon(spl([(74,282),(80,290),(91,291),(97,285),(93,276),(83,273),(76,275)],8,True)),.35,'rock'),('nature',Polygon(spl([(-34,207),(-27,214),(-17,213),(-12,206),(-18,200),(-29,200)],8,True)),.4,'rock'),('jin',Polygon(spl([(-54,-281),(-45,-277),(-34,-279),(-28,-285),(-36,-291),(-48,-290)],8,True)),.35,'rock')]
TEAP=[affinity.rotate(box(x-w/2-.8,y-d/2-.8,x+w/2+.8,y+d/2+.8),a) for x,y,w,d,a in((-5.2,8.9,19,7.6,0),(62,280,14.5,8.6,8),(221,109,11.5,6.6,0),(253,-56.,11,6.6,0))]
RAMPS=[rect(56,140,98,155,6),rect(98,142,128,153),rect(56,-55,90,-47),rect(90,-56,125,-46),rect(-159,150,-148,236,5),rect(-166,-190,-152,-104,6),path([(-153.5,152),(-154.6,140)],9,False),path([(-159,-104),(-159,-92)],10,False)]
def flat():                                                      # 겹친 면을 앞뒤 순서대로 잘라 서로 겹치지 않게 만든다
    layout(); done=None; O=[]
    B=unary_union([SOLID,LOWP])
    from shapely.prepared import prep
    acc=B
    for c,g,t in reversed(L):
        g=g.buffer(0); r=g.difference(acc); 
        if r.is_empty: continue
        O.append((c,r,t)); acc=acc.union(g)
    m={}
    for c,g,t in O: m.setdefault((c,t),[]).append(g)
    R=[]
    for (c,t),gs in m.items():
        u=unary_union(gs)
        for p in (u.geoms if hasattr(u,'geoms') else [u]):
            if p.geom_type=='Polygon' and p.area>.25: R.append((c,p,t))
    return R
COL={0:(120,190,70),1:(130,95,65),2:(180,184,188),3:(228,214,182),4:(150,165,165),5:(222,222,218),6:(90,92,95),7:(205,202,194),8:(200,150,105),9:(240,170,120),10:(236,217,182),11:(120,190,215),12:(80,120,55),13:(90,190,70),14:(40,42,46),15:(88,140,55)}
if __name__=='__main__':
    import cv2,time; t0=time.time(); R=flat(); print(len(R),'면',round(time.time()-t0,1),'초'); S=2; im=np.full((1000*S,860*S,3),(200,205,190),'u1'); q=lambda p:np.int32(np.stack([(np.array(p)[:,0]+420)*S,(560-np.array(p)[:,1])*S],1))
    for c,p,t in R:
        k=COL[c] if not t else tuple(int(t[i:i+2],16) for i in(0,2,4)); cv2.fillPoly(im,[q(p.exterior.coords)]+[q(i.coords) for i in p.interiors],k[::-1],cv2.LINE_AA)
    for k,P in TP.items(): [cv2.fillPoly(im,[q(z.exterior.coords)],(245,245,245)) for z in(PIL[k]['c'].geoms if hasattr(PIL[k]['c'],'geoms') else [PIL[k]['c']])]; cv2.polylines(im,[q(P.exterior.coords)],True,(60,60,60),1); c=P.centroid; cv2.putText(im,k,(int((c.x+420)*S)-14,int((560-c.y)*S)+5),0,.42,(0,0,200),1,cv2.LINE_AA)
    for n,rs,h,*_ in LOW:
        for r in rs: cv2.rectangle(im,tuple(q([(r[0],r[3])])[0].tolist()),tuple(q([(r[2],r[1])])[0].tolist()),(150,170,215),-1)
    cv2.imwrite(H+'/work/plan.png',im); print(im.shape)

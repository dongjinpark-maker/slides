# 길가 시설 자리: 가로등, 벤치, 휴지통 (심기와 시설이 함께 쓴다)
from plan import *
BR=[(113,-63),(127,-63.4),(139,-59.5),(150,-52.5),(161,-47),(173,-44.4),(186,-43.4)]          # 명일로 위 보행 육교(4단지에는 거의 같은 높이로 닿는다)
LEG=[((83,-68.8),(112.5,-68.8)),((112.5,-65.9),(84.5,-65.9)),((84.5,-63),(113,-63))]; LAND=[(112.5,-70.1,116,-64.6),(81,-67.2,84.5,-61.7)]; BW=4.2      # 2단지 쪽 되돌이 경사로와 참
BZ=box(80.4,-70.8,116.6,-61.).union(FZ).union(box(-172,59.6,-131.6,64.4))
WALLZ=unary_union([box(x-.05,a,x+2.05,b) for x,a,b in wallruns()]+[box(x0,a,x1,b) for x0,a,b,x1 in CHEEK]+[box(x,a,x+RUN,b) for x,a,b in STR]+[box(RMP[0],RMP[1],RMP[3],RMP[2])])
def wtop(f,x0,y): return f(x0+2.3,y)+.42                           # 옹벽 윗면 높이
def furn():
    O=[]; 
    for i,(p,w,c) in enumerate(PATHS+[([(-300,-270),(-158,-140)],9.1,GRAY)]):
        l=LineString(spl(p)) if len(p)>2 else LineString(p); n=0
        for s in np.arange(9,l.length-4,12.5):
            sg=1 if n%2 else -1; a=l.interpolate(s); b=l.interpolate(s+.2); d=np.array([b.x-a.x,b.y-a.y]); d/=np.linalg.norm(d); nn=np.array([-d[1],d[0]])*sg; k='lamp' if n%2==0 else 'bench'; o=w/2+(.5 if k=='lamp' else .75); x,y=a.x+nn[0]*o,a.y+nn[1]*o; WALLZ.buffer(.5).contains(Point(x,y)) or BZ.contains(Point(x,y)) or O.append((k,round(x,2),round(y,2),round(math.degrees(math.atan2(nn[1],nn[0]))+90,1))); n+=1
    return O

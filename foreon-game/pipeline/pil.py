# 1층 필로티: 분양 공고 배치도에서 세대가 없는 자리(×)를 읽어, 동마다 뚫린 면(o1 1층, o2 1~2층)과 막힌 면(c)을 만든다. 호 번호는 북동쪽 끝이 01
from site_ import *
ALLO=[107,108,109,110,201,202,203,208,209,210,301,302,303,304,305,308,309,310,311,312,401,402,403,418,419,420,421,422]
UN={**{k:2 for k in(101,114,115,116,313,408,409,412,413,414,426,427,428,429)},**{k:3 for k in(423,425)},**{k:6 for k in(121,122,123,124,306,307)},**{k:10 for k in(102,103,104,318,319)}}      # 층마다 세대 수(나머지는 4)
OP={**{k:([1,2,3,8,9,10],[]) for k in(102,103,104,318,319)},105:([1,2,3,4],[]),106:([1,2,3,4],[]),**{k:([2],[]) for k in(101,114,115,408,409,412,413,414,426,427,428,429)},**{k:([1,4],[]) for k in(111,112,113,117,119,204,206,314,316,405,407,415,417,424,410,411,430)},116:([1],[]),**{k:([1,4],[4]) for k in(118,120,205,207,315,317,404,406,416)},**{k:([5],[]) for k in(121,122,123,124)},306:([2,3,6],[]),307:([2,3,6],[]),313:([2],[2]),423:([1,3],[3]),425:([1,3],[3])}
B2=dict([(301,'NW'),(303,'NW'),(302,'NE'),(304,'NE')])                    # 301~304동: 한 집은 2층까지 뚫림
def rects(g):                                                             # 직각 면 → 네모들
    O=[]
    for q in (g.geoms if hasattr(g,'geoms') else [g]):
        if q.is_empty or q.geom_type!='Polygon': continue
        xs=sorted({round(p[0],2) for r in [q.exterior,*q.interiors] for p in r.coords})
        for x0,x1 in zip(xs[:-1],xs[1:]):
            if x1-x0<.05: continue
            z=q.intersection(box(x0+.01,-9999,x1-.01,9999))
            for p in (z.geoms if hasattr(z,'geoms') else [z]):
                if p.area>.05: b=p.bounds; O.append((x0,b[1],x1,b[3]))
    return O
def cores(k,t):                                                           # 승강기홀: (네모, 출입구 x, y, 방향)
    P=np.array(t['poly']); x0,y0=P.min(0); x1,y1=P.max(0); cx,cy=(x0+x1)/2,(y0+y1)/2; w,h=x1-x0,y1-y0
    if t['kind']=='tower' and not t['form'].startswith('ㄱ'): return [(box(cx-5,cy-5,cx+5,cy+5).union(box(cx-3.6,cy,cx+3.6,y1)).union(box(x0,cy-3.6,cx,cy+3.6)),[(cx,y1,0),(x0,cy,90)])]
    if h>w*1.3 and len(P)<=6 and w<14: n=max(1,round(h/24)); return [(box(x0,y-3.5,x0+4.4,y+3.5),[(x0,y,90)]) for y in [y0+h*(i+.5)/n for i in range(n)]]
    R=[r for r in rects(Polygon(P)) if r[2]-r[0]>5]
    if len(P)>4: R=[r for r in R if not(r[3]>y1-.1 and r[2]>x1-.1 and r[2]-r[0]<16)] or R                                      # 북동쪽 날개는 뺀다
    if int(k)==313: return [(box(x0+16,y1-10.5,x0+26.6,y1),[(x0+21.3,y1,0)])]
    if max(r[2]-r[0] for r in R)<20: r=max(R,key=lambda r:r[3]); return [(box(r[0]+.6,r[3]-7.,r[2]-.6,r[3]),[((r[0]+r[2])/2,r[3],0)])]
    O=[]
    for r in R:
        if r[2]-r[0]<20: continue
        mw=r[2]-r[0]; n=max(1,round(mw/24)); d=min(5.6,(r[3]-r[1])*.52); O+=[(box(x-3.6,r[3]-d,x+3.6,r[3]),[(x,r[3],0)]) for x in [r[0]+mw*(i+.5)/n for i in range(n)]]
    return O
def units(k,t):
    P=np.array(t['poly']); x0,y0=P.min(0); x1,y1=P.max(0); cx,cy=(x0+x1)/2,(y0+y1)/2; w,h=x1-x0,y1-y0; n=UN.get(int(k),4); G=Polygon(P); f=t['form']
    if n==10: a=y0+h*.36; return {i:box(x0,a,x1,y1) for i in(1,2,3,8,9,10)}
    if '4세대' in f: return {1:box(cx,cy,x1,y1),2:box(cx,y0,x1,cy),3:box(x0,y0,cx,cy),4:box(x0,cy,cx,y1)}
    if len(P)<=4 or int(k) in(313,410,411): return {i+1:box(x1-w*(i+1)/n,y0,x1-w*i/n,y1) for i in range(n)} if w>h else {i+1:box(x0,y1-h*(i+1)/n,x1,y1-h*i/n) for i in range(n)}
    R=rects(G); m=max(R,key=lambda r:(r[2]-r[0])*(r[3]-r[1])); my=m[3]; lw=y1-my; Lt=lw+w; O={}          # ㄱ자: 날개 북쪽 끝에서 모퉁이를 돌아 서쪽 끝까지 같은 길이로
    for i in range(n):
        a,b=Lt*i/n,Lt*(i+1)/n; g=[]
        if a<lw: g.append(box(x0,y1-min(b,lw),x1,y1-a))
        if b>lw: g.append(box(x1-(b-lw),y0,x1-max(a-lw,0),my))
        O[i+1]=unary_union(g)
    return O
def clean(g,e=.7): return g.buffer(-e,join_style=2).buffer(e,join_style=2)
def make():
    T=towers(); O={}
    for k,t in T.items():
        i=int(k); G=Polygon(t['poly']); C=cores(k,t); cu=unary_union([c[0] for c in C])
        if i in(320,321): O[k]=dict(o1=Polygon(),o2=Polygon(),c=G,cores=C); continue
        if i in ALLO: o1=G; o2=Polygon()
        else: U=units(k,t); a,b=OP[i]; o1=unary_union([U[j] for j in a]).intersection(G); o2=unary_union([U[j] for j in b]).intersection(G) if b else Polygon()
        if i in B2: x0,y0,x1,y1=G.bounds; o2=box(x0,(y0+y1)/2,(x0+x1)/2,y1) if B2[i]=='NW' else box((x0+x1)/2,(y0+y1)/2,x1,y1)
        o1=clean(o1.difference(cu)); c=unary_union([clean(G.difference(o1),1.05),cu.intersection(G)]); o1=clean(G.difference(c),.3); o2=clean(o2.intersection(o1),1.) if not o2.is_empty else o2; O[k]=dict(o1=o1,o2=o2,c=clean(G.difference(o1),.02),cores=C)
    return O
if __name__=='__main__':
    T=towers(); O=make(); print({k:round(v['o1'].area/Polygon(T[k]['poly']).area,2) for k,v in O.items()})

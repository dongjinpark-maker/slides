# 단지 평면: 항공사진·OSM에서 읽은 동 위치, 길, 광장, 물, 놀이터, 낮은 건물. 좌표는 geo.py 의 미터 좌표
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from geo import *; import numpy as np
from shapely.geometry import Polygon, LineString, Point, box, MultiPolygon
from shapely.ops import unary_union
from shapely import affinity
# ---------- 동 ----------
D_=np.array([.46,-.888]); LEAN=.250; FH=2.9
ROOF={'111':(4.5,-8),'112':(4,-8.7),'113':(3.3,-9),'114':(3,-8),'115':(3,-8),'118':(15.5,-21),'207':(27.5,-10),'307':(13,-15),'313':(13.5,-11),'320':(11.5,-11),'321':(12,-12),'408':(0,-5),'409':(.5,-4.5),'411':(7,-15),'412':(6.5,-12.5),'414':(5.8,-15),'422':(17.5,-15),'421':(15.5,-16.5),'420':(14.5,-14.5),'419':(9,-21.5)}
FL=json.load(open(H+'/ref/floors.json')) if os.path.exists(H+'/ref/floors.json') else {}
ZN=json.load(open(H+"/ref/zone.json"))
def towers():
    R=json.load(open(H+'/work/roof.json')); T={}
    e=[x for x in osm('bld') if x['id']==1428384217][0]; P=np.array(geom(e))[:-1]; R['201']=dict(base=P.tolist(),dx=None)
    for k,v in sorted(R.items()):
        P=np.array(v['base']); 
        if k=='201': rf=np.array([-222.5,-58.5])-P.min(0)
        else: rf=np.array(ROOF.get(k,(v['dx'],v['dy'])))
        L=float(rf@D_); fl=FL.get(k) or int(round(L/LEAN/FH)); fl=max(5,min(35,fl)); h=fl*FH+1.6; b=P+rf-D_*h*LEAN
        a=.5*np.sum(b[:,0]*np.roll(b[:,1],-1)-np.roll(b[:,0],-1)*b[:,1]); b=b if a>0 else b[::-1]
        # 건물 축이 거의 좌표축과 나란하므로 직각으로 다듬는다
        q=b.copy(); n=len(q)
        for i in range(n):
            j=(i+1)%n; d=np.abs(q[j]-q[i]); ax=1 if d[0]>d[1] else 0; m=(q[i][ax]+q[j][ax])/2; q[i][ax]=q[j][ax]=m
        T[k]=dict(poly=q.round(2),fl=fl,L=L,zone=ZN[k][0],form=ZN[k][1],kind='tower' if (np.ptp(q[:,0])<34 and np.ptp(q[:,1])<34 and min(np.ptp(q[:,0]),np.ptp(q[:,1]))>19 and len(q)<=6) else 'slab')
    return T
if __name__=='__main__':
    T=towers(); print(len(T)); 
    for k,t in T.items(): p=t['poly']; print(k,t['kind'][0],t['fl'],p.min(0).round(),np.ptp(p,axis=0).round(1),len(p),end=' | ')

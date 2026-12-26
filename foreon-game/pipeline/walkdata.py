# test/walk.js 가 따라갈 길과 필로티 자리를 test/walk.json 에 적는다
import json; from plan import *; from shapely.geometry import LineString
R=[]; P=[]
for p,w,c in PATHS: l=LineString(spl(p)) if len(p)>2 else LineString(p); R.append([[round(a.x,1),round(a.y,1)] for a in (l.interpolate(v,normalized=True) for v in np.linspace(0,1,max(2,int(l.length/6))))])
for k,d in PIL.items():
    if not d['o1'].is_empty: a=d['o1'].representative_point(); P.append([k,round(a.x,1),round(a.y,1),[round(v,1) for v in TP[k].bounds]])
json.dump(dict(R=R,P=P),open(H+'/test/walk.json','w'))

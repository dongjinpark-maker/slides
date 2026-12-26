# 좌표 공통: 건물 줄에 맞춰 돌린 미터 좌표. x=건물 긴 방향(동쪽에 가까움), y=그 직각(북쪽에 가까움). 원점은 206·207·209동 사이
import math, json, os
H=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/..')
LA0,LO0=37.52358,127.13898; MX=111320*math.cos(math.radians(LA0)); MY=110990; A=math.radians(-15.83); CA,SA=math.cos(A),math.sin(A)
def xy(la,lo): e=(lo-LO0)*MX; n=(la-LA0)*MY; return e*CA+n*SA, -e*SA+n*CA
def ll(x,y): e=x*CA-y*SA; n=x*SA+y*CA; return LA0+n/MY, LO0+e/MX
def osm(f): return json.load(open(f'{H}/ref/osm/{f}.json'))['elements']
def geom(e): return [xy(p['lat'],p['lon']) for p in e.get('geometry',[]) if p]
def merc(la,lo,z): n=2**z*256; return (lo+180)/360*n,(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n

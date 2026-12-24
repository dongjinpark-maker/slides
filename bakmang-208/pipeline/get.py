# Poly Haven(CC0) 자료 내려받기 → $GAMEKIT/src/ph2
import urllib.request,json,concurrent.futures as cf,os
K=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit'))+'/src/ph2/'
def get(u):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'asset-fetch'}),timeout=90).read()
        except Exception as e: err=e
    raise err
def save(p,u):
    p=K+p
    if os.path.exists(p) and os.path.getsize(p): return 0
    os.makedirs(os.path.dirname(p),exist_ok=True); b=get(u); open(p,'wb').write(b); return len(b)
T2='withered_grass brown_mud_dry dry_mud_field_001 muddy_tracks'.split(); T1='excavated_soil_wall medieval_blocks_03 grey_roof_tiles medieval_wood rough_wood dark_wooden_planks hessian_230 wood_trunk_wall raked_dirt'.split(); M='boulder_01 namaqualand_boulder_02 rock_07 stone_fire_pit wooden_barrels_01'.split()
def meta(a):
    d=json.loads(get('https://api.polyhaven.com/files/'+a)); r=[]
    if a=='the_sky_is_on_fire': return [('sky.hdr',d['hdri']['4k']['hdr']['url'])]
    if a in M:
        g=d['gltf']['1k']['gltf']; r.append((f'mod/{a}/{a}.gltf',g['url'])); return r+[(f'mod/{a}/{p}',i['url']) for p,i in g['include'].items()]
    q='2k' if a in T2 else '1k'
    for k,n in [('Diffuse','diff'),('nor_gl','nor'),('Rough','rough'),('AO','ao'),('Displacement','disp')]:
        if k in d and q in d[k]: r.append((f'tex/{a}/{n}.jpg',d[k][q]['jpg']['url']))
    return r
with cf.ThreadPoolExecutor(8) as e:
    J=[]
    for r in e.map(meta,T2+T1+M+['the_sky_is_on_fire']): J+=r
    n=sum(e.map(lambda j:save(*j),J))
print(len(J),'개',n>>20,'MB')

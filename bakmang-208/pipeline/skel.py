# 공통 골격: Rocketbox(Bip01) 뼈 가운데 쓰는 것과 우리 게임의 부모 관계
import numpy as np, math
B='Bip01 '
BONES=['Pelvis','Spine','Spine1','Spine2','Neck','Head','REye','LEye']
PAR={'Pelvis':None,'Spine':'Pelvis','Spine1':'Spine','Spine2':'Spine1','Neck':'Spine2','Head':'Neck','REye':'Head','LEye':'Head'}
for s in 'LR':
    for n,p in(('Clavicle','Spine2'),('UpperArm',s+' Clavicle'),('Forearm',s+' UpperArm'),('Hand',s+' Forearm')): BONES.append(s+' '+n); PAR[s+' '+n]=p
    for f in range(5):
        for j,k in enumerate(('','1','2')): n=f'{s} Finger{f}{k}'; BONES.append(n); PAR[n]=s+' Hand' if j==0 else f'{s} Finger{f}'+('' if j==1 else '1')
for s in 'LR':
    for n,p in(('Thigh','Pelvis'),('Calf',s+' Thigh'),('Foot',s+' Calf'),('Toe0',s+' Foot')): BONES.append(s+' '+n); PAR[s+' '+n]=p
BI={n:i for i,n in enumerate(BONES)}; PI=[-1 if PAR[n] is None else BI[PAR[n]] for n in BONES]
# 버리는 뼈의 무게를 옮길 곳
def owner(n):
    n=n.replace(B,'')
    if n in BI: return BI[n]
    if 'Brow' in n or 'Eye' in n or 'Jaw' in n or 'Lip' in n or 'Cheek' in n or 'Tongue' in n or 'Mouth' in n or 'Nose' in n or 'lip' in n or 'Caninus' in n or 'Masseter' in n or n.startswith('Head'): return BI['Head']
    if 'Toe' in n: return BI[n[0]+' Toe0']
    if 'Finger' in n: return BI.get(n[:9],BI[n[0]+' Hand'])
    return BI['Pelvis'] if n in('Bip01','') else BI['Spine2']
G=np.array([[1,0,0],[0,0,1],[0,-1,0]],float)               # Blender(z 위, -y 앞) → 게임(y 위, +z 앞)
def quat(R):                                              # (…,3,3) → x,y,z,w
    R=np.asarray(R); q=np.empty(R.shape[:-2]+(4,)); f=R.reshape(-1,3,3); o=q.reshape(-1,4)
    for i,m in enumerate(f):
        t=m[0,0]+m[1,1]+m[2,2]
        if t>0: s=math.sqrt(t+1)*2; o[i]=((m[2,1]-m[1,2])/s,(m[0,2]-m[2,0])/s,(m[1,0]-m[0,1])/s,.25*s)
        elif m[0,0]>m[1,1] and m[0,0]>m[2,2]: s=math.sqrt(1+m[0,0]-m[1,1]-m[2,2])*2; o[i]=(.25*s,(m[0,1]+m[1,0])/s,(m[0,2]+m[2,0])/s,(m[2,1]-m[1,2])/s)
        elif m[1,1]>m[2,2]: s=math.sqrt(1+m[1,1]-m[0,0]-m[2,2])*2; o[i]=((m[0,1]+m[1,0])/s,.25*s,(m[1,2]+m[2,1])/s,(m[0,2]-m[2,0])/s)
        else: s=math.sqrt(1+m[2,2]-m[0,0]-m[1,1])*2; o[i]=((m[0,2]+m[2,0])/s,(m[1,2]+m[2,1])/s,.25*s,(m[1,0]-m[0,1])/s)
    return q
def orth(M): u,_,v=np.linalg.svd(np.asarray(M)[...,:3,:3]); return u@v
def rest_of(arm):                                         # 뼈대 물체 → 쓰는 뼈의 쉬는 자세(게임 좌표) 회전, 위치
    mw=np.array(arm.matrix_world); R=np.zeros((len(BONES),3,3)); P=np.zeros((len(BONES),3))
    for i,n in enumerate(BONES): M=mw@np.array(arm.data.bones[B+n].matrix_local); R[i]=G@orth(M); P[i]=G@M[:3,3]
    return R,P

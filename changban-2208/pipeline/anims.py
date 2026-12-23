# 동작 모음 → 공통 골격의 뼈 회전. 결과: assets/anim.bin, assets/anim.json
import bpy, os, sys, glob, json, gzip, math, numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from skel import *
H=os.path.abspath(os.path.dirname(__file__)+'/..'); K=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit')); RB=K+'/src/rocketbox/Assets/'
def clear(): bpy.ops.wm.read_factory_settings(use_empty=True); bpy.context.scene.render.fps=30
def arm(): return [o for o in bpy.data.objects if o.type=='ARMATURE'][0]
clear(); bpy.ops.import_scene.fbx(filepath=glob.glob(RB+'Avatars/*/Police_Male_02/Export/*_facial.fbx')[0]); TR,TP=rest_of(arm())
MAP={'Pelvis':'pelvis','Spine':'spine_01','Spine1':'spine_02','Spine2':'spine_03','Neck':'neck_01','Head':'Head'}
for s,l in(('L','l'),('R','r')):
    MAP.update({s+' Clavicle':'clavicle_'+l,s+' UpperArm':'upperarm_'+l,s+' Forearm':'lowerarm_'+l,s+' Hand':'hand_'+l,s+' Thigh':'thigh_'+l,s+' Calf':'calf_'+l,s+' Foot':'foot_'+l,s+' Toe0':'ball_'+l})
    for f,n in enumerate(('thumb','index','middle','ring','pinky')):
        for j,k in enumerate(('','1','2')): MAP[f'{s} Finger{f}{k}']=f'{n}_0{j+1}_{l}'
UP=np.array([0,1.,0]); FW=np.array([0,0,1.]); un=lambda v:v/np.linalg.norm(v)
def frame(d,h): x=un(d); y=un(h-x*(h@x)); return np.stack([x,y,np.cross(x,y)],1)
def frames(pos,src):                                      # 해부학 기준 틀
    F={}; p=lambda n:pos[n]
    for n in BONES:
        if n in('REye','LEye'): continue
        s=n[0]; k=n[2:]
        if n in('Pelvis','L Clavicle','R Clavicle'): F[n]=np.eye(3); continue
        if n=='Head': F[n]=frame(UP,FW); continue
        if n in('Spine','Spine1','Spine2','Neck'): F[n]=np.eye(3) if n!='Neck' else np.eye(3); continue
        idx=p(s+' Finger1')-p(s+' Finger4')
        if k=='UpperArm': u=p(s+' Forearm')-p(n); f=p(s+' Hand')-p(s+' Forearm'); F[n]=frame(u,FW if src else f-un(u)*(f@un(u)))
        elif k=='Forearm': F[n]=frame(p(s+' Hand')-p(n),idx)
        elif k=='Hand': F[n]=frame(p(s+' Finger2')-p(n),idx)
        elif k.startswith('Finger'):
            ch=n+'1' if len(k)==7 else n[:-1]+'2' if k.endswith('1') else None; b=n if ch else n[:-1]+'1'; e=ch or n; F[n]=frame(p(e)-p(b),idx)
        elif k=='Thigh': F[n]=frame(p(s+' Calf')-p(n),FW)
        elif k=='Calf': F[n]=frame(p(s+' Foot')-p(n),FW)
        elif k=='Foot': F[n]=frame(p(s+' Toe0')-p(n),UP)
        else: F[n]=frame(FW,UP)
    return F
TF=frames({n:TP[i] for i,n in enumerate(BONES)},False)
CL=[]; BUF=[]; off=0
def local(W): L=W.copy(); [L.__setitem__((slice(None),i),np.swapaxes(W[:,PI[i]],-1,-2)@W[:,i]) for i in range(len(BONES)) if PI[i]>=0]; return L
def put(name,W,P,fps,loop,step=1):
    global off
    h=.9195 if name.startswith('f_') else TP[0][1]
    W=W[::step]; P=P[::step]; fps=fps/step; n=len(W)
    q=quat(local(W)); 
    for t in range(1,n): s=np.sum(q[t]*q[t-1],-1)<0; q[t][s]*=-1
    if loop:                                              # 끝을 처음과 잇는다
        m=min(int(fps*.4),n//4)
        for i in range(m): a=(i+1)/(m+1)*.5+.0; j=n-m+i; w=(i+1)/(m+1); tq=q[0]*np.where(np.sum(q[0]*q[j],-1,keepdims=True)<0,-1,1); q[j]=q[j]*(1-w)+tq*w; q[j]/=np.linalg.norm(q[j],axis=-1,keepdims=True); P[j]=P[j]*(1-w)+P[0]*w
    d=np.concatenate([np.round(np.clip(P*4096,-32767,32767)).astype('<i2').reshape(n,-1),np.zeros((n,1),'<i2'),np.round(q*32767).astype('<i2').reshape(n,-1)],1); BUF.append(d.tobytes()); CL.append(dict(n=name,o=off,f=n,r=round(fps,3),l=int(loop),h=round(float(h),4))); off+=d.size
def sample(a,n0,n1):
    s=bpy.context.scene; r=[]; 
    for f in range(n0,n1+1): s.frame_set(f); mw=np.array(a.matrix_world); r.append({b.name:mw@np.array(b.matrix) for b in a.pose.bones})
    return r
def ual(file,L):
    clear(); bpy.ops.import_scene.gltf(filepath=K+'/src/anims/'+file); a=arm(); mw=np.array(a.matrix_world)
    SR={};SP={}
    for t,s in MAP.items(): M=mw@np.array(a.data.bones[s].matrix_local); SR[t]=G@orth(M); SP[t]=G@M[:3,3]
    SF=frames(SP,True); C=[SR[n].T@SF[n]@TF[n].T@TR[BI[n]] if n in SR else None for n in BONES]; k=(TP[BI['L Thigh']][1]-TP[BI['L Foot']][1])/(SP['L Thigh'][1]-SP['L Foot'][1])
    for t in a.animation_data.nla_tracks: t.mute=True
    for act,name,loop,step in L:
        A=bpy.data.actions[act]; a.animation_data.action=A
        if hasattr(a.animation_data,'action_slot') and a.animation_data.action_slot is None and A.slots: a.animation_data.action_slot=A.slots[0]
        S=sample(a,int(A.frame_range[0]),int(round(A.frame_range[1]))); n=len(S); W=np.zeros((n,len(BONES),3,3)); P=np.zeros((n,3))
        for t,f in enumerate(S):
            for i,b in enumerate(BONES):
                if C[i] is None: W[t,i]=W[t,BI['Head']]@TR[BI['Head']].T@TR[i]
                else: W[t,i]=G@orth(f[MAP[b]])@C[i]
            P[t]=TP[0]+(G@f['pelvis'][:3,3]-SP['Pelvis'])*k
        put(name,W,P,30,loop,step); print('동작',name,n)
def rbx(L):
    for f,name,mx,step in L:
        clear(); fs=glob.glob(RB+'Animations/**/'+f+'.max.fbx',recursive=True)
        if not fs: print('없음',f); continue
        bpy.ops.import_scene.fbx(filepath=fs[0]); a=arm(); A=a.animation_data.action; n0,n1=int(A.frame_range[0]),int(round(A.frame_range[1])); n1=min(n1,n0+mx); S=sample(a,n0,n1); n=len(S); W=np.zeros((n,len(BONES),3,3)); P=np.zeros((n,3))
        for t,q in enumerate(S):
            for i,b in enumerate(BONES): W[t,i]=G@orth(q[B+b]) if B+b in q else W[t,BI['Head']]@TR[BI['Head']].T@TR[i]
            P[t]=G@q['Bip01 Pelvis'][:3,3]
        P[:,0]-=P[:,0].mean(); P[:,2]-=P[:,2].mean(); put(name,W,P,30,1,step); print('동작',name,n,'골반 높이',round(P[:,1].mean(),3))
part=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv and len(sys.argv)>sys.argv.index('--')+1 else 'all'
if part in('all','ual'):
    ual('UAL1.glb',[(a,b,l,s) for a,b,l,s in [('Crouch_Fwd_Loop','crouch_walk',1,1),('Crouch_Idle_Loop','crouch_idle',1,2),('Death01','death',0,1),('Fixing_Kneeling','fix',1,2),('Hit_Chest','hit_a',0,1),('Hit_Head','hit_b',0,1),('Interact','interact',0,1),('Jog_Fwd_Loop','jog',1,1),('Jump_Land','land',0,1),('Pistol_Aim_Neutral','aim',0,1),('Pistol_Idle_Loop','aim_idle',1,2),('Pistol_Shoot','shoot',0,1),('Pistol_Reload','reload',0,1),('Punch_Jab','jab',0,1),('Punch_Cross','cross',0,1),('Roll','roll',0,1),('Sprint_Loop','sprint',1,1),('Sword_Attack','atk_s',0,1),('Sword_Idle','guard',1,2),('Walk_Loop','walk_c',1,1),('Spell_Simple_Shoot','point',0,1),('Push_Loop','push',1,2),('Sitting_Idle_Loop','sit_c',1,2),('Driving_Loop','drive',1,2)]])
    ual('UAL2.glb',[('Hit_Knockback','knock',0,1),('Idle_FoldArms_Loop','fold',1,2),('Idle_Shield_Loop','shield',1,2),('Idle_Shield_Break','shield_break',0,1),('LayToIdle','getup',0,1),('Melee_Hook','hook',0,1),('Shield_Dash','shield_dash',0,1),('Shield_OneShot','shield_bash',0,1),('Sword_Block','block',0,1),('Sword_Dash','atk_dash',0,1),('Sword_Heavy_Combo','atk_h',0,1),('Sword_Regular_A','atk_a',0,1),('Sword_Regular_A_Rec','atk_a_r',0,1),('Sword_Regular_B','atk_b',0,1),('Sword_Regular_B_Rec','atk_b_r',0,1),('Sword_Regular_C','atk_c',0,1),('OverhandThrow','throw',0,1),('Walk_Carry_Loop','carry',1,1),('Idle_TalkingPhone_Loop','phone_c',1,2),('Idle_Rail_Loop','rail',1,2),('Chest_Open','kneel_open',0,1)])
if part in('all','rb'):
    rbx([('m_idle_neutral_01','idle',240,2),('m_idle_breathe_01','breathe',180,2),('m_idle_look_around_01','look',240,2),('m_idle_nervous_01','nervous',210,2),('m_idle_waiting_01','wait',240,2),('m_idle_angry_01','angry',210,2),('m_walk_neutral','walk',90,1),('m_walk_slow_01','walk_slow',90,1),('m_run_neutral','run',60,1),('m_run_fast_01','run_fast',60,1),('m_run_injured','run_hurt',60,1),('m_gestic_talk_neutral_01','talk_a',240,2),('m_gestic_talk_neutral_02','talk_b',240,2),('m_gestic_talk_nervous_01','talk_n',240,2),('m_gestic_talk_angry_01','talk_x',240,2),('m_gestic_talk_self_assured_01','talk_s',240,2),('m_gestic_talk_excited_01','talk_e',240,2),('m_gestic_talk_sad_01','talk_sad',240,2),('m_gestic_listen_neutral_01','listen',210,2),('m_gestic_thoughtful_01','think',210,2),('m_sit_chair_idle_neutral_01','sit',210,2),('m_crouch_idle','squat',150,2),('m_work_table','work',240,2),('m_drink_idle','drink',180,2),('m_cell_phone_textmessage','text',210,2),('m_cell_phone_talk_01','phone',210,2),('m_umbrella_idle_01','umb',180,2),('m_wave_01','wave',120,2),('m_cheer_01','cheer',150,2),('f_idle_neutral_01','f_idle',240,2),('f_idle_nervous_01','f_nervous',210,2),('f_idle_look_around_01','f_look',210,2),('f_walk_neutral','f_walk',90,1),('f_run_neutral','f_run',60,1),('f_gestic_talk_neutral_01','f_talk',240,2),('f_gestic_talk_sad_01','f_sad',240,2),('f_gestic_talk_nervous_01','f_talk_n',240,2),('f_gestic_listen_neutral_01','f_listen',210,2),('f_sit_chair_idle_neutral_01','f_sit',210,2),('f_crouch_idle','f_squat',150,2),('f_cell_phone_textmessage','f_text',180,2),('f_umbrella_idle_01','f_umb',180,2)])
W=H+'/work'; raw=b''.join(BUF); open(f'{W}/anim_{part}.raw','wb').write(raw); json.dump(dict(clips=CL,bones=BONES,par=PI,rest=dict(p=TP.round(5).tolist(),q=quat(TR).round(6).tolist())),open(f'{W}/anim_{part}.json','w')); print('합계',len(CL),len(raw)//1024,'KB')

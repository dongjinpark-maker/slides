# Blender 안에서: 인물 모델과 동작을 숫자로 꺼낸다 → work/ch/*.npz  (인자: 인물 이름들 또는 anim:m / anim:f)
import bpy, sys, os, glob, numpy as np
sys.path.insert(0,os.path.expanduser('~/claude_work/bakmang-208/pipeline')); from skel import BONES,BI,PI,owner,G,orth,quat,rest_of,B
RB=os.path.expanduser('~/claude_work/tools/gamekit/src/rocketbox/Assets/'); O=os.path.expanduser('~/claude_work/foreon-game/work/ch/')
def av(src):
    bpy.ops.wm.read_factory_settings(use_empty=True); f=[p for p in glob.glob(RB+'Avatars/*/'+src+'/Export/*.fbx') if 'facial' not in p][0]; bpy.ops.import_scene.fbx(filepath=f); a=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; ms=sorted([o for o in bpy.data.objects if o.type=='MESH'],key=lambda o:-len(o.data.vertices)); print(src,[(o.name,len(o.data.vertices),len(o.data.polygons)) for o in ms]); R,P=rest_of(a)
    for lod,ra in((0,.8),(1,.22)):
        o=ms[0]
        for m in list(o.modifiers): o.modifiers.remove(m)
        m=o.modifiers.new('d','DECIMATE'); m.ratio=ra; m.use_collapse_triangulate=True; dg=bpy.context.evaluated_depsgraph_get(); dg.update(); oe=o.evaluated_get(dg); me=oe.to_mesh(preserve_all_data_layers=True,depsgraph=dg); mw=np.array(o.matrix_world); n=len(me.vertices); co=np.empty(n*3,'f4'); me.vertices.foreach_get('co',co); X=(G@(mw[:3,:3]@co.reshape(-1,3).T+mw[:3,3:4])).T; own=[owner(g.name) for g in o.vertex_groups]; bi=np.zeros((n,4),int); bw=np.zeros((n,4))
        for v in me.vertices:
            d={}
            for g in v.groups: d[own[g.group]]=d.get(own[g.group],0)+g.weight
            L=sorted(d.items(),key=lambda e:-e[1])[:4]; z=sum(e[1] for e in L) or 1
            for i,(b,w) in enumerate(L): bi[v.index,i]=b; bw[v.index,i]=w/z
        me.calc_loop_triangles(); T=np.empty(len(me.loop_triangles)*3,'i4'); me.loop_triangles.foreach_get('loops',T); T=T.reshape(-1,3); tm=np.empty(len(T),'i4'); me.loop_triangles.foreach_get('material_index',tm); lv=np.empty(len(me.loops),'i4'); me.loops.foreach_get('vertex_index',lv); uv=np.empty(len(me.loops)*2,'f4'); me.uv_layers[0].data.foreach_get('uv',uv); cn=np.empty(len(me.loops)*3,'f4'); me.corner_normals.foreach_get('vector',cn); N=(G@(mw[:3,:3]/np.linalg.norm(mw[:3,0]))@cn.reshape(-1,3).T).T
        np.savez(f'{O}{src}_{lod}.npz',X=X,bi=bi,bw=bw,T=T,tm=tm,lv=lv,uv=uv.reshape(-1,2),N=N,mats=np.array([m.name for m in o.data.materials]),R=R,P=P); print(src,lod,n,len(T),[m.name for m in o.data.materials])
C=dict(m=dict(walk='m_walk_neutral',stroll='m_walk_stroll_01',run='m_run_neutral',sprint='m_run_fast_01',idle='m_idle_neutral_01',look='m_idle_look_around_01',sit='m_sit_chair_idle_neutral_01',sitr='m_sit_chair_idle_relaxed_01',text='m_cell_phone_textmessage',phone='m_cell_phone_talk_01',talk='m_gestic_talk_neutral_01',talk2='m_gestic_talk_relaxed_01',breathe='m_idle_breathe_01',drink='m_drink_idle'),f=dict(walk='f_walk_neutral',run='f_run_neutral',sprint='f_run_fast_01',idle='f_idle_neutral_01',look='f_idle_look_around_01',sit='f_sit_chair_idle_neutral_01',text='f_cell_phone_textmessage',talk='f_gestic_talk_neutral_01',talk2='f_gestic_talk_neutral_02',breathe='f_idle_breathe_01'))
def anim(g):
    out={}
    for k,f in C[g].items():
        bpy.ops.wm.read_factory_settings(use_empty=True); p=glob.glob(RB+'Animations/*/'+f+'.max.fbx')[0]; bpy.ops.import_scene.fbx(filepath=p); a=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; sc=bpy.context.scene; fr=a.animation_data.action.frame_range; fps=sc.render.fps; mv=k in('walk','stroll','run','sprint'); st=1 if mv else 2; n0,n1=int(fr[0]),int(fr[1]); n1=n1 if mv else min(n1,n0+int(9.5*fps)); Q=[];RT=[]
        for i in range(n0,n1+1,st):
            sc.frame_set(i); mw=np.array(a.matrix_world); R=np.zeros((len(BONES),3,3)); p0=None
            for j,b in enumerate(BONES):
                pb=a.pose.bones.get(B+b)
                if pb is None: R[j]=np.eye(3); continue
                M=mw@np.array(pb.matrix); R[j]=G@orth(M); p0=G@M[:3,3] if j==0 else p0
            Q.append(R); RT.append(p0)
        out[k+'_R']=np.array(Q); out[k+'_p']=np.array(RT); out[k+'_f']=np.array([fps/st]); print(g,k,len(Q),fps,np.round(RT[0],2),np.round(RT[-1],2),flush=True)
    np.savez(f'{O}anim_{g}.npz',**out)
for x in sys.argv[sys.argv.index('--')+1:]: anim(x[5:]) if x.startswith('anim:') else av(x)

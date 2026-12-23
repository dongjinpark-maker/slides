# Poly Haven 소품 → 가벼운 단일 메시. 결과: work/props.blend, work/props.npz, work/props.json(재질 → 텍스처 층)
import bpy, os, json, math, numpy as np, mathutils, sys
K=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit')); R=K+'/src/ph/mod/'; W=os.path.abspath(os.path.dirname(__file__)+'/../work')
# 이름: (목표 삼각형, 고를 메시 이름 조각 또는 None, 원점 처리)
P={'exterior_aircon_unit':(900,0,'back'),'rollershutter_door':(700,0,'back'),'utility_box_01':(700,None,'floor'),'utility_box_02':(800,None,'floor'),'security_camera_01':(900,None,'keep'),'industrial_wall_lamp':(500,None,'keep'),'caged_hanging_light':(900,None,'top'),
'concrete_road_barrier':(500,None,'floor'),'concrete_road_barrier_02':(500,None,'floor'),'trashbag':(700,None,'floor'),'cardboard_box_01':(500,None,'floor'),'metal_trash_can':(900,None,'floor'),'plastic_crate_01':(1100,None,'floor'),'plastic_crate_02':(1200,None,'floor'),
'Barrel_01':(500,None,'floor'),'barrel_03':(500,None,'floor'),'industrial_pastic_container':(900,None,'floor'),'old_military_crate':(900,None,'floor'),'water_manhole_cover':(300,None,'floor'),'folding_wooden_stool':(700,None,'floor'),'plastic_monobloc_chair_01':(900,None,'floor'),
'chinese_chandelier':(1500,None,'top'),'chinese_screen_panels':(500,None,'floor'),'chinese_armchair':(1100,None,'floor'),'chinese_cabinet':(1200,None,'floor'),'chinese_commode':(1000,None,'floor'),'chinese_tea_table':(800,None,'floor'),'covered_car':(3000,None,'floor'),
'portable_generator':(1800,None,'floor'),'propane_tank':(600,None,'floor'),'hand_truck':(900,None,'floor'),'worn_metal_rack':(700,None,'floor'),'metal_tool_chest':(1200,None,'floor'),'television_02':(700,None,'floor'),'medical_box':(700,None,'floor'),
'korean_public_payphone_01':(1500,None,'floor'),'korean_fire_extinguisher_01':(700,None,'floor'),'pot_enamel_01':(700,None,'floor'),'brass_pot_01':(700,None,'floor'),'metal_stool_02':(700,None,'floor'),'metal_office_desk':(900,None,'floor'),'lion_head':(1600,None,'floor'),'potted_plant_01':(5000,None,'floor')}
if '--' in sys.argv and sys.argv[sys.argv.index('--')+1:]: P={k:v for k,v in P.items() if k in sys.argv}
bpy.ops.wm.read_factory_settings(use_empty=True)
layers=[]; info={}; out={}
def layer(m,name):                                     # 재질 → (색, 노멀, 거칠기) 파일
    img={}
    for n in m.node_tree.nodes:
        if n.type=='TEX_IMAGE' and n.image: 
            f=os.path.basename(n.image.filepath); k='diff' if '_diff' in f else 'nor' if '_nor' in f else 'arm' if '_arm' in f else 'rough' if '_rough' in f else 'metal' if '_metal' in f else 'emi' if '_emi' in f else f
            img[k]=R+name+'/textures/'+f
    key=json.dumps(img,sort_keys=True); b=[n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED']
    img['base']=[round(v,3) for v in b[0].inputs['Base Color'].default_value[:3]] if b else [.5]*3; img['mat']=m.name; img['alpha']=bool(b and b[0].inputs['Alpha'].is_linked)
    for i,l in enumerate(layers):
        if l['key']==key: return i
    layers.append(dict(key=key,**img)); return len(layers)-1
for name,(target,pick,org) in P.items():
    before=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=R+name+'/'+name+'.gltf'); new=[o for o in bpy.data.objects if o not in before]; ms=[o for o in new if o.type=='MESH']
    if name in('exterior_aircon_unit','rollershutter_door'): ms=sorted(ms,key=lambda o:o.name)[:1]
    for o in ms:                                        # 부모 변환 적용
        o.data=o.data.copy(); mw=o.matrix_world.copy(); o.parent=None; o.matrix_world=mw
    for o in new:
        if o not in ms: bpy.data.objects.remove(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in ms: o.select_set(True)
    bpy.context.view_layer.objects.active=ms[0]
    if len(ms)>1: bpy.ops.object.join()
    ob=bpy.context.view_layer.objects.active; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    n0=sum(len(p.vertices)-2 for p in ob.data.polygons)
    if n0>target:
        md=ob.modifiers.new('d','DECIMATE'); md.ratio=target/n0; md.use_collapse_triangulate=True; bpy.ops.object.modifier_apply(modifier='d')
    bb=np.array([v.co[:] for v in ob.data.vertices]); lo,hi=bb.min(0),bb.max(0); c=(lo+hi)/2
    off={'floor':(c[0],c[1],lo[2]),'back':(c[0],hi[1],lo[2]),'top':(c[0],c[1],hi[2]),'keep':(0,0,0)}[org]
    ob.data.transform(mathutils.Matrix.Translation((-off[0],-off[1],-off[2]))); ob.name='P_'+name; ob.data.name='P_'+name
    me=ob.data; me.calc_loop_triangles(); L=[layer(m,name) for m in me.materials]; uv=me.uv_layers[0].data
    lt=me.loop_triangles; idx=np.empty(len(lt)*3,'i4'); lt.foreach_get('loops',idx); vi=np.empty(len(lt)*3,'i4'); lt.foreach_get('vertices',vi); mi=np.empty(len(lt),'i4'); lt.foreach_get('material_index',mi)
    co=np.array([v.co[:] for v in me.vertices],'f4')[vi]; nr=np.array([x.vector[:] for x in me.corner_normals],'f4')[idx]; uvs=np.array([d.uv[:] for d in uv],'f4')[idx]; lay=np.repeat(np.array(L)[np.clip(mi,0,len(L)-1)],3)
    g=lambda a:np.stack([a[:,0],a[:,2],-a[:,1]],1)       # Blender(z 위) → 게임(y 위)
    p,nn=g(co),g(nr); rec=np.concatenate([p,nn,uvs,lay[:,None].astype('f4')],1); un,inv=np.unique(np.round(rec,4),axis=0,return_inverse=True)
    out[name+'/v']=un.astype('f4'); out[name+'/i']=inv.reshape(-1).astype('u4'); info[name]=dict(tris=len(lt),verts=len(un),lo=[round(float(v),3) for v in p.min(0)],hi=[round(float(v),3) for v in p.max(0)]); print('소품',name,n0,'→',len(lt),info[name]['lo'],info[name]['hi'],'층',L)
    ob.location=(0,0,0)
np.savez_compressed(W+'/props.npz',**out); json.dump(dict(layers=layers,props=info),open(W+'/props.json','w'),indent=0); bpy.ops.file.make_paths_absolute(); bpy.ops.wm.save_as_mainfile(filepath=W+'/props.blend',compress=True); print('층 수',len(layers))

# 도시를 Blender 장면으로. preview(카메라들) 또는 bake 에서 쓴다
import bpy, sys, os, math, json, numpy as np, mathutils, time
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H); W=os.path.abspath(H+'/../work'); K=os.environ.get('GAMEKIT',os.path.expanduser('~/claude_work/tools/gamekit'))
import city as CT; from geo import MATS
def g2b(a): a=np.asarray(a,'f4').reshape(-1,3); return np.stack([a[:,0],-a[:,2],a[:,1]],1)
def setup(samples=64,res=(960,540)):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='CUDA'; p.get_devices()
    for d in p.devices: d.use=d.type=='CUDA'
    s.cycles.device='GPU'; s.cycles.samples=samples; s.cycles.use_denoising=True; s.cycles.denoiser='OPENIMAGEDENOISE'; s.cycles.max_bounces=5; s.cycles.diffuse_bounces=3; s.cycles.glossy_bounces=2; s.cycles.transparent_max_bounces=4; s.cycles.use_light_tree=True; s.cycles.sample_clamp_indirect=6; s.cycles.caustics_reflective=False; s.cycles.caustics_refractive=False; s.cycles.use_adaptive_sampling=True
    s.render.resolution_x,s.render.resolution_y=res; s.view_settings.view_transform='AgX'; s.render.use_persistent_data=True
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; n=w.node_tree; bg=n.nodes['Background']; tc=n.nodes.new('ShaderNodeTexCoord'); sp=n.nodes.new('ShaderNodeSeparateXYZ'); r=n.nodes.new('ShaderNodeValToRGB'); n.links.new(tc.outputs['Generated'],sp.inputs[0]); n.links.new(sp.outputs['Z'],r.inputs[0]); n.links.new(r.outputs[0],bg.inputs[0]); r.color_ramp.elements[0].color=(.040,.026,.040,1); r.color_ramp.elements[1].color=(.012,.018,.032,1); r.color_ramp.elements[1].position=.6; bg.inputs[1].default_value=1.
    return s
def mesh(name,P,uvs=None,cols=None,mi=None,mats=()):       # P: (n,4,3) 사각형
    n=len(P); me=bpy.data.meshes.new(name); me.vertices.add(n*4); me.vertices.foreach_set('co',g2b(P).ravel()); me.loops.add(n*4); me.loops.foreach_set('vertex_index',np.arange(n*4,dtype='i4')); me.polygons.add(n); me.polygons.foreach_set('loop_start',np.arange(0,n*4,4,dtype='i4')); me.polygons.foreach_set('loop_total',np.full(n,4,'i4'))
    for k,u in (uvs or {}).items(): l=me.uv_layers.new(name=k); l.data.foreach_set('uv',np.asarray(u,'f4').ravel())
    for k,cc in (cols or {}).items(): a=me.color_attributes.new(k,'FLOAT_COLOR','CORNER'); a.data.foreach_set('color',np.repeat(np.concatenate([np.asarray(cc,'f4'),np.ones((n,1),'f4')],1),4,0).ravel())
    for m in mats: me.materials.append(m)
    if mi is not None: me.polygons.foreach_set('material_index',np.asarray(mi,'i4'))
    me.update(); me.validate(); o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); return o
def city_mats(wet=True):
    r=[]
    for name,tex,tile,paint in MATS:
        m=bpy.data.materials.new('C_'+name); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']; d=K+'/src/ph/tex/'+tex+'/'; L=n.links.new
        uv=n.nodes.new('ShaderNodeUVMap'); uv.uv_map='uv'; t=n.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(d+'diff.jpg',check_existing=True); L(uv.outputs[0],t.inputs[0]); a=n.nodes.new('ShaderNodeVertexColor'); a.layer_name='tint'; mx=n.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1.; src=t.outputs[0]
        if paint:
            bw=n.nodes.new('ShaderNodeRGBToBW'); L(src,bw.inputs[0]); mv=n.nodes.new('ShaderNodeMath'); mv.operation='DIVIDE'; L(bw.outputs[0],mv.inputs[0]); mv.inputs[1].default_value=PAINT[name]; src=mv.outputs[0]
        L(src,mx.inputs[6]); L(a.outputs[0],mx.inputs[7]); L(mx.outputs[2],b.inputs['Base Color'])
        q=n.nodes.new('ShaderNodeTexImage'); q.image=bpy.data.images.load(d+'rough.jpg',check_existing=True); q.image.colorspace_settings.name='Non-Color'; L(uv.outputs[0],q.inputs[0]); ml=n.nodes.new('ShaderNodeMath'); ml.operation='MULTIPLY'; ml.inputs[1].default_value=.45 if wet else 1; L(q.outputs[0],ml.inputs[0]); L(ml.outputs[0],b.inputs['Roughness'])
        nt=n.nodes.new('ShaderNodeTexImage'); nt.image=bpy.data.images.load(d+'nor.jpg',check_existing=True); nt.image.colorspace_settings.name='Non-Color'; L(uv.outputs[0],nt.inputs[0]); nm=n.nodes.new('ShaderNodeNormalMap'); nm.uv_map='uv'; L(nt.outputs[0],nm.inputs[1]); L(nm.outputs[0],b.inputs['Normal'])
        if name in('plate','tread','grate','corr','rust'): b.inputs['Metallic'].default_value=.6
        r.append(m)
    return r
def paint_means():
    o={}
    for name,tex,_,p in MATS:
        if p:
            im=bpy.data.images.load(K+'/src/ph/tex/'+tex+'/diff.jpg'); a=np.empty(im.size[0]*im.size[1]*4,'f4'); im.pixels.foreach_get(a); a=a.reshape(-1,4)[::17,:3]; a=np.where(a<.04045,a/12.92,((a+.055)/1.055)**2.4); o[name]=float((a@np.array([.2126,.7152,.0722])).mean()); bpy.data.images.remove(im)
    return o
def emis(name,attr='tint',scale=1.,tex=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']; n.nodes.remove(b); e=n.nodes.new('ShaderNodeEmission'); n.links.new(e.outputs[0],n.nodes['Material Output'].inputs[0]); a=n.nodes.new('ShaderNodeVertexColor'); a.layer_name=attr
    if tex: t=n.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(tex); u=n.nodes.new('ShaderNodeUVMap'); u.uv_map='uv'; n.links.new(u.outputs[0],t.inputs[0]); mx=n.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; n.links.new(t.outputs[0],mx.inputs[6]); n.links.new(a.outputs[0],mx.inputs[7]); n.links.new(mx.outputs[2],e.inputs[0])
    else: n.links.new(a.outputs[0],e.inputs[0])
    e.inputs[1].default_value=scale; return m
PAINT={}
def build(c,wet=True):
    global PAINT
    PAINT=paint_means(); mats=city_mats(wet); O={}
    for key,L in(('A',c.A),('B',c.B)):
        P=np.array([q[:4] for q in L],'f4'); uv=np.array([q[5] for q in L],'f4'); mi=np.array([q[6] for q in L]); ti=np.array([q[7] for q in L],'f4'); U={'uv':uv}
        if key=='A': U['lm']=np.array([c.lmuv(q[8]) for q in L],'f4')
        O[key]=mesh('city'+key,P,U,{'tint':ti},mi,mats)
    # 창: 어두운 유리 + 켜진 방
    P=np.array([q[:4] for q in c.W],'f4'); col=np.array([[v*q[7]*(.55 if q[6] in(1,3) else .8 if q[6]==2 else .35) for v in q[8]] for q in c.W],'f4'); O['W']=mesh('win',P,None,{'tint':col},None,[emis('E_win')])
    P=np.array([q[:4] for q in c.S],'f4'); fl=lambda u:[(u[0],1-u[3]),(u[2],1-u[3]),(u[2],1-u[1]),(u[0],1-u[1])]; O['S']=mesh('sign',P,{'uv':np.array([fl(q[5]) for q in c.S],'f4')},{'tint':np.array([[q[6]]*3 for q in c.S],'f4')},None,[emis('E_sign',tex=W+'/signs.png')])
    P=np.array([q[:4] for q in c.E],'f4'); O['E']=mesh('glow',P,None,{'tint':np.array([[v*q[5] for v in q[4]] for q in c.E],'f4')},None,[emis('E_glow')])
    with bpy.data.libraries.load(W+'/props.blend') as(s,d): d.objects=[n for n in s.objects if n.startswith('P_')]
    PR={o.name[2:]:o for o in d.objects}; col=bpy.data.collections.new('props'); bpy.context.scene.collection.children.link(col)
    for p in c.props:
        o=PR[p['n']].copy(); col.objects.link(o); x,y,z=p['p']; o.location=(x,-z,y); o.rotation_mode='XYZ'; o.rotation_euler=(0,0,p['r']); o.scale=(p['s'],)*3
    for l in c.lights:
        k=l['k'].upper(); d=bpy.data.lights.new('L',k); d.energy=l['w']; d.color=l['c']; x,y,z=l['p']; o=bpy.data.objects.new('L',d); bpy.context.scene.collection.objects.link(o); o.location=(x,-z,y)
        if k=='AREA': d.shape='RECTANGLE'; d.size=max(.05,l['z'][0]); d.size_y=max(.05,l['z'][1])
        else: d.shadow_soft_size=l['r']
        if k=='SPOT': d.spot_size=math.radians(l['a']*2); d.spot_blend=.6
        if k!='POINT': v=mathutils.Vector((l['d'][0],-l['d'][2],l['d'][1])); o.rotation_euler=v.to_track_quat('-Z','Y').to_euler()
    return O
def cam(p,t,fov=70):
    s=bpy.context.scene; o=bpy.data.objects.get('cam')
    if not o: o=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); s.collection.objects.link(o); s.camera=o
    o.data.angle=math.radians(fov); o.data.clip_end=1000; a=mathutils.Vector((p[0],-p[2],p[1])); b=mathutils.Vector((t[0],-t[2],t[1])); o.location=a; o.rotation_euler=(b-a).to_track_quat('-Z','Y').to_euler()
VIEWS={'plaza':((0,1.7,-62),(4,5,-30)),'market':((-16.5,1.7,-22),(-16.4,2.6,0)),'market2':((-17,1.7,12),(-15.5,2.4,-10)),'clinic':((-21,1.7,4),(-28,1.1,8.5)),'check':((-16.5,1.7,28),(-15.5,2.4,42)),'alley':((-14.2,1.7,47),(-14.2,1.8,62)),'yard':((-25,1.7,61),(-33,1.4,53)),'under':((-1,1.7,64),(14,3.4,60)),'gate':((10.6,1.7,72),(11,4,96)),'court':((11,1.7,87),(11,3.6,106)),'hall':((11,2.1,106),(11,1.9,114)),'main':((31,1.7,100),(31,6,40)),'main2':((31,1.7,-55),(31,7,0)),'bridge':((0,1.7,-64),(0,5,-120)),'top':((0,120,60),(0,0,10))}
if __name__=='__main__':
    a=sys.argv[sys.argv.index('--')+1:]; out=a[0]; vs=a[1].split(','); sp=int(a[2]) if len(a)>2 else 48; t=time.time(); s=setup(sp,(960,540)); c=CT.make(); c.pack(2048); build(c); print('장면',round(time.time()-t,1)); os.makedirs(out,exist_ok=True); s.view_settings.exposure=float(a[3]) if len(a)>3 else 1.; s.render.image_settings.file_format='JPEG'
    for v in vs: t=time.time(); cam(*VIEWS[v]); s.render.filepath=out+'/'+v+'.jpg'; bpy.ops.render.render(write_still=True); print('그림',v,round(time.time()-t,1))

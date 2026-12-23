# 라이트맵(색 + 방향 3축)과 조도 볼륨 굽기. 결과: work/bake/*.npy
import bpy, sys, os, math, time, json, numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import scene as SC, city as CT
W=SC.W+'/bake'; os.makedirs(W,exist_ok=True)
a=sys.argv[sys.argv.index('--')+1:]; WHAT=a[0].split(','); SP=int(a[1]) if len(a)>1 else 256; SZ=int(a[2]) if len(a)>2 else 2048
VOL=dict(o=[-38.,.35,-232.],s=[1.5,1.5,1.5],n=[52,8,238])
def denoise(arr):
    n=arr.shape[0]; s0=bpy.context.window.scene; s=bpy.data.scenes.new('dn'); s.render.engine='CYCLES'; s.cycles.samples=1; s.cycles.device='CPU'; s.render.resolution_x=s.render.resolution_y=n; s.render.resolution_percentage=100; s.use_nodes=True; t=s.node_tree; t.nodes.clear()
    im=bpy.data.images.new('dnin',n,n,float_buffer=True,alpha=False); im.colorspace_settings.name='Linear Rec.709'; b=np.ones((n,n,4),'f4'); b[...,:3]=arr; im.pixels.foreach_set(b.ravel()); im.update()
    i=t.nodes.new('CompositorNodeImage'); i.image=im; d=t.nodes.new('CompositorNodeDenoise'); d.use_hdr=True; o=t.nodes.new('CompositorNodeOutputFile'); o.base_path=W; o.format.file_format='OPEN_EXR'; o.format.color_depth='32'; o.file_slots[0].path='dn_'; c=t.nodes.new('CompositorNodeComposite'); t.links.new(i.outputs[0],d.inputs[0]); t.links.new(d.outputs[0],o.inputs[0]); t.links.new(d.outputs[0],c.inputs[0])
    cam=bpy.data.objects.new('dc',bpy.data.cameras.new('dc')); s.collection.objects.link(cam); s.camera=cam; bpy.ops.render.render(scene=s.name); f=W+'/dn_%04d.exr'%s.frame_current; r=bpy.data.images.load(f); r.colorspace_settings.name='Linear Rec.709'; q=np.empty(n*n*4,'f4'); r.pixels.foreach_get(q); q=q.reshape(n,n,4)[...,:3].copy(); bpy.data.images.remove(r); os.remove(f); bpy.data.scenes.remove(s); return q
def bake(ob,uv,size,sp,mats,margin=2):
    im=bpy.data.images.new('bk',size,size,float_buffer=True,alpha=False); im.colorspace_settings.name='Linear Rec.709'; nodes=[]
    for m in mats: t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=im; u=m.node_tree.nodes.new('ShaderNodeUVMap'); u.uv_map=uv; m.node_tree.links.new(u.outputs[0],t.inputs[0]); m.node_tree.nodes.active=t; nodes.append((m,t,u))
    s=bpy.context.scene; s.cycles.samples=sp; s.cycles.use_adaptive_sampling=False; s.render.bake.use_pass_direct=True; s.render.bake.use_pass_indirect=True; s.render.bake.use_pass_color=False; s.render.bake.margin=margin; s.render.bake.use_clear=True
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active=ob; ob.data.uv_layers.active=ob.data.uv_layers[uv]; t0=time.time(); bpy.ops.object.bake(type='DIFFUSE'); q=np.empty(size*size*4,'f4'); im.pixels.foreach_get(q); q=q.reshape(size,size,4)[...,:3].copy()
    for m,t,u in nodes: m.node_tree.nodes.remove(t); m.node_tree.nodes.remove(u)
    bpy.data.images.remove(im); print('굽기',ob.name,size,sp,'spp',round(time.time()-t0,1),'초 평균',q.mean()); return q
s=SC.setup(SP); c=CT.make(); c.pack(SZ); O=SC.build(c); O['S'].visible_diffuse=False
mats=[m for m in O['A'].data.materials]
def normals(v):                                           # 노멀맵 대신 고정된 접선 공간 방향
    for m in set(list(O['A'].data.materials)+list(O['B'].data.materials)):
        n=m.node_tree; b=n.nodes['Principled BSDF']
        for l in list(b.inputs['Normal'].links): n.links.remove(l)
    if v is not None:
        for m in mats: n=m.node_tree; nm=n.nodes.get('Normal Map'); [n.links.remove(l) for l in list(nm.inputs[1].links)]; nm.inputs[1].default_value=[x*.5+.5 for x in v]+[1]; n.links.new(nm.outputs[0],n.nodes['Principled BSDF'].inputs['Normal'])
normals(None)
if 'lm' in WHAT:
    q=bake(O['A'],'lm',SZ,SP,mats); np.save(W+'/lm_raw.npy',q.astype('f2')); np.save(W+'/lm.npy',denoise(q).astype('f4'))
if 'dir' in WHAT:
    r=[]
    for v in((-1/math.sqrt(6),-1/math.sqrt(2),1/math.sqrt(3)),(-1/math.sqrt(6),1/math.sqrt(2),1/math.sqrt(3)),(math.sqrt(2/3),0,1/math.sqrt(3))): normals(v); r.append(denoise(bake(O['A'],'lm',SZ,max(32,SP//4),mats))@np.array([.3,.55,.15],'f4'))
    np.save(W+'/lmdir.npy',np.stack(r,-1).astype('f4'))
if 'vol' in WHAT:
    normals(None); nx,ny,nz=VOL['n']; I=np.stack(np.meshgrid(np.arange(nx),np.arange(ny),np.arange(nz),indexing='ij'),-1).reshape(-1,3); P=np.array(VOL['o'])+I*np.array(VOL['s'])
    bad=np.zeros(len(P),bool)
    for b in c.col:
        if b[7]==0 and b[4]>.6: d=P-np.array(b[:3]); ca,sa=math.cos(b[6]),math.sin(b[6]); x=d[:,0]*ca-d[:,2]*sa; z=d[:,0]*sa+d[:,2]*ca; bad|=(abs(x)<b[3]-.02)&(abs(d[:,1])<b[4]-.02)&(abs(z)<b[5]-.02)
    ax=[((1,0,0),(0,1,0),(0,0,-1)),((-1,0,0),(0,1,0),(0,0,1)),((0,1,0),(1,0,0),(0,0,-1)),((0,-1,0),(1,0,0),(0,0,1)),((0,0,1),(1,0,0),(0,1,0)),((0,0,-1),(-1,0,0),(0,1,0))]; e=.012; Q=[]
    for n_,u,v in ax: n_,u,v=map(np.array,(n_,u,v)); ctr=P+n_*e*1.2; Q.append(np.stack([ctr-u*e-v*e,ctr+u*e-v*e,ctr+u*e+v*e,ctr-u*e+v*e],1))
    Q=np.stack(Q,1).reshape(-1,4,3); N=len(Q); S=int(math.ceil(math.sqrt(N)/64)*64); k=np.arange(N); x,y=k%S,k//S; uv=np.stack([np.stack([x+a,y+b],-1) for a,b in((0,0),(1,0),(1,1),(0,1))],1)/S
    m=bpy.data.materials.new('probe'); m.use_nodes=True; o=SC.mesh('probe',Q.astype('f4'),{'pv':uv},None,None,[m])
    for f in('visible_diffuse','visible_glossy','visible_shadow','visible_transmission','visible_volume_scatter'): setattr(o,f,False)
    r=bake(o,'pv',S,SP,[m],0).reshape(-1,3)[:N].reshape(nx,ny,nz,6,3); np.save(W+'/vol.npy',r.astype('f4')); np.save(W+'/volbad.npy',bad.reshape(nx,ny,nz)); print('볼륨',r.shape,'막힌 점',bad.mean())
json.dump(dict(vol=VOL,size=SZ),open(W+'/bake.json','w'))

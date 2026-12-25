# Third part of server.py: two light pictures per group (in the case, out in the light), the studio for reflections, the shapes.
GROUPS=(('c',['case','panel','cable']),('m',NAMES[3:18]),('n',NAMES[18:]))
SMALL={FIN:.32,BLADE:.55,PLASTIC:.6,PIPE:.6,DIE:2.2,LABEL:1.2,PLATTER:1.2}
for m in mats.values(): pass
for g,names in GROUPS:
    for n in names: l=O[n].data.uv_layers.new(name='light'); O[n].data.uv_layers.active=l
    [x.select_set(False) for x in bpy.context.selected_objects]; [O[n].select_set(True) for n in names]; bpy.context.view_layer.objects.active=O[names[0]]
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=0,area_weight=0); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
    for n in names:
        me=O[n].data; uv=me.uv_layers['light'].data; at=me.attributes['m'].data
        for p in me.polygons:
            k=SMALL.get(at[p.index].value,1)
            if n=='case' and (p.normal.x>.9 and p.center.x>9 or p.normal.z<-.9 and p.center.z<3): k*=.25        # far side and underside: never seen
            for li in p.loop_indices: uv[li].uv=uv[li].uv*k
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(margin=.0016,rotate=True); bpy.ops.object.mode_set(mode='OBJECT')
img=bpy.data.images.new('L',SIZE,SIZE,float_buffer=True); img.colorspace_settings.name='Non-Color'; fl=bpy.data.images.new('F',512,512,float_buffer=True); fl.colorspace_settings.name='Non-Color'
for m in mats.values():
    t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=img; m.node_tree.nodes.active=t; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Metallic'].default_value=0
    c=b.inputs['Base Color'].default_value; b.inputs['Base Color'].default_value=(*[min(max(q,.03),.62) for q in c[:3]],1); b.inputs['Emission Strength'].default_value=0
t=fm.node_tree.nodes.new('ShaderNodeTexImage'); t.image=fl; fm.node_tree.nodes.active=t; uvf=FLOOR.data.uv_layers.new(name='f'); 
for l in FLOOR.data.loops: v=FLOOR.data.vertices[l.vertex_index].co; uvf.data[l.index].uv=(v.x/180+.5,v.y/180+.5)
sc.cycles.samples=SPP; sc.cycles.use_denoising=False; sc.cycles.sample_clamp_indirect=3; bk=sc.render.bake; bk.use_pass_direct=bk.use_pass_indirect=True; bk.use_pass_color=False; bk.margin=5
def bake(names,clear):
    bk.use_clear=clear; [x.select_set(False) for x in bpy.context.selected_objects]; [o.select_set(True) for o in names]; bpy.context.view_layer.objects.active=names[0]; bpy.ops.object.bake(type='DIFFUSE')
def take(im,name): n=im.size[0]; px=np.empty(n*n*4,np.float32); im.pixels.foreach_get(px); np.save(f'{OUT}/{name}.npy',px.reshape(n,n,4)[::-1].astype(np.float16)); print('BAKED',name,flush=True)
P_=O['panel']; M=[O[n] for n in GROUPS[1][1]]; N_=[O[n] for n in GROUPS[2][1]]; K_=O['cable']; X_=O['box']; K_.hide_render=X_.hide_render=True
bake([FLOOR],True); take(fl,'floor')
bake([P_],True); P_.hide_render=True; K_.hide_render=False; bake([K_],False); K_.hide_render=True; bake([O['case']],False); take(img,'c0')
for o in M: o.hide_render=True
P_.hide_render=False; bake([P_],True); P_.hide_render=True; K_.hide_render=False; bake([K_,O['case']],False); take(img,'c1'); K_.hide_render=True
for o in M: o.hide_render=o is X_
bake([o for o in M if o is not X_],True); take(img,'m0')
first=True
for own in ('cooler','lid','gpu','ram','ssd','hdd','box'):
    set_=[o for o in M if OWN[o.name]==own]
    for o in set_: pose(o.name); o.hide_render=False
    bake(set_,first); first=False
    for o in set_: o.matrix_world=Matrix()
X_.hide_render=True
take(img,'m1')
bake(N_,True); take(img,'n0')
for o in N_: pose(o.name)
bake(N_,True); take(img,'n1')
for o in N_: o.matrix_world=Matrix()
# the studio, seen from the middle, without the server: what metal and glossy black reflect
for o in O.values(): o.hide_render=True
for l in [o for o in sc.objects if o.type=='LIGHT']: l.visible_camera=True
c=bpy.data.cameras.new('env'); c.type='PANO'; c.panorama_type='EQUIRECTANGULAR'; eo=bpy.data.objects.new('env',c); eo.location=P3(-14,24,4); eo.rotation_euler=(math.pi/2,0,0); sc.collection.objects.link(eo); sc.camera=eo
sc.render.resolution_x=1024; sc.render.resolution_y=512; sc.render.image_settings.file_format='OPEN_EXR'; sc.render.image_settings.color_mode='RGB'; sc.render.filepath=OUT+'/env.exr'; sc.cycles.samples=96; bpy.ops.render.render(write_still=True)
im=bpy.data.images.load(OUT+'/env.exr'); q=np.empty(1024*512*4,np.float32); im.pixels.foreach_get(q); np.save(OUT+'/env.npy',q.reshape(512,1024,4)[::-1,:,:3])
blob=b''; head={'pivot':PIV,'parts':{}}
for name in NAMES:
    me=O[name].data; n=len(me.loops); co=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)[:,[0,2,1]]*[1,1,-1]
    vi=np.empty(n,np.int32); me.loops.foreach_get('vertex_index',vi); nr=np.empty(n*3,np.float32); me.corner_normals.foreach_get('vector',nr); nr=nr.reshape(-1,3)[:,[0,2,1]]*[1,1,-1]
    a=np.empty(n*2,np.float32); me.uv_layers['tex'].data.foreach_get('uv',a); b=np.empty(n*2,np.float32); me.uv_layers['light'].data.foreach_get('uv',b); mt=np.repeat(np.array([q.value for q in me.attributes['m'].data],np.int32),3)
    V=np.concatenate([np.round(co[vi]*250),np.round(nr*120),np.round(a.reshape(-1,2)*6000),np.round(np.clip(b.reshape(-1,2),0,1)*32767),mt[:,None]],1).astype(np.int32); assert np.abs(V).max()<32768,np.abs(V).max(0)
    U,ix=np.unique(V,axis=0,return_inverse=True); ix=ix.ravel(); seen=-np.ones(len(U),np.int64); order=[]; new=np.empty(len(ix),np.int32)
    for i,k in enumerate(ix):
        if seen[k]<0: seen[k]=len(order); order.append(k)
        new[i]=seen[k]
    U=U[order]; wide=len(U)>65535; head['parts'][name]={'v':len(U),'i':len(new),'w':wide}
    blob+=U[:,:3].T.astype('<i2').tobytes()+U[:,6:8].T.astype('<i2').tobytes()+U[:,8:10].T.astype('<i2').tobytes(); blob+=b'\0'*(-len(blob)%4)
    blob+=new.astype('<u4' if wide else '<u2').tobytes()+U[:,3:6].T.astype('i1').tobytes()+U[:,10].astype('u1').tobytes(); blob+=b'\0'*(-len(blob)%4)
h=json.dumps(head).encode(); h+=b' '*(-len(h)%4); out=len(h).to_bytes(4,'little')+h+blob; open(OUT+'/server.bin.gz','wb').write(gzip.compress(out,9,mtime=0)); print('SCENE',{k:v for k,v in head['parts'].items()},len(out),os.path.getsize(OUT+'/server.bin.gz')); print('ALLDONE')

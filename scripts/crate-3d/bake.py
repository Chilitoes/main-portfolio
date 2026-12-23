# Second half of model.py: one mesh per part, baked light, a small picture of the room for reflections, one file.
def join(name):
    os_=parts[name]; [x.select_set(False) for x in bpy.context.selected_objects]
    for o in os_:
        me=o.data
        if 'tone' not in me.attributes or 'm' not in me.attributes: raise SystemExit('attribute '+o.name)
        o.select_set(True)
    bpy.context.view_layer.objects.active=os_[0]; bpy.ops.object.join(); o=bpy.context.object; o.name=name
    t=o.modifiers.new('t','TRIANGULATE'); t.keep_custom_normals=True; bpy.ops.object.modifier_apply(modifier='t'); return o
# the room seen from the platter, without the turntable itself
deck=[o for p in ('back','arm') for o in parts[p] if p=='arm' or min((o.matrix_world@v.co).x for v in o.data.vertices)>85]
for o in deck: o.hide_render=True
c=bpy.data.cameras.new('env'); c.type='PANO'; c.panorama_type='EQUIRECTANGULAR'; eo=bpy.data.objects.new('env',c); eo.location=P3(110,16,2); eo.rotation_euler=(math.pi/2,0,0); sc.collection.objects.link(eo); sc.camera=eo
sc.render.resolution_x=1024; sc.render.resolution_y=512; sc.render.image_settings.file_format='OPEN_EXR'; sc.render.image_settings.color_mode='RGB'; sc.render.filepath=OUT+'/env.exr'; sc.cycles.samples=128; sc.cycles.use_denoising=True; sc.cycles.denoiser='OPTIX'; bpy.ops.render.render(write_still=True)
im=bpy.data.images.load(OUT+'/env.exr'); q=np.empty(1024*512*4,np.float32); im.pixels.foreach_get(q); np.save(OUT+'/env.npy',q.reshape(512,1024,4)[::-1,:,:3])
for o in deck: o.hide_render=False
B,F,R=join('back'),join('front'),join('arm'); R.hide_render=True
for o in (B,F): l=o.data.uv_layers.new(name='light'); o.data.uv_layers.active=l
[x.select_set(False) for x in bpy.context.selected_objects]; B.select_set(True); F.select_set(True); bpy.context.view_layer.objects.active=B
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=.0,area_weight=0); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
for o in (B,F):
    uv=o.data.uv_layers['light'].data; at=o.data.attributes['m'].data
    for p in o.data.polygons:
        c=p.center; big=at[p.index].value in (WALL,WALNUT) or c.z<-2.5; wall=at[p.index].value==WALL; far=big and (c.z<-4.2 or wall and not (-150<c.x<200 and c.z<80)); k=.10 if far else .36 if wall else .5 if big else 1
        for li in p.loop_indices: uv[li].uv=uv[li].uv*k
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(margin=.0018,rotate=True); bpy.ops.object.mode_set(mode='OBJECT')
img=bpy.data.images.new('L',SIZE,SIZE,float_buffer=True); img.colorspace_settings.name='Non-Color'
for m in mats.values():
    t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=img; m.node_tree.nodes.active=t
    b=m.node_tree.nodes['Principled BSDF']; b.inputs['Metallic'].default_value=0
    for l in list(b.inputs['Normal'].links): m.node_tree.links.remove(l)
sc.cycles.samples=SPP; sc.cycles.sample_clamp_indirect=3; sc.cycles.use_denoising=False; bk=sc.render.bake; bk.use_pass_direct=bk.use_pass_indirect=True; bk.use_pass_color=False; bk.margin=6; bk.use_clear=True
[x.select_set(False) for x in bpy.context.selected_objects]; B.select_set(True); F.select_set(True); bpy.context.view_layer.objects.active=B
bpy.ops.object.bake(type='DIFFUSE'); px=np.empty(SIZE*SIZE*4,np.float32); img.pixels.foreach_get(px); np.save(OUT+'/light.npy',px.reshape(SIZE,SIZE,4)[::-1].astype(np.float16))
blob=b''; head={'parts':{}}
for name,o in (('back',B),('front',F),('arm',R)):
    me=o.data; n=len(me.loops); co=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)[:, [0,2,1]]*[1,1,-1]
    vi=np.empty(n,np.int32); me.loops.foreach_get('vertex_index',vi); nr=np.empty(n*3,np.float32); me.corner_normals.foreach_get('vector',nr); nr=nr.reshape(-1,3)[:,[0,2,1]]*[1,1,-1]
    u0=np.empty(n*2,np.float32); me.uv_layers['wood'].data.foreach_get('uv',u0); u0=u0.reshape(-1,2); u1=np.zeros((n,2),np.float32)
    if name!='arm': t=np.empty(n*2,np.float32); me.uv_layers['light'].data.foreach_get('uv',t); u1=t.reshape(-1,2)
    mt=np.repeat(np.array([a.value for a in me.attributes['m'].data],np.int32),3); tn=np.empty(n*4,np.float32); me.attributes['tone'].data.foreach_get('color',tn); tn=np.round(np.clip(tn[::4],0,1.27)*50)*4
    w=np.isin(mt,(OAK,WALNUT,END)); u0[~w]=0
    V=np.concatenate([np.round(co[vi]*100),np.round(nr*120),np.round(u0*6000),np.round(np.clip(u1,0,1)*32767),mt[:,None],tn[:,None]],1).astype(np.int32); assert np.abs(V[:,:10]).max()<32768,np.abs(V).max(0)
    U,ix=np.unique(V,axis=0,return_inverse=True); ix=ix.ravel(); seen=-np.ones(len(U),np.int64); order=[]; new=np.empty(len(ix),np.int32)
    for i,k in enumerate(ix):
        if seen[k]<0: seen[k]=len(order); order.append(k)
        new[i]=seen[k]
    U=U[order]; assert len(U)<65536,len(U); head['parts'][name]={'v':len(U),'i':len(new)}
    blob+=U[:,[0,1,2]].T.astype('<i2').tobytes()+U[:,[6,7]].T.astype('<i2').tobytes()+U[:,[8,9]].T.astype('<i2').tobytes()+new.astype('<u2').tobytes()+U[:,[3,4,5]].T.astype('i1').tobytes()+U[:,10].astype('u1').tobytes()+U[:,11].astype('u1').tobytes()
    blob+=b'\0'*(-len(blob)%4)
h=json.dumps(head).encode(); h+=b' '*(-len(h)%4); out=len(h).to_bytes(4,'little')+h+blob; open(OUT+'/scene.bin.gz','wb').write(gzip.compress(out,9)); print('SCENE',head,len(out))

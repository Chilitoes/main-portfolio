# Second half of server.py: textures' places, light, pictures to look at, baked light, one file.
def joined(name):
    os_=parts[name]
    for o in os_:
        me=o.data
        while me.uv_layers: me.uv_layers.remove(me.uv_layers[0])
        at=me.attributes.new('m','INT','FACE'); at.data.foreach_set('value',[o['mat']]*len(me.polygons)); uv=me.uv_layers.new(name='tex'); u=o['uv']
        if u:
            co=np.array([(v.co.x,v.co.z,-v.co.y) for v in me.vertices]); lo,hi=co.min(0),co.max(0); ax={'pcb':(2,1),'pcb2':(2,0),'lab1':(2,1),'lab2':(2,1),'lab3':(2,1),'pcbz':(0,1),'mesh':(0,1),'diec':(2,1),'dieg':(0,2),'ramp':(1,0)}[u]
            for l in me.loops:
                p=co[l.vertex_index]; a,b=ax; q=((p[a]-lo[a])/(hi[a]-lo[a]),(p[b]-lo[b])/(hi[b]-lo[b]))
                uv.data[l.index].uv={'pcb':lambda q:q,'pcb2':lambda q:(q[0],q[1]*.5+.2),'diec':lambda q:q,'dieg':lambda q:q,'ramp':lambda q:(q[0],q[1]*.27),'lab1':lambda q:(q[0]*.5,q[1]*.16),'pcbz':lambda q:(q[0]*.8,q[1]*.7+.1),'lab3':lambda q:(q[0]*.5,q[1]*.55+.2),'lab2':lambda q:(q[0]*.5+.5,q[1]*.75),'mesh':lambda q:(p[0]/10,p[1]/10)}[u](q)
    [x.select_set(False) for x in bpy.context.selected_objects]; [o.select_set(True) for o in os_]; bpy.context.view_layer.objects.active=os_[0]; bpy.ops.object.join(); o=bpy.context.object; o.name=name
    t=o.modifiers.new('t','TRIANGULATE'); t.keep_custom_normals=True; bpy.ops.object.modifier_apply(modifier='t'); return o
O={n:joined(n) for n in NAMES}
bpy.ops.mesh.primitive_circle_add(radius=90,vertices=48,fill_type='NGON',location=(0,0,0)); FLOOR=bpy.context.object; fm=bpy.data.materials.new('floor'); fm.use_nodes=True; fm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.02,.02,.022,1); fm.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.4; FLOOR.data.materials.append(fm)
def area(loc,to,sx,sy,e,col):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=e; l.color=col; o=bpy.data.objects.new('a',l); o.location=P3(*loc); o.rotation_euler=(P3(*to)-P3(*loc)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o); return o
# a dark studio: a large soft light from the open side, a narrow one from the front, a cool edge from behind
area((-95,95,45),(0,20,0),90,70,210000,(1,.97,.93)); area((-20,60,120),(0,20,0),30,90,60000,(1,.98,.95)); area((60,85,-90),(0,28,0),70,40,150000,(.80,.89,1)); area((-120,22,-45),(-5,22,0),26,90,42000,(.92,.96,1))
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.045,.048,.055,1)
pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices(); [setattr(d,'use',d.type=='OPTIX') for d in pr.devices]
sc.render.engine='CYCLES'; sc.cycles.device='GPU'; sc.cycles.samples=SPP; sc.cycles.max_bounces=6; sc.cycles.sample_clamp_indirect=6
# Where a part goes when its chapter comes: move and turn around its middle; `sub`: then its layers move apart, in its own directions. lab.js has the final numbers; the light only needs them roughly.
OWN={'cooler':'cooler','lid':'lid','gpu':'gpu','gfin':'gpu','gboard':'gpu','gback':'gpu','ram':'ram','rcover':'ram','ssd':'ssd','sspread':'ssd','hdd':'hdd','hlid':'hdd','plat':'hdd','arm':'hdd','box':'box','nshell':'nas','ncore':'nas','nt0':'nas','nt1':'nas','nt2':'nas','nt3':'nas'}
GO={'cooler':((-27,9,-14),(0,-24,0)),'lid':((-10,4,1),(0,-28,0)),'gpu':((-29,1,8),(0,-14,-66)),'ram':((-22,3,9),(0,-34,0)),'ssd':((-30,3,15),(0,-26,0)),'hdd':((-23,2,8),(0,-26,0)),'box':((-18,CY-4,CZ+4),(0,-52,0)),'nas':((0,0,0),(0,0,0))}
SUB={'gpu':(8,-10,0),'gfin':(2,-4,0),'gboard':(-6,2,0),'gback':(-10,6,0),'rcover':(0,0,5),'sspread':(-4,2.5,0),'hlid':(-9,0,-6),'nshell':(0,0,-17),**{f'nt{k}':(0,0,4+4.2*k) for k in range(4)}}
def pose(n):
    own=OWN[n]; mv,r=GO[own]; p=P3(*PIV[own]); e=[math.radians(a) for a in r]
    R=Matrix.Rotation(e[1],4,'Z')@Matrix.Rotation(e[0],4,'X')@Matrix.Rotation(-e[2],4,'Y'); O[n].matrix_world=Matrix.Translation(p+P3(*mv))@R@Matrix.Translation(P3(*SUB.get(n,(0,0,0)))-p)
def cam(to,az,el,D_,W,H,fov,name):
    a,e=math.radians(az),math.radians(el); c=bpy.data.cameras.new(name); c.sensor_fit='VERTICAL'; c.angle=math.radians(fov); o=bpy.data.objects.new(name,c); q=P3(to[0]+math.sin(a)*math.cos(e)*D_,to[1]+math.sin(e)*D_,to[2]+math.cos(a)*math.cos(e)*D_); o.location=q; o.rotation_euler=(P3(*to)-q).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o); sc.camera=o; sc.render.resolution_x=W; sc.render.resolution_y=H; sc.render.filepath=f'{OUT}/{name}.png'
if MODE=='view':
    sc.cycles.use_denoising=True; sc.cycles.denoiser='OPTIX'; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.0
    SETS=(((),(0,20,0),-34,10,122),(('cable',),(0,26,-26),-140,14,105),(('cooler','lid','box'),(-10,31,-4),-52,12,84),(('gpu','gfin','gboard','gback'),(-20,24,3),-52,10,96),(('ram','rcover','ssd','sspread'),(-19,28,6),-58,10,74),(('hdd','hlid','plat','arm'),(-14,24,14),-56,9,72),((),(14,18,14),-34,11,165),(('nshell','nt0','nt1','nt2','nt3'),(35,10,32),-40,16,92),((),(34,9,34),-30,14,64),(('nshell','nt0','nt1','nt2','nt3'),(32,9,38),-52,10,60))
    if len(A)>4: SETS=[(q if str(i) in A[4].split(',') else None) for i,q in enumerate(SETS)]
    for i,q in enumerate(SETS):
        if not q: continue
        out,to,az,el,D=q
        for m in NAMES[2:]: O[m].matrix_world=Matrix(); O[m].hide_render=m in ('cable','box') and m not in out
        O['panel'].hide_render=i>0
        for m in out:
            if m!='cable': pose(m)
        cam(to,az,el,D,900,760,28,f'v{i}'); bpy.ops.render.render(write_still=True)
    sys.exit()
exec(open(HERE+'/bake.py').read())

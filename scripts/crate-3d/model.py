# Crate and turntable: shapes, baked light, own small file. blender -b -P model.py -- outdir size samples
# Page axes: x right, y up, z towards you. Unit: cm. Blender: (x, -z, y).
import bpy, sys, math, json, gzip, random, numpy as np
from mathutils import Matrix, Vector
A=sys.argv[sys.argv.index('--')+1:]; OUT=A[0]; SIZE=int(A[1]); SPP=int(A[2])
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; random.seed(4)
PINE,WALNUT,WALL,DECK,FELT,METAL,BLACK,ACCENT,DARKMETAL=range(9)
COL={PINE:(.72,.50,.28),WALNUT:(.17,.08,.045),WALL:(.72,.70,.66),DECK:(.035,.036,.04),FELT:(.02,.02,.02),METAL:(.5,.5,.5),BLACK:(.02,.02,.02),ACCENT:(1,.1,.01),DARKMETAL:(.12,.12,.13)}
mats={}
for k,c in COL.items():
    m=bpy.data.materials.new(str(k)); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=.8; b.inputs['Specular IOR Level'].default_value=0; mats[k]=m
P3=lambda x,y,z:Vector((x,-z,y))
parts={'back':[],'front':[],'arm':[]}
def done(o,part,mat,grain='x',off=None):
    o.data.materials.clear(); o.data.materials.append(mats[mat]); o['mat']=mat; o['grain']=grain; o['off']=off or (random.random()*3,random.random()*3); parts[part].append(o); return o
def apply_all(o):
    bpy.context.view_layer.objects.active=o
    for x in bpy.context.selected_objects: x.select_set(False)
    o.select_set(True); bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    for m in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
def box(part,mat,x0,x1,y0,y1,z0,z1,bev=.25,seg=3,grain='x',cut=None,rot=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=P3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)); o=bpy.context.object; o.scale=(x1-x0,z1-z0,y1-y0)
    if rot: o.rotation_euler=(0,0,math.radians(rot))
    apply_all(o)
    if cut:
        m=o.modifiers.new('c','BOOLEAN'); m.object=cut; m.operation='DIFFERENCE'; m.solver='EXACT'; apply_all(o); bpy.data.objects.remove(cut)
    if bev:
        m=o.modifiers.new('b','BEVEL'); m.width=bev; m.segments=seg; m.limit_method='ANGLE'; m.angle_limit=math.radians(40); m.harden_normals=True; bpy.ops.object.shade_smooth(); apply_all(o)
    return done(o,part,mat,grain)
def keep(o,*dirs): # drops the faces nobody sees
    import bmesh
    b=bmesh.new(); b.from_mesh(o.data); ds=[P3(*d) for d in dirs]
    bmesh.ops.delete(b,geom=[f for f in b.faces if not any(f.normal.dot(d)>.05 for d in ds)],context='FACES'); b.to_mesh(o.data); b.free()
def lathe(part,mat,cx,cz,prof,n=96,smooth=35):
    vs=[];fs=[];k=len(prof)
    for i in range(n):
        a=2*math.pi*i/n
        for r,y in prof: vs.append(P3(cx+math.cos(a)*r,y,cz+math.sin(a)*r))
    for i in range(n):
        for j in range(k-1):
            a,b,c,d=i*k+j,i*k+j+1,((i+1)%n)*k+j+1,((i+1)%n)*k+j; fs.append((a,b,c,d))
    me=bpy.data.meshes.new('l'); me.from_pydata(vs,[],fs); me.validate(); o=bpy.data.objects.new('l',me); sc.collection.objects.link(o)
    bpy.context.view_layer.objects.active=o; [x.select_set(False) for x in bpy.context.selected_objects]; o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=1e-4); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(smooth)); return done(o,part,mat)
def rod(part,mat,p,q,r,n=28,bev=.12):
    p,q=P3(*p),P3(*q); d=q-p; bpy.ops.mesh.primitive_cylinder_add(vertices=n,radius=r,depth=d.length,location=(p+q)/2); o=bpy.context.object; o.rotation_mode='QUATERNION'; o.rotation_quaternion=d.to_track_quat('Z','Y'); apply_all(o)
    if bev: m=o.modifiers.new('b','BEVEL'); m.width=bev; m.segments=2; m.limit_method='ANGLE'; m.angle_limit=math.radians(40); m.harden_normals=True; bpy.ops.object.shade_smooth(); apply_all(o)
    return done(o,part,mat)
# Room
keep(box('back',WALL,-190,290,-3,150,-37,-35,0),(0,0,1))
keep(box('back',WALNUT,-190,290,-4,0,-35,27,.5),(0,1,0),(0,0,1))
keep(box('back',WALNUT,-190,290,-260,-4.7,-27,25.2,.2),(0,0,1))
# Crate
CW=59
box('back',PINE,-CW,CW,.4,1.9,-20,17,.2)
box('back',PINE,-CW,CW,1.9,9.8,-21.4,-20,.35); box('back',PINE,-CW,CW,11.2,19.2,-21.4,-20,.35)
for s in (-1,1):
    bpy.ops.mesh.primitive_cylinder_add(vertices=40,radius=1.6,depth=9,location=P3(s*CW,14.6,-2),rotation=(0,math.pi/2,0)); c=bpy.context.object; c.scale=(1,3.4,1)
    apply_all(c); box('back',PINE,*sorted((s*(CW-.1),s*(CW+1.5))),.0,19.2,-21.4,18.4,.4,grain='z',cut=c)
box('front',PINE,-CW-.1,CW+.1,.9,7,17,18.4,.42,4)
for s in (-1,1):
    for y in (2.4,5.5): rod('front',DARKMETAL,(s*(CW-1.4),y,18.3),(s*(CW-1.4),y,18.62),.42,20,.1)
# Turntable
TX,TZ=112,0; PX,PZ=TX-5,TZ+.5; AX,AZ=TX+15.5,TZ-10.5
for s in (-1,1):
    for t in (-1,1): lathe('back',BLACK,TX+s*17.5,TZ+t*13,[(0,0),(2.2,0),(2.3,.2),(2.3,1.7),(0,1.7)],36)
box('back',PINE,TX-22.5,TX+22.5,1.6,7.7,TZ-17.5,TZ+17.5,.9,5)
box('back',DECK,TX-21.4,TX+21.4,7.2,8.05,TZ-16.4,TZ+16.4,.22,3)
lathe('back',DARKMETAL,PX,PZ,[(0,8),(13.8,8),(13.8,8.6),(0,8.6)])
lathe('back',METAL,PX,PZ,[(0,8.6),(15,8.6),(15.22,8.75),(15.22,9.2),(15.05,9.3),(15.05,9.42),(15.22,9.52),(15.22,9.95),(15.0,10.15),(14.6,10.15),(0,10.15)],160)
lathe('back',FELT,PX,PZ,[(0,10.15),(14.55,10.15),(14.6,10.3),(0,10.3)],128)
lathe('back',DARKMETAL,AX,AZ,[(0,8),(3.5,8),(3.5,8.6),(3.3,8.8),(2.1,8.8),(2.1,11.2),(1.9,11.4),(0,11.4)],64)
rod('back',BLACK,(AX,8,TZ+4),(AX,12.2,TZ+4),.42); box('back',BLACK,AX-.95,AX+.95,12,12.45,TZ+3.6,TZ+4.4,.1)
lathe('back',METAL,TX-19,TZ+14.2,[(0,8),(1.7,8),(1.7,8.5),(1.55,8.65),(1.2,8.6),(0,8.55)],56)
lathe('back',METAL,TX+19.4,TZ+13.6,[(0,8),(1.3,8),(1.3,9.3),(1.15,9.45),(0,9.45)],48)
lathe('back',ACCENT,TX-16.2,TZ+15.2,[(0,8.03),(.28,8.03),(.28,8.12),(0,8.16)],20)
# Arm, around its pivot, needle towards +z
rod('arm',METAL,(0,0,-4),(0,0,21.6),.42,32,.05)
lathe('arm',DARKMETAL,0,0,[(0,-1.7),(1.35,-1.7),(1.5,-1.5),(1.5,.9),(1.3,1.1),(0,1.1)],56)
rod('arm',DARKMETAL,(0,0,-8),(0,0,-4.4),1.75,56,.18); rod('arm',METAL,(0,0,-4.5),(0,0,-3.9),1.2,48,.1)
box('arm',BLACK,-.95,.95,-.28,.2,20.6,25.4,.14,3); rod('arm',METAL,(0,0,20.2),(0,0,21.2),.62,32,.08)
box('arm',BLACK,-.78,.78,-1.5,-.28,22.2,25,.16,3); box('arm',ACCENT,-.5,.5,-1.95,-1.5,23.6,24.95,.12,2)
rod('arm',METAL,(0,-2.8,24.6),(0,-1.9,24.45),.07,10,0); rod('arm',METAL,(.9,0,24.4),(2.3,.25,24.7),.09,12,.03)
# One mesh per part
def join(name):
    os=parts[name]
    for o in os:
        me=o.data; uv=me.uv_layers.new(name='wood') if not me.uv_layers else me.uv_layers[0]; uv.name='wood'; g=o['grain']; off=o['off']; at=me.attributes.new('m','INT','FACE')
        for p in me.polygons:
            at.data[p.index].value=o['mat']; n=p.normal; ax=max(range(3),key=lambda i:abs(n[i]))
            for li in p.loop_indices:
                v=me.vertices[me.loops[li].vertex_index].co; x,y,z=v.x,v.z,-v.y  # page axes
                if g=='x': u,w=(x,z) if ax==2 else (x,y) if ax==1 else (y*.3,z)
                else: u,w=(z,x) if ax==2 else (x*.3,y) if ax==1 else (z,y)
                uv.data[li].uv=(u/80+off[0],w/40+off[1])
    [x.select_set(False) for x in bpy.context.selected_objects]
    for o in os: o.select_set(True)
    bpy.context.view_layer.objects.active=os[0]; bpy.ops.object.join(); o=bpy.context.object; o.name=name
    t=o.modifiers.new('t','TRIANGULATE'); t.keep_custom_normals=True; bpy.ops.object.modifier_apply(modifier='t'); return o
B,F,R=join('back'),join('front'),join('arm'); R.hide_render=True
# Light picture: back and front share one
for o in (B,F): l=o.data.uv_layers.new(name='light'); o.data.uv_layers.active=l
[x.select_set(False) for x in bpy.context.selected_objects]; B.select_set(True); F.select_set(True); bpy.context.view_layer.objects.active=B
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=.0,area_weight=0); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
# Room pieces need less detail than crate and turntable
for o in (B,F):
    uv=o.data.uv_layers['light'].data; at=o.data.attributes['m'].data
    for p in o.data.polygons:
        c=p.center; big=at[p.index].value in (WALL,WALNUT); k=.2 if big and (c.z<-4.2 or c.y>34.5) else .5 if big else 1
        for li in p.loop_indices: uv[li].uv=uv[li].uv*k
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(margin=.0025,rotate=True); bpy.ops.object.mode_set(mode='OBJECT')
img=bpy.data.images.new('L',SIZE,SIZE,float_buffer=True); img.colorspace_settings.name='Non-Color'
for m in mats.values(): t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=img; m.node_tree.nodes.active=t
def area(loc,to,size,e,col):
    l=bpy.data.lights.new('a','AREA'); l.size=size; l.energy=e; l.color=col; o=bpy.data.objects.new('a',l); o.location=P3(*loc); o.rotation_euler=(P3(*to)-P3(*loc)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
area((-70,120,95),(35,0,0),70,230000,(1,.95,.88)); area((210,90,120),(80,0,0),120,60000,(.86,.93,1))
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,.98,.95,1); w.node_tree.nodes['Background'].inputs[1].default_value=.55
pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices(); [setattr(d,'use',d.type=='OPTIX') for d in pr.devices]
sc.render.engine='CYCLES'; sc.cycles.device='GPU'; sc.cycles.samples=SPP; sc.cycles.max_bounces=4; sc.cycles.use_denoising=False
bk=sc.render.bake; bk.use_pass_direct=bk.use_pass_indirect=True; bk.use_pass_color=False; bk.margin=6; bk.use_clear=True
[x.select_set(False) for x in bpy.context.selected_objects]; B.select_set(True); F.select_set(True); bpy.context.view_layer.objects.active=B
bpy.ops.object.bake(type='DIFFUSE'); px=np.empty(SIZE*SIZE*4,np.float32); img.pixels.foreach_get(px); np.save(OUT+'/light.npy',px.reshape(SIZE,SIZE,4)[::-1,:,:3].astype(np.float16))
# File
blob=b''; head={'parts':{}}
for name,o in (('back',B),('front',F),('arm',R)):
    me=o.data; n=len(me.loops); co=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)[:, [0,2,1]]*[1,1,-1]
    vi=np.empty(n,np.int32); me.loops.foreach_get('vertex_index',vi); nr=np.empty(n*3,np.float32); me.corner_normals.foreach_get('vector',nr); nr=nr.reshape(-1,3)[:,[0,2,1]]*[1,1,-1]
    u0=np.empty(n*2,np.float32); me.uv_layers['wood'].data.foreach_get('uv',u0); u0=u0.reshape(-1,2)
    u1=np.zeros((n,2),np.float32)
    if name!='arm': t=np.empty(n*2,np.float32); me.uv_layers['light'].data.foreach_get('uv',t); u1=t.reshape(-1,2)
    mt=np.repeat(np.array([a.value for a in me.attributes['m'].data],np.int32),3)
    V=np.concatenate([np.round(co[vi]*100),np.round(nr*120),np.round(u0*4000),np.round(np.clip(u1,0,1)*32767),mt[:,None]],1).astype(np.int32)
    U,ix=np.unique(V,axis=0,return_inverse=True); ix=ix.ravel()
    seen=-np.ones(len(U),np.int64); order=[]; new=np.empty(len(ix),np.int32)
    for i,k in enumerate(ix):
        if seen[k]<0: seen[k]=len(order); order.append(k)
        new[i]=seen[k]
    U=U[order]; assert len(U)<65536
    head['parts'][name]={'v':len(U),'i':len(new)}
    blob+=U[:,[0,1,2]].T.astype('<i2').tobytes()+U[:,[6,7]].T.astype('<i2').tobytes()+U[:,[8,9]].T.astype('<i2').tobytes()+new.astype('<u2').tobytes()+U[:,[3,4,5]].T.astype('i1').tobytes()+U[:,10].astype('u1').tobytes()
    blob+=b'\0'*(-len(blob)%4)
h=json.dumps(head).encode(); h+=b' '*(-len(h)%4); out=len(h).to_bytes(4,'little')+h+blob; open(OUT+'/scene.bin.gz','wb').write(gzip.compress(out,9)); print('SCENE',head,len(out))

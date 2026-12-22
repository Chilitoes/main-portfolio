# The camera room for draft 3: builds the room, bakes its light once per photograph, exports a small model
import bpy, math, sys, numpy as np, os
OUT='/mnt/hdd/scratch/room4/'; IMG='/home/alston/main-portfolio/images/'; os.makedirs(OUT,exist_ok=True)
SIZE=int(sys.argv[sys.argv.index('--')+1]); SPP=int(sys.argv[sys.argv.index('--')+2]); PART=sys.argv[sys.argv.index('--')+3]
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
bpy.ops.preferences.addon_enable(module='cycles'); p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='OPTIX'; p.get_devices()
for d in p.devices: d.use=(d.type=='OPTIX')
sc.render.engine='CYCLES'; sc.cycles.device='GPU'; sc.cycles.samples=SPP; sc.cycles.max_bounces=6; sc.cycles.diffuse_bounces=5; sc.cycles.sample_clamp_indirect=4; sc.cycles.use_adaptive_sampling=False
W,H,D=4.6,4.7,11.0; PZ,ph,pw=2.42,3.75,5.625; LZ=PZ+.1
ALB=dict(floor=.10,wall=.05,rib=.07,desk=.12,dark=.03,rack=.06,shelf=.09,deck=.12,paper=.7,pagel=.4,pager=.4,leather=.03,steel=.35,ring=.08,red=.25,cloth1=.2,cloth2=.15,lamp=.3)
V=[];F=[];U=[];M=[]; names=list(ALB)
def face(vs,m,uv=None):
    vs=[np.array(v,float) for v in vs]; i=len(V)
    if uv is None:
        n=np.cross(vs[1]-vs[0],vs[2]-vs[0]); a=int(np.argmax(np.abs(n))); uv=[((v[1],v[2]) if a==0 else (v[0],v[2]) if a==1 else (v[0],v[1])) for v in vs]
    V.extend(vs); F.append(tuple(range(i,i+len(vs)))); U.extend(uv); M.append(names.index(m))
Q=((0,0),(1,0),(1,1),(0,1))
def box(x,y,z,sx,sy,sz,m,top=None,front=None,rz=0,ch=0):
    c,s=math.cos(rz),math.sin(rz); f=lambda a,b,e:(x+(a*c-b*s),y+(a*s+b*c),z+e); X,Y,Z=sx/2,sy/2,sz/2
    face([f(-X,-Y,-Z),f(X,-Y,-Z),f(X,-Y,Z),f(-X,-Y,Z)],m); face([f(X,Y,-Z),f(-X,Y,-Z),f(-X,Y,Z),f(X,Y,Z)],front or m,Q if front else None)
    face([f(-X,Y,-Z),f(-X,-Y,-Z),f(-X,-Y,Z),f(-X,Y,Z)],m); face([f(X,-Y,-Z),f(X,Y,-Z),f(X,Y,Z),f(X,-Y,Z)],m)
    face([f(-X,-Y,Z),f(X,-Y,Z),f(X,Y,Z),f(-X,Y,Z)],top or m,Q if top else None); face([f(-X,Y,-Z),f(X,Y,-Z),f(X,-Y,-Z),f(-X,-Y,-Z)],m)
def lathe(cx,cy,cz,prof,m,axis='z',n=72):      # prof: (radius, height) pairs, outside facing
    P=lambda r,h,a:(cx+r*math.cos(a),cy+r*math.sin(a),cz+h) if axis=='z' else (cx+r*math.cos(a),cy+h,cz+r*math.sin(a))
    for (r0,h0),(r1,h1) in zip(prof,prof[1:]):
        for i in range(n):
            a,b=i/n*math.tau,(i+1)/n*math.tau; vs=[P(r0,h0,a),P(r0,h0,b),P(r1,h1,b),P(r1,h1,a)]
            if axis=='y': vs=vs[::-1]
            if r1<1e-6: vs=vs[:3] if axis=='z' else [vs[1],vs[2],vs[3]]
            face(vs,m,[(i/n*8,h0),((i+1)/n*8,h0),((i+1)/n*8,h1),(i/n*8,h1)][:len(vs)])
# shell, facing inwards
face([(-W,0,0),(W,0,0),(W,D,0),(-W,D,0)],'floor'); face([(-W,D,H),(W,D,H),(W,0,H),(-W,0,H)],'wall')
face([(-W,0,0),(-W,D,0),(-W,D,H),(-W,0,H)],'wall'); face([(W,D,0),(W,0,0),(W,0,H),(W,D,H)],'wall')
face([(-W,D,0),(-W,D,H),(W,D,H),(W,D,0)][::-1],'wall'); face([(-W,0,0),(-W,0,H),(W,0,H),(W,0,0)],'wall')
N=12
for i in range(N):
    y=.75+i*(D-1.15)/(N-1); d=.30; t=.17
    for s in (-1,1): box(s*(W-d/2),y,H/2,d,t,H,'rib')
    box(0,y,H-d/2,2*(W-d),t,d,'rib')
    for s in (-1,1):       # corner braces
        a=(s*(W-d),H-d-.55); b=(s*(W-d-.55),H-d); y0,y1=y-t*.45,y+t*.45; e=.0
        q=[(a[0],y0,a[1]),(b[0],y0,b[1]),(b[0],y1,b[1]),(a[0],y1,a[1])]; face(q if s<0 else q[::-1],'rib')
        for yy,fl in ((y0,0),(y1,1)):
            tr=[(a[0],yy,a[1]),(s*(W-d),yy,H-d),(b[0],yy,b[1])]; face(tr if (s>0)==(not fl) else tr[::-1],'rib')
# table with the album
tx,ty=-.75,3.55; box(tx,ty,.76,2.0,1.05,.06,'desk')
for a in(-1,1):
    for b in(-1,1): box(tx+a*.88,ty+b*.43,.365,.05,.05,.73,'dark')
def album(x,y,z,rot,s=1.3):
    c,sn=math.cos(rot),math.sin(rot); T=lambda a,b,e:(x+a*c-b*sn,y+a*sn+b*c,z+e); w,h=.46*s,.34*s; n=16; box(x,y,z+.006,.96*s,.37*s,.012,'leather',rz=rot)
    hh=lambda t:.012+(.036*math.sin(min(1,t*1.6)*math.pi)*(1-t*.55)+.014*(1-t))*s*.8+.008
    for sd,m in ((-1,'pagel'),(1,'pager')):
        for i in range(n):
            a,b=i/n,(i+1)/n; q=[T(sd*a*w,-h/2,hh(a)),T(sd*b*w,-h/2,hh(b)),T(sd*b*w,h/2,hh(b)),T(sd*a*w,h/2,hh(a))]; ua,ub=(a,b) if sd>0 else (1-a,1-b); uv=[(ua,0),(ub,0),(ub,1),(ua,1)]
            face(q if sd>0 else q[::-1],m,uv if sd>0 else uv[::-1])
        q=[T(sd*w,-h/2,.012),T(sd*w,h/2,.012),T(sd*w,h/2,hh(1)),T(sd*w,-h/2,hh(1))]; face(q if sd>0 else q[::-1],'paper')
        for i in range(n):
            a,b=i/n,(i+1)/n; q=[T(sd*a*w,-h/2,.012),T(sd*b*w,-h/2,.012),T(sd*b*w,-h/2,hh(b)),T(sd*a*w,-h/2,hh(a))]; face(q if sd>0 else q[::-1],'paper')
album(-.98,3.45,.79,.12)
for i,m in enumerate(('cloth1','leather','cloth2')): box(-1.45+.02*i,3.86,.805+.034*i,.36,.26,.032,m,rz=.16*i-.1)
# shelf on the left wall (faces +x)
sx,sy,sz=-W+.42,5.35,2.05; sw,sh=2.7,1.8
face([(sx,sy-sw/2,sz-sh/2),(sx,sy+sw/2,sz-sh/2),(sx,sy+sw/2,sz+sh/2),(sx,sy-sw/2,sz+sh/2)],'shelf',Q)
for a in(-1,1): box(sx+.05,sy+a*(sw/2+.03),sz,.30,.06,sh+.12,'desk'); box(sx+.05,sy,sz+a*(sh/2+.03),.30,sw,.06,'desk')
box(sx-.06,sy,sz,.10,sw+.1,sh+.1,'dark')
me=bpy.data.meshes.new('room'); me.from_pydata([tuple(v) for v in V],[],F); ul=me.uv_layers.new(name='UVMap')
for i,l in enumerate(me.loops): ul.data[i].uv=U[l.vertex_index]
o=bpy.data.objects.new('room',me); sc.collection.objects.link(o)
for f,m in zip(me.polygons,M): f.material_index=m
img=bpy.data.images.new('lm',SIZE,SIZE,float_buffer=True,alpha=True)
for n in names:
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; a=ALB[n]; tint={'desk':(1.3,.85,.6),'red':(1.6,.1,.1),'lamp':(1,.8,.6)}.get(n,(1,1,1)); b.inputs['Base Color'].default_value=(*[min(1,a*t) for t in tint],1); b.inputs['Roughness'].default_value=.9; b.inputs['Specular IOR Level'].default_value=0
    t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=img; m.node_tree.nodes.active=t; me.materials.append(m)
lm=me.uv_layers.new(name='Light'); me.uv_layers.active=lm; bpy.context.view_layer.objects.active=o; o.select_set(True)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.0001) if False else None
bpy.ops.uv.lightmap_pack(PREF_CONTEXT='ALL_FACES',PREF_PACK_IN_ONE=True,PREF_NEW_UVLAYER=False,PREF_BOX_DIV=48,PREF_MARGIN_DIV=.08) if False else bpy.ops.uv.smart_project(angle_limit=math.radians(66),island_margin=.0012,area_weight=0,correct_aspect=True,scale_to_bounds=False)
bpy.ops.object.mode_set(mode='OBJECT'); print('faces',len(F),'verts',len(V))
if PART=='geo':
    # pack the light atlas in as real UV data and export
    bpy.ops.export_scene.gltf(filepath=OUT+'room.glb',export_format='GLB',use_selection=True,export_yup=True,export_normals=True,export_materials='EXPORT',export_image_format='NONE',export_apply=False); print('glb',os.path.getsize(OUT+'room.glb')); sys.exit()
def area(loc,rot,sx,sy,col,e,spread=math.pi):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.color=col; l.energy=e; l.spread=spread; q=bpy.data.objects.new('a',l); sc.collection.objects.link(q); q.location=loc; q.rotation_euler=rot; return q
from mathutils import Vector
def aim(loc,to,s,col,e): return area(loc,(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(),s,s,col,e)
PH=['Japan/IMG_5583','Japan/DSC_0516','Japan/IMG_0393','Japan/IMG_6090','China/IMG_6010','China/IMG_3228','China/IMG_8661','Taiwan/DSCF4224','Taiwan/DSCF3903','Taiwan/DSCF4191']
k=int(PART)
if k<len(PH):
    im=bpy.data.images.load(IMG+PH[k]+'-960.webp'); iw,ih=im.size; px=np.array(im.pixels[:]).reshape(ih,iw,4)[...,:3]**2.2; nx,ny=9,6
    for i in range(nx):
        for j in range(ny):
            c=px[j*ih//ny:(j+1)*ih//ny,i*iw//nx:(i+1)*iw//nx].reshape(-1,3).mean(0); m=float(c.max())+1e-4; area((-pw/2+(i+.5)*pw/nx,D-.02,PZ-ph/2+(j+.5)*ph/ny),(-math.pi/2,0,0),pw/nx,ph/ny,tuple(np.clip((c/m)**1.35,0,1)),m*100)
else:
    aim((0,.45,2.5),(0,5,1.0),1.1,(.62,.80,1),70); aim((-1.8,5.35,4.1),(-4.2,5.35,1.9),.7,(1,.72,.45),70); aim((-.4,2.7,2.9),(-.8,3.6,.8),.3,(1,.76,.5),18)
b=sc.render.bake; b.use_pass_direct=True; b.use_pass_indirect=True; b.use_pass_color=False; b.margin=8; b.margin_type='EXTEND'
bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'}); a=np.array(img.pixels[:],np.float32).reshape(SIZE,SIZE,4)[::-1,:,:3]; np.save(OUT+f'l{k}.npy',a); print('baked',k,a.mean(),np.percentile(a,99))

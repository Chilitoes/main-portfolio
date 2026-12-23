# The camera room for draft 3: builds the room, bakes its light once per photograph, exports a small model
import bpy, math, sys, numpy as np, os
OUT='/mnt/hdd/scratch/room9/'; IMG='/home/alston/main-portfolio/images/'; os.makedirs(OUT,exist_ok=True)
SIZE=int(sys.argv[sys.argv.index('--')+1]); SPP=int(sys.argv[sys.argv.index('--')+2]); PART=sys.argv[sys.argv.index('--')+3]
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
bpy.ops.preferences.addon_enable(module='cycles'); p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='OPTIX'; p.get_devices()
for d in p.devices: d.use=(d.type=='OPTIX')
sc.render.engine='CYCLES'; sc.cycles.device='GPU'; sc.cycles.samples=SPP; sc.cycles.max_bounces=6; sc.cycles.diffuse_bounces=5; sc.cycles.sample_clamp_indirect=4; sc.cycles.use_adaptive_sampling=False
W,H,D=5.4,5.2,15.5; YC=8.2; PZ,ph,pw=2.55,3.75,5.625; LZ=PZ+.1
ALB=dict(floor=.10,wall=.05,rib=.07,desk=.12,dark=.03,rack=.06,shelf=.09,deck=.12,paper=.7,pagel=.4,pager=.4,leather=.03,steel=.35,ring=.08,red=.25,cloth1=.2,cloth2=.15,lamp=.3,box=.10,brass=.3,seat=.09,shade=.5)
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
N=16
for i in range(N):
    y=.75+i*(D-1.15)/(N-1); d=.30; t=.17
    for s in (-1,1): box(s*(W-d/2),y,H/2,d,t,H,'rib')
    box(0,y,H-d/2,2*(W-d),t,d,'rib')
    for s in (-1,1):       # corner braces
        a=(s*(W-d),H-d-.55); b=(s*(W-d-.55),H-d); y0,y1=y-t*.45,y+t*.45; e=.0
        q=[(a[0],y0,a[1]),(b[0],y0,b[1]),(b[0],y1,b[1]),(a[0],y1,a[1])]; face(q if s<0 else q[::-1],'rib')
        for yy,fl in ((y0,0),(y1,1)):
            tr=[(a[0],yy,a[1]),(s*(W-d),yy,H-d),(b[0],yy,b[1])]; face(tr if (s>0)==(not fl) else tr[::-1],'rib')

def rod(a,b,r,m,n=14,r2=None):
    a,b=np.array(a,float),np.array(b,float); d=b-a; L=np.linalg.norm(d); d/=L; u=np.cross(d,(0,0,1) if abs(d[2])<.9 else (1,0,0)); u/=np.linalg.norm(u); w=np.cross(d,u); r2=r if r2 is None else r2
    P=lambda c,q,t: c+q*(math.cos(t)*u+math.sin(t)*w)
    for i in range(n):
        s0,s1=i/n*math.tau,(i+1)/n*math.tau; face([P(a,r,s0),P(a,r,s1),P(b,r2,s1),P(b,r2,s0)],m,[(i/n,0),((i+1)/n,0),((i+1)/n,L),(i/n,L)])
        face([b,P(b,r2,s0),P(b,r2,s1)],m); face([a,P(a,r,s1),P(a,r,s0)],m)
# table with the album: a leather cover, two blocks of pages, and a flat sheet on each (they only carry the light: the page draws curved ones)
tx,ty=-.95,5.0; box(tx,ty,.76,2.2,1.15,.06,'desk')
for a in(-1,1):
    box(tx,ty+a*.50,.70,2.0,.03,.07,'desk')
    for b in(-1,1): box(tx+a*.98,ty+b*.48,.365,.055,.055,.73,'dark')
AX,AY,AR,PGW,PGH=-1.0,4.88,.10,.66,.50; ca,sa=math.cos(AR),math.sin(AR); TA=lambda a,b,e:(AX+a*ca-b*sa,AY+a*sa+b*ca,.79+e)
box(AX,AY,.79+.007,PGW*2+.05,PGH+.045,.014,'leather',rz=AR)
for sd,m in((-1,'pagel'),(1,'pager')):
    c=TA(sd*(PGW/2+.004),0,0); box(c[0],c[1],.79+.027,PGW-.008,PGH,.026,'paper',rz=AR)
    q=[TA(min(0,sd)*PGW,-PGH/2,.0415),TA(max(0,sd)*PGW,-PGH/2,.0415),TA(max(0,sd)*PGW,PGH/2,.0415),TA(min(0,sd)*PGW,PGH/2,.0415)]; face(q,m,[(0,0),(1,0),(1,1),(0,1)])
for i,m in enumerate(('cloth1','leather','cloth2')): box(-.10+.015*i,5.30,.805+.034*i,.34,.25,.032,m,rz=.16*i-.1)
# the shelf for the cameras on the left wall: only a plain copy, it gives the shadows and stands in until the real one has loaded
SX,SY,SZ=-W+.415,YC,2.05
box(SX-.12,SY,SZ,.04,2.93,1.97,'box')
for z in(-.94,-.0225,.94): box(SX+.17,SY,SZ+z,.62,2.93,.085,'box')
for a in(-1,1): box(SX+.17,SY+a*1.4225,SZ,.62,.085,1.97,'box')
# lamp beside the table
LX,LY=-2.35,5.45; lathe(LX,LY,0,[(.17,0),(.17,.018),(.16,.028),(.02,.034),(0,.034)],'brass',n=48); rod((LX,LY,.03),(LX,LY,1.72),.011,'brass'); rod((LX,LY,1.72),(-1.72,5.10,1.92),.009,'brass'); lathe(LX,LY,1.72,[(.022,-.03),(.026,0),(.022,.03),(0,.034)],'brass',n=24); rod((-1.72,5.10,1.92),(-1.72,5.10,1.80),.009,'brass')
HX,HY,HZ=-1.72,5.10,1.58
lathe(HX,HY,HZ,[(.165,0),(.158,.05),(.130,.115),(.085,.165),(.035,.195),(.028,.235),(0,.238)],'shade',n=56)
lathe(HX,HY,HZ,[(.028,.185),(.080,.157),(.124,.110),(.152,.05),(.160,0),(.165,0)],'lamp',n=56)
# slide projector on a plinth
QX,QY=1.55,6.3; box(QX,QY,.46,.46,.46,.92,'seat'); box(QX,QY,.925,.50,.50,.03,'desk'); box(QX,QY,1.015,.30,.36,.11,'steel'); box(QX,QY,.952,.26,.32,.022,'ring')
for a in(-1,1): box(QX+a*.151,QY-.05,1.015,.004,.18,.06,'ring')
lathe(QX,QY+.17,1.02,[(.040,0),(.040,.05),(.046,.055),(.046,.10),(.038,.105),(.036,.08),(0,.08)],'ring',axis='y',n=32); lathe(QX,QY,1.07,[(.13,0),(.13,.012),(0,.012)],'ring',n=40)
# bench: far enough back to see the whole picture from it (things.js, app.src.js: BENCH)
bx,by=0,9.15; box(bx,by,.415,2.1,.52,.07,'desk')
for a in(-1,1): box(bx+a*.80,by,.19,.05,.44,.38,'dark')
# stand of the globe
GX,GY,GZ,GR=-4.0,12.0,1.02,.33
lathe(GX,GY,0,[(.21,0),(.21,.02),(.19,.04),(.05,.06),(.032,.10),(.022,.30),(.022,.56),(.045,.60),(.045,.62),(0,.625)],'desk',n=48)
AXT=math.radians(23.4); G=lambda t,r:(GX+r*math.sin(t),GY,GZ+r*math.cos(t))
for i in range(30):   # half ring that holds the axis
    t0,t1=AXT+math.pi*i/30,AXT+math.pi*(i+1)/30; rod(G(t0,GR+.045),G(t1,GR+.045),.010,'brass',8)
rod((GX,GY,.60),(GX,GY,GZ-GR-.04),.014,'brass'); rod(G(AXT,GR-.01),G(AXT,GR+.06),.008,'brass'); rod(G(AXT+math.pi,GR-.01),G(AXT+math.pi,GR+.06),.008,'brass')
# tripod
RX,RY=3.6,11.7
for i in range(3):
    t=math.radians(90+120*i); f=lambda r,z:(RX+r*math.cos(t),RY+r*math.sin(t),z); rod(f(.05,1.20),f(.27,.60),.018,'ring',12); rod(f(.265,.62),f(.47,.02),.012,'steel',12); rod(f(.268,.64),f(.285,.58),.023,'ring',12); rod(f(.47,.03),f(.477,0),.018,'ring',12)
rod((RX,RY,.92),(RX,RY,1.33),.015,'steel',16); lathe(RX,RY,1.17,[(.05,0),(.062,.012),(.062,.045),(.045,.06),(0,.06)],'ring',n=36); lathe(RX,RY,1.33,[(.026,0),(.032,.02),(.030,.045),(.022,.055),(.034,.06),(.034,.07),(0,.07)],'ring',n=36)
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
def amb():
    aim((0,.45,2.9),(0,7,1.0),1.3,(.62,.80,1),95); aim((0,9.5,4.75),(0,9.5,0),1.4,(.70,.82,1),40)
    for z in(.86,-.10): area((SX+.40,SY,SZ+z),(0,math.radians(-14),0),.03,2.6,(1,.76,.50),16,math.radians(170))
    aim((-1.6,5.3,4.4),(-W,4.2,2.0),.6,(1,.78,.55),42); aim((-1.6,11.0,4.5),(GX,GY,1.0),.4,(1,.78,.55),26); aim((1.8,10.8,4.5),(RX,RY,1.2),.4,(.8,.88,1),26); aim((.4,5.2,4.4),(QX,QY,1.0),.4,(1,.80,.58),22); aim((-1.0,3.9,4.4),(-1,5,.8),.4,(1,.80,.58),20)
PH=['Japan/IMG_5583','Japan/DSC_0516','Japan/IMG_0393','Japan/IMG_6090','China/IMG_6010','Japan/_U5A6285','Hong Kong/_U5A9674','Taiwan/DSCF4224','Taiwan/DSCF3903','China/_U5A0134']
k=1 if PART=='v' else 99 if PART in('sw','st','bk','lp') else int(PART)
if PART=='lp':
    l=area((HX,HY,HZ+.05),(0,0,0),.20,.20,(1,.74,.46),24,math.radians(150))
if PART=='bk':
    w=2.2; h=w/1.5; g=.38; y0=2.55
    for i,c in zip((-1,0,1),((1,.80,.62),(.86,.80,1),(1,.84,.60))): area((i*(w+g),.56,y0+h/2+.17),(math.radians(-38),0,0),w*.6,.10,(1,.80,.56),30,math.radians(160)); area((i*(w+g),.05,y0),(math.pi/2,0,0),w*.9,h*.9,c,9)
if PART in('sw','st'):
    t=PART=='st'; w=1.02 if t else 2.45; h=w*844/390 if t else w*900/1440; g=.20 if t else .34; y0=2.48 if t else 2.55
    for i in(-1,0,1): area((W-.56,YC+i*(w+g),y0+h/2+.17),(0,math.radians(-38),0),.10,w*.6,(1,.80,.56),30,math.radians(160)); area((W-.42,YC+i*(w+g),y0),(0,math.pi/2,0),h*.8,w*.8,(1,.88,.74),7)
if k==99: pass
elif k<len(PH):
    f=IMG+PH[k]+'-960.webp'; f=f if os.path.exists(f) else '/mnt/hdd/staging/album-hk-jp/web/images/'+PH[k]+'-960.webp'; im=bpy.data.images.load(f); iw,ih=im.size; px=np.array(im.pixels[:]).reshape(ih,iw,4)[...,:3]**2.2; nx,ny=9,6
    for i in range(nx):
        for j in range(ny):
            c=px[j*ih//ny:(j+1)*ih//ny,i*iw//nx:(i+1)*iw//nx].reshape(-1,3).mean(0); m=float(c.max())+1e-4; area((-pw/2+(i+.5)*pw/nx,D-.02,PZ-ph/2+(j+.5)*ph/ny),(-math.pi/2,0,0),pw/nx,ph/ny,tuple(np.clip((c/m)**1.35,0,1)),m*135)
else:
    amb()
if PART=='v':
    amb(); area((HX,HY,HZ+.05),(0,0,0),.20,.20,(1,.74,.46),24,math.radians(150))
    pm=bpy.data.materials.new('ph'); pm.use_nodes=True; e=pm.node_tree.nodes.new('ShaderNodeEmission'); t=pm.node_tree.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(IMG+PH[1]+'-1920.webp'); pm.node_tree.links.new(t.outputs[0],e.inputs[0]); pm.node_tree.links.new(e.outputs[0],pm.node_tree.nodes['Material Output'].inputs[0]); q=bpy.data.meshes.new('p'); q.from_pydata([(-pw/2,D-.05,PZ-ph/2),(pw/2,D-.05,PZ-ph/2),(pw/2,D-.05,PZ+ph/2),(-pw/2,D-.05,PZ+ph/2)],[],[(0,1,2,3)]); u=q.uv_layers.new(); [setattr(u.data[a],'uv',b) for a,b in enumerate(((0,0),(1,0),(1,1),(0,1)))]; q.materials.append(pm); sc.collection.objects.link(bpy.data.objects.new('p',q))
    sc.render.image_settings.file_format='JPEG'; sc.view_settings.view_transform='AgX'; sc.view_settings.exposure=1.2; sc.cycles.use_denoising=True
    for n,l,to,fv,(rw,rh) in (('land',(0,7.6,2.2),(0,15.5,2.2),47,(960,540)),('port',(0,.6,1.45),(0,15.5,1.45),60,(390,844)),('end',(-3.9,YC,2.43),(5,YC,2.43),31,(960,540)),('table',(1.2,2.0,1.75),(-1.1,5.3,1.0),56,(960,540)),('far',(-.3,8.0,1.75),(-3.6,12.2,1.1),56,(960,540)),('tri',(1.2,8.6,1.6),(3.2,12,1.0),50,(960,540)),('proj',(.2,4.6,1.7),(1.6,6.6,.9),50,(960,540)),('alb',(-1.05,3.95,1.75),(-1.0,4.88,.8),40,(960,540))):
        cd=bpy.data.cameras.new(n); cd.sensor_fit='VERTICAL'; cd.angle=math.radians(fv); co=bpy.data.objects.new(n,cd); sc.collection.objects.link(co); co.location=l; co.rotation_euler=(Vector(to)-Vector(l)).to_track_quat('-Z','Y').to_euler(); sc.camera=co; sc.render.resolution_x=rw; sc.render.resolution_y=rh; sc.render.filepath=OUT+f'v-{n}.jpg'; bpy.ops.render.render(write_still=True)
    sys.exit()
b=sc.render.bake; b.use_pass_direct=True; b.use_pass_indirect=True; b.use_pass_color=False; b.margin=8; b.margin_type='EXTEND'
bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'}); a=np.array(img.pixels[:],np.float32).reshape(SIZE,SIZE,4)[::-1,:,:3]; np.save(OUT+f'l{PART}.npy',a); print('baked',k,a.mean(),np.percentile(a,99))

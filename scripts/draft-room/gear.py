# The shelf on the left wall and the owner's gear on it, built from basic shapes and measured sizes (cm, front to -y, z up).
# usage: blender -b -P gear.py -- <look|bake> [samples]      logos/: marks of the makers as SVG
import bpy, bmesh, math, sys, os, json, struct, numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
A=sys.argv[sys.argv.index('--')+1:]; MODE=A[0]; SPP=int(A[1]) if len(A)>1 else 64; D='/mnt/hdd/scratch/gear/'
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; bpy.ops.preferences.addon_enable(module='io_curve_svg')
bpy.ops.preferences.addon_enable(module='cycles'); p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='OPTIX'; p.get_devices()
for d in p.devices: d.use=(d.type=='OPTIX')
sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='GPU'; cy.samples=SPP; cy.max_bounces=6; cy.diffuse_bounces=4; cy.sample_clamp_indirect=4; cy.use_adaptive_sampling=False
sc.view_settings.view_transform='Standard'; w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[1].default_value=0
# name: colour, roughness, metal, bump (negative: leather), kind (1 glass, 2 stripes)
MAT=[('body',(.020,.020,.021),.46,0,.10,0),('rubber',(.014,.014,.0145),.66,0,-.55,0),('black',(.011,.011,.012),.28,0,.03,0),('silver',(.66,.655,.64),.33,1,.05,0),('leather',(.013,.013,.013),.52,0,-1,0),('lwhite',(.74,.725,.68),.40,0,.05,0),
 ('ribs',(.017,.017,.018),.60,0,.08,0),('red',(.62,.012,.014),.38,0,0,0),('ink',(.80,.80,.78),.5,0,0,0),('steel',(.70,.69,.67),.24,1,.03,0),('gold',(.95,.66,.27),.25,1,0,0),('inner',(.005,.005,.006),.75,0,0,0),('glass',(.004,.004,.006),.04,0,0,1),
 ('sensor',(.045,.085,.13),.12,.8,0,1),('titan',(.74,.73,.70),.17,1,0,0),('pearl',(.80,.795,.77),.24,0,0,0),('graph',(.030,.031,.034),.50,0,.06,0),('stripe',(.022,.023,.026),.42,0,0,2),('orange',(.90,.26,.02),.45,0,0,0),('grey',(.30,.30,.30),.4,0,0,0),
 ('dim',(.16,.16,.16),.5,0,0,0),('logo',(.60,.595,.575),.10,1,0,0),('tring',(.62,.60,.55),.30,1,.04,0),('inkd',(.03,.03,.03),.5,0,0,0),('blue',(.10,.35,.75),.5,0,0,0),('green',(.05,.55,.30),.5,0,0,0),('screen',(.02,.02,.02),.08,0,0,0),('wood',(.12,.066,.036),.55,0,0,0),('card',(.03,.028,.026),.6,0,0,0),('led',(.8,.7,.5),.6,0,0,0)]
MI={m[0]:i for i,m in enumerate(MAT)}; MT={}
for n,c,r,me,b,k in MAT:
    m=bpy.data.materials.new(n); m.use_nodes=True; q=m.node_tree.nodes['Principled BSDF']; q.inputs['Base Color'].default_value=(*c,1); q.inputs['Roughness'].default_value=r; q.inputs['Metallic'].default_value=me if MODE=='look' else 0; q.inputs['Specular IOR Level'].default_value=.5 if MODE=='look' else 0
    if MODE!='look' and me: q.inputs['Base Color'].default_value=(*[x*.7 for x in c],1)
    MT[n]=m
CUR=[]
def act(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
def reg(o,mt,smooth=.6):
    if o.name not in sc.collection.objects: sc.collection.objects.link(o)
    o.data.materials.clear(); o.data.materials.append(MT[mt]); act(o)
    if smooth: bpy.ops.object.shade_smooth_by_angle(angle=smooth)
    CUR.append(o); return o
def mesh(name,V,F,mt,smooth=.6,fix=True):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(map(float,v)) for v in V],[],F)
    if fix: bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    return reg(bpy.data.objects.new(name,me),mt,smooth)
def mod(o,kind,**k):
    act(o); m=o.modifiers.new('m',kind)
    for a,b in k.items(): setattr(m,a,b)
    bpy.ops.object.modifier_apply(modifier='m'); return o
def turn(o,axis,ang,about=(0,0,0)): o.data.transform(Matrix.Translation(about)@Matrix.Rotation(ang,4,axis)@Matrix.Translation(-Vector(about))); return o
def move(o,v): o.data.transform(Matrix.Translation(v)); return o
def chamfer(pr,c):
    out=[]; n=len(pr)
    for i in range(n):
        a,b,d=Vector(pr[i-1]),Vector(pr[i]),Vector(pr[(i+1)%n]); u,v=a-b,d-b; k=min(c,u.length*.4,v.length*.4); s=(u.normalized()+v.normalized())
        out+= [tuple(b+u.normalized()*k),tuple(b+s*k*.29),tuple(b+v.normalized()*k)] if s.length>.05 else [tuple(b)]
    return out
def lathe(pr,mt,c=.04,seg=96,ribs=None,kind='rib',front=False,at=(0,0,0),smooth=.6):
    """outline of (radius, height) round the z axis (front: height towards the viewer); ribs=(z0,z1,count,depth)"""
    if c: pr=chamfer(pr,c)
    if ribs:
        z0,z1,cnt,dep=ribs; seg=cnt*(6 if kind=='rib' else 4); q=[]
        for i,a in enumerate(pr):
            b=pr[(i+1)%len(pr)]; q.append(a)
            if abs(a[1]-b[1])>.05 and max(a[1],b[1])>z0 and min(a[1],b[1])<z1 and min(a[0],b[0])>max(x[0] for x in pr)*.93:
                n=2 if kind=='rib' else max(2,int(abs(z1-z0)*cnt/12)); zs=[z0,z0+.05]+[z0+(z1-z0)*k/(n+1) for k in range(1,n+1)]+[z1-.05,z1]; zs=[z for z in zs if min(a[1],b[1])<z<max(a[1],b[1])]; zs=zs if b[1]>a[1] else zs[::-1]
                q+=[(a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]),z) for z in zs]
        pr=q
    P=len(pr); V=[]; F=[]
    for k in range(seg):
        a=k/seg*math.tau
        for r,z in pr:
            if ribs and z0+.04<z<z1-.04 and r>max(x[0] for x in pr)*.93:
                if kind=='rib': t=(k%6)/6; r-=dep*(1 if t in(0,1/6,5/6) else 0)
                else: t=(k%4)/4; j=int(round((z-z0)/(z1-z0)*max(2,int(abs(z1-z0)*cnt/12)))); r-=dep*(abs(((t+j*.5)%1)-.5)*2)
            V.append((r*math.sin(a),-z,r*math.cos(a)) if front else (r*math.sin(a),-r*math.cos(a),z))
    for k in range(seg):
        for i in range(P): j=(i+1)%P; F.append((k*P+i,((k+1)%seg)*P+i,((k+1)%seg)*P+j,k*P+j))
    o=mesh('lathe',V,F,mt,smooth); return move(o,at)
def tube(ri,ro,z0,z1,mt,c=.03,**k): return lathe([(ri,z0),(ro,z0),(ro,z1),(ri,z1)],mt,c,**k)
def disc(r,z,mt,dome=0,**k): n=14; return lathe([(r*i/n if i else 1e-4,z+dome*(1-(i/n)**2)) for i in range(n+1)]+[(r,z-.02),(1e-4,z-.02)],mt,0,smooth=1.2,**k)
def box(loc,size,mt,bev=.05,seg=3,rot=None,taper=None,smooth=.6):
    x,y,z=[s/2 for s in size]; tx,ty=taper or (1,1); V=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x*tx,-y*ty,z),(x*tx,-y*ty,z),(x*tx,y*ty,z),(-x*tx,y*ty,z)]
    o=mesh('box',V,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],mt,0)
    if bev: mod(o,'BEVEL',width=bev,segments=seg,limit_method='ANGLE',angle_limit=.5)
    if smooth: act(o); bpy.ops.object.shade_smooth_by_angle(angle=smooth)
    if rot: o.data.transform(rot.to_4x4() if isinstance(rot,Matrix) else Matrix.Rotation(rot[1],4,rot[0]))
    return move(o,loc)
def rrect(w,h,r,n=10,rs=None):
    rs=rs or (r,)*4; P=[]
    for (sx,sz,a0),q in zip(((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)),rs):
        for k in range(n+1): a=math.radians(a0+90*k/n); P.append((sx*(w/2-q)+q*math.cos(a),sz*(h/2-q)+q*math.sin(a)))
    return P
def slab(P,y0,y1,mt,bev=.03,seg=3,plane='xz',smooth=.6):
    """outline in x and z pushed from y0 (front) to y1; plane xy: outline seen from above, y0..y1 are heights"""
    n=len(P); f=(lambda q,y:(q[0],y,q[1])) if plane=='xz' else (lambda q,y:(q[0],q[1],y)); V=[f(q,y0) for q in P]+[f(q,y1) for q in P]
    o=mesh('slab',V,[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],mt,0)
    if bev: mod(o,'BEVEL',width=bev,segments=seg,limit_method='ANGLE',angle_limit=.9)
    act(o); bpy.ops.object.shade_smooth_by_angle(angle=smooth); return o
def cyl(loc,r,h,mt,axis='z',c=.04,seg=48,**k):
    o=lathe([(1e-4,-h/2),(r,-h/2),(r,h/2),(1e-4,h/2)],mt,0 if c==0 else c,seg,**k)
    if axis=='y': turn(o,'X',math.pi/2)
    if axis=='x': turn(o,'Y',math.pi/2)
    return move(o,loc)
def cut(o,tool,op='DIFFERENCE'):
    CUR.remove(tool); mod(o,'BOOLEAN',object=tool,operation=op,solver='EXACT'); bpy.data.objects.remove(tool); act(o); bpy.ops.object.shade_smooth_by_angle(angle=.6); return o
def blob(parts,mt,voxel=.08,it=8,tris=16000):
    act(parts[0]); [o.select_set(True) for o in parts]; bpy.ops.object.join(); o=parts[0]
    for q in parts[1:]: CUR.remove(q)
    mod(o,'REMESH',mode='VOXEL',voxel_size=voxel); mod(o,'SMOOTH',factor=.5,iterations=it); n=len(o.data.polygons)*2; mod(o,'DECIMATE',ratio=min(1,tris/n)); o.data.materials.clear(); o.data.materials.append(MT[mt]); act(o); bpy.ops.object.shade_smooth_by_angle(angle=1.0); return o
FN={k:bpy.data.fonts.load('/usr/share/fonts/truetype/liberation/LiberationSans-%s.ttf'%k) for k in('Regular','Bold')}; FN['Narrow']=bpy.data.fonts.load('/usr/share/fonts/truetype/liberation/LiberationSansNarrow-Regular.ttf')
def text(s,size,mt,font='Regular',space=1,align='CENTER'):
    cu=bpy.data.curves.new('t','FONT'); cu.body=s; cu.size=size; cu.align_x=align; cu.align_y='CENTER'; cu.resolution_u=2; cu.font=FN[font]; cu.space_character=space; o=bpy.data.objects.new('t',cu); sc.collection.objects.link(o); act(o); bpy.ops.object.convert(target='MESH'); o=bpy.context.object; o.data.transform(Matrix.Rotation(math.pi/2,4,'X')); return reg(o,mt,0)
def logo(n,wide,mt,only=None):
    b=set(bpy.data.objects); bpy.ops.import_curve.svg(filepath=D+'logos/%s.svg'%n); new=[o for o in bpy.data.objects if o not in b]
    for o in new:
        o.data.resolution_u=4; o.data.dimensions='2D'; o.data.fill_mode='BOTH'
    bpy.context.view_layer.update(); L=[]
    for o in new: me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); me.transform(o.matrix_world); L.append(me)
    bm=bmesh.new(); [bm.from_mesh(me) for me in L]; bmesh.ops.triangulate(bm,faces=bm.faces); me=bpy.data.meshes.new(n); bm.to_mesh(me); bm.free()
    for o in new: bpy.data.objects.remove(o)
    v=np.array([q.co for q in me.vertices]); lo,hi=v.min(0),v.max(0); k=wide/(hi[0]-lo[0]); me.transform(Matrix.Rotation(math.pi/2,4,'X')@Matrix.Scale(k,4)@Matrix.Translation(-Vector((lo+hi)/2))); return reg(bpy.data.objects.new(n,me),mt,0)
def facing(o,want=(0,-1,0)):      # flat signs look to the viewer
    bm=bmesh.new(); bm.from_mesh(o.data)
    for f in bm.faces:
        if f.normal.dot(Vector(want))<0: f.normal_flip()
    bm.to_mesh(o.data); bm.free(); return o
def fine(o,l):
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.triangulate(bm,faces=bm.faces)
    for _ in range(6):
        e=[e for e in bm.edges if e.calc_length()>l]
        if not e: break
        bmesh.ops.subdivide_edges(bm,edges=e,cuts=1); bmesh.ops.triangulate(bm,faces=[f for f in bm.faces if len(f.verts)>3])
    bm.to_mesh(o.data); bm.free(); return o
def on(o,target,at,off=.03,dir=(0,1,0),far=20):      # lay a flat sign on a curved surface: straight along dir
    facing(o); move(o,at); fine(o,.16); T=BVHTree.FromObject(target,bpy.context.evaluated_depsgraph_get()); d=Vector(dir); mod(o,'TRIANGULATE')
    for v in o.data.vertices:
        h=T.ray_cast(v.co-d*far,d); v.co=(h[0]-d*off) if h[0] else v.co
    return o
def wrap(o,r,z,mid=0,off=.012):      # a sign round a barrel (axis z), mid: angle from the front
    facing(o)
    bm=bmesh.new(); bm.from_mesh(o.data); bm.to_mesh(o.data); bm.free()
    for v in o.data.vertices: a=v.co.x/r+mid; q=r+off if not callable(r) else r(v.co.z+z)+off; v.co=(q*math.sin(a),-q*math.cos(a),v.co.z+z)
    o.data.update(); return o
def ringtext(s,r,y,size,mt,mid,at,font='Regular',space=1.0,up=1):      # round the front of a lens
    o=text(s,size,mt,font,space); facing(o)
    for v in o.data.vertices: a=mid+up*v.co.x/r; q=r+up*v.co.z; v.co=(q*math.sin(a),-y,q*math.cos(a))
    o.data.update(); facing(o); return move(o,at)

ITEMS={}
def done(n,x,row,rot=0,y=-.235,k=.041,tilt=None):
    global CUR
    z={0:.02,1:-.90}[row]; M=Matrix.Translation((x,y,z))@Matrix.Rotation(rot,4,'Z')@Matrix.Scale(k,4)
    act(CUR[0]); [o.select_set(True) for o in CUR]; bpy.ops.object.join(); o=CUR[0]; o.name=n
    if MODE=='bake':      # enough corners for the light
        bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.triangulate(bm,faces=bm.faces)
        for _ in range(3):
            e=[e for e in bm.edges if e.calc_length()>1.1]
            if e: bmesh.ops.subdivide_edges(bm,edges=e,cuts=1); bmesh.ops.triangulate(bm,faces=[f for f in bm.faces if len(f.verts)>3])
        bm.to_mesh(o.data); bm.free()
    o.data.transform(M); ITEMS[n]=o; o['k']=k; CUR=[]; o.data.calc_loop_triangles(); v=np.array([q.co for q in o.data.vertices]); print('ITEM',n,len(o.data.loop_triangles),v.min(0).round(3),v.max(0).round(3)); return o

# ═════════ Fujifilm X100V
def x100v():
    end=lambda w,d,r:[(x,y+1.6) for x,y in rrect(w,d,r,14)]
    slab(end(12.62,3.05,1.35),.80,5.25,'leather',.03,2,'xy'); slab(end(12.8,3.2,1.42),0,.92,'silver',.16,4,'xy'); slab(end(12.74,3.12,1.38),5.10,5.22,'inner',0,1,'xy'); top=slab(end(12.8,3.2,1.42),5.20,6.62,'silver',.20,5,'xy')
    slab([(x+2.55,y+1.6) for x,y in rrect(7.66,3.1,1.36,12,(1.36,.35,.35,1.36))],6.4,6.98,'silver',.16,4,'xy')
    # finder window, flash, lamp
    slab([(x+4.62,z+6.02) for x,z in rrect(2.30,1.26,.16)],-.07,.3,'silver',.05,3); slab([(x+4.62,z+6.02) for x,z in rrect(2.06,1.04,.10)],-.085,.1,'black',.01,1); slab([(x+4.40,z+6.02) for x,z in rrect(1.30,.80,.06)],-.10,.1,'glass',.01,1); slab([(x+5.33,z+6.02) for x,z in rrect(.36,.62,.05)],-.095,.1,'inner',0,1)
    slab([(x+.55,z+6.10) for x,z in rrect(1.55,.74,.12)],-.05,.2,'black',.02,2); slab([(x+.55,z+6.10) for x,z in rrect(1.36,.56,.08)],-.075,.1,'grey',.02,2)
    for i in range(7): box((.55,-.08,5.88+i*.073),(1.30,.02,.022),'ink',0)
    cyl((-1.02,-.02,6.12),.17,.10,'glass','y',.02,28); cyl((2.52,-.03,6.10),.14,.10,'black','y',.02,24)
    # lens
    c=(-.45,0,3.12); f=dict(front=True,at=c)
    tube(2.0,3.02,-.2,.20,'silver',.07,seg=96,**f); tube(2.0,2.90,.20,.30,'black',.02,seg=96,**f); lathe([(2.0,.30),(2.84,.30),(2.84,.86),(2.0,.86)],'silver',.05,ribs=(.40,.78,88,.045),**f)
    for s in(-1,1): o=box((0,0,0),(.95,.40,.42),'silver',.13,3); move(o,(c[0]+s*2.86,-.58,c[2]+.30*s))
    tube(1.9,2.62,.86,.98,'black',.02,seg=96,**f); lathe([(1.9,.98),(2.74,.98),(2.74,1.46),(1.9,1.46)],'silver',.05,ribs=(1.06,1.40,110,.04),kind='dia',**f); tube(1.9,2.60,1.46,1.56,'black',.02,seg=96,**f); lathe([(2.18,1.56),(2.66,1.56),(2.66,1.98),(2.58,2.06),(2.26,2.06),(2.18,1.90)],'silver',.03,96,**f)
    st=[(2.20,1.94),(2.20,1.5)]+[q for i in range(5) for q in((1.98-.16*i,1.80-.10*i),(1.98-.16*i,1.71-.10*i))]+[(1.1,1.2),(1.1,1.0),(2.2,1.0)]; lathe(st,'black',0,96,**f); disc(1.17,1.18,'glass',.20,seg=64,**f); tube(1.14,1.24,1.18,1.27,'black',.02,seg=64,**f)
    ringtext('FUJINON ASPHERICAL LENS',2.09,1.812,.21,'ink',0,c,space=1.12); ringtext('SUPER EBC  f=23mm 1:2',2.09,1.812,.21,'ink',math.pi,c,space=1.12,up=-1) if False else ringtext('SUPER EBC  f=23mm  1:2',2.09,1.812,.21,'ink',math.pi,c,space=1.12)
    for i,s in enumerate(('A','2','2.8','4','5.6','8','11','16')): a=(i-4)*.24; o=text(s,.25,'inkd'); facing(o); [setattr(v,'co',Vector((v.co.x,v.co.z*.95,0))) for v in o.data.vertices]; o.data.transform(Matrix.Rotation(a,4,'Y')@Matrix.Translation((c[0],-.62,0)) if False else Matrix.Translation(c)@Matrix.Rotation(a,4,'Y')@Matrix.Translation((0,-.33,2.86))); facing(o,(0,0,1))
    # controls
    cyl((-3.35,-.10,5.42),.46,.26,'silver','y',.05); box((-3.35,-.28,5.05),(.24,.16,.92),'silver',.07,3); cyl((-3.35,-.26,5.42),.10,.10,'red','y',.02,24)
    cyl((-5.05,.42,5.62),.62,.44,'silver','z',.05,ribs=(-.17,.17,44,.05))
    cyl((-2.75,1.55,6.92),1.02,.62,'silver','z',.05,ribs=(-.26,.24,72,.04),kind='dia'); cyl((-5.10,1.95,6.92),.82,.58,'silver','z',.05,ribs=(-.24,.22,60,.04),kind='dia'); cyl((-4.45,.62,6.78),.56,.34,'silver','z',.05,ribs=(-.13,.12,40,.03)); cyl((-4.45,.62,7.0),.36,.18,'steel','z',.06)
    for s,x in((-1,-6.42),(1,6.42)): lathe([(.16,-.05),(.30,-.05),(.30,.05),(.16,.05)],'steel',.02,28,at=(x+s*.18,1.4,5.0)); box((x,1.4,5.0),(.22,.34,.34),'silver',.05,2)
    # hot shoe
    box((.55,1.6,7.04),(1.95,1.85,.10),'black',.02,1); [box((.55+s*.90,1.6,7.16),(.16,1.85,.22),'silver',.02,1) for s in(-1,1)]; [box((.55+s*.78,1.6,7.25),(.40,1.85,.05),'silver',.01,1) for s in(-1,1)]

    return done('x100v',-.90,0,math.radians(-9))

# ═════════ Canon EOS R6 Mark III
def r6():
    X=1.75; Z=3.68
    parts=[box((0,.45,3.55),(13.3,3.9,7.1),'body',.95,5),box((-5.30,-1.9,3.45),(3.2,4.9,6.8),'body',.78,6,taper=(.98,.94)),box((-4.6,-.9,3.3),(3.6,2.4,6.2),'body',.7,5),box((-5.25,-1.3,6.72),(3.1,3.6,.8),'body',.35,4),box((X,.15,7.35),(6.6,4.2,3.5),'body',.55,4,taper=(.60,.72)),box((X,.35,8.85),(3.5,2.9,1.0),'body',.25,3,taper=(.94,.94)),cyl((X,-1.4,Z),3.72,2.0,'body','y',.42,72),box((X,-1.45,6.2),(5.6,1.5,2.9),'body',.6,4,taper=(.62,1)),box((-4.5,.2,6.95),(3.9,3.4,.75),'body',.35,3),box((5.35,.5,6.75),(2.6,3.2,.95),'body',.35,3),box((5.75,-.9,3.1),(1.9,1.5,5.2),'body',.6,4),box((X,2.9,7.6),(3.4,1.9,2.3),'body',.35,3)]
    b=blob(parts,'body',.075,9,20000); cut(b,cyl((X,-2.4,Z),2.95,5.4,'body','y',0,96))
    # rubber skin: a slightly larger copy of the body, only where the real one has it
    sk=bpy.data.objects.new('skin',b.data.copy()); sc.collection.objects.link(sk); CUR.append(sk); sk.data.materials.clear(); sk.data.materials.append(MT['rubber'])
    N=[v.normal.copy() for v in sk.data.vertices]; [setattr(v,'co',v.co+n*.045) for v,n in zip(sk.data.vertices,N)]; s2=bpy.data.objects.new('skin2',sk.data.copy()); sc.collection.objects.link(s2); CUR.append(s2)
    cut(sk,slab([(-7.6,.30),(-3.75,.30),(-2.95,1.2),(-2.75,5.75),(-4.2,5.75),(-5.4,5.35),(-7.6,5.15)],-6,1.9,'rubber',0,1),'INTERSECT'); cut(s2,slab([(4.95,.30),(7.6,.30),(7.6,5.2),(6.3,5.2),(5.55,4.75),(5.75,3.0),(5.6,1.9)],-6,1.9,'rubber',0,1),'INTERSECT')
    f=dict(front=True,at=(X,0,Z)); lathe([(2.66,1.2),(3.24,1.2),(3.24,2.52),(2.66,2.52)],'steel',.05,112,**f); tube(3.22,3.42,1.9,2.40,'body',.05,seg=112,**f); lathe([(2.58,-.6),(2.72,-.6),(2.72,2.46),(2.58,2.46)],'inner',.02,96,**f); disc(2.75,-.2,'inner',seg=64,**f)
    for i in range(3):      # bayonet
        a0=i*math.tau/3+.55; V=[];F=[]; n=20
        for k in range(n+1):
            a=a0+k/n*.95
            for r,y in((2.44,2.30),(2.62,2.30),(2.62,2.42),(2.44,2.42)): V.append((X+r*math.sin(a),-y,Z+r*math.cos(a)))
        for k in range(n): F+=[(k*4+j,k*4+(j+1)%4,k*4+4+(j+1)%4,k*4+4+j) for j in range(4)]
        mesh('tab',V,F+[(0,1,2,3),(n*4+3,n*4+2,n*4+1,n*4)],'steel',.5)
    for i in range(5): a=i/5*math.tau+.62; cyl((X+2.95*math.sin(a),-2.53,Z+2.95*math.cos(a)),.17,.05,'steel','y',.02,20); box((X+2.95*math.sin(a),-2.56,Z+2.95*math.cos(a)),(.20,.02,.035),'inner',0,1,('Y',a*1.7))
    box((X,-2.535,Z+2.95),(.16,.03,.46),'red',.01,1)
    slab([(x+X,z+Z) for x,z in rrect(4.5,3.4,.25)],-.30,-.05,'inner',.03,1); slab([(x+X,z+Z) for x,z in rrect(3.62,2.42,.04)],-.36,-.1,'sensor',.01,1)
    for i in range(12): a=math.pi+(i-5.5)*.085; cyl((X+2.30*math.sin(a),-1.9,Z+2.30*math.cos(a)),.062,.34,'gold','y',.02,14)
    lathe([(2.12,1.55),(2.60,1.55),(2.60,1.80),(2.12,1.80)],'black',.03,96,**f)
    # signs
    on(logo('canon',2.75,'ink'),b,(X,0,7.98)); on(text('EOS',.70,'dim','Regular',.95),b,(5.52,0,6.40)); on(text('R6',.78,'ink','Bold'),b,(5.60,0,5.72)); on(text('Mark III',.36,'ink','Regular'),b,(5.66,0,5.24))
    # controls
    def up(x,y,z,r,h,m='black',**k): return cyl((x,y,z),r,h,m,'z',.06,**k)
    s=Matrix.Rotation(math.radians(24),4,'X')
    for r,h,z,m in((.80,.20,-.02,'black'),(.60,.22,.10,'steel'),(.545,.24,.13,'black')): o=cyl((0,0,z),r,h,m,'z',.06); o.data.transform(Matrix.Translation((-5.38,-3.25,6.78))@s)
    cyl((-5.38,-1.75,6.95),.62,1.25,'ribs','x',.05,ribs=(-.5,.5,30,.06)); up(-3.95,.7,7.62,.86,.72,'ribs',ribs=(-.30,.28,44,.05),kind='dia'); up(-3.95,.7,8.0,.60,.08); up(-1.92,.1,7.68,1.12,.82,'ribs',ribs=(-.34,.32,60,.05),kind='dia'); up(-1.92,.1,8.12,.84,.08); up(5.15,.5,7.42,.86,.62,'ribs',ribs=(-.25,.23,44,.05),kind='dia')
    for i,(t,m) in enumerate((('M','ink'),('Av','ink'),('Tv','ink'),('P','ink'),('Fv','ink'),('A+','green'),('C1','blue'))): a=(i-3)*.62; o=text(t,.30,m,'Bold'); o.data.transform(Matrix.Translation((-1.92,.1,8.165))@Matrix.Rotation(-a,4,'Z')@Matrix.Translation((0,-.62,0))@Matrix.Rotation(-math.pi/2,4,'X')); facing(o,(0,0,1))
    cyl((-2.55,-1.62,6.55),.30,.16,'glass','y',.03,28); cyl((-2.35,-2.05,1.55),.46,.16,'black','y',.05,36)
    rb=box((5.55,-2.0,3.72),(1.0,.5,1.35),'black',.16,3); cyl((5.40,-1.75,6.05),.01,.01,'inner','y',0,8)
    for sx in(-1,1): o=lathe([(.20,-.06),(.40,-.06),(.40,.06),(.20,.06)],'steel',.03,28); turn(o,'Y',math.pi/2); move(o,(sx*6.78,.2,6.45))
    box((X,.2,9.42),(2.0,1.95,.10),'black',.02,1); [box((X+q*.93,.2,9.56),(.16,1.95,.24),'steel',.02,1) for q in(-1,1)]; [box((X+q*.80,.2,9.66),(.42,1.95,.05),'steel',.01,1) for q in(-1,1)]
    return done('r6',-.02,0,math.radians(10),-.215)

# ═════════ rear cap of the EF mount, on which both lenses stand
def cap():
    lathe([(1e-4,0),(3.45,0),(3.52,.10),(3.52,1.25),(3.40,1.42),(1e-4,1.42)],'black',.05,ribs=(.14,1.16,40,.10)); return 1.42
# ═════════ Canon EF 70-300mm f/4-5.6L IS USM
def ef():
    h=cap(); Q=lambda pr:[(r,z+h) for r,z in pr]; T=lambda z:z+h
    tube(1e-4,3.42,T(-.05),T(.16),'steel',.02,seg=96); lathe(Q([(1e-4,.14),(3.70,.14),(3.98,.42),(4.10,2.2),(4.12,4.05),(1e-4,4.05)]),'lwhite',.03,104); lathe(Q([(1e-4,4.0),(4.26,4.0),(4.30,4.65),(1e-4,4.65)]),'lwhite',.05,104); tube(1e-4,4.20,T(4.6),T(4.72),'inner',.01,seg=96); lathe(Q([(1e-4,4.70),(4.32,4.70),(4.38,5.55),(1e-4,5.55)]),'lwhite',.05,104)
    lathe(Q([(1e-4,5.55),(4.44,5.55),(4.44,7.55),(1e-4,7.55)]),'ribs',.05,ribs=(T(5.66),T(7.44),84,.075)); lathe(Q([(1e-4,7.55),(4.37,7.55),(4.37,9.55),(1e-4,9.55)]),'lwhite',.05,104); lathe(Q([(1e-4,9.55),(4.45,9.55),(4.45,12.35),(1e-4,12.35)]),'ribs',.05,ribs=(T(9.66),T(12.24),84,.075))
    lathe(Q([(3.9,12.35),(4.45,12.35),(4.45,12.98),(4.30,13.16),(3.9,13.16)]),'lwhite',.04,104); tube(4.2,4.475,T(12.44),T(12.60),'red',.02,seg=104); lathe(Q([(3.55,12.6),(4.02,12.6),(4.02,14.15),(3.92,14.30),(3.70,14.30),(3.55,13.9)]),'black',.03,104); st=[(3.62,14.1)]+[q for i in range(5) for q in((3.55-.10*i,13.85-.15*i),(3.55-.10*i,13.75-.15*i))]+[(3.0,12.9),(3.7,12.9)]; lathe(Q(st),'inner',0,96); disc(3.10,T(13.0),'glass',.32,seg=96)
    # distance window, signs
    r=lambda z:4.0+.05*(z-1.42)
    def patch(a0,a1,z0,z1,m,off): n=26; V=[]; F=[]; [V.extend([((r(z0)+off)*math.sin(a),-(r(z0)+off)*math.cos(a),z0),((r(z1)+off)*math.sin(a),-(r(z1)+off)*math.cos(a),z1)]) for a in[a0+(a1-a0)*i/n for i in range(n+1)]]; [F.append((2*i,2*i+2,2*i+3,2*i+1)) for i in range(n)]; o=mesh('patch',V,F,m,1.2,False); return o
    patch(-.62,.16,T(1.20),T(2.95),'black',.03); patch(-.57,.11,T(1.32),T(2.35),'glass',.045); wrap(logo('canon',1.15,'ink'),4.12,T(2.64),-.23,.05)
    for i,(s,m) in enumerate((('1.2','green'),('2','green'),('5','green'),('∞','ink'))): wrap(text(s,.34,m),4.10,T(2.08),-.48+i*.17,.06)
    for i,s in enumerate(('300','200','100','70')): wrap(text(s,.26,'red'),4.09,T(1.55),-.48+i*.17,.06)
    wrap(text('70-300mm',.66,'inkd','Narrow',1,'LEFT'),4.13,T(2.62),.24,.03); wrap(text('IMAGE STABILIZER',.32,'inkd','Narrow',1.05,'LEFT'),4.10,T(2.08),.24,.03); wrap(text('ULTRASONIC',.32,'inkd','Narrow',1.05,'LEFT'),4.08,T(1.68),.24,.03)
    for i,s in enumerate(('300','200','135','100','70')): wrap(text(s,.42,'inkd'),4.38,T(8.95),(-.86,-.52,-.26,-.04,.24)[i])
    wrap(text('|',.46,'inkd','Bold'),4.38,T(8.15),.0); wrap(text('CANON  ZOOM  LENS  EF  70-300mm  1:4-5.6',.27,'inkd','Regular',1.06),4.46,T(12.80),-.08); wrap(text('L',.27,'red','Bold'),4.46,T(12.80),.575); wrap(text('IS  USM',.27,'inkd','Regular',1.06),4.46,T(12.80),.71)
    for i,z in enumerate((2.55,1.75)): o=box((0,0,0),(.72,.22,.40),'lwhite',.06,2); o.data.transform(Matrix.Rotation(1.52,4,'Z')@Matrix.Translation((0,-4.12,T(z)))); o=box((0,0,0),(.24,.16,.30),'grey',.05,2); o.data.transform(Matrix.Rotation(1.50,4,'Z')@Matrix.Translation((0,-4.24,T(z))))
    return done('ef70300',-.90,1,math.radians(9))
# ═════════ Tamron SP 24-70mm F/2.8 Di VC USD G2
def tam():
    h=cap(); Q=lambda pr:[(r,z+h) for r,z in pr]; T=lambda z:z+h
    tube(1e-4,3.40,T(-.05),T(.12),'steel',.02,seg=96); lathe(Q([(1e-4,.10),(3.52,.10),(3.86,.92),(1e-4,.92)]),'tring',.04,104); lathe(Q([(1e-4,.90),(3.90,.90),(4.28,1.75),(4.30,3.25),(1e-4,3.25)]),'body',.03,104); lathe(Q([(1e-4,3.25),(4.30,3.25),(4.30,4.55),(1e-4,4.55)]),'ribs',.05,ribs=(T(3.34),T(4.46),110,.05)); lathe(Q([(1e-4,4.55),(4.22,4.55),(4.12,5.0),(4.14,5.7),(4.32,6.25),(1e-4,6.25)]),'body',.03,104)
    lathe(Q([(1e-4,6.25),(4.36,6.25),(4.40,7.0),(1e-4,7.0)]),'body',.03,104); lathe(Q([(1e-4,7.0),(4.42,7.0),(4.42,9.55),(1e-4,9.55)]),'ribs',.05,ribs=(T(7.10),T(9.46),84,.075)); lathe(Q([(3.9,9.55),(4.38,9.55),(4.40,10.15),(4.44,10.25),(4.44,10.75),(4.30,10.85),(4.30,11.10),(4.10,11.10),(3.95,10.9)]),'body',.02,104)
    st=[(4.12,11.05)]+[q for i in range(5) for q in((4.02-.10*i,10.75-.13*i),(4.02-.10*i,10.66-.13*i))]+[(3.4,10.0),(4.1,10.0)]; lathe(Q(st),'inner',0,96); disc(3.60,T(10.1),'glass',.42,seg=96)
    def patch(a0,a1,z0,z1,m,r): n=26; V=[]; F=[]; [V.extend([(r*math.sin(a),-r*math.cos(a),z0),(r*math.sin(a),-r*math.cos(a),z1)]) for a in[a0+(a1-a0)*i/n for i in range(n+1)]]; [F.append((2*i,2*i+2,2*i+3,2*i+1)) for i in range(n)]; return mesh('patch',V,F,m,1.2,False)
    patch(-.40,.34,T(1.95),T(2.82),'black',4.32); patch(-.37,.31,T(2.0),T(2.77),'glass',4.335)
    for s,a,m in(('∞',-.02,'ink'),('3',.12,'ink'),('1.5',-.20,'dim')): wrap(text(s,.40,m),4.335,T(2.38),a)
    wrap(text('ft',.30,'ink'),4.30,T(2.60),.44); wrap(text('m',.30,'ink'),4.30,T(2.15),.44); wrap(text('SP 24-70mm F/2.8',.36,'ink','Regular',1.06,'LEFT'),4.30,T(2.62),.62); wrap(text('Di VC USD G2',.36,'ink','Regular',1.06,'LEFT'),4.30,T(2.10),.62)
    wrap(logo('tamron',2.0,'ink'),4.14,T(5.32),0,.03)
    for z,r in((5.95,4.25),(1.45,4.16),(9.95,4.40)): wrap(text('|' if z<9 else '•',.36,'ink','Bold'),r,T(z),0,.02)
    for s,a in(('70',-.86),('50',-.52),('35',-.22),('28',-.02),('24',.14)): wrap(text(s,.36,'ink'),4.39,T(6.62),a+.0)
    for z in(2.55,1.75): o=box((0,0,0),(1.0,.24,.42),'body',.07,2); o.data.transform(Matrix.Rotation(-1.45,4,'Z')@Matrix.Translation((0,-4.30,T(z))))
    return done('tamron',-.02,1,math.radians(6))
# ═════════ DJI Osmo Pocket 3
def pocket():
    P=lambda w,d,r:rrect(w,d,r,8)
    slab(P(3.30,2.85,.62),0,1.85,'graph',.10,3,'xy'); slab(P(3.18,2.72,.55),1.80,1.92,'inner',0,1,'xy'); b=slab(P(3.40,2.95,.66),1.90,9.55,'graph',.14,4,'xy')
    slab([(x,z+5.72) for x,z in rrect(2.52,7.05,.34)],-1.50,-1.3,'stripe',.02,2); slab([(x,z+.95) for x,z in rrect(2.40,1.30,.25)],-1.45,-1.2,'stripe',.02,2); o=facing(logo('dji',.88,'ink')); move(o,(.42,-1.515,2.95)); cyl((0,-1.50,8.72),.07,.04,'inner','y',0,16)
    slab([(x,z+6.9) for x,z in rrect(2.95,4.6,.2)],1.42,1.62,'black',.05,2)
    lathe([(1e-4,9.5),(1.52,9.5),(1.48,9.85),(1.22,10.10),(1e-4,10.10)],'graph',.05,64); lathe([(1e-4,10.10),(1.14,10.10),(1.14,10.68),(1e-4,10.68)],'graph',.08,64)
    # arm: up behind the head, round to the left side
    o=box((0,0,0),(1.25,.62,2.55),'graph',.20,4); turn(o,'X',math.radians(-20)); move(o,(.0,.98,11.35)); cyl((0,1.42,12.62),1.10,.78,'graph','y',.12,56); cyl((0,1.84,12.62),.80,.08,'black','y',.03,48)
    box((-1.12,.72,12.62),(1.9,.95,1.62),'graph',.28,4); cyl((-1.80,-.05,12.62),1.12,.62,'graph','x',.12,56); cyl((-2.13,-.05,12.62),.74,.06,'black','x',.02,48); cyl((1.62,-.05,12.62),1.06,.46,'graph','x',.12,56)
    hd=slab([(x,z+12.62) for x,z in rrect(2.72,2.42,.62)],-1.52,.98,'graph',.22,5); slab([(x,z+12.62) for x,z in rrect(2.18,1.92,.48)],-1.60,-1.3,'black',.06,3); q=dict(front=True,at=(0,0,12.62)); tube(.60,.86,1.50,1.70,'inner',.03,seg=64,**q); disc(.66,1.58,'glass',.10,seg=48,**q); tube(.28,.32,1.655,1.675,'dim',0,seg=40,**q) if False else None
    return done('pocket3',.88,0,math.radians(-24),k=.041)
# ═════════ iPhone Duo, a little open
def duo():
    W,H,Tk=8.23,11.78,.52; a=math.radians(37)
    def leaf(s):
        r=(1.45,.30,.30,1.45) if s>0 else (.30,1.45,1.45,.30); mk=lambda m,g,y0,y1,b=.0,rs=None:slab([(x+s*(W/2+.42),z+H/2) for x,z in rrect(W-2*g,H-2*g,0,12,tuple(max(.05,q-g) for q in(rs or r)))],y0,y1,m,b,3)
        L=[mk('titan',0,0,Tk,.10)]
        if s>0:
            L+=[mk('black',.10,-.035,.1,.03)]; g=.32; P=[(x,z) for x,z in rrect(W-2*g,H-2*g,0,12,tuple(max(.05,q-g) for q in r))]; V=[(x+s*(W/2+.42),-.045,z+H/2) for x,z in P]; o=mesh('scr',V,[tuple(range(len(V)))],'screen',0); facing(o); L+=[o,cyl((s*(W+.42)-1.05,-.055,H-1.05),.25,.02,'black','y',0,28),cyl((s*(W+.42)-1.05,-.066,H-1.05),.11,.02,'glass','y',0,20)]
        else:
            L+=[mk('pearl',.10,-.035,.1,.03)]; cx,cz=-(W+.42)+2.95,H-1.72; L+=[slab([(x+cx,z+cz) for x,z in rrect(5.1,2.62,1.30,14)],-.24,0,'pearl',.09,4)]
            for dx in(-1.20,1.20): q=dict(front=True,at=(cx+dx,0,cz)); L+=[lathe([(.80,.1),(1.08,.1),(1.08,.40),(.80,.40)],'titan',.05,72,**q),disc(1.0,.35,'black',0,seg=48,**q),tube(.50,.86,.34,.372,'inner',.01,seg=64,**q),disc(.52,.36,'glass',.03,seg=48,**q)]
            o=facing(logo('apple',1.62,'logo')); move(o,(-(W/2+.42),-.045,H/2-.1)); L+=[o,cyl((cx+2.02,-.25,cz+.55),.14,.03,'ink','y',.01,20) if False else box((cx,-.245,cz+.98),(.18,.02,.18),'ink',.05,2)]
        for o in L: turn(o,'Z',s*a) if s>0 else turn(o,'Z',-a)
        return L
    leaf(1); leaf(-1)
    lathe([(1e-4,.02),(.56,.02),(.56,H-.02),(1e-4,H-.02)],'titan',.08,56,at=(0,.42,0))
    for z in(2.6,H-2.6): tube(.50,.572,z-.02,z+.02,'dim',0,seg=56,at=(0,.42,0))
    return done('duo',.88,1,math.radians(-7),-.36)
# ═════════ shelf
def shelf():
    global CUR
    W2,H2,t,dp=1.38,.90,.085,.48; C=[]; b=lambda x0,x1,y0,y1,z0,z1,m='wood':C.append(box(((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),(x1-x0,y1-y0,z1-z0),m,0,1))
    b(-W2,W2,0,.02,-H2,H2); b(-W2-t,-W2,-dp,.14,-H2-t,H2+t); b(W2,W2+t,-dp,.14,-H2-t,H2+t); b(-W2,W2,-dp,.14,-H2-t,-H2); b(-W2,W2,-dp,.14,H2,H2+t); b(-W2,W2,-dp+.02,0,-.065,.02)
    for z in(H2,-.065): b(-W2,W2,-.405,-.385,z-.014,z-.002,'led')
    cur=CUR; CUR=[]
    act(cur[0]); [o.select_set(True) for o in cur]; bpy.ops.object.join(); o=cur[0]; o.name='shelf'; return o
only=A[2].split(',') if len(A)>2 else None
for n,f in(('x100v',x100v),('r6',r6),('pocket3',pocket),('ef70300',ef),('tamron',tam),('duo',duo)):
    if not only or n in only: f()
S=shelf()
def area(loc,rot,sx,sy,col,e,spread=math.pi):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.color=col; l.energy=e; l.spread=spread; q=bpy.data.objects.new('a',l); sc.collection.objects.link(q); q.location=loc; q.rotation_euler=rot; return q
WARM=(1,.80,.58)
for z in(.90,-.065): area((0,-.395,z-.018),(math.radians(-20),0,0),2.7,.03,WARM,24)
area((0,-2.6,.6),(math.radians(78),0,0),3.0,2.0,(.80,.86,1),30)      # the room itself: weak and a little cool
area((-2.2,-1.6,1.0),(math.radians(70),0,math.radians(-52)),.8,1.6,(1,.62,.50),14)
if MODE=='look':
    w.node_tree.nodes['Background'].inputs[0].default_value=(.02,.02,.025,1); w.node_tree.nodes['Background'].inputs[1].default_value=1
    cy.use_denoising=True; cy.denoiser='OPTIX'; c=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',c); sc.collection.objects.link(co); sc.camera=co; sc.render.image_settings.file_format='JPEG'; sc.render.image_settings.quality=92
    def shot(n,loc,to,f,W,H): co.location=loc; co.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); c.angle=math.radians(f); sc.render.resolution_x=W; sc.render.resolution_y=H; sc.render.filepath=D+n; bpy.ops.render.render(write_still=True)
    if not only: shot('all.jpg',(0,-3.0,.15),(0,0,0),60,1500,1000)
    for n,o in ITEMS.items():
        v=np.array([q.co for q in o.data.vertices]); m=(v.min(0)+v.max(0))/2; shot('look-%s.jpg'%n,(m[0]+.12,m[1]-1.05,m[2]+.10),tuple(m),34,900,820)
    sys.exit()
bpy.ops.wm.save_as_mainfile(filepath=D+'gear.blend')
exec(open(D+'gearbake.py').read())

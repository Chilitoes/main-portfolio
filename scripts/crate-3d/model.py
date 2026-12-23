# Crate, sideboard and turntable: shapes, baked light, own small file.
# blender -b -P model.py -- outdir <view|bake> size samples      Page axes: x right, y up, z towards you, cm. Blender: (x, -z, y).
import bpy, bmesh, sys, math, json, gzip, random, os, numpy as np
from mathutils import Matrix, Vector
A=sys.argv[sys.argv.index('--')+1:]; OUT=A[0]; MODE=A[1]; SIZE=int(A[2]); SPP=int(A[3]); HDR='/mnt/hdd/cache/polyhaven/small_empty_room_1.hdr'
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; random.seed(7)
OAK,WALNUT,WALL,DECK,RUBBER,ALU,BLACK,ACCENT,DARK,END,PRINT,PLATE=range(12)
SPEC={OAK:('oak',.42,0),WALNUT:('walnut',.36,0),WALL:((.80,.775,.735),.9,0),DECK:((.028,.028,.030),.42,0),RUBBER:((.018,.018,.018),.7,0),ALU:((.80,.80,.79),.26,1),BLACK:((.016,.016,.017),.28,0),ACCENT:((.85,.10,.02),.4,0),DARK:((.17,.17,.18),.32,1),END:('oak',.6,0),PRINT:((.62,.61,.58),.6,0),PLATE:((.82,.82,.81),.2,1)}
mats={}
for k,(c,r,me) in SPEC.items():
    m=bpy.data.materials.new(str(k)); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=n['Principled BSDF']; b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=me
    if isinstance(c,str):
        t=n.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(f'{OUT}/{c}.png',check_existing=True); t.extension='MIRROR'; u=n.new('ShaderNodeUVMap'); u.uv_map='wood'; l.new(u.outputs[0],t.inputs[0]); x=n.new('ShaderNodeMixRGB'); x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; a=n.new('ShaderNodeAttribute'); a.attribute_name='tone'
        l.new(t.outputs[0],x.inputs[1]); l.new(a.outputs['Color'],x.inputs[2]); l.new(x.outputs[0],b.inputs['Base Color'])
        bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.12; bp.inputs['Distance'].default_value=.05; l.new(t.outputs[0],bp.inputs['Height']); l.new(bp.outputs[0],b.inputs['Normal'])
    else: b.inputs['Base Color'].default_value=(*c,1)
    mats[k]=m
P3=lambda x,y,z:Vector((x,-z,y)); parts={'back':[],'front':[],'arm':[]}
def done(o,part,mat,grain='x',tone=None,off=None):
    o.data.materials.clear(); o.data.materials.append(mats[mat]); o['mat']=mat; o['grain']=grain; o['off']=(random.random()*3,random.random()*3); o['tone']=round((tone if tone is not None else random.uniform(.86,1.06) if mat==OAK else random.uniform(.50,.60) if mat==END else 1)*10)/10 if mat not in (OAK,END) else (tone if tone is not None else random.uniform(.88,1.08) if mat==OAK else random.uniform(.52,.64)); parts[part].append(o); return o
def pick(o): bpy.context.view_layer.objects.active=o; [x.select_set(False) for x in bpy.context.selected_objects]; o.select_set(True)
def bake_in(o):
    pick(o); bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    for m in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
def bevel(o,w,seg=3,ang=30):
    if not w: return
    m=o.modifiers.new('b','BEVEL'); m.width=w; m.segments=seg; m.limit_method='ANGLE'; m.angle_limit=math.radians(ang); m.harden_normals=True; pick(o); bpy.ops.object.shade_smooth(); bake_in(o)
def cut(o,*cs):
    for c in cs: m=o.modifiers.new('c','BOOLEAN'); m.object=c; m.operation='DIFFERENCE'; m.solver='EXACT'; bake_in(o); bpy.data.objects.remove(c)
def raw(x0,x1,y0,y1,z0,z1):
    bpy.ops.mesh.primitive_cube_add(size=1,location=P3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)); o=bpy.context.object; o.scale=(x1-x0,z1-z0,y1-y0); bake_in(o); return o
def box(part,mat,x0,x1,y0,y1,z0,z1,bev=.2,seg=3,grain='x',cuts=(),corner=0,cseg=8,tone=None):
    o=raw(x0,x1,y0,y1,z0,z1)
    if corner:
        b=bmesh.new(); b.from_mesh(o.data); e=[q for q in b.edges if abs((q.verts[0].co-q.verts[1].co).normalized().z)>.99]; bmesh.ops.bevel(b,geom=e,offset=corner,segments=cseg,profile=.5,affect='EDGES'); b.to_mesh(o.data); b.free()
    if cuts: cut(o,*cuts)
    bevel(o,bev,seg); return done(o,part,mat,grain,tone)
def keep(o,*dirs):
    b=bmesh.new(); b.from_mesh(o.data); ds=[P3(*d) for d in dirs]; bmesh.ops.delete(b,geom=[f for f in b.faces if not any(f.normal.dot(d)>.05 for d in ds)],context='FACES'); b.to_mesh(o.data); b.free(); return o
def lathe(part,mat,cx,cz,prof,n=96,smooth=35,y0=0):
    vs=[];fs=[];k=len(prof)
    for i in range(n):
        a=2*math.pi*i/n
        for r,y in prof: vs.append(P3(cx+math.cos(a)*r,y0+y,cz+math.sin(a)*r))
    for i in range(n):
        for j in range(k-1): fs.append((i*k+j,i*k+j+1,((i+1)%n)*k+j+1,((i+1)%n)*k+j))
    me=bpy.data.meshes.new('l'); me.from_pydata(vs,[],fs); me.validate(); o=bpy.data.objects.new('l',me); sc.collection.objects.link(o); pick(o)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=1e-4); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(smooth)); return done(o,part,mat)
def turned(part,mat,p,q,prof,n=40):  # lathe along any axis; prof: (radius, 0..1 along p->q)
    p,q=P3(*p),P3(*q); L=(q-p).length; o=lathe(part,mat,0,0,[(r,t*L) for r,t in prof],n); o.data.transform((q-p).to_track_quat('Z','Y').to_matrix().to_4x4()); o.data.transform(Matrix.Translation(p)); o.data.update(); return o
def rod(part,mat,p,q,r,n=28,bev=.1):
    L=(P3(*q)-P3(*p)).length; b=min(bev,r*.45)/L; c=min(bev,r*.45); return turned(part,mat,p,q,[(0,0),(r-c,0),(r-c*.3,b*.3),(r,b),(r,1-b),(r-c*.3,1-b*.3),(r-c,1),(0,1)],n)
def pipe(part,mat,pts,r,n=12):
    cu=bpy.data.curves.new('p','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=max(1,n//4); cu.resolution_u=6; s=cu.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for b,p in zip(s.bezier_points,pts): b.co=P3(*p); b.handle_left_type=b.handle_right_type='AUTO'
    cu.use_fill_caps=True; o=bpy.data.objects.new('p',cu); sc.collection.objects.link(o); pick(o); bpy.ops.object.convert(target='MESH'); o=bpy.context.object; bpy.ops.object.shade_smooth(); return done(o,part,mat)
def text(part,mat,s,x,y,z,size,align='CENTER'):
    f=bpy.data.curves.new('t','FONT'); f.body=s; f.size=size; f.align_x=align; f.align_y='CENTER'; f.resolution_u=2; f.space_character=1.12; o=bpy.data.objects.new('t',f); o.location=P3(x,y,z); sc.collection.objects.link(o); pick(o); bpy.ops.object.convert(target='MESH'); o=bpy.context.object; bake_in(o); return done(o,part,mat)

# ───────── room and sideboard
for i,q in enumerate(((-150,200,-3,80),(-190,-150,-3,170),(200,290,-3,170),(-150,200,80,170))): o=keep(raw(*q,-37,-35),(0,0,1)); done(o,'back',WALL)
keep(box('back',WALNUT,-190,290,-2.4,0,-34.6,27.5,.35,3,tone=1),(0,1,0),(0,0,1))
keep(box('back',BLACK,-190,290,-3.2,-2.4,-30,25.4,0),(0,0,1)); keep(box('back',BLACK,-190,290,-66,-3.2,-30,19.5,0),(0,0,1))
for i in range(5):
    x=-172+i*92; keep(box('back',WALNUT,x+.18,x+91.82,-30,-3.3,20,26.4,.18,2,tone=random.uniform(.86,1.0)),(0,0,1),(0,1,0)); keep(box('back',WALNUT,x+.18,x+91.82,-60,-30.4,20,26.4,.18,2,tone=random.uniform(.84,.98)),(0,0,1),(0,1,0))
keep(box('back',WALNUT,-190,290,-66,-60.4,18,25.6,.1,1,tone=.8),(0,0,1)); keep(raw(-190,290,-262,-66,-34,-33),(0,0,1)); done(bpy.context.object,'back',BLACK)
# ───────── crate: solid oak, finger joints, sides that sweep down to a low front
X0,X1=59,60.6; ZB,ZF=-21.6,18.4; TH=1.6; LIP=8.0; HI=22.4; FG=LIP/5
def side(s):
    # outline in (z,y): along the floor, up the front, sweep, level back
    pts=[(ZB,0),(ZF,0),(ZF,LIP)]; z0,z1=ZF-3.0,-6.5
    for i in range(25): t=i/24; e=t*t*t*(t*(t*6-15)+10); pts.append((z0+(z1-z0)*t,LIP+(HI-LIP)*e))
    pts+=[(ZB,HI)]; b=bmesh.new(); xa,xb=sorted((s*X0,s*X1)); va=[b.verts.new(P3(xa,y,z)) for z,y in pts]; vb=[b.verts.new(P3(xb,y,z)) for z,y in pts]; b.faces.new(va); b.faces.new(vb[::-1])
    for i in range(len(pts)): j=(i+1)%len(pts); b.faces.new((va[i],vb[i],vb[j],va[j]))
    bmesh.ops.recalc_face_normals(b,faces=b.faces); me=bpy.data.meshes.new('s'); b.to_mesh(me); b.free(); o=bpy.data.objects.new('s',me); sc.collection.objects.link(o)
    # hand hole: a slot with round ends
    h=raw(*sorted((s*(X0-2),s*(X1+2))),14.6,18.0,-18.2,-7.4); q=bmesh.new(); q.from_mesh(h.data); e=[g for g in q.edges if abs((g.verts[0].co-g.verts[1].co).normalized().x)>.99]; bmesh.ops.bevel(q,geom=e,offset=1.69,segments=10,profile=.5,affect='EDGES'); q.to_mesh(h.data); q.free()
    # room for the fingers of front and back
    cs=[h]
    for k in range(5):
        if k%2==0: cs.append(raw(*sorted((s*(X0-1),s*(X1+1))),k*FG-(.5 if k==0 else 0),(k+1)*FG+(.5 if k==4 else 0),ZF-TH,ZF+1))
    nb=9; fb=HI/nb
    for k in range(nb):
        if k%2==0: cs.append(raw(*sorted((s*(X0-1),s*(X1+1))),k*fb-(.5 if k==0 else 0),(k+1)*fb+(.5 if k==nb-1 else 0),ZB-1,ZB+TH))
    cut(o,*cs); bevel(o,.13,2,25); o=done(o,'back',OAK,'z',.97); o['off']=(.25,.12 if s<0 else .52); return o
for s in (-1,1): side(s)
g=.015
def board(part,z0,z1,h,n,v,cuts=()):
    f=h/n; o=raw(-X1,X1,0,h,z0,z1); cs=[]
    for s in (-1,1):
        for k in range(n):
            if k%2==1: cs.append(raw(*sorted((s*(X0-g),s*(X1+1))),k*f-g,(k+1)*f+g,z0-1,z1+1))
    cut(o,*cs,*cuts); bevel(o,.13,2,25); o=done(o,part,OAK,'x'); o['off']=(.505,v); return o
board('back',ZB,ZB+TH,HI,9,.30); board('front',ZF-TH,ZF,LIP,5,.72)
box('back',OAK,-X0,X0,.5,1.7,ZB+TH,ZF-TH,.05,1,tone=.92)['off']=(.505,.45)
for s in (-1,1):
    for z in (-17,14): lathe('back',RUBBER,s*54,z,[(0,-.45),(1.3,-.45),(1.4,-.3),(1.4,.1),(0,.1)],24)
# ends of the side boards that show in the front face, end grain
# ───────── turntable
TX,TZ=112,0; PX,PZ=TX-5,TZ+.5; AX,AZ=TX+15.5,TZ-10.5; TOP=8.05
for s in (-1,1):
    for t in (-1,1): lathe('back',ALU,TX+s*17.6,TZ+t*12.8,[(0,.5),(2.35,.5),(2.5,.62),(2.5,1.7),(2.3,1.85),(0,1.85)],48); lathe('back',RUBBER,TX+s*17.6,TZ+t*12.8,[(0,0),(2.0,0),(2.1,.12),(2.1,.5),(0,.5)],40)
box('back',OAK,TX-22.6,TX+22.6,1.85,6.0,TZ-17.6,TZ+17.6,.22,3,corner=2.6,cseg=10,tone=.98)
box('back',BLACK,TX-22.2,TX+22.2,5.9,6.3,TZ-17.2,TZ+17.2,0,corner=2.3,cseg=10)
SLOT=lambda x0,x1,z0,z1,d=.6:raw(x0,x1,TOP-d,TOP+1,z0,z1)
box('back',DECK,TX-22.6,TX+22.6,6.25,TOP,TZ-17.6,TZ+17.6,.16,3,corner=2.6,cseg=10,cuts=[SLOT(TX+18.75,TX+19.25,TZ+3.2,TZ+12.4)])
# platter: machined rim with two grooves, rubber mat with fine ribs, spindle
lathe('back',BLACK,PX,PZ,[(0,TOP),(14.6,TOP),(14.6,TOP+.35),(0,TOP+.35)],120)
lathe('back',PLATE,PX,PZ,[(0,8.4),(14.95,8.4),(15.15,8.5),(15.25,8.62),(15.25,9.62),(15.18,9.78),(15.0,9.9),(14.75,9.94),(14.68,9.86),(14.66,9.7),(0,9.7)],220,30)
ribs=[(0,9.95),(5.2,9.95),(5.3,9.86)]
for i in range(16): r=5.4+i*.56; ribs+=[(r,9.86),(r+.06,10.1),(r+.38,10.1),(r+.44,9.86)]
lathe('back',RUBBER,PX,PZ,ribs+[(14.3,9.86),(14.36,10.12),(14.56,10.1),(14.6,9.7)],160,40)
lathe('back',ALU,PX,PZ,[(0,9.9),(1.1,9.9),(1.1,10.1),(.36,10.16),(.36,11.0),(.28,11.18),(0,11.24)],32)
# tonearm base, lift, rest
lathe('back',DARK,AX,AZ,[(0,TOP),(4.1,TOP),(4.1,TOP+.28),(3.95,TOP+.42),(3.0,TOP+.46),(2.9,TOP+.6),(2.9,TOP+1.5),(2.75,TOP+1.65),(2.05,TOP+1.7),(2.0,TOP+1.8),(2.0,10.9),(1.9,11.05),(0,11.05)],96)
lathe('back',ALU,AX,AZ,[(2.0,TOP+2.0),(2.28,TOP+2.02),(2.32,TOP+2.1),(2.32,TOP+2.55),(2.28,TOP+2.63),(2.0,TOP+2.65)],80)
box('back',DARK,AX-1.1,AX+3.0,10.5,10.95,AZ+2.6,AZ+3.5,.12,2,corner=.4,cseg=5); rod('back',DARK,(AX+2.4,TOP,AZ+3.05),(AX+2.4,11.1,AZ+3.05),.38,24); pipe('back',ALU,[(AX-1.0,11.75,AZ+3.1),(AX,11.7,AZ+3.2),(AX+1.6,11.75,AZ+3.1)],.12,12); rod('back',ALU,(AX+1.0,10.9,AZ+3.05),(AX+1.0,11.7,AZ+3.05),.13,12)
pipe('back',ALU,[(AX+2.7,10.8,AZ+3.3),(AX+3.4,11.3,AZ+4.6),(AX+3.9,11.5,AZ+6.2)],.13,12); rod('back',BLACK,(AX+3.85,11.48,AZ+6.0),(AX+4.05,11.56,AZ+7.3),.24,20)
RZ=TZ+3.2; lathe('back',DARK,AX,RZ,[(0,TOP),(.85,TOP),(.85,TOP+.12),(.45,TOP+.22),(.36,TOP+.4),(.36,11.7),(0,11.7)],36)
box('back',BLACK,AX-.8,AX+.8,11.65,12.1,RZ-.45,RZ+.45,.1,2); box('back',BLACK,AX-.8,AX-.5,12.0,13.3,RZ-.45,RZ+.45,.1,2); box('back',BLACK,AX+.5,AX+.8,12.0,13.75,RZ-.45,RZ+.45,.1,2)
lathe('back',ALU,AX+5.0,AZ+.4,[(0,TOP),(1.15,TOP),(1.15,TOP+.7),(1.05,TOP+.82),(.92,TOP+.85),(0,TOP+.82)],64); box('back',BLACK,AX+4.94,AX+5.06,TOP+.8,TOP+.87,AZ-.6,AZ+.1,0)
# controls
bx,bz=TX-19.4,TZ+14.2; box('back',BLACK,bx-1.65,bx+1.65,TOP-.05,TOP+.07,bz-1.65,bz+1.65,.03,1,corner=.5,cseg=6); box('back',ALU,bx-1.48,bx+1.48,TOP,TOP+.5,bz-1.48,bz+1.48,.12,3,corner=.4,cseg=6)
for i,t in enumerate(('33','45')): x=bx+3.0+i*2.0; box('back',BLACK,x-.85,x+.85,TOP-.05,TOP+.05,bz+.55,bz+1.65,.02,1,corner=.25,cseg=4); box('back',ALU,x-.72,x+.72,TOP,TOP+.32,bz+.68,bz+1.52,.07,2,corner=.2,cseg=4); text('back',PRINT,t,x,TOP+.012,bz+.05,.62)
lathe('back',ACCENT,bx,bz-2.5,[(.16,TOP),(.16,TOP+.03),(.1,TOP+.07),(0,TOP+.08)],20)
box('back',ALU,TX+18.2,TX+19.8,TOP+.02,TOP+.75,TZ+7.2,TZ+8.5,.12,2,corner=.12,cseg=2); box('back',BLACK,TX+18.2,TX+19.8,TOP+.74,TOP+.765,TZ+7.81,TZ+7.89,0)
for i in range(9): L=.75 if i%4==0 else .42; o=raw(TX+20.2,TX+20.2+L,TOP,TOP+.012,TZ+3.6+i*1.05-.03,TZ+3.6+i*1.05+.03); done(o,'back',PRINT)
for t,z in (('+',3.6),('0',7.8),('–',12.0)): text('back',PRINT,t,TX+21.45,TOP+.012,TZ+z,.6)
text('back',PRINT,'CRATE',TX-19.8,TOP+.012,TZ-15.4,1.05,'LEFT')
for s in (-1,1): box('back',DARK,TX+s*14-1.6,TX+s*14+1.6,TOP-1.3,TOP+.5,TZ-18.3,TZ-16.9,.15,2)
# ───────── the arm, around its pivot, needle towards +z
lathe('arm',DARK,0,0,[(0,-2.1),(1.95,-2.1),(2.05,-2.0),(2.05,-1.65),(1.95,-1.55),(0,-1.55)],72)
for s in (-1,1): box('arm',DARK,*sorted((s*1.35,s*1.85)),-1.7,1.15,-.75,.75,.14,3,corner=.0); rod('arm',ALU,(s*1.2,0,0),(s*2.05,0,0),.42,32,.08)
box('arm',DARK,-1.0,1.0,-.82,.82,-1.15,1.15,.22,3); rod('arm',DARK,(-1.3,0,0),(1.3,0,0),.3,20,.02)
turned('arm',ALU,(0,0,1.0),(0,0,20.6),[(0,0),(.62,0),(.66,.01),(.66,.05),(.56,.06),(.52,.08),(.40,.96),(0,.96)],40); turned('arm',DARK,(0,0,19.6),(0,0,21.2),[(0,0),(.5,0),(.58,.06),(.58,.45),(.52,.5),(.58,.55),(.58,.94),(.5,1),(0,1)],40)
rod('arm',ALU,(0,0,-1.1),(0,0,-7.2),.5,32,.06)
turned('arm',ALU,(0,0,-2.7),(0,0,-3.4),[(.5,0),(1.62,0),(1.72,.15),(1.72,.9),(1.66,1),(.5,1)],72); turned('arm',DARK,(0,0,-3.46),(0,0,-6.9),[(.5,0),(1.74,0),(1.84,.03),(1.84,.62),(1.78,.65),(1.84,.68),(1.84,.95),(1.72,1),(.9,1),(.86,.97),(.5,.97)],80)
# headshell, set at an angle, with cartridge, finger lift and leads
HA=math.radians(21); piv=Vector((0,0,24.6)); hs=[]
hs.append(box('arm',DARK,-.92,.92,-.16,.06,21.1,26.0,.06,2,corner=.34,cseg=5,cuts=[raw(-.62,-.44,-1,1,23.0,25.2),raw(.44,.62,-1,1,23.0,25.2)])); hs.append(box('arm',BLACK,-.80,.80,-1.35,-.18,22.7,25.3,.1,2)); hs.append(box('arm',ACCENT,-.62,.62,-2.15,-1.36,23.5,25.5,.16,3)); hs.append(rod('arm',ALU,(0,-2.8,24.6),(0,-2.05,24.3),.06,10,0))
for s in (-1,1): hs.append(lathe('arm',ALU,s*.53,24.1,[(0,.05),(.17,.05),(.17,.15),(.13,.19),(0,.19)],20))
hs.append(pipe('arm',ALU,[(.85,-.05,24.2),(1.7,.0,24.4),(2.35,.45,24.55)],.075,12))
for i,c in enumerate((ACCENT,PRINT,BLACK,ALU)): hs.append(pipe('arm',c,[(-.33+i*.22,-.28,21.2),(-.36+i*.24,-.62,21.9),(-.36+i*.24,-.75,22.75)],.04,8))
M=Matrix.Translation(P3(0,0,24.6))@Matrix.Rotation(-HA,4,'Z')@Matrix.Translation(-P3(0,0,24.6)); neck=[]
for o in hs: o.data.transform(M); o.data.update()
# the angle moves the back of the shell off the tube: a short bent piece joins them
e=M@P3(0,0,21.3); pipe('arm',DARK,[(0,0,20.6),(e.x*.55,0,21.2),(e.x*1.0,-.03,-e.y+.35)],.34,16)

# never seen: undersides and backs (you always look from above and from the front)
for o in parts['back']+parts['front']:
    b=bmesh.new(); b.from_mesh(o.data); bmesh.ops.delete(b,geom=[f for f in b.faces if f.normal.z<-.9 or f.normal.y>.97],context='FACES'); b.to_mesh(o.data); b.free()
# the front board is drawn on its own over the rest, so the walls of its finger slots must not show
for o in parts['front']:
    b=bmesh.new(); b.from_mesh(o.data); bmesh.ops.delete(b,geom=[f for f in b.faces if (lambda c,n:abs(n.x)>.35 and abs(c.x)<60.2 or abs(n.z)>.35 and abs(c.x)>58.9 and c.z<LIP-.25)(f.calc_center_median(),f.normal)],context='FACES'); b.to_mesh(o.data); b.free()
for os_ in parts.values():
    for o in os_:
        me=o.data
        while me.uv_layers: me.uv_layers.remove(me.uv_layers[0])
        uv=me.uv_layers.new(name='wood'); gx=o['grain']; off=o['off']; end=o['mat']==END; at=me.attributes.new('m','INT','FACE'); tn=me.attributes.new('tone','FLOAT_COLOR','CORNER'); wood=o['mat'] in (OAK,WALNUT)
        for p in me.polygons:
            n=p.normal; ax=max(range(3),key=lambda i:abs(n[i])); ax=2 if gx=='z' and ax==1 and abs(n[2])>.3 else ax; eg=(gx=='x' and ax==0 or gx=='z' and ax==1) and o['mat']==OAK   # faces across the grain
            at.data[p.index].value=END if eg else o['mat']; t=o['tone']*(.60 if eg else 1-.30*n[1]**2 if gx=='z' and ax==2 else 1)
            for li in p.loop_indices:
                v=me.vertices[me.loops[li].vertex_index].co; x,y,z=v.x,v.z,-v.y
                if gx=='x': u,w=(x,z) if ax==2 else (x,y) if ax==1 else (z*.10,y*3)
                else: u,w=(z,x) if ax==2 else (x*.10,y*3) if ax==1 else (z,y)
                uv.data[li].uv=(u/120+off[0],w/60+off[1]); tn.data[li].color=(t,t*(.97 if eg else 1),t*(.92 if eg else 1),1)
        if any(a.value!=o['mat'] for a in at.data):
            me.materials.append(mats[END]); [setattr(p,'material_index',1) for p in me.polygons if at.data[p.index].value==END]
# ───────── light: a window up on the left with bars, a plant in front of it, the room around
def area(loc,to,sx,sy,e,col,vis=True):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=e; l.color=col; o=bpy.data.objects.new('a',l); o.location=P3(*loc); o.rotation_euler=(P3(*to)-P3(*loc)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o); o.visible_camera=True; return o
area((-175,150,120),(30,10,-15),95,120,640000,(1,.945,.87)); area((250,120,190),(90,5,-10),150,120,60000,(.86,.93,1))
s=bpy.data.lights.new('sun','SUN'); s.energy=5.5; s.angle=math.radians(2.2); s.color=(1,.86,.68); so=bpy.data.objects.new('sun',s); D=Vector((.74,.50,-.45)); so.rotation_euler=D.to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(so)
gob=[]  # what the low sun shines through: window bars and leaves, far enough away for soft edges
def hang(o): o.visible_camera=False; o.visible_diffuse=False; o.visible_glossy=False; gob.append(o)
C=P3(60,34,-35)-D.normalized()*170; Rq=D.to_track_quat('-Z','Y'); 
def pane(x,y,w,h):
    bpy.ops.mesh.primitive_plane_add(size=1); o=bpy.context.object; o.scale=(w,h,1); o.rotation_mode='QUATERNION'; o.rotation_quaternion=Rq; o.location=C+Rq@Vector((x,y,0)); hang(o)
pane(0,140,700,160); pane(0,-160,700,240); pane(-330,0,500,600); pane(330,0,500,600); pane(0,10,700,5); [pane(x,0,5,300) for x in (-27,27)]
f='/mnt/hdd/cache/polyhaven/plant.blend'
if os.path.exists(f):
    with bpy.data.libraries.load(f) as (a,b): b.objects=[x for x in a.objects]
    for o in b.objects:
        if o and o.type=='MESH': sc.collection.objects.link(o)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; n=w.node_tree.nodes; l=w.node_tree.links; t=n.new('ShaderNodeTexEnvironment'); t.image=bpy.data.images.load(HDR); mp=n.new('ShaderNodeMapping'); tc=n.new('ShaderNodeTexCoord'); l.new(tc.outputs['Generated'],mp.inputs[0]); l.new(mp.outputs[0],t.inputs[0]); mp.inputs['Rotation'].default_value=(0,0,math.radians(75)); l.new(t.outputs[0],n['Background'].inputs[0]); n['Background'].inputs[1].default_value=.95
if os.environ.get('EVE'):  # evening: the window is dark blue, two lamps with warm bulbs stand just outside the picture
    for o in list(sc.objects):
        if o.type=='LIGHT': bpy.data.objects.remove(o)
    n['Background'].inputs[1].default_value=.035; area((-175,150,120),(30,10,-15),95,120,26000,(.50,.66,1))
    def lamp(loc,e,r=5):
        l=bpy.data.lights.new('b','POINT'); l.energy=e; l.shadow_soft_size=r; l.color=(1,.70,.40); o=bpy.data.objects.new('b',l); o.location=P3(*loc); sc.collection.objects.link(o)
    lamp((62,58,-9),60000); lamp((-86,62,-7),46000); area((40,150,170),(55,8,0),90,70,150000,(1,.76,.50))
pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices(); [setattr(d,'use',d.type=='OPTIX') for d in pr.devices]
sc.render.engine='CYCLES'; sc.cycles.device='GPU'; sc.cycles.samples=SPP; sc.cycles.max_bounces=5; sc.cycles.sample_clamp_indirect=6
print('FACES',{k:sum(len(o.data.polygons) for o in v) for k,v in parts.items()})
def cam(tx,ty,tz,pitch,D_,W,H,s,name,cx=.5,cy=.5):
    c=bpy.data.cameras.new(name); c.sensor_fit='VERTICAL'; c.angle=2*math.atan(H/2/(s*D_)); c.shift_x=(.5-cx)*W/H; c.shift_y=(cy-.5); o=bpy.data.objects.new(name,c); o.location=P3(tx,ty+math.sin(pitch)*D_,tz+math.cos(pitch)*D_); o.rotation_euler=(math.pi/2-pitch,0,0); sc.collection.objects.link(o); sc.camera=o; sc.render.resolution_x=W; sc.render.resolution_y=H; sc.render.filepath=f'{OUT}/{name}.png'
if MODE=='view':
    P=Vector((127.5,13.2,-10.5)); 
    for o in parts['arm']: o.data.transform(Matrix.Translation(P3(*P))@Matrix.Rotation(math.radians(-22),4,'Z')); o.data.update()
    lathe('back',BLACK,PX,PZ,[(0,10.3),(15,10.3),(15.05,10.38),(15,10.46),(0,10.46)],160)
    sc.cycles.use_denoising=True; sc.cycles.denoiser='OPTIX'; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.2
    for a in ((0,20.2,8,.15,150,1500,507,9.4,'v-crate'),(111.5,9.5,-8.5,.80,135,1300,900,17,'v-deck'),(-48,10,8,.25,70,900,600,24,'v-joint'),(122,11,2,.55,60,900,600,34,'v-arm')): cam(*a); bpy.ops.render.render(write_still=True)
    sys.exit()
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'bake.py')).read())

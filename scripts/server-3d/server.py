# The server that opens up on the portfolio page: shapes, baked light, own small file.
# blender -b -t 4 -P server.py -- outdir <view|bake> size samples      Page axes: x right, y up, z towards you, cm. Blender: (x, -z, y).
# The open side faces -x, the front +z. Parts that slide out keep their own origin (PIVOT) and are baked twice: in place, and out in the light.
import bpy, bmesh, sys, math, json, gzip, random, os, numpy as np
from mathutils import Matrix, Vector
A=sys.argv[sys.argv.index('--')+1:]; OUT=A[0]; MODE=A[1]; SIZE=int(A[2]); SPP=int(A[3]); HERE=os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; random.seed(4)
CASE,PLASTIC,PCB,ALU,PIPE,FIN,GOLD,ANOD,LABEL,MESH,LED,CHIP,CAST,BLADE,SILVER,WHITE,PLATTER,DIE,CRATE=range(19)
# colour, roughness, metal (the page's shader has the same list)
SPEC=[((.60,.595,.58),.50,0),((.020,.020,.022),.38,0),((.020,.024,.030),.34,0),((.78,.78,.77),.28,1),((.90,.80,.72),.16,1),((.74,.74,.74),.34,1),((1.,.77,.38),.24,1),((.075,.078,.085),.36,1),((.8,.8,.8),.45,0),((.60,.595,.58),.50,0),((.9,.95,1.),.3,0),((.022,.022,.024),.46,0),((.50,.50,.50),.46,1),((.060,.062,.066),.32,0),((.52,.525,.535),.34,1),((.72,.715,.70),.42,0),((.82,.82,.84),.06,1),((.16,.18,.24),.14,1),((.62,.62,.62),.42,0)]
mats={}
for k,(c,r,me) in enumerate(SPEC):
    m=bpy.data.materials.new(str(k)); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=me; b.inputs['Base Color'].default_value=(*c,1); mats[k]=m
    if k==LED: b.inputs['Emission Color'].default_value=(.75,.88,1,1); b.inputs['Emission Strength'].default_value=6
P3=lambda x,y,z:Vector((x,-z,y)); NAMES=['case','panel','cable','cooler','lid','gpu','gfin','gboard','gback','ram','rcover','ssd','sspread','hdd','hlid','plat','arm','box','nshell','ncore','nt0','nt1','nt2','nt3']; parts={n:[] for n in NAMES}
def pick(o): bpy.context.view_layer.objects.active=o; [x.select_set(False) for x in bpy.context.selected_objects]; o.select_set(True)
def done(o,part,mat,uv=None):
    o.data.materials.clear(); o.data.materials.append(mats[mat]); o['mat']=mat; o['uv']=uv or ''; parts[part].append(o); return o
def bake_in(o):
    pick(o); bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    for m in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
def bevel(o,w,seg=2,ang=30):
    if not w: return o
    m=o.modifiers.new('b','BEVEL'); m.width=w; m.segments=seg; m.limit_method='ANGLE'; m.angle_limit=math.radians(ang); m.harden_normals=True; pick(o); bpy.ops.object.shade_smooth(); bake_in(o); return o
def cut(o,*cs):
    for c in cs: m=o.modifiers.new('c','BOOLEAN'); m.object=c; m.operation='DIFFERENCE'; m.solver='EXACT'; bake_in(o); bpy.data.objects.remove(c)
    return o
def raw(x0,x1,y0,y1,z0,z1):
    bpy.ops.mesh.primitive_cube_add(size=1,location=P3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2)); o=bpy.context.object; o.scale=(abs(x1-x0),abs(z1-z0),abs(y1-y0)); bake_in(o); return o
def rounded(o,axis,r,seg=6):
    a={'x':0,'y':2,'z':1}[axis]; b=bmesh.new(); b.from_mesh(o.data); e=[q for q in b.edges if abs((q.verts[0].co-q.verts[1].co).normalized()[a])>.99]; bmesh.ops.bevel(b,geom=e,offset=r,segments=seg,profile=.5,affect='EDGES'); b.to_mesh(o.data); b.free(); return o
def box(part,mat,x0,x1,y0,y1,z0,z1,bev=.05,seg=2,cuts=(),corner=None,uv=None):
    o=raw(x0,x1,y0,y1,z0,z1)
    if corner: rounded(o,*corner)
    if cuts: cut(o,*cuts)
    return done(bevel(o,bev,seg),part,mat,uv)
def cyl(x,y,z,r,h,axis='x',n=48):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,vertices=n,location=P3(x,y,z),rotation={'x':(0,math.pi/2,0),'y':(0,0,0),'z':(math.pi/2,0,0)}[axis]); o=bpy.context.object; bake_in(o); return o
def lathe(part,mat,p,axis,prof,n=48,smooth=35):   # prof: (radius, along the axis)
    vs=[];fs=[];k=len(prof); D={'x':((1,0,0),(0,1,0),(0,0,1)),'-x':((-1,0,0),(0,1,0),(0,0,1)),'y':((0,1,0),(1,0,0),(0,0,1)),'-y':((0,-1,0),(1,0,0),(0,0,1)),'z':((0,0,1),(1,0,0),(0,1,0)),'-z':((0,0,-1),(1,0,0),(0,1,0))}[axis]
    for i in range(n):
        a=2*math.pi*i/n
        for r,h in prof: vs.append(P3(*[p[c]+D[0][c]*h+(D[1][c]*math.cos(a)+D[2][c]*math.sin(a))*r for c in range(3)]))
    for i in range(n):
        for j in range(k-1): fs.append((i*k+j,i*k+j+1,((i+1)%n)*k+j+1,((i+1)%n)*k+j))
    me=bpy.data.meshes.new('l'); me.from_pydata(vs,[],fs); me.validate(); o=bpy.data.objects.new('l',me); sc.collection.objects.link(o); pick(o)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=1e-4); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(smooth)); return done(o,part,mat)
def pipe(part,mat,pts,r,n=12,res=8):
    cu=bpy.data.curves.new('p','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=max(1,n//4); cu.resolution_u=res; s=cu.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for b,p in zip(s.bezier_points,pts): b.co=P3(*p); b.handle_left_type=b.handle_right_type='AUTO'
    cu.use_fill_caps=True; o=bpy.data.objects.new('p',cu); sc.collection.objects.link(o); pick(o); bpy.ops.object.convert(target='MESH'); o=bpy.context.object; bpy.ops.object.shade_smooth(); return done(o,part,mat)
def screw(part,x,y,z,axis='-x',r=.32): lathe(part,ALU,(x,y,z),axis,[(r*.45,.05),(r*.5,.12),(r*.9,.12),(r,.06),(r,0)],20)
# a fan: square frame, hub and blades, blowing along `axis`; built around the origin along y, then turned and moved
def fan(part,c,axis,size=12.0,depth=2.5,blades=9,frame=True,hubmat=PLASTIC,n=64):
    R=size/2; r0=R*.965; hub=R*.33; new=[]
    if frame:
        f=raw(-R,R,-depth/2,depth/2,-R,R); rounded(f,'y',.7,4); cs=[cyl(0,0,0,r0,depth*2,'y',n)]+[cyl(s*(R-.75),0,t*(R-.75),.24,depth*2,'y',12) for s in (-1,1) for t in (-1,1)]; cut(f,*cs); bevel(f,.05,1); new.append(done(f,part,PLASTIC))
        for i in range(4): a=math.pi/4+i*math.pi/2+.2; o=raw(0,r0+.05,-depth/2+.05,-depth/2+.3,-.22,.22); o.data.transform(Matrix.Rotation(a,4,'Z')); new.append(done(o,part,PLASTIC))
    new.append(lathe(part,hubmat,(0,0,0),'y',[(0,depth/2-.12),(hub*.80,depth/2-.12),(hub*.95,depth/2-.2),(hub,depth/2-.42),(hub,-depth/2+.3),(0,-depth/2+.3)],40))
    NR,NC=9,7
    for b in range(blades):
        vs=[];fs=[]; a0=2*math.pi*b/blades
        for side in (1,-1):
            for i in range(NR):
                t=i/(NR-1); r=hub*.96+(r0*.965-hub*.96)*t; sweep=.32*t*t; chord=(.60-.08*t)*(2*math.pi/blades)*1.12; pitch=(.95-.42*t)
                for j in range(NC):
                    q=j/(NC-1)-.5; an=a0+sweep+q*chord; h=q*depth*.78*pitch+.16*(1-4*q*q)+side*.045*(1-(2*q)**4*.8); vs.append(P3(math.cos(an)*r,h,math.sin(an)*r))
        for s in (0,1):
            for i in range(NR-1):
                for j in range(NC-1): k=s*NR*NC; f=(k+i*NC+j,k+i*NC+j+1,k+(i+1)*NC+j+1,k+(i+1)*NC+j); fs.append(f if s else f[::-1])
        ed=[i*NC for i in range(NR)]+[(NR-1)*NC+j for j in range(1,NC)]+[i*NC+NC-1 for i in range(NR-2,-1,-1)]
        for p,q in zip(ed,ed[1:]): fs.append((p,q,q+NR*NC,p+NR*NC))
        me=bpy.data.meshes.new('b'); me.from_pydata(vs,[],fs); o=bpy.data.objects.new('b',me); sc.collection.objects.link(o); pick(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(50)); new.append(done(o,part,BLADE))
    to={'x':(1,0,0),'-x':(-1,0,0),'y':(0,1,0),'-y':(0,-1,0),'z':(0,0,1),'-z':(0,0,-1)}[axis]; M=Matrix.Translation(P3(*c))@P3(0,1,0).rotation_difference(P3(*to)).to_matrix().to_4x4()
    for o in new: o.data.transform(M); o.data.update()
    return new

# ───────── the case: 21 wide, 42 high, 41 deep
X0,X1,Y0,Y1,Z0,Z1=-10.6,10.6,1.8,42.0,-20.5,19.4; T=.12
box('case',CASE,X1-T*2,X1,Y0,Y1,Z0,Z1,.06)                                    # far side
box('case',CASE,X0,X1,Y0,Y0+.24,Z0,Z1,.06)                                    # floor
slots=[raw(-7.4+i*.0,7.4,Y1-1,Y1+1,-16+i*1.35,-15.35+i*1.35) for i in range(20)]; [rounded(s,'y',.32,4) for s in slots]
box('case',CASE,X0,X1,Y1-.24,Y1,Z0,Z1,.06,cuts=slots)                          # top with slots
box('case',CASE,7.7,7.86,13.2,Y1-.3,Z0+.2,15.6,.04,1,cuts=[rounded(raw(6,9,18.5,38,7.2,9.0),'x',.8,5),rounded(raw(6,9,14.1,15.6,-12,-3),'x',.7,5)])   # tray for the board, with cable holes
for y0,y1,z0,z1 in ((18.5,38,7.2,9.0),(14.1,15.6,-12,-3)):   # rubber lips of the cable holes
    o=rounded(raw(7.5,7.98,y0-.25,y1+.25,z0-.25,z1+.25),'x',1.0,5); cut(o,rounded(raw(6,9,y0+.1,y1-.1,z0+.1,z1-.1),'x',.7,5)); done(bevel(o,.06,1),'case',PLASTIC)
o=box('case',CASE,X0+.5,7.7,12.9,13.15,Z0+.2,16.4,.05,2,cuts=[rounded(raw(-6.5+i*1.5,-5.6+i*1.5,12,14,-14,-3),'y',.44,4) for i in range(8)])   # cover over the power supply
box('case',CASE,X0+.5,X0+.66,2.0,13.05,Z0+.2,19.25,.05,2,cuts=[rounded(raw(X0,X0+1,4.6+i*1.1,5.2+i*1.1,-17.2,-6.6),'x',.29,4) for i in range(6)])
# back wall: opening for the ports, fan grille, card slots
rc=[raw(2.7,7.3,24.6,40.2,Z0-1,Z0+1),cyl(-3.6,33.6,Z0,5.7,2,'z',64)]+[raw(-5.6,5.6,14.6+i*2.03,15.9+i*2.03,Z0-1,Z0+1) for i in range(4)]
box('case',CASE,X0,X1,Y0,Y1,Z0,Z0+.14,.04,1,cuts=rc)
for i in range(4): box('case',CASE,-5.7,5.7,14.55+i*2.03,15.95+i*2.03,Z0-.02,Z0+.1,.03,1)
fan('case',(-3.6,33.6,Z0+1.55),'-z')
# front: fans behind a perforated plate with a round-edged frame
for y in (15.6,27.9): fan('case',(-.4,y,Z1-1.6),'z')
FZ=Z1+1.9; fr=rounded(raw(X0-.05,X1+.05,Y0-.1,Y1+.1,Z1,FZ),'z',.9,6); cut(fr,rounded(raw(X0+.75,X1-.75,Y0+.8,Y1-.8,Z1-1,FZ+1),'z',.5,5)); done(bevel(fr,.16,3),'case',CASE)
o=raw(X0+.7,X1-.7,Y0+.75,Y1-.75,FZ-.62,FZ-.5); done(o,'case',MESH,'mesh')
box('case',PLASTIC,X0+.7,X1-.7,Y0+.75,Y1-.75,Z1-.05,Z1+.05,0,cuts=[cyl(-.4,15.6,Z1,5.8,1,'z'),cyl(-.4,27.9,Z1,5.8,1,'z')])
# power button, light, two sockets on the top edge
lathe('case',ALU,(7.6,Y1-.02,16.4),'y',[(0,.16),(.62,.16),(.72,.10),(.74,0)],40); lathe('case',PLASTIC,(7.6,Y1-.04,16.4),'y',[(.74,.03),(.92,.05),(.96,0)],40)
lathe('case',LED,(5.7,Y1-.02,16.4),'y',[(0,.06),(.12,.06),(.15,0)],16)
for x in (3.4,1.2): box('case',PLASTIC,x-.75,x+.75,Y1-.1,Y1+.03,16.05,16.75,.03,1,corner=('y',.12,3))
box('case',ALU,3.4-.6,3.4+.6,Y1-.05,Y1+.045,16.3,16.42,0)
for x in (-8.2,8.2):
    for z in (-16.5,15.5): lathe('case',PLASTIC,(x,0,z),'y',[(0,0),(1.35,0),(1.5,.15),(1.45,1.9),(0,1.9)],40)
# ───────── side panel
o=box('panel',CASE,X0-.16,X0,Y0-.02,Y1+.02,Z0+.1,Z1-.02,.07,2); 
for y in (Y0+1.6,Y1-1.6): lathe('panel',PLASTIC,(X0+.02,y,Z0-.05),'-z',[(0,.75),(.42,.75),(.5,.68),(.5,0)],28)
# ───────── main board: its face is the plane x = BX, parts stand towards -x
BX=6.9; BY0,BY1,BZ0,BZ1=15.6,40.0,-19.6,4.8
box('case',PCB,BX,BX+.16,BY0,BY1,BZ0,BZ1,.02,1,uv='pcb')
for y in (16.3,27.9,39.4):
    for z in (-18.9,-3.4,4.2): screw('case',BX,y,z)
def on(mat,y0,y1,z0,z1,h,bev=.04,seg=1,base=0,**k): return box('case',mat,BX-base-h,BX-base,y0,y1,z0,z1,bev,seg,**k)
CY,CZ=32.6,-8.0  # middle of the processor
on(PLASTIC,CY-2.7,CY+2.7,CZ-2.6,CZ+2.6,.32,.05); on(PCB,CY-2.0,CY+2.0,CZ-2.0,CZ+2.0,.14,.02,1,.32); box('lid',SILVER,BX-.72,BX-.46,CY-1.85,CY+1.85,CZ-1.85,CZ+1.85,.12,3,corner=('x',.25,4))
on(DIE,CY-1.25,CY-.05,CZ-1.0,CZ+.15,.07,.01,1,.46,uv='diec'); on(DIE,CY+.35,CY+1.2,CZ-.95,CZ+.1,.07,.01,1,.46,uv='diec')
for i in range(26): on(random.choice((SILVER,CHIP)),CY-1.75+(i%13)*.28,CY-1.65+(i%13)*.28,CZ+(1.25 if i<13 else 1.6),CZ+(1.4 if i<13 else 1.75),.05,0,1,.46)
pipe("case",ALU,[(BX-.3,CY+2.5,CZ+2.95),(BX-.35,CY,CZ+2.98),(BX-.3,CY-2.7,CZ+2.95),(BX-.6,CY-3.1,CZ+2.95)],.08,8)
for s in (-1,1): on(PLASTIC,CY+s*4.6-.45,CY+s*4.6+.45,CZ-3.4,CZ+3.4,.55,.1,2)
# power stage: coils, capacitors, two heat sinks with grooves
for i in range(6): on(ANOD,36.9-i*1.45,38.0-i*1.45,-14.25,-13.15,.62,.12,2)
for i in range(4): on(ANOD,37.35,38.45,-11.7+i*1.5,-10.6+i*1.5,.62,.12,2)
def sink(y0,y1,z0,z1,h,along): 
    n=int(((z1-z0) if along=='y' else (y1-y0))/.62); g=[]
    for i in range(1,n): 
        c=i*.62; g.append(raw(BX-h-1,BX-h+.75,y0-1,y1+1,z0+c-.13,z0+c+.13) if along=='y' else raw(BX-h-1,BX-h+.75,y0+c-.13,y0+c+.13,z0-1,z1+1))
    on(SILVER,y0,y1,z0,z1,h,.05,1,cuts=g)
sink(27.6,38.2,-16.4,-14.6,2.2,'z'); sink(38.55,39.75,-12.3,-4.2,1.9,'y')
for i in range(5): lathe('case',PLASTIC,(BX,36.4-i*1.5,-12.55),'-x',[(0,.78),(.27,.78),(.33,.72),(.33,0)],20); lathe('case',ALU,(BX-.76,36.4-i*1.5,-12.55),'-x',[(0,.035),(.24,.035),(.27,0)],20)
for i in range(4): lathe('case',PLASTIC,(BX,28.4+i*.95,-3.1),'-x',[(0,.7),(.24,.7),(.29,.64),(.29,0)],18); lathe('case',ALU,(BX-.68,28.4+i*.95,-3.1),'-x',[(0,.035),(.21,.035),(.24,0)],18)
# rear ports in one block
on(SILVER,24.9,39.9,-20.35,-17.0,.2,.03); 
for y0,y1,h,m in ((37.6,39.4,1.5,PLASTIC),(35.4,37.2,1.7,ALU),(33.2,35.0,1.6,ALU),(30.9,32.8,1.6,ALU),(28.4,30.6,2.7,ALU),(25.3,27.9,1.3,ALU)): on(m,y0,y1,-20.4,-17.2,h,.06,1)
for y0,y1,h in ((37.75,39.25,1.35),(35.55,37.05,1.5),(33.35,34.85,1.4),(31.05,32.65,1.4),(28.6,30.4,2.4),(25.5,27.7,1.1)):
    n=1 if h>2 or h<1.2 else 2
    for k in range(n): a=BX-.12-(h-.1)*(k+1)/n+.06; box('case',CHIP,a,a+(h-.1)/n-.12,y0+.05,y1-.05,-20.44,-20.36,0)
# memory sockets
for z in (-1.1,.55):
    on(PLASTIC,25.0,39.0,z-.33,z+.33,.75,.04,1,cuts=[raw(BX-1.2,BX-.3,25.6,38.4,z-.12,z+.12)]); on(PLASTIC,38.9,39.6,z-.3,z+.3,1.5,.08,2); on(PLASTIC,24.4,25.1,z-.3,z+.3,1.5,.08,2)
# slots for cards
def slot(y,z0,z1,m=PLASTIC): on(m,y-.36,y+.36,z0,z1,1.05,.05,1,cuts=[raw(BX-1.4,BX-.4,y-.09,y+.09,z0+.3,z1-.3)])
slot(24.0,-14.6,-5.6,SILVER); on(PLASTIC,23.8,24.2,-5.7,-4.6,1.2,.08,2); slot(19.7,-14.6,-12.0); slot(17.4,-14.6,-5.6)
# chipset under a flat sink, small chips, battery, plugs
o=on(SILVER,17.0,21.2,-1.4,3.4,.75,.1,3,corner=('x',.5,5),cuts=[raw(BX-1.6,BX-.62,17.6+i*.62,17.72+i*.62,-2,4) for i in range(6)])
for y,z,a,b in ((21.9,-9.8,.9,.9),(16.7,-11.2,.8,.8),(27.0,-16.0,1.0,.8),(22.6,1.8,.7,1.1),(16.6,-3.4,.6,.8),(26.2,2.9,.5,.7),(29.9,-1.9,.35,.35),(18.6,-16.6,.9,.9)): on(CHIP,y-a/2,y+a/2,z-b/2,z+b/2,.13,.02)
random.seed(9)
for i in range(130):
    y=random.uniform(BY0+.5,BY1-.5); z=random.uniform(BZ0+3.6,BZ1-.4)
    if abs(y-CY)<3.4 and abs(z-CZ)<3.6 or 24.3<y<39.7 and -1.6<z<1.1 or 16.8<y<21.4 and -1.7<z<3.6 or z<-14.2 and y>27 or abs(y-24)<.6 or abs(y-17.4)<.6 or 21<y<23.6: continue
    a,b=random.choice(((.10,.2),(.2,.10),(.16,.32),(.32,.16))); on(random.choice((CHIP,SILVER,ANOD)),y-a/2,y+a/2,z-b/2,z+b/2,.09,0)
lathe('case',ALU,(BX-.1,20.6,-9.3+6.1),'-x',[(0,.36),(.92,.36),(1.0,.28),(1.0,0)],40)
on(PLASTIC,15.95,17.35,3.75,4.6,.9,.05,1)
on(PLASTIC,31.9,37.4,2.9,3.95,1.2,.06,1); on(PLASTIC,38.9,39.8,-15.9,-14.1,1.2,.06,1)
# cables, tidy: main supply through the hole in the tray, processor supply along the top
for i in range(10): y=32.25+i*.53; pipe('case',PLASTIC,[(BX-1.1,y,3.4),(BX-2.3-.1*(i%2),y-.05,4.2),(BX-2.0,y-.5,6.6),(BX-.2,y-.9,8.1),(BX+1.6,y-1.0,8.4)],.17,8,6)
on(PLASTIC,32.0,37.3,3.05,3.8,2.1,.08,1)
# ───────── drive cage: plate at the front, the drive itself is a part of its own
box('case',CASE,6.6,6.75,14.6,31.0,9.8,15.2,.04,1,cuts=[rounded(raw(6,7.2,16+i*3.6,18.2+i*3.6,11.2,13.8),'x',.5,4) for i in range(4)])
# ───────── cooler: fins, four heat pipes, base, fan on the front side
FY0,FY1,FZ0,FZ1=CY-6.0,CY+6.0,CZ-2.4,CZ+2.6; FX0,FX1=-7.4,2.6
fin=rounded(raw(0,.05,FY0,FY1,FZ0,FZ1),'x',.35,3)
cs=[cyl(0,CY+d,CZ+e,.31,2,'x',14) for d in (-3.6,-1.5,1.5,3.6) for e in (.1,)]; cut(fin,*cs)
N=42
for i in range(N):
    o=fin.copy(); o.data=fin.data.copy(); sc.collection.objects.link(o); o.data.transform(Matrix.Translation(P3(FX0+.12+(FX1-FX0-.2)*i/(N-1),0,0))); done(o,'cooler',FIN)
bpy.data.objects.remove(fin)
o=raw(FX0-.16,FX0+.02,FY0-.05,FY1+.05,FZ0-.05,FZ1+.05); rounded(o,'x',.4,5); done(bevel(o,.06,2),'cooler',ANOD)
for d in (-3.6,-1.5,1.5,3.6): lathe('cooler',PIPE,(FX0-.16,CY+d,CZ+.1),'-x',[(0,.42),(.12,.4),(.24,.26),(.3,.08),(.3,0)],24); pipe('cooler',PIPE,[(FX1-.1,CY+d,CZ+.1),(FX1+1.0,CY+d,CZ+.1),(FX1+2.7,CY+d*.62,CZ+.1),(FX1+3.25,CY+d*.38,CZ+.1),(FX1+3.3,CY,CZ+.1)],.3,14,8)
box('cooler',SILVER,BX-1.55,BX-.75,CY-2.0,CY+2.0,CZ-2.0,CZ+2.0,.1,2); box('cooler',ALU,BX-1.75,BX-1.5,CY-5.0,CY+5.0,CZ-.8,CZ+.8,.08,2,corner=('x',.5,4))
for s in (-1,1): lathe('cooler',ALU,(BX-1.75,CY+s*4.6,CZ),'-x',[(0,1.2),(.3,1.2),(.36,1.1),(.36,0)],20)
fan('cooler',(-2.4,CY,FZ1+1.35),'z')
for s in (-1,1): pipe('cooler',ALU,[(-2.4+s*5.2,CY+5.4,FZ1+2.6),(-2.4+s*5.6,CY+3.0,FZ1+1.3),(-2.4+s*5.2,CY,FZ1-1.0),(-2.4+s*5.6,CY-3.0,FZ1+1.3),(-2.4+s*5.2,CY-5.4,FZ1+2.6)],.07,6)
# ───────── graphics card: board level at y = GY, fans look down, power side towards you
GY=24.0; GX0,GX1=-6.4,BX-1.0; GZ0,GZ1=-19.4,6.8
box('gboard',PCB,GX0+.6,GX1,GY-.08,GY+.08,GZ0+1.0,GZ1-1.0,.02,1,uv='pcb2'); box('gboard',GOLD,GX1-.02,BX-.35,GY-.075,GY+.075,-14.2,-6.0,.02,1)
back=[rounded(raw(-4.6+i*1.2,-4.0+i*1.2,GY,GY+1,GZ1-7.0,GZ1-2.2),'y',.28,4) for i in range(7)]
box('gback',ANOD,GX0+.1,GX1-.3,GY+.22,GY+.42,GZ0+.5,GZ1-.1,.07,2,corner=('y',.6,5),cuts=back)          # back plate
for i in range(62): z=GZ0+1.3+i*.385; box('gfin',FIN,GX0+.75,GX1-.9,GY-2.7,GY-.35,z,z+.05,0)
for x in (-3.6,-.9,1.8): pipe('gfin',PIPE,[(x,GY-1.5,GZ0+1.0),(x,GY-1.5,-6),(x,GY-1.5,GZ1-.7)],.3,12,2)
sh=raw(GX0,GX1-.4,GY-4.25,GY-2.35,GZ0+.45,GZ1); rounded(sh,'y',.9,6); F1,F2=-12.6,-.55; FXC=(GX0+GX1-.4)/2; cut(sh,cyl(FXC,GY-3.5,F1,5.0,5,'y',72),cyl(FXC,GY-3.5,F2,5.0,5,'y',72),raw(GX0-1,GX0+.35,GY-3.55,GY-3.05,GZ0+2,GZ1-2)); done(bevel(sh,.22,3),'gpu',ANOD)
sk=raw(GX0,GX0+.28,GY-2.4,GY+.2,GZ0+.45,GZ1-.2); cut(sk,*[rounded(raw(GX0-1,GX0+1,GY-1.95,GY-.35,GZ0+2.0+i*1.25,GZ0+2.75+i*1.25),'x',.3,4) for i in range(5)],raw(GX0-1,GX0+1,GY-1.7,GY-.2,GZ1-6.5,GZ1-3.6)); done(bevel(sk,.06,2),'gpu',ANOD)
for z in (F1,F2):
    fan('gpu',(FXC,GY-3.35,z),'-y',9.9,1.5,11,frame=False,hubmat=ANOD); lathe('gpu',SILVER,(FXC,GY-4.24,z),'-y',[(4.96,.03),(5.0,.07),(5.22,.07),(5.28,0)],72); lathe('gpu',SILVER,(FXC,GY-4.0,z),'-y',[(0,.02),(1.0,.02),(1.05,-.03)],40)
box('gboard',PLASTIC,GX0+.05,GX0+1.0,GY-1.6,GY-.3,GZ1-6.4,GZ1-3.7,.05,1)
box('gpu',SILVER,GX0-.04,GX0+.06,GY-3.92,GY-3.72,GZ0+2.4,GZ1-2.4,.03,1)       # a thin line along the edge
box('gboard',ALU,GX0-.6,GX1+1.0,GY-4.3,GY+.9,GZ0-.75,GZ0-.6,.03,1,cuts=[rounded(raw(-5+i*1.2,-4.4+i*1.2,GY-3.8,GY-2.4,GZ0-2,GZ0+1),'z',.28,4) for i in range(8)])
for i in range(3): box('gboard',PLASTIC,-4.4+i*2.9,-2.5+i*2.9,GY-1.2,GY-.45,GZ0-.85,GZ0+.9,.05,1)
def under(mat,x0,x1,z0,z1,h,bev=.02,**k): return box('gboard',mat,x0,x1,GY-.08-h,GY-.08,z0,z1,bev,1,**k)
DX,DZ=.0,-7.2   # the graphics chip, and the memory around it
under(PCB,DX-2.3,DX+2.3,DZ-2.3,DZ+2.3,.08); under(DIE,DX-1.45,DX+1.45,DZ-1.25,DZ+1.25,.14,.01,uv='dieg'); under(SILVER,DX-2.2,DX+2.2,DZ-2.2,DZ-2.0,.1,.01); under(SILVER,DX-2.2,DX+2.2,DZ+2.0,DZ+2.2,.1,.01)
for a,b in ((-1.1,-3.9),(1.1,-3.9),(-1.1,3.9),(1.1,3.9)): under(CHIP,DX+a-.85,DX+a+.85,DZ+b-.75,DZ+b+.75,.12,.03)
for a,b in ((-3.75,-1.6),(-3.75,.6),(-3.75,2.8),(3.7,-1.6),(3.7,.6),(3.7,2.8)): under(CHIP,DX+a-.75,DX+a+.75,DZ+b-.85,DZ+b+.85,.12,.03)
for i in range(8): under(ANOD,-4.6+i*1.25,-3.7+i*1.25,1.6,2.5,.24,.05); under(CHIP,-4.55+i*1.25,-3.75+i*1.25,.6,1.3,.09,.01)
for i in range(4): under(ANOD,-3.2+i*1.7,-2.3+i*1.7,-15.6,-14.7,.24,.05)
random.seed(21)
for i in range(90):
    x=random.uniform(-5.4,5.4); z=random.uniform(-17.5,5.2)
    if abs(x-DX)<4.8 and abs(z-DZ)<5 or .3<z<2.8 or -16<z<-14.4: continue
    a,b=random.choice(((.12,.24),(.24,.12),(.2,.4))); under(random.choice((SILVER,CHIP,ANOD)),x-a/2,x+a/2,z-b/2,z+b/2,.07,0)
box('gfin',PIPE,DX-2.6,DX+2.6,GY-.55,GY-.29,DZ-2.6,DZ+2.6,.05,2)
# ───────── memory: two sticks
for z in (-1.1,.55):
    box('ram',PCB,BX-3.9,BX-.35,25.3,38.7,z-.06,z+.06,.02,1,uv='ramp'); box('ram',GOLD,BX-.75,BX-.33,25.7,38.3,z-.075,z+.075,0)
    for s in (-1,1):
        part='rcover' if z>0 and s>0 else 'ram'; g=[raw(BX-4.7,BX-3.6,26.4+i*1.9,26.62+i*1.9,z-1,z+1) for i in range(7)]; o=raw(BX-4.3,BX-1.0,25.2,38.8,z+s*.16,z+s*.42); cut(o,*g); done(bevel(o,.05,2),part,SILVER)
        for i in range(8): y=26.4+i*1.6; box('ram',CHIP,BX-3.2,BX-1.5,y-.55,y+.55,min(z+s*.06,z+s*.15),max(z+s*.06,z+s*.15),.02,1)
    box('ram',ANOD,BX-4.42,BX-4.18,25.6,38.4,z-.3,z+.3,.08,2)
# ───────── solid state drive, flat on the board below the graphics card
SYY=21.9
on(PLASTIC,SYY-1.15,SYY+1.15,-15.4,-14.7,.42,.05)
box('ssd',PCB,BX-.36,BX-.28,SYY-1.1,SYY+1.1,-14.9,-6.9,.01,1); box('ssd',GOLD,BX-.365,BX-.275,SYY-1.0,SYY+1.0,-14.95,-14.6,0)
for z,q in ((-10.6,.8),(-8.6,.8)): box('ssd',CHIP,BX-.52,BX-.36,SYY-.85,SYY+.85,z-q,z+q,.03,1)
box('ssd',SILVER,BX-.50,BX-.36,SYY-.65,SYY+.65,-13.6,-12.2,.03,1); box('ssd',CHIP,BX-.46,BX-.36,SYY-.95,SYY-.35,-14.4,-13.9,.02,1)
for i in range(14): box('ssd',random.choice((SILVER,ANOD)),BX-.42,BX-.36,SYY+(.75 if i<7 else -.9),SYY+(.87 if i<7 else -.78),-13.7+(i%7)*.32,-13.5+(i%7)*.32,0)
box('sspread',ANOD,BX-.60,BX-.53,SYY-1.08,SYY+1.08,-14.45,-7.45,.02,1); box('sspread',LABEL,BX-.62,BX-.60,SYY-1.0,SYY+1.0,-14.3,-7.6,0,uv='lab1'); screw('case',BX-.3,SYY,-6.75,r=.28)
# ───────── hard disk, upright on the cage, label towards you
HX0,HX1,HY0,HY1,HZ0,HZ1=3.9,6.5,15.9,30.6,5.6,15.8
HCZ=(HZ0+HZ1)/2; PY,PZ=HY1-5.35,HCZ; AY,AZ=HY0+3.4,HZ1-2.35   # middle of the platters, turning point of the arm
o=raw(HX0+.35,HX1,HY0,HY1,HZ0,HZ1); rounded(o,'x',.35,4)
cut(o,rounded(raw(HX0-1,HX1-.45,HY0+.55,HY1-.55,HZ0+.5,HZ1-.5),'x',1.3,8)); done(bevel(o,.07,2),'hdd',CAST)
lathe('hdd',CAST,(HX1-.45,PY,PZ),'-x',[(4.85,0),(4.85,.12),(1.6,.12),(1.6,.5),(0,.5)],64)
box('hdd',SILVER,HX1-1.0,HX1-.44,HY0+.85,HY0+2.6,AZ-3.6,AZ+1.5,.08,2,corner=('x',.5,5)); box('hdd',PCB,HX1-.9,HX1-.44,HY0+.9,HY0+4.4,HZ0+.9,HZ0+2.5,.04,1); box('hdd',GOLD,HX1-1.0,HX1-.88,HY0+1.2,HY0+4.0,HZ0+1.4,HZ0+1.9,.01,1)
for i in range(5): box('hdd',CHIP,HX1-1.02,HX1-.9,HY0+1.2+i*.6,HY0+1.55+i*.6,HZ0+2.05,HZ0+2.35,.01,1)
for y in (HY0+.75,HY1-.75):
    for z in (HZ0+.8,HZ1-.8): lathe('hdd',CAST,(HX1-.45,y,z),'-x',[(0,1.6),(.18,1.6),(.2,1.55),(.42,1.55),(.45,1.5),(.45,0)],20)
for y in (HY0+3,HY1-3): lathe('hdd',PLASTIC,(HX0+1.6,y,HZ1),'z',[(0,.02),(.28,.02),(.3,0)],16)
for x in (HX0+.75,HX0+1.45): lathe('plat',PLATTER,(x,PY,PZ),'-x',[(1.2,-.05),(4.7,-.05),(4.75,0),(4.7,.05),(1.2,.05)],128,25)
lathe('plat',SILVER,(HX0+1.6,PY,PZ),'-x',[(0,1.1),(1.0,1.1),(1.25,1.06),(1.45,.98),(1.45,.86),(1.2,.86),(1.2,0)],64)
for i in range(6): a=i*math.pi/3; lathe('plat',ALU,(HX0+.5,PY+math.cos(a)*.85,PZ+math.sin(a)*.85),'-x',[(0,.06),(.05,.06),(.13,.06),(.16,.03),(.16,0)],14)
def plate(part,mat,pts,x0,x1,bev):
    n=len(pts); me=bpy.data.meshes.new('q'); me.from_pydata([P3(x,y,z) for x in (x0,x1) for y,z in pts],[],[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,n+i,n+(i+1)%n,(i+1)%n) for i in range(n)]); o=bpy.data.objects.new('q',me); sc.collection.objects.link(o); pick(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); return done(bevel(o,bev,1),part,mat)
AL=7.1; aa=math.atan2(PZ-1.9-AZ,PY-.6-AY); ca,sa=math.cos(aa),math.sin(aa); loc=lambda l,w:(AY+ca*l-sa*w,AZ+sa*l+ca*w)
for x in (HX0+.52,HX0+1.08): plate('arm',ALU,[loc(*q) for q in ((-.2,-.85),(-.2,.85),(1.2,.75),(5.2,.28),(5.2,-.28),(1.2,-.75))],x-.045,x+.045,.015); plate('arm',SILVER,[loc(*q) for q in ((5.0,-.2),(5.0,.2),(6.6,.12),(6.6,-.12))],x-.02,x+.02,.004); plate('arm',CHIP,[loc(*q) for q in ((6.45,-.17),(6.45,.17),(6.9,.17),(6.9,-.17))],x-.0,x+.07,.01)
lathe('arm',ALU,(HX1-.5,AY,AZ),'-x',[(0,1.72),(.5,1.72),(.6,1.66),(.95,1.66),(.95,0)],40); plate('arm',PIPE,[loc(*q) for q in ((-.7,-1.0),(-.7,1.0),(-2.2,1.35),(-2.2,-1.35))],HX0+.7,HX0+.95,.05)
lid=raw(HX0,HX0+.42,HY0+.05,HY1-.05,HZ0+.05,HZ1-.05); rounded(lid,'x',.9,6); done(bevel(lid,.16,3),'hlid',SILVER)
box('hlid',LABEL,HX0-.02,HX0+.05,HY0+3.0,HY1-2.3,HZ0+1.0,HZ1-1.0,0,uv='lab2',corner=('x',.25,3))
lathe('hlid',SILVER,(HX0+.02,HY0+1.65,HCZ+2.8),'-x',[(0,.05),(.7,.05),(.9,0)],36)
for y in (HY0+.75,HY1-.75):
    for z in (HZ0+.8,HZ1-.8): screw('hlid',HX0+.02,y,z,r=.24)
# ───────── network cable, plugged in at the back
LX,LY=5.55,29.5
box('cable',CHIP,LX-.62,LX+.62,LY-.55,LY+.55,-23.4,-19.9,.12,3); box('cable',CHIP,LX-.2,LX+.2,LY+.5,LY+.85,-23.2,-21.2,.05,1); lathe('cable',PLASTIC,(LX,LY,-23.3),'-z',[(.62,0),(.6,.5),(.45,1.4),(.36,2.4),(.34,2.4)],28); pipe('cable',ANOD,[(LX,LY,-25),(LX,LY,-45),(LX,LY,-70),(LX,LY,-100)],.3,16,10)
# ───────── one shipping container, copied sixty times on the page (two of its ends are doors)
L_,H_,D_=2.5,1.06,1.06
def cbox(m,x0,x1,y0,y1,z0,z1,b=.0,**k): return box('box',m,x0,x1,y0,y1,z0,z1,b,1,**k)
cbox(CRATE,-L_/2+.05,L_/2-.05,.05,H_-.04,-D_/2+.06,D_/2-.06)
for x in (-L_/2,L_/2-.1):
    for z in (-D_/2,D_/2-.1): cbox(CRATE,x,x+.1,0,H_,z,z+.1,.015)
for y in (0,H_-.1):
    for z in (-D_/2,D_/2-.09): cbox(CRATE,-L_/2+.05,L_/2-.05,y,y+.1,z,z+.09,.012)
    for x in (-L_/2,L_/2-.09): cbox(CRATE,x,x+.09,y,y+.1,-D_/2+.05,D_/2-.05,.012)
for i in range(13): x=-L_/2+.2+i*(L_-.4)/12; [cbox(CRATE,x-.045,x+.045,.1,H_-.1,z,z+.035,.012) for z in (-D_/2+.03,D_/2-.065)]
for z in (-.24,.24): [cbox(SILVER,x,x+.03,.1,H_-.1,z-.015,z+.015) for x in (-L_/2+.02,L_/2-.05)]
# ───────── the network storage, beside the server: a sleeve that slides back, a cage with two fans and the board, four trays with drives
NX0,NX1,NY0,NY1,NZ0,NZ1=24.0,44.0,1.1,17.7,19.0,41.0
sl=rounded(raw(NX0,NX1,NY0,NY1,NZ0,NZ1-.9),'z',1.15,8); cut(sl,rounded(raw(NX0+.35,NX1-.35,NY0+.35,NY1-.35,NZ0-1,NZ1+1),'z',.85,8),*[rounded(raw(NX0-1,NX0+1,5.6,13.2,NZ0+2.0+i*.95,NZ0+2.5+i*.95),'x',.24,4) for i in range(7)]); done(bevel(sl,.10,3),'nshell',ANOD)
def core(mat,x0,x1,y0,y1,z0,z1,b=.04,seg=1,**k): return box('ncore',mat,x0,x1,y0,y1,z0,z1,b,seg,**k)
BAY=lambda k:25.0+k*3.88
core(CASE,NX0+.5,NX1-.5,NY0+.45,NY0+.65,NZ0+.3,NZ1-1.0,.05); core(CASE,NX0+.6,NX1-.6,NY1-.75,NY1-.6,NZ0+5.4,NZ1-1.4,.04,cuts=[rounded(raw(26.4+i*3.88,27.9+i*3.88,NY1-2,NY1,28,37),'y',.5,5) for i in range(4)])
rear=[cyl(29.3,9.4,NZ0,4.45,3,'z',64),cyl(38.9,9.4,NZ0,4.45,3,'z',64)]; core(CASE,NX0+.45,NX1-.45,NY0+.5,NY1-.5,NZ0+.2,NZ0+.36,.03,cuts=rear)
for x in (29.3,38.9): fan('ncore',(x,9.4,NZ0+1.75),'-z',9.2,2.5,7)
for k in range(5):   # walls between the bays, with windows
    x=BAY(k)-.16; core(CASE,x-.05,x+.05,NY0+.7,NY1-.75,NZ0+5.6,NZ1-2.0,.02,cuts=[rounded(raw(x-1,x+1,6.0+j*4.2,8.8+j*4.2,z,z+4.4),'x',.6,5) for j in range(2) for z in (27.2,33.0)]+[rounded(raw(x-1,x+1,3.1,4.0,z,z+3.2),'x',.4,4) for z in (26.4,30.6,34.8)])
    if k<4:
        for y in (3.35,15.35): core(PLASTIC,x+.10,x+.42,y-.22,y+.22,NZ0+6.2,NZ1-2.4,.05); core(PLASTIC,BAY(k+1)-.58,BAY(k+1)-.26,y-.22,y+.22,NZ0+6.2,NZ1-2.4,.05)
core(PCB,24.9,40.5,2.6,16.2,NZ0+4.9,NZ0+5.06,.02,uv='pcbz')
for k in range(4): core(PLASTIC,BAY(k)+1.0,BAY(k)+2.0,6.0,10.6,NZ0+5.06,NZ0+5.75,.05); core(GOLD,BAY(k)+1.35,BAY(k)+1.65,6.3,10.3,NZ0+5.5,NZ0+5.80,.01)
core(PCB,41.3,41.46,2.4,16.3,NZ0+1.0,NZ1-2.2,.02,uv='pcb'); core(SILVER,41.46,42.6,7.0,11.2,25.5,30.0,.06,cuts=[raw(41.9,43,7.55+i*.62,7.8+i*.62,25,31) for i in range(6)])
for y,z,a,b in ((13.4,27,1.3,1.0),(13.4,29.4,1.3,1.0),(4.6,27.5,1.0,1.0),(5.0,33.6,1.4,1.4),(12.6,34.5,.9,1.1)): core(CHIP,41.46,41.62,y-a/2,y+a/2,z-b/2,z+b/2,.02)
# front: one frame around the bays, a strip with the lights, a socket and the button
fr=rounded(raw(NX0+.02,NX1-.02,NY0+.02,NY1-.02,NZ1-1.05,NZ1),'z',1.12,8); cut(fr,rounded(raw(BAY(0)-.22,BAY(4)-.02,NY0+.95,NY1-.95,NZ1-3,NZ1+1),'z',.45,5)); done(bevel(fr,.14,3),'ncore',PLASTIC)
SX=42.15
for i in range(6): lathe('ncore',LED,(SX,15.3-i*.95,NZ1-.02),'z',[(0,.05),(.11,.05),(.14,0)],16)
core(CHIP,SX-.34,SX+.34,5.6,7.1,NZ1-.05,NZ1+.03,.02); core(ALU,SX-.10,SX+.10,5.75,6.95,NZ1-.02,NZ1+.045,0)
lathe('ncore',ALU,(SX,3.6,NZ1-.02),'z',[(0,.14),(.52,.14),(.62,.08),(.64,0)],40); lathe('ncore',CHIP,(SX,3.6,NZ1-.04),'z',[(.64,.03),(.80,.05),(.84,0)],40)
for x in (NX0+2,NX1-2):
    for z in (NZ0+2.4,NZ1-2.6): lathe('ncore',PLASTIC,(x,0,z),'y',[(0,0),(.95,0),(1.05,.12),(1.0,1.16),(0,1.16)],32)
for i in range(3): core(ALU,41.9-i*.0,43.2,3.0+i*1.7,4.3+i*1.7,NZ0+.05,NZ0+1.6,.05); core(CHIP,42.05,43.05,3.15+i*1.7,4.15+i*1.7,NZ0+.0,NZ0+.08,0)
# four trays: a perforated front with a latch, two rails, the drive with its label towards the open side
for k in range(4):
    n='nt%d'%k; a=BAY(k)-.12; b=a+3.72; m=(a+b)/2; tb=lambda mat,*q,**kw: box(n,mat,*q,**kw)
    f=rounded(raw(a,b,NY0+1.05,NY1-1.05,NZ1-1.5,NZ1+.12),'z',.38,5); cut(f,rounded(raw(a+.42,b-.42,NY0+1.5,NY1-3.9,NZ1-.35,NZ1+1),'z',.25,4),rounded(raw(a+.42,b-.42,NY1-3.35,NY1-1.5,NZ1-.55,NZ1+1),'z',.25,4)); done(bevel(f,.10,3),n,CASE)
    done(raw(a+.42,b-.42,NY0+1.5,NY1-3.9,NZ1-.30,NZ1-.22),n,MESH,'mesh'); tb(ANOD,a+.50,b-.50,NY1-3.25,NY1-1.9,NZ1-.5,NZ1-.06,.10,3); tb(SILVER,a+.50,b-.50,NY1-1.84,NY1-1.62,NZ1-.5,NZ1-.10,.04)
    lathe(n,LED,(m,NY0+1.28,NZ1+.11),'z',[(0,.04),(.09,.04),(.12,0)],14)
    for y in (3.1,14.75): box(n,PLASTIC,a+.28,b-.28,y,y+.34,NZ0+7.0,NZ1-1.3,.05,1,cuts=[raw(a+.75,b-.75,y-1,y+1,NZ0+8.2+i*3.2,NZ0+10.4+i*3.2) for i in range(3)])
    d=raw(m-1.15,m+1.3,3.5,14.7,NZ0+6.6,NZ1-1.75); rounded(d,'x',.28,4); done(bevel(d,.07,2),n,CAST)
    li=rounded(raw(m-1.3,m-1.08,3.65,14.55,NZ0+6.75,NZ1-1.9),'x',.55,5); done(bevel(li,.09,2),n,SILVER); tb(LABEL,m-1.32,m-1.28,4.7,13.5,NZ0+8.2,NZ1-3.0,0,uv='lab3',corner=('x',.2,3))
    for y in (4.15,14.05):
        for z in (NZ0+7.25,NZ1-2.4): screw(n,m-1.3,y,z,r=.2)
    tb(PLASTIC,m-.3,m+.5,6.2,10.4,NZ0+6.25,NZ0+6.7,.03); tb(GOLD,m-.02,m+.2,6.4,10.2,NZ0+6.2,NZ0+6.4,0)
NP=(34,9.4,30)
GP=(FXC,GY-1.8,(GZ0+GZ1)/2); HP=((HX0+HX1)/2,(HY0+HY1)/2,HCZ); RP=(BX-2.4,32,-.27); SP=(BX-.45,SYY,-10.9)
PIV={'case':(0,0,0),'panel':(X0,22,0),'cable':(LX,LY,-20),'cooler':(-1.5,CY,CZ+1.2),'lid':(BX-.6,CY,CZ),'gpu':GP,'gfin':GP,'gboard':GP,'gback':GP,'ram':RP,'rcover':RP,'ssd':SP,'sspread':SP,'hdd':HP,'hlid':HP,'plat':(HX0+1.1,PY,PZ),'arm':(HX0+1.0,AY,AZ),'box':(0,0,0),'nas':NP,'nshell':NP,'ncore':NP,**{f'nt{k}':(BAY(k)+1.74,9.4,31) for k in range(4)}}
print('FACES',{k:sum(len(p.vertices)-2 for o in v for p in o.data.polygons) for k,v in parts.items()})
exec(open(HERE+'/light.py').read())

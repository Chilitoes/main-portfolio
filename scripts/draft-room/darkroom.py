# The darkroom bench for the photo room: shapes, two baked lights (the quiet room, the red lamp), small model.
# blender -b -t 4 -P darkroom.py -- <folder> <size> <samples> [view]
import bpy, bmesh, math, sys, os, json, numpy as np
from mathutils import Vector, Matrix
A=sys.argv[sys.argv.index('--')+1:]; OUT_,SIZE_,SPP_=A[0],int(A[1]),int(A[2]); VIEW='view' in A
here=os.path.dirname(os.path.abspath(__file__)); src=open(here+'/room9.py').read(); src=src[:src.index("if PART=='geo':")].replace("OUT='/mnt/hdd/scratch/room9/'",f"OUT='{OUT_}/'")
keep=sys.argv; sys.argv=['x','--','64',str(SPP_),'dk']; exec(src); sys.argv=keep; room=o
bpy.ops.object.select_all(action='DESELECT')
YT=3.85; X0,X1=-5.08,-4.42; XC=(X0+X1)/2; TOP=.86       # bench against the left wall, under the prints
objs=[]; CODE=dict(matt=0,satin=.2,gloss=.4,metal=.6,wood=.8,glow=1)
def reg(ob,col,kind='satin',bev=0,seg=2,smooth=True):
    if bev:
        m=ob.modifiers.new('b','BEVEL'); m.width=bev; m.segments=seg; m.limit_method='ANGLE'; m.angle_limit=math.radians(35); m.harden_normals=False
        bpy.context.view_layer.objects.active=ob; bpy.ops.object.modifier_apply(modifier='b')
    ob['c']=(*col,CODE[kind]); me=ob.data
    if smooth:
        me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(38))
        w=ob.modifiers.new('w','WEIGHTED_NORMAL'); w.keep_sharp=True; bpy.context.view_layer.objects.active=ob; bpy.ops.object.modifier_apply(modifier='w')
    objs.append(ob); return ob
def mesh(vs,fs,name='m'):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in vs],[],fs); me.update(); q=bpy.data.objects.new(name,me); sc.collection.objects.link(q); return q
def cube(x0,x1,y0,y1,z0,z1,col,kind='satin',bev=.003,seg=2):
    q=mesh([(x,y,z) for z in(z0,z1) for y in(y0,y1) for x in(x0,x1)],[(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)]); return reg(q,col,kind,bev,seg)
def rr(hx,hy,r,z,n=7):          # outline of a rounded rectangle
    P=[]
    for cx,cy,a0 in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for i in range(n+1): a=math.radians(a0+90*i/n); P.append((cx*(hx-r)+r*math.cos(a),cy*(hy-r)+r*math.sin(a),z))
    return P
def loft(x,y,z,rings,col,kind,cap0=True,cap1=False,n=7):
    V_=[];F_=[]; m=4*(n+1)
    for hx,hy,r,h in rings: V_+= [(x+a,y+b,z+c) for a,b,c in rr(hx,hy,r,h,n)]
    for k in range(len(rings)-1):
        for i in range(m): j=(i+1)%m; F_.append((k*m+i,k*m+j,(k+1)*m+j,(k+1)*m+i))
    if cap0: F_.append(tuple(range(m))[::-1])
    if cap1: F_.append(tuple(range((len(rings)-1)*m,len(rings)*m)))
    return reg(mesh(V_,F_),col,kind)
def turn(prof,col,kind='satin',at=(0,0,0),to=None,n=40):      # turned part along +z, or from at towards to
    V_=[];F_=[]
    for r,h in prof: V_+=[(r*math.cos(i/n*math.tau),r*math.sin(i/n*math.tau),h) for i in range(n)]
    for k in range(len(prof)-1):
        for i in range(n): j=(i+1)%n; F_.append((k*n+i,k*n+j,(k+1)*n+j,(k+1)*n+i))
    if prof[0][0]>1e-5: F_.append(tuple(range(n))[::-1])
    if prof[-1][0]>1e-5: F_.append(tuple(range((len(prof)-1)*n,len(prof)*n)))
    q=mesh(V_,F_); b=bmesh.new(); b.from_mesh(q.data); bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-6); b.to_mesh(q.data); b.free()
    M=Matrix.Translation(at)
    if to is not None: M=M@(Vector(to)-Vector(at)).to_track_quat('Z','Y').to_matrix().to_4x4()
    q.data.transform(M); return reg(q,col,kind)
def bar(a,b,r,col,kind='metal',n=20,c=.0015): L=(Vector(b)-Vector(a)).length; return turn([(0,0),(r-c,0),(r,c),(r,L-c),(r-c,L),(0,L)],col,kind,a,b,n)
WHITE=(.74,.73,.69); INK=(.02,.03,.05); BLACK=(.018,.018,.019); STEEL=(.52,.52,.50); BRASS=(.60,.43,.20); WOOD=(1,1,1)
# ── bench: a thick top, a frame, a slatted shelf below
Y0,Y1=YT-1.32,YT+1.32
cube(X0,X1,Y0,Y1,TOP-.042,TOP,WOOD,'wood',.005,3)
cube(X0+.02,X1-.045,Y0+.05,Y1-.05,TOP-.115,TOP-.042,WOOD,'wood',.003)
for y in(Y0+.09,Y1-.09):
    for x in(X0+.05,X1-.075): cube(x-.028,x+.028,y-.028,y+.028,0,TOP-.10,WOOD,'wood',.004)
    cube(X0+.05,X1-.075,y-.014,y+.014,.215,.265,WOOD,'wood',.003)
for i in range(6): x=X0+.05+i*.103; cube(x,x+.085,Y0+.06,Y1-.06,.265,.285,WOOD,'wood',.003)
cube(X0,X0+.022,Y0,Y1,TOP,TOP+.10,WOOD,'wood',.004)      # back board against splashes
# ── three enamel trays with a dark rim
TY=[YT-.36,YT+.205,YT+.77]; TX=XC+.035; HX,HY=.205,.262; beds=[]
for i,y in enumerate(TY):
    z=TOP+.002; loft(TX,y,z,[(HX-.030,HY-.030,.030,0),(HX-.022,HY-.022,.036,.004),(HX-.004,HY-.004,.044,.062),(HX+.004,HY+.004,.050,.0655),(HX+.010,HY+.010,.054,.0655)],WHITE,'gloss',True)
    loft(TX,y,z,[(HX+.010,HY+.010,.054,.0655),(HX+.0128,HY+.0128,.056,.0675),(HX+.0128,HY+.0128,.056,.0695),(HX+.010,HY+.010,.054,.0715),(HX+.002,HY+.002,.049,.0712),(HX-.004,HY-.004,.045,.0690)],INK,'gloss',False)
    loft(TX,y,z,[(HX-.004,HY-.004,.045,.0690),(HX-.009,HY-.009,.041,.060),(HX-.024,HY-.024,.034,.014),(HX-.031,HY-.031,.028,.0075),(HX-.040,HY-.040,.020,.0055)],WHITE,'gloss',False)
    q=loft(TX,y,z,[(HX-.040,HY-.040,.020,.0055),(HX-.041,HY-.041,.019,.0055)],WHITE,'gloss',False,True); beds.append(q); q['bed']=i
    # raised lines on the bottom, so that paper does not stick
# tongs lying over the corner of each tray, bamboo with rubber tips
for i,y in enumerate(TY):
    a=Vector((TX+HX-.020,y+HY-.075,TOP+.079)); b=Vector((TX-HX+.115,y+HY-.005,TOP+.082)); d=(b-a).normalized(); s=Vector((-d.y,d.x,0))
    for k in(-1,1):
        p0,p1=a+s*k*.0135,b+s*k*.0035; v=[]; u=Vector((0,0,1))
        for p,w,h in((p0,.0075,.0016),(p0.lerp(p1,.5)+s*k*.003,.0068,.0018),(p1,.0058,.0022)): v+=[p-s*w-u*h,p+s*w-u*h,p+s*w+u*h,p-s*w+u*h]
        f=[(3,2,1,0),(8,9,10,11)]+[(j*4+e,j*4+(e+1)%4,j*4+4+(e+1)%4,j*4+4+e) for j in(0,1) for e in range(4)]; reg(mesh(v,f),(.50,.33,.15),'satin',.0008,2)
        v=[]; 
        for t,w,h in((-.012,.0084,.0030),(.022,.0084,.0030)): p=p0+d*t; v+=[p-s*w-u*h,p+s*w-u*h,p+s*w+u*h,p-s*w+u*h]
        reg(mesh(v,[(3,2,1,0),(4,5,6,7)]+[(e,(e+1)%4,4+(e+1)%4,4+e) for e in range(4)]),((.45,.03,.02),(.05,.05,.05),(.10,.13,.22))[i],'satin',.0012,2)
    reg(mesh([b-s*.012-Vector((0,0,.004)),b+s*.012-Vector((0,0,.004)),b+s*.012+d*.016-Vector((0,0,.004)),b-s*.012+d*.016-Vector((0,0,.004)),b-s*.012+Vector((0,0,.005)),b+s*.012+Vector((0,0,.005)),b+s*.012+d*.016+Vector((0,0,.005)),b-s*.012+d*.016+Vector((0,0,.005))],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]),BRASS,'metal',.0015,2)
# ── enlarger on the left: board, column, head, bellows, lens
EY=Y0+.27; EX=XC+.015; cube(EX-.23,EX+.24,EY-.205,EY+.205,TOP,TOP+.022,WOOD,'wood',.004,3)
cube(EX-.150,EX+.160,EY-.185,EY+.185,TOP+.022,TOP+.026,(.55,.54,.51),'satin',.001,1)      # easel
for x0,x1,y0,y1 in((-.160,-.128,-.195,.195),(.150,.170,-.195,.195),(-.160,.170,-.195,-.172),(-.160,.170,.183,.195)): cube(EX+x0,EX+x1,EY+y0,EY+y1,TOP+.026,TOP+.0295,BLACK,'satin',.001,1)
cx=EX-.185; turn([(0,0),(.048,0),(.050,.003),(.050,.016),(.046,.020),(.030,.024),(.030,.044),(.027,.047),(0,.047)],BLACK,'gloss',(cx,EY,TOP+.022)); bar((cx,EY,TOP+.05),(cx,EY,TOP+.80),.0165,STEEL,'metal',32); turn([(0,0),(.020,0),(.0215,.004),(.0215,.018),(.016,.024),(0,.024)],BLACK,'gloss',(cx,EY,TOP+.80))
HZ_=TOP+.53; cube(cx-.032,cx+.034,EY-.036,EY+.036,HZ_-.055,HZ_+.055,BLACK,'gloss',.007,3); bar((cx,EY-.036,HZ_),(cx,EY-.062,HZ_),.007,STEEL); turn([(0,0),(.019,0),(.021,.003),(.021,.013),(.018,.017),(0,.017)],BLACK,'gloss',(cx,EY-.060,HZ_),(cx,EY-.10,HZ_)); cube(cx+.02,EX+.02,EY-.018,EY+.018,HZ_-.016,HZ_+.016,BLACK,'gloss',.005,3)
lx=EX+.020; loft(lx,EY,HZ_,[(.083,.083,.016,-.020),(.086,.086,.018,-.016),(.086,.086,.018,.016),(.083,.083,.016,.020)],BLACK,'gloss',True,True)
turn([(.040,-.0),(.066,.004),(.074,.014),(.080,.060),(.080,.125),(.072,.158),(.050,.180),(.022,.190),(.020,.200),(0,.202)],(.045,.050,.052),'gloss',(lx,EY,HZ_+.020),n=56)
for k in range(5): turn([(.0805,0),(.0828,.0015),(.0828,.0045),(.0805,.006)],BLACK,'gloss',(lx,EY,HZ_+.088+.012*k),n=56)
rings=[]; 
for k in range(9): f=k/8; s=.066*(1-f)+.040*f; rings+= [(s,s,.008,-.020-.075*f),(s-.010,s-.010,.007,-.020-.075*(f+.0625))]
loft(lx,EY,HZ_,rings,(.03,.012,.012),'satin',False,False,3); loft(lx,EY,HZ_-.108,[(.046,.046,.010,-.007),(.048,.048,.011,-.004),(.048,.048,.011,.004),(.046,.046,.010,.007)],BLACK,'gloss',True,True)
turn([(0,0),(.013,0),(.0135,.002),(.024,.002),(.026,.004),(.026,.016),(.0235,.018),(.0235,.030),(.030,.032),(.030,.036)],BLACK,'gloss',(lx,EY,HZ_-.150)); turn([(.0262,0),(.0275,.001),(.0275,.004),(.0262,.005)],STEEL,'metal',(lx,EY,HZ_-.143))
bar((cx-.004,EY+.02,TOP+.07),(cx-.004,EY+.02,HZ_-.05),.0022,BLACK,'satin',8)
# ── the red lamp: a bracket on the wall, a round hood that looks down onto the trays
SY=TY[1]-.10; SP=Vector((X0+.205,SY,TOP+.70)); SD=Vector((.30,.02,-1)).normalized(); bar((X0-.25,SY,TOP+.80),(X0+.12,SY,TOP+.80),.010,BLACK,'gloss'); turn([(0,0),(.040,0),(.042,.002),(.042,.010),(.036,.014),(0,.014)],BLACK,'gloss',(X0-.01,SY,TOP+.80),(X0+.2,SY,TOP+.80))
bk=SP-SD*.115; bar((X0+.12,SY,TOP+.80),tuple(bk),.009,BLACK,'gloss'); turn([(0,0),(.013,.001),(.013,.013),(0,.014)],STEEL,'metal',(X0+.113,SY,TOP+.80),(X0+.2,SY,TOP+.80))
turn([(0,0),(.026,.002),(.032,.010),(.034,.040),(.060,.060),(.086,.085),(.0935,.112),(.0950,.116),(.0950,.124),(.0915,.126),(.0900,.121),(.086,.114),(.0860,.108)],(.05,.052,.050),'gloss',tuple(bk-SD*.012),tuple(bk+SD),64)
glass=turn([(.0862,.100),(.0800,.106),(.055,.113),(.028,.1165),(0,.1175)],(1,.10,.05),'glow',tuple(bk-SD*.012),tuple(bk+SD),64)
# ── at the right: brown bottles, a measuring glass, a small clock
def bottle(x,y,z,r,h,col=(.10,.032,.008)): turn([(0,0),(r*.93,0),(r,.006),(r,h*.62),(r*.93,h*.70),(r*.45,h*.80),(r*.34,h*.84),(r*.34,h*.89)],col,'gloss',(x,y,z),n=44); turn([(r*.42,h*.885),(r*.44,h*.89),(r*.44,h*.985),(r*.40,h),(0,h)],BLACK,'satin',(x,y,z),n=36); turn([(r*1.004,h*.16),(r*1.012,h*.165),(r*1.012,h*.50),(r*1.004,h*.505)],(.62,.58,.48),'matt',(x,y,z),n=44)
bottle(X0+.115,Y1-.10,TOP,.052,.255); bottle(X0+.235,Y1-.085,TOP,.044,.205); 
turn([(0,0),(.040,0),(.042,.003),(.042,.006),(.034,.010),(.034,.013),(.0385,.150),(.0400,.152),(.0372,.150),(.0325,.016),(0,.014)],(.55,.56,.55),'gloss',(X0+.36,Y1-.085,TOP),n=44)
ky,kz=Y1-.085,TOP+.068; kd=Vector((1,-.12,.30)).normalized(); kp=Vector((X0+.50,ky,kz)); turn([(0,0),(.052,0),(.060,.008),(.062,.030),(.059,.036),(.054,.036),(.053,.031),(0,.031)],BLACK,'gloss',tuple(kp-kd*.02),tuple(kp+kd),56); 
for a in range(12): t=a/12*math.tau; e=Vector((0,1,0)); e=(e-kd*e.dot(kd)).normalized(); u=kd.cross(e).normalized()*-1; p=kp+kd*.0118+(e*math.cos(t)+u*math.sin(t))*.043; turn([(0,0),(.0032 if a%3 else .0048,0),(.003 if a%3 else .0045,.0008),(0,.001)],(.55,.70,.45),'matt',tuple(p),tuple(p+kd),10)
for t,L,w in((math.radians(62),.036,.0022),(math.radians(150),.024,.0030)): d=(e*math.cos(t)+u*math.sin(t)); s=kd.cross(d); p=kp+kd*.0135; reg(mesh([p-s*w-d*.008,p+s*w-d*.008,p+s*w*.5+d*L,p-s*w*.5+d*L],[(0,1,2,3)]),(.55,.70,.45),'matt',smooth=False)
cube(kp.x-.05,kp.x+.012,ky-.030,ky+.030,TOP,TOP+.012,BLACK,'gloss',.003)
# ── on the shelf below: spare trays, a paper box, jugs, a bottle
for k in range(3): z=.287+k*.017; loft(XC,Y0+.52,z,[(HX-.03,HY-.03,.03,0),(HX-.004,HY-.004,.044,.062),(HX+.010,HY+.010,.054,.0655),(HX+.0128,HY+.0128,.056,.0685),(HX+.010,HY+.010,.054,.0715),(HX-.004,HY-.004,.045,.069),(HX-.024,HY-.024,.034,.014),(HX-.040,HY-.040,.020,.0065)],[INK,WHITE,(.30,.31,.31)][k],'gloss',True,True)
cube(X0+.10,X0+.42,YT-.18,YT+.24,.287,.345,(.55,.42,.05),'satin',.002); cube(X0+.10,X0+.421,YT-.10,YT+.16,.3452,.3462,BLACK,'satin',.0003,1); cube(X0+.13,X0+.44,YT-.15,YT+.20,.3465,.386,(.10,.11,.12),'satin',.002)
for k in range(4): bottle(X0+.16+.02*(k%2),YT+.52+.135*k,.287,.055,.27,((.10,.032,.008),(.03,.03,.032),(.10,.032,.008),(.06,.06,.055))[k])
# small print on the paper box and the trays is left out: nothing here carries a brand
print('parts',len(objs),'faces',sum(len(q.data.polygons) for q in objs))
# materials for the light: every colour as it is
for q in objs:
    c=q['c']; m=bpy.data.materials.new('p'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; col=tuple(min(.8,x) for x in c[:3]); col=(.16,.085,.045) if abs(c[3]-.8)<1e-3 else col; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=.35; b.inputs['Specular IOR Level'].default_value=.3 if not VIEW else .5
    if c[3]==1 and VIEW: b.inputs['Emission Color'].default_value=(1,.05,.02,1); b.inputs['Emission Strength'].default_value=30
    q.data.materials.clear(); q.data.materials.append(m)
# planes that only catch what this corner changes in the room: its shadow on the floor, red on floor, wall and ribs
E=.004; spill=[]
def patch(vs): q=mesh(vs,[(0,1,2,3)],'spill'); m=bpy.data.materials.new('s'); m.use_nodes=True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.06,.06,.06,1); m.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=0; q.data.materials.append(m); spill.append(q); return q
PY0,PY1,PH_=1.2,6.6,3.4
patch([(-W+.3,PY0,E),(-2.4,PY0,E),(-2.4,PY1,E),(-W+.3,PY1,E)])
ys=[.75+i*(D-1.15)/(N-1) for i in range(N)]; ys=[y for y in ys if PY0<y<PY1]; e_=[PY0]
for y in ys: e_+= [y-.085,y+.085]
e_.append(PY1)
for i in range(0,len(e_),2): patch([(-W+E,e_[i],0),(-W+E,e_[i+1],0),(-W+E,e_[i+1],PH_),(-W+E,e_[i],PH_)])
for y in ys: a,b=y-.085-E,y+.085+E; f=-W+.30+E; patch([(f,a,0),(f,b,0),(f,b,PH_),(f,a,PH_)]); patch([(-W,a,0),(f,a,0),(f,a,PH_),(-W,a,PH_)]); patch([(f,b,0),(-W,b,0),(-W,b,PH_),(f,b,PH_)])
def area(loc,rot,sx,sy,col,e,spread=math.pi):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.color=col; l.energy=e; l.spread=spread; q=bpy.data.objects.new('a',l); sc.collection.objects.link(q); q.location=loc; q.rotation_euler=rot; return q
def aim(loc,to,s,col,e): return area(loc,(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(),s,s,col,e)
quietL=[aim((0,.45,2.9),(0,7,1.0),1.3,(.62,.80,1),95),aim((0,9.5,4.75),(0,9.5,0),1.4,(.70,.82,1),40),aim((-1.6,5.3,4.4),(-W,4.2,2.0),.6,(1,.78,.55),42),aim((-2.4,4.0,4.6),(XC,YT,TOP),.5,(1,.86,.68),60),area((0,D-.1,2.6),(-math.pi/2,0,0),5.6,3.7,(.75,.78,1),110)]
r=bpy.data.lights.new('red','AREA'); r.shape='DISK'; r.size=.15; r.color=(1,1,1); r.energy=9; redL=bpy.data.objects.new('red',r); sc.collection.objects.link(redL); redL.location=SP+SD*.012; redL.rotation_euler=SD.to_track_quat('-Z','Y').to_euler(); glass.hide_render=not VIEW
if VIEW:
    for q in spill: q.hide_render=True
    sc.cycles.use_denoising=True; sc.view_settings.view_transform='AgX'; sc.view_settings.exposure=1.4; sc.render.image_settings.file_format='JPEG'; redL.data.color=(1,.06,.03); sc.cycles.samples=80
    for nm,qq,rr_ in(('w',1,0),('r',.04,1)):
        for l in quietL: l.data.energy*=qq
        redL.hide_render=not rr_
        for n,l,to,fv,(rw,rh) in(('a',(-2.9,YT,2.05),(XC,YT,.95),46,(1100,640)),('b',(-3.2,2.2,1.5),(XC,4.1,.8),50,(1100,640)),('c',(-4.1,YT-.2,1.75),(TX,TY[0]+.1,.88),40,(1100,640))):
            cd=bpy.data.cameras.new(n); cd.sensor_fit='VERTICAL'; cd.angle=math.radians(fv); co=bpy.data.objects.new(n,cd); sc.collection.objects.link(co); co.location=l; co.rotation_euler=(Vector(to)-Vector(l)).to_track_quat('-Z','Y').to_euler(); sc.camera=co; sc.render.resolution_x=rw; sc.render.resolution_y=rh; sc.render.filepath=f'{OUT_}/v-{nm}{n}.jpg'; bpy.ops.render.render(write_still=True)
    sys.exit()
# ── one mesh for the bench, one for the patches; colours in the vertices, light in the second set of coordinates
def join(L_,name):
    bpy.ops.object.select_all(action='DESELECT')
    for q in L_: q.select_set(True)
    bpy.context.view_layer.objects.active=L_[0]; bpy.ops.object.join(); q=bpy.context.object; q.name=name; q.data.name=name; return q
for q in objs+spill:
    me=q.data; c=q.get('c',(1,1,1,0)); at=me.color_attributes.new('Col','FLOAT_COLOR','CORNER'); at.data.foreach_set('color',np.tile(np.array(c,np.float32),len(me.loops)))
    u0=me.uv_layers.new(name='UVMap'); co=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); vi=np.empty(len(me.loops),np.int32); me.loops.foreach_get('vertex_index',vi); u=np.zeros((len(vi),2),np.float32)
    if abs(c[3]-.8)<1e-3:      # wood: the grain runs along the longest side of the piece
        ext=np.ptp(co,axis=0); L1=int(np.argmax(ext)); 
        for p in me.polygons:
            n_=np.abs(np.array(p.normal)); ax=int(np.argmax(n_)); rest=[k for k in(0,1,2) if k!=ax]; g=L1 if L1 in rest else rest[0]; s=[k for k in rest if k!=g][0]
            for li in p.loop_indices: v_=co[vi[li]]; u[li]=(v_[g]*.55+co[:,s].mean()*3.1,v_[s]*1.1+co[:,L1].min())
    u0.data.foreach_set('uv',u.ravel())
bedc=[(round(TX,4),round(-y,4)) for y in TY]
body=join(objs,'body'); sp=join(spill,'spill'); body.data.materials.clear(); sp.data.materials.clear() if False else None
bi=bpy.data.images.new('dk',SIZE_,SIZE_,float_buffer=True,alpha=True); bi.colorspace_settings.name='Non-Color'
for q in(body,sp): l=q.data.uv_layers.new(name='Light'); q.data.uv_layers.active=l
bpy.ops.object.select_all(action='DESELECT'); body.select_set(True); sp.select_set(True); bpy.context.view_layer.objects.active=body
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=0,area_weight=0); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
uv=np.empty(len(sp.data.loops)*2,np.float32); sp.data.uv_layers['Light'].data.foreach_get('uv',uv); sp.data.uv_layers['Light'].data.foreach_set('uv',uv*.13)
uv=body.data.uv_layers['Light'].data
for p in body.data.polygons:
    k=1.0 if p.center.z>TOP-.05 else .55
    for li in p.loop_indices: uv[li].uv=uv[li].uv*k
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(margin=.004,rotate=True); bpy.ops.object.mode_set(mode='OBJECT')
white=bpy.data.materials.new('w'); 
for q in(body,sp):
    if not q.data.materials: q.data.materials.append(white)
# colours for the bounce light come from the vertices
def vm(): 
    m=bpy.data.materials.new('vm'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Specular IOR Level'].default_value=0; b.inputs['Roughness'].default_value=.9; a=nt.nodes.new('ShaderNodeVertexColor'); a.layer_name='Col'; mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mt=nt.nodes.new('ShaderNodeMath'); mt.operation='COMPARE'; mt.inputs[1].default_value=.8; mt.inputs[2].default_value=.05; nt.links.new(a.outputs['Alpha'],mt.inputs[0]); nt.links.new(mt.outputs[0],mx.inputs['Factor']); nt.links.new(a.outputs['Color'],mx.inputs['A']); mx.inputs['B'].default_value=(.16,.085,.045,1); nt.links.new(mx.outputs['Result'],b.inputs['Base Color']); t=nt.nodes.new('ShaderNodeTexImage'); t.image=bi; nt.nodes.active=t; return m
def sm(): m=bpy.data.materials.new('sm'); m.use_nodes=True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.06,.06,.06,1); m.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=0; t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=bi; m.node_tree.nodes.active=t; return m
for q,f in((body,vm),(sp,sm)):
    q.data.materials.clear(); q.data.materials.append(f())
    for p in q.data.polygons: p.material_index=0
sc.cycles.samples=SPP_; b=sc.render.bake; b.use_pass_direct=b.use_pass_indirect=True; b.use_pass_color=False; b.margin=6; b.margin_type='EXTEND'
def bake(name): 
    bpy.ops.object.select_all(action='DESELECT'); body.select_set(True); sp.select_set(True); bpy.context.view_layer.objects.active=body; bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'}); a=np.array(bi.pixels[:],np.float32).reshape(SIZE_,SIZE_,4)[::-1,:,:3]; np.save(f'{OUT_}/{name}.npy',a.astype(np.float32)); print('baked',name,a.mean(),np.percentile(a,(50,95,99.5)))
redL.hide_render=True; bake('q')
for l in quietL: l.hide_render=True
redL.hide_render=False; bake('r'); redL.hide_render=True
# the same patches without the bench: the difference is its shadow
for l in quietL: l.hide_render=False
b.margin=2; body.hide_render=True; bpy.ops.object.select_all(action='DESELECT'); sp.select_set(True); bpy.context.view_layer.objects.active=sp; bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'}); np.save(f'{OUT_}/n.npy',np.array(bi.pixels[:],np.float32).reshape(SIZE_,SIZE_,4)[::-1,:,:3]); body.hide_render=False
# where the bottom of each tray lies in the light picture: the paper takes its light from there
AF=[]; lu=body.data.uv_layers['Light'].data; bv=body.data.vertices
for y in TY:
    c=[p for p in body.data.polygons if abs(p.center.z-(TOP+.0075))<.0008 and abs(p.center.x-TX)<.03 and abs(p.center.y-y)<.03 and p.normal.z>.9]; p=max(c,key=lambda p:p.area); L_=list(p.loop_indices); P_=np.array([[bv[body.data.loops[i].vertex_index].co.x,-bv[body.data.loops[i].vertex_index].co.y,1] for i in L_]); Q_=np.array([[lu[i].uv[0],1-lu[i].uv[1]] for i in L_]); AF.append(np.linalg.lstsq(P_,Q_,rcond=None)[0].T.round(5).tolist())
body.data.materials[0].name='body'; sp.data.materials[0].name='spill'
bpy.ops.object.select_all(action='DESELECT'); body.select_set(True); sp.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT_+'/dark.glb',export_format='GLB',use_selection=True,export_yup=True,export_normals=True,export_materials='EXPORT',export_image_format='NONE',export_vertex_color='ACTIVE',export_apply=False)
json.dump({'uv':AF,'beds':bedc,'bed_y':TOP+.0075,'hx':HX,'hy':HY,'easel':[EX+.005,TOP+.0315,-EY],'lamp':[SP.x,SP.z,-SP.y],'dir':[SD.x,SD.z,-SD.y]},open(OUT_+'/dark.json','w')); print('GLB',os.path.getsize(OUT_+'/dark.glb'),open(OUT_+'/dark.json').read())

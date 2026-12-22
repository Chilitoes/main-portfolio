s=open('/mnt/hdd/scratch/room4/room8.py').read()
def r(a,b,n=1):
    global s; assert s.count(a)>=1,a[:60]; s=s.replace(a,b)
r("OUT='/mnt/hdd/scratch/room4/'","OUT='/mnt/hdd/scratch/room9/'")
r("W,H,D=4.6,4.7,11.0","W,H,D=5.4,5.2,15.5; YC=8.2")
r("PZ,ph,pw=2.42","PZ,ph,pw=2.55")
r("cloth1=.2,cloth2=.15,lamp=.3)","cloth1=.2,cloth2=.15,lamp=.3,box=.10,brass=.3,seat=.09,shade=.5)")
r("N=12\n","N=16\n")
a=s.index("# table with the album"); b=s.index("me=bpy.data.meshes.new('room')")
s=s[:a]+'''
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
# bench in front of the picture
bx,by=0,12.55; box(bx,by,.415,2.1,.52,.07,'desk')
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
'''+s[b:]
r("(W-.56,5.6+i*(w+g),y0","(W-.56,YC+i*(w+g),y0"); r("(W-.42,5.6+i*(w+g),y0)","(W-.42,YC+i*(w+g),y0)")
r("k=99 if PART in('sw','st','bk')","k=99 if PART in('sw','st','bk','lp')")
r("if PART=='bk':","""if PART=='lp':
    l=area((HX,HY,HZ+.05),(0,0,0),.20,.20,(1,.74,.46),24,math.radians(150))
if PART=='bk':""")
r("y0=2.42 if t else 2.46","y0=2.48 if t else 2.55"); r("g=.38; y0=2.46","g=.38; y0=2.55")
r("m*100)","m*135)")
r("PH=['Japan/IMG_5583','Japan/DSC_0516','Japan/IMG_0393','Japan/IMG_6090','China/IMG_6010','China/IMG_3228','China/IMG_8661','Taiwan/DSCF4224','Taiwan/DSCF3903','Taiwan/DSCF4191']","PH=['Japan/IMG_5583','Japan/DSC_0516','Japan/IMG_0393','Japan/IMG_6090','China/IMG_6010','Japan/_U5A6285','Hong Kong/_U5A9674','Taiwan/DSCF4224','Taiwan/DSCF3903','China/_U5A0134']")
r("im=bpy.data.images.load(IMG+PH[k]+'-960.webp')","f=IMG+PH[k]+'-960.webp'; f=f if os.path.exists(f) else '/mnt/hdd/staging/album-hk-jp/web/images/'+PH[k]+'-960.webp'; im=bpy.data.images.load(f)")
i=s.index("    aim((0,.45,2.5)"); j=s.index("b=sc.render.bake;")
s=s[:i]+"""    aim((0,.45,2.9),(0,7,1.0),1.3,(.62,.80,1),95); aim((0,9.5,4.75),(0,9.5,0),1.4,(.70,.82,1),40)
    for z in(.86,-.10): area((SX+.40,SY,SZ+z),(0,math.radians(-14),0),.03,2.6,(1,.76,.50),16,math.radians(170))
    aim((-1.6,5.3,4.4),(-W,4.2,2.0),.6,(1,.78,.55),42); aim((-1.6,11.0,4.5),(GX,GY,1.0),.4,(1,.78,.55),26); aim((1.8,10.8,4.5),(RX,RY,1.2),.4,(.8,.88,1),26); aim((.4,5.2,4.4),(QX,QY,1.0),.4,(1,.80,.58),22); aim((-1.0,3.9,4.4),(-1,5,.8),.4,(1,.80,.58),20)
"""+s[j:]
open('/mnt/hdd/scratch/room9/room9.py','w').write(s)
s=open('/mnt/hdd/scratch/room9/room9.py').read()
i=s.index("    aim((0,.45,2.9)"); j=s.index("b=sc.render.bake;"); amb=s[i:j]
s=s[:i]+"    amb()\n"+'''if PART=='v':
    amb(); area((HX,HY,HZ+.05),(0,0,0),.20,.20,(1,.74,.46),24,math.radians(150))
    pm=bpy.data.materials.new('ph'); pm.use_nodes=True; e=pm.node_tree.nodes.new('ShaderNodeEmission'); t=pm.node_tree.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(IMG+PH[1]+'-1920.webp'); pm.node_tree.links.new(t.outputs[0],e.inputs[0]); pm.node_tree.links.new(e.outputs[0],pm.node_tree.nodes['Material Output'].inputs[0]); q=bpy.data.meshes.new('p'); q.from_pydata([(-pw/2,D-.05,PZ-ph/2),(pw/2,D-.05,PZ-ph/2),(pw/2,D-.05,PZ+ph/2),(-pw/2,D-.05,PZ+ph/2)],[],[(0,1,2,3)]); u=q.uv_layers.new(); [setattr(u.data[a],'uv',b) for a,b in enumerate(((0,0),(1,0),(1,1),(0,1)))]; q.materials.append(pm); sc.collection.objects.link(bpy.data.objects.new('p',q))
    sc.render.image_settings.file_format='JPEG'; sc.view_settings.view_transform='AgX'; sc.view_settings.exposure=1.2; sc.cycles.use_denoising=True
    for n,l,to,fv,(rw,rh) in (('land',(0,7.6,2.2),(0,15.5,2.2),47,(960,540)),('port',(0,.6,1.45),(0,15.5,1.45),60,(390,844)),('end',(-3.9,YC,2.43),(5,YC,2.43),31,(960,540)),('table',(1.2,2.0,1.75),(-1.1,5.3,1.0),56,(960,540)),('far',(-.3,8.0,1.75),(-3.6,12.2,1.1),56,(960,540)),('tri',(1.2,8.6,1.6),(3.2,12,1.0),50,(960,540)),('proj',(.2,4.6,1.7),(1.6,6.6,.9),50,(960,540)),('alb',(-1.05,3.95,1.75),(-1.0,4.88,.8),40,(960,540))):
        cd=bpy.data.cameras.new(n); cd.sensor_fit='VERTICAL'; cd.angle=math.radians(fv); co=bpy.data.objects.new(n,cd); sc.collection.objects.link(co); co.location=l; co.rotation_euler=(Vector(to)-Vector(l)).to_track_quat('-Z','Y').to_euler(); sc.camera=co; sc.render.resolution_x=rw; sc.render.resolution_y=rh; sc.render.filepath=OUT+f'v-{n}.jpg'; bpy.ops.render.render(write_still=True)
    sys.exit()
'''+s[j:]
s=s.replace("PH=['Japan","def amb():\n"+amb+"PH=['Japan",1).replace("k=99 if PART in","k=1 if PART=='v' else 99 if PART in")
open('/mnt/hdd/scratch/room9/room9.py','w').write(s)

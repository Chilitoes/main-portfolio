# The last descent: Osaka from real map data, path traced, ending in the owner's Dotonbori photograph as relief.
# city6: everything sharp. The photograph stands over the canal as a lit screen; the camera flies up to it until it fills the view.
# Pictures are spaced evenly in log distance to the screen, each with a depth pass, so that the page can move between them.
# usage: blender -b -P city6.py -- <wide|tall> <scale%> <samples> <outdir> <frames>
import bpy, math, sys, os, json, random, numpy as np
sys.path.insert(0,'/mnt/hdd/scratch/combo')
from mathutils import Vector
A=sys.argv[sys.argv.index('--')+1:]; TALL=A[0]=='tall'; SC=int(A[1]); SPP=int(A[2]); OUT=A[3]; os.makedirs(OUT,exist_ok=True); NF=78
if '-' in A[4]: r,_,s=A[4].partition('/'); a,b=map(int,r.split('-')); FR=list(range(a,b+1,int(s or 1)))
else: FR=[int(x) for x in A[4].split(',')]
D='/mnt/hdd/scratch/combo/'; K=.8224; R=6378137; X0,Y0=15083936-80,4118850+149; rnd=random.Random(3); rg=np.random.default_rng(3)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
bpy.ops.preferences.addon_enable(module='cycles'); p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='OPTIX'; p.get_devices()
for d in p.devices: d.use=(d.type=='OPTIX')
sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='GPU'; cy.samples=SPP; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.03; cy.use_denoising=True; cy.denoiser='OPTIX'; cy.max_bounces=4; cy.diffuse_bounces=2; cy.glossy_bounces=3; cy.transparent_max_bounces=12; cy.sample_clamp_indirect=2; cy.caustics_reflective=False; cy.caustics_refractive=False
sc.render.use_persistent_data=True; sc.render.resolution_x,sc.render.resolution_y=(900,1800) if TALL else (1920,1080); sc.render.resolution_percentage=SC
sc.render.image_settings.file_format='OPEN_EXR'; sc.render.image_settings.color_mode='RGBA'; sc.render.image_settings.color_depth='16'; sc.render.image_settings.exr_codec='ZIP'; sc.view_settings.view_transform='Standard'
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.0030,.0034,.0062,1); w.node_tree.nodes['Background'].inputs[1].default_value=1

FOG=(.0100,.0098,.0175)
def img(f,data=False): i=bpy.data.images.load(D+f); i.colorspace_settings.name='Non-Color' if data else 'sRGB'; return i
def material(n,emis=None,es=1,base=None,col=(.05,.05,.05),rough=.8,uv='UV',fog=2100,fade=False,interp='Linear',bump=None):
    m=bpy.data.materials.new(n); m.use_nodes=True; t=m.node_tree; L=t.links; b=t.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=rough; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Emission Strength'].default_value=0; o=t.nodes['Material Output']
    def tx(im): q=t.nodes.new('ShaderNodeTexImage'); q.image=im; q.interpolation=interp; q.extension='EXTEND'; return q
    if base: q=tx(base); L.new(q.outputs[0],b.inputs['Base Color'])
    if emis: q=tx(emis); L.new(q.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=es
    if bump:
        n1=t.nodes.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=bump[0]; n1.inputs['Detail'].default_value=5; tc=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.45,1,1); L.new(tc.outputs['Object'],mp.inputs[0]); L.new(mp.outputs[0],n1.inputs['Vector']); bm=t.nodes.new('ShaderNodeBump'); bm.inputs['Distance'].default_value=bump[1]; bm.inputs['Strength'].default_value=1; L.new(n1.outputs['Fac'],bm.inputs['Height']); L.new(bm.outputs[0],b.inputs['Normal'])
    s=b.outputs[0]
    if fog:      # night haze by distance
        c=t.nodes.new('ShaderNodeCameraData'); d=t.nodes.new('ShaderNodeMath'); d.operation='DIVIDE'; d.inputs[1].default_value=-fog; e=t.nodes.new('ShaderNodeMath'); e.operation='EXPONENT'; L.new(c.outputs['View Distance'],d.inputs[0]); L.new(d.outputs[0],e.inputs[0]); f=t.nodes.new('ShaderNodeEmission'); f.inputs[0].default_value=(*FOG,1); mx=t.nodes.new('ShaderNodeMixShader'); L.new(e.outputs[0],mx.inputs[0]); L.new(f.outputs[0],mx.inputs[1]); L.new(s,mx.inputs[2]); s=mx.outputs[0]
    fd=None
    if fade: tr=t.nodes.new('ShaderNodeBsdfTransparent'); mx=t.nodes.new('ShaderNodeMixShader'); L.new(tr.outputs[0],mx.inputs[1]); L.new(s,mx.inputs[2]); s=mx.outputs[0]; fd=mx.inputs[0]; fd.default_value=1
    L.new(s,o.inputs[0]); return m,fd
def mesh(n,V,F,UV,m,mi=None):
    me=bpy.data.meshes.new(n); V=np.asarray(V,np.float32); ls=np.array([len(f) for f in F]); li=np.concatenate([np.asarray(f) for f in F]) if len(F) else np.array([])
    me.vertices.add(len(V)); me.vertices.foreach_set('co',V.ravel()); me.loops.add(len(li)); me.loops.foreach_set('vertex_index',li.astype(np.int32)); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start',np.concatenate([[0],np.cumsum(ls)[:-1]]).astype(np.int32)); me.polygons.foreach_set('loop_total',ls.astype(np.int32))
    for x in (m if isinstance(m,list) else [m]): me.materials.append(x)
    if mi is not None: me.polygons.foreach_set('material_index',np.asarray(mi,np.int32))
    if UV is not None: u=me.uv_layers.new(name='UV'); u.data.foreach_set('uv',np.asarray(UV,np.float32).ravel())
    me.update(calc_edges=True); o=bpy.data.objects.new(n,me); sc.collection.objects.link(o); return o

# ── ground and water
g=np.load(D+'t_ground.npy').astype(np.float32); h_,w_=g.shape[:2]; GI=bpy.data.images.new('g',w_,h_,float_buffer=True); GI.colorspace_settings.name='Non-Color'; px=np.ones((h_,w_,4),np.float32); px[:,:,:3]=g[::-1]; GI.pixels.foreach_set(px.ravel()); GI.pack(); del px,g
mg,_=material('ground',GI,.72,col=(.045,.045,.048),rough=.55)
mesh('ground',[(-1500,-1600,0),(3300,-1600,0),(3300,1600,0),(-1500,1600,0)],[(0,1,2,3)],[(0,0),(1,0),(1,1),(0,1)],mg)
mf,_=material('far',None,col=(.01,.01,.012)); mesh('far',[(-9000,-9000,-.5),(12000,-9000,-.5),(12000,9000,-.5),(-9000,9000,-.5)],[(0,1,2,3)],None,mf)
mw,_=material('water',None,col=(.004,.006,.010),rough=.06,bump=(.55,.22))
for p in json.load(open(D+'water.json')):
    q=p[:-1] if p[0]==p[-1] else p; me=bpy.data.meshes.new('w'); me.from_pydata([(x,y,.12) for x,y in q],[],[tuple(range(len(q)))]); me.materials.append(mw); sc.collection.objects.link(bpy.data.objects.new('w',me))
# ── buildings
def ll(p): return (R*math.radians(p[0])-X0)*K,(R*math.log(math.tan(math.pi/4+math.radians(p[1])/2))-Y0)*K
def area(p): return sum(p[i][0]*p[(i+1)%len(p)][1]-p[(i+1)%len(p)][0]*p[i][1] for i in range(len(p)))/2
B=[]; seen=set()
src=json.load(open(D+'blds.json')) if os.path.exists(D+'blds.json') else []
nr=[dict(id=e['id'],h=e['tags'].get('height'),l=e['tags'].get('building:levels'),g=[(p['lon'],p['lat']) for p in e['geometry']]) for e in json.load(open('/mnt/hdd/scratch/zoom/near.json'))['elements'] if 'building' in e.get('tags',{}) and 'geometry' in e]
for e in src+nr:
    if e['id'] in seen or len(e['g'])<4: continue
    seen.add(e['id']); P=[ll(p) for p in e['g'][:-1]]; a=area(P)
    if abs(a)<14 or len(P)>80: continue
    if a<0: P=P[::-1]
    r_=random.Random(e['id']); h=None
    try: h=float(str(e['h']).split()[0])
    except Exception:
        try: h=float(e['l'])*3.5
        except Exception: pass
    cx=sum(q[0] for q in P)/len(P); cy=sum(q[1] for q in P)/len(P); core=math.exp(-((cx-100)/1100)**2-((cy-300)/900)**2)
    if h is None: h=min(62,6+r_.random()**1.7*(14+22*core)+math.sqrt(abs(a))*(.30+.35*core))
    B.append((P,max(4,h),abs(a),cx,cy,r_))
print('BUILDINGS',len(B),flush=True)
V=[];F=[];UV=[];MI=[]; V2=[];F2=[];U2=[];M2=[]      # near the photo's view: separate, so that it can give way to the photo
sV=[];sF=[];sU=[]; red=[]
PX,PZ=25.0,10.6; YAW=math.radians(3.4)
DQ=np.load(D+'ext_disp.npy'); DC=1/(.0057+.00878*np.percentile(DQ[int(.40*DQ.shape[0]):int(.53*DQ.shape[0])],60,axis=0)); T2=math.tan(math.radians(24.5))
def infront(P):
    return False
    n=len(P)
    for i in range(n):
        for t in (0,.25,.5,.75):
            x=P[i][0]+(P[(i+1)%n][0]-P[i][0])*t-PX; y=P[i][1]+(P[(i+1)%n][1]-P[i][1])*t; f=x*math.cos(YAW)+y*math.sin(YAW); s_=x*math.sin(YAW)-y*math.cos(YAW)
            if f<-1 : continue
            if f<1.5: 
                if abs(s_)<12: return True
                continue
            u=.5+s_/f/(3*T2)/1.9
            if -.03<u<1.03 and f<DC[min(len(DC)-1,max(0,int(u*len(DC))))]*1.08: return True
    return False
def quad(vv,ff,uu,mm,pts,uv,mi): o=len(vv); vv.extend(pts); ff.append(tuple(range(o,o+len(pts)))); uu.extend(uv); mm.append(mi)
SA=[.34,.34,.80,1.5,1.3,.62,.35,.36,.85,.95,.40,.42,1.1,1.0,.35,.6]
def sign(p,q,z0,z1,off,nx,ny):
    a_=math.hypot(q[0]-p[0],q[1]-p[1])/(z1-z0); i=rnd.choice(sorted(range(16),key=lambda j:abs(math.log(SA[j]/a_)))[:4]); c,r=(i%4)/4,(3-i//4)/4; o=len(sV); sV.extend([(p[0]+nx*off,p[1]+ny*off,z0),(q[0]+nx*off,q[1]+ny*off,z0),(q[0]+nx*off,q[1]+ny*off,z1),(p[0]+nx*off,p[1]+ny*off,z1)]); sF.append((o,o+1,o+2,o+3)); sU.extend([(c+.003,r+.003),(c+.247,r+.003),(c+.247,r+.247),(c+.003,r+.247)])
for P,h,a,cx,cy,r_ in B:
    fr=infront(P); vv,ff,uu,mm=(V2,F2,U2,M2) if fr else (V,F,UV,MI); st=r_.randrange(16); tu,tv=(st%4)/4,(3-st//4)/4; n=len(P)
    for i in range(n):
        p,q=P[i],P[(i+1)%n]; L=math.hypot(q[0]-p[0],q[1]-p[1])
        if L<.3: continue
        k=max(1,math.ceil(L/60)); 
        for s in range(k):
            a0,b0=s/k,(s+1)/k; pa=(p[0]+(q[0]-p[0])*a0,p[1]+(q[1]-p[1])*a0); pb=(p[0]+(q[0]-p[0])*b0,p[1]+(q[1]-p[1])*b0); l=L/k; u0=r_.random()*(1-min(1,l/64)); z=0
            while z<h: z1=min(h,z+63); quad(vv,ff,uu,mm,[(*pa,z),(*pb,z),(*pb,z1),(*pa,z1)],[(tu+u0/4,tv+(.0005 if z==0 else .02)),(tu+(u0+l/64)/4,tv+(.0005 if z==0 else .02)),(tu+(u0+l/64)/4,tv+(z1-z)/256),(tu+u0/4,tv+(z1-z)/256)],0); z=z1
        nx,ny=(q[1]-p[1])/L,-(q[0]-p[0])/L; dc=abs(cy); hot=max(0,1-dc/95)*(1 if -330<cx<420 else .0)
        front=L>5 and h>7 and -250<cx<PX+45 and dc<62 and ny*(-cy)>.5*abs(cy)
        if L>5 and h>9 and -190<cx<PX+45 and dc<75 and nx<-.6:      # faces that look at the camera close to the canal
            z0=r_.uniform(4,7)
            while z0<h-4:
                ht=min(h+1-z0,r_.uniform(5,12)); x0=r_.uniform(.02,.2)
                while x0<.9:
                    wd=min(.97-x0,r_.uniform(3.5,11)/L)
                    if wd*L>2 and r_.random()<.55: sign((p[0]+(q[0]-p[0])*x0,p[1]+(q[1]-p[1])*x0),(p[0]+(q[0]-p[0])*(x0+wd),p[1]+(q[1]-p[1])*(x0+wd)),z0,z0+ht*.9,r_.uniform(.3,.8),nx,ny)
                    x0+=wd+r_.uniform(.02,.15)
                z0+=ht+r_.uniform(0,3)
        if front and not fr:
            z0=4.2
            while z0<h-3:
                ht=min(h+2-z0,r_.uniform(7,15)); x0=.01
                while x0<.93:
                    wd=min(.97-x0,r_.uniform(4,12)/L)
                    if wd*L>1.5 and r_.random()<.88: sign((p[0]+(q[0]-p[0])*x0,p[1]+(q[1]-p[1])*x0),(p[0]+(q[0]-p[0])*(x0+wd),p[1]+(q[1]-p[1])*(x0+wd)),z0,z0+ht*.92,r_.uniform(.3,.9),nx,ny)
                    x0+=wd+.02
                z0+=ht
        elif L>4 and h>8:
            pr=.75*hot+.035*math.exp(-math.hypot(cx-100,cy)/700)
            while r_.random()<pr:
                wd=min(L*.9,r_.uniform(2.5,9 if hot>.4 else 5)); ht=r_.uniform(2.5,11 if hot>.4 else 5); t0=r_.random()*(1-wd/L); z0=r_.uniform(3.5,max(4,h-ht)); 
                if fr: break
                sign((p[0]+(q[0]-p[0])*t0,p[1]+(q[1]-p[1])*t0),(p[0]+(q[0]-p[0])*(t0+wd/L),p[1]+(q[1]-p[1])*(t0+wd/L)),z0,min(z0+ht,h+3),.45,nx,ny); pr*=.6
    o=len(vv); vv.extend([(x,y,h) for x,y in P]); ff.append(tuple(range(o,o+n))); uu.extend([(0,0)]*n); mm.append(1)
    if a>70:      # plant on the roof
        for _ in range(min(7,1+int(a/160))):
            i=r_.randrange(n); t=r_.uniform(.25,.75); x=cx+(P[i][0]-cx)*t*.8; y=cy+(P[i][1]-cy)*t*.8; sx,sy,sz=r_.uniform(1,3.4),r_.uniform(1,2.6),r_.uniform(1,3.2); o=len(vv); c0=[(x-sx,y-sy),(x+sx,y-sy),(x+sx,y+sy),(x-sx,y+sy)]; vv.extend([(*c,h) for c in c0]+[(*c,h+sz) for c in c0])
            for f in ((0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)): ff.append(tuple(o+j for j in f)); uu.extend([(0,0)]*4); mm.append(1)
    if h>48: red.append((cx,cy,h+1.5))
fa,wa=img('t_facade.png'),img('t_wall.png')
m1,_=material('facade',fa,3.1,wa,rough=.35); t_=m1.node_tree; b_=t_.nodes['Principled BSDF']; l_=b_.inputs['Base Color'].links[0]; hs=t_.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Value'].default_value=.38; t_.links.new(l_.from_socket,hs.inputs['Color']); t_.links.new(hs.outputs[0],b_.inputs['Base Color']); m2,_=material('roof',None,col=(.075,.075,.082),rough=.9); mesh('city',V,F,UV,[m1,m2],MI)
n1,f1=material('facade2',fa,3.1,wa,rough=.35,fade=True); n2,f2=material('roof2',None,col=(.075,.075,.082),rough=.9,fade=True); F2 and mesh('front',V2,F2,U2,[n1,n2],M2)
ms,_=material('signs',img('t_sign.png'),1.5,col=(.02,.02,.02),rough=.4); so=mesh('signs',sV,sF,sU,ms); print('SIGNS',len(sF),'NEAR',len(F2),flush=True)
mr=bpy.data.materials.new('red'); mr.use_nodes=True; mr.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=(1,.03,.02,1); mr.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=9
rv=[];rf=[]
for x,y,z in red: o=len(rv); s=.7; rv+=[(x-s,y-s,z),(x+s,y-s,z),(x+s,y+s,z),(x-s,y+s,z),(x,y,z+1.1)]; rf+=[(o,o+1,o+4),(o+1,o+2,o+4),(o+2,o+3,o+4),(o+3,o,o+4)]
mesh('red',rv,rf,None,mr)
# bridges
mbl=bpy.data.materials.new('bl'); mbl.use_nodes=True; q=mbl.node_tree.nodes['Principled BSDF']; q.inputs['Emission Color'].default_value=(1,.80,.55,1); q.inputs['Emission Strength'].default_value=1.6
mb,_=material('bridge',None,col=(.09,.09,.10),rough=.7)
for x,wd in ((-27,36),(512,21),(-175,14),(255,12),(360,14)):
    a,b=x-wd*.41,x+wd*.41; y0,y1=-15,15; mesh('deck',[(a,y0,3.4),(b,y0,3.4),(b,y1,3.4),(a,y1,3.4)],[(0,1,2,3)],[((X+1500)/4800,(Y+1600)/3200) for X,Y in ((a,y0),(b,y0),(b,y1),(a,y1))],mg)
    mesh('side',[(a,y0,1.8),(a,y1,1.8),(a,y1,4.4),(a,y0,4.4),(b,y0,1.8),(b,y1,1.8),(b,y1,4.4),(b,y0,4.4)],[(3,2,1,0),(4,5,6,7)],None,mb)
    for s_ in (a,b): bpy.ops.mesh.primitive_cube_add(size=1,location=(s_,0,4.45)); o=bpy.context.object; o.scale=(.10,30,.07); o.data.materials.append(mbl)

FV=49.0; T2=math.tan(math.radians(FV/2))
# ── the screen: 3:2, square to the last view, 17 m in front of it
DS=17.0; SX,SY,SZ=PX+DS*math.cos(YAW),DS*math.sin(YAW),PZ; HW,HH=1.5*T2*DS,T2*DS; rx,ry=math.sin(YAW),-math.cos(YAW); bx,by=math.cos(YAW),math.sin(YAW)
def rect(n,hw,hh,m,back=0,dz=0): mesh(n,[(SX-rx*hw+bx*back,SY-ry*hw+by*back,SZ-hh+dz),(SX+rx*hw+bx*back,SY+ry*hw+by*back,SZ-hh+dz),(SX+rx*hw+bx*back,SY+ry*hw+by*back,SZ+hh+dz),(SX-rx*hw+bx*back,SY-ry*hw+by*back,SZ+hh+dz)],[(0,1,2,3)],[(0,0),(1,0),(1,1),(0,1)],m)
ph=bpy.data.images.load('/mnt/hdd/staging/wt/draft-room/images/Japan/IMG_5583-1920.webp'); mp,_=material('screen',ph,1.35,col=(0,0,0),rough=.5); rect('screen',HW,HH,mp)
mk,_=material('frame',None,col=(.012,.012,.014),rough=.4); rect('frame',HW+.28,HH+.28,mk,.12)
for s_ in (-.72,.72):
    x,y=SX+rx*HW*s_+bx*.5,SY+ry*HW*s_+by*.5; bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,(SZ+HH)/2)); o=bpy.context.object; o.scale=(.5,.5,SZ+HH); o.data.materials.append(mk)

FV=49.0; T2=math.tan(math.radians(FV/2))
cd=bpy.data.cameras.new('c'); CAM=bpy.data.objects.new('c',cd); sc.collection.objects.link(CAM); sc.camera=CAM; cd.sensor_fit='VERTICAL'; cd.clip_start=.5; cd.clip_end=20000
FE=FV if TALL else math.degrees(2*math.atan(T2*1.5/(1920/1080))); cd.angle_y=math.radians(FE)
from path6 import P6
vl=sc.view_layers[0]; vl.use_pass_z=True; sc.render.image_settings.media_type='MULTI_LAYER_IMAGE'; sc.render.image_settings.file_format='OPEN_EXR_MULTILAYER'; sc.render.image_settings.color_depth='32'
if __name__=="__main__":
    for n in FR:
        x,y,z,pt=P6[n]; CAM.location=(x,y,z); CAM.rotation_euler=(math.pi/2+math.radians(pt),0,-math.pi/2+YAW); sc.render.filepath=f"{OUT}/f{n:03d}.exr"; bpy.ops.render.render(write_still=True); print("DONE",n,flush=True)

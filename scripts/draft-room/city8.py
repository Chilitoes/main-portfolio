# The last descent: Osaka from real map data, path traced, ending in the owner's Dotonbori photograph as relief.
# city7: signs on the same banks as in the photograph, detailed streets by the canal.
# city6: everything sharp. The photograph stands over the canal as a lit screen; the camera flies up to it until it fills the view.
# Pictures are spaced evenly in log distance to the screen, each with a depth pass, so that the page can move between them.
# usage: blender -b -P city6.py -- <wide|tall> <scale%> <samples> <outdir> <frames>
import bpy, math, sys, os, json, random, numpy as np
sys.path.insert(0,'/mnt/hdd/scratch/combo')
from mathutils import Vector
import near8 as N7
from cast import on,ray,P0,YW,PT,F as FP
A=sys.argv[sys.argv.index('--')+1:]; TALL=A[0]=='tall'; SC=int(A[1]); SPP=int(A[2]); OUT=A[3]; os.makedirs(OUT,exist_ok=True); NF=78
if '-' in A[4]: r,_,s=A[4].partition('/'); a,b=map(int,r.split('-')); FR=list(range(a,b+1,int(s or 1)))
else: FR=[int(x) for x in A[4].split(',')]
D='/mnt/hdd/scratch/combo/'; K=.8224; R=6378137; X0,Y0=15083936-80,4118850+149; rnd=random.Random(3); rg=np.random.default_rng(3)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
bpy.ops.preferences.addon_enable(module='cycles'); p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='OPTIX'; p.get_devices()
for d in p.devices: d.use=(d.type=='OPTIX')
sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='GPU'; cy.samples=SPP; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.03; cy.use_denoising=True; cy.denoiser='OPTIX'; cy.max_bounces=4; cy.diffuse_bounces=2; cy.glossy_bounces=3; cy.transparent_max_bounces=12; cy.sample_clamp_indirect=3; cy.caustics_reflective=False; cy.caustics_refractive=False
sc.render.use_persistent_data=True; sc.render.resolution_x,sc.render.resolution_y=(900,1800) if TALL else (1920,1080); sc.render.resolution_percentage=SC
sc.render.image_settings.file_format='OPEN_EXR'; sc.render.image_settings.color_mode='RGBA'; sc.render.image_settings.color_depth='16'; sc.render.image_settings.exr_codec='ZIP'; sc.view_settings.view_transform='Standard'
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.0030,.0034,.0062,1); w.node_tree.nodes['Background'].inputs[1].default_value=1
_t=w.node_tree; _tc=_t.nodes.new('ShaderNodeTexCoord'); _sp=_t.nodes.new('ShaderNodeSeparateXYZ'); _r=_t.nodes.new('ShaderNodeValToRGB'); _t.links.new(_tc.outputs['Generated'],_sp.inputs[0]); _t.links.new(_sp.outputs['Z'],_r.inputs[0]); _t.links.new(_r.outputs[0],_t.nodes['Background'].inputs[0])
_e=_r.color_ramp.elements; _e[0].position=0; _e[0].color=(.026,.020,.034,1); _e[1].position=.62; _e[1].color=(.0032,.0040,.0085,1); _q=_e.new(.10); _q.color=(.0165,.0145,.0275,1); _q=_e.new(.28); _q.color=(.0075,.0080,.0165,1)

FOG=(.0165,.0145,.0275)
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
mw,_=material('water',None,col=(.004,.006,.010),rough=.07,bump=(.42,.30)); mw.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=2.3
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
sV=[];sF=[];sU=[]; red=[]; H_=[]
PX,PZ=P0[0],P0[2]; YAW=YW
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
    a_=math.hypot(q[0]-p[0],q[1]-p[1])/(z1-z0); i=N7.pick(rnd,0 if a_<.42 else 1 if a_<1.05 else 2 if a_<2.6 else 3); u=N7.cell(i); o=len(sV); sV.extend([(p[0]+nx*off,p[1]+ny*off,z0),(q[0]+nx*off,q[1]+ny*off,z0),(q[0]+nx*off,q[1]+ny*off,z1),(p[0]+nx*off,p[1]+ny*off,z1)]); sF.append((o,o+1,o+2,o+3)); sU.extend(u); return
    a_=math.hypot(q[0]-p[0],q[1]-p[1])/(z1-z0); i=rnd.choice(sorted(range(16),key=lambda j:abs(math.log(SA[j]/a_)))[:4]); c,r=(i%4)/4,(3-i//4)/4; o=len(sV); sV.extend([(p[0]+nx*off,p[1]+ny*off,z0),(q[0]+nx*off,q[1]+ny*off,z0),(q[0]+nx*off,q[1]+ny*off,z1),(p[0]+nx*off,p[1]+ny*off,z1)]); sF.append((o,o+1,o+2,o+3)); sU.extend([(c+.003,r+.003),(c+.247,r+.003),(c+.247,r+.247),(c+.003,r+.247)])
NEAR=[b for b in B if (-262<b[3]<150 and abs(b[4]+1)<43 and min(abs(q[1]) for q in b[0])<38) or (-330<b[3]<130 and abs(b[4])<125)]; NID={id(b) for b in NEAR}
def real(b): xs=[q[0] for q in b[0]]; a,c=min(xs),max(xs); return min(abs(q[1]) for q in b[0])<24 and ((b[4]<0 and c>26.8 and a<118) or (b[4]>0 and a>20 and a<114))
NEAR=[b for b in NEAR if not real(b)]
for k_,b in enumerate(NEAR):
    if 18<b[3]<300: NEAR[k_]=(b[0],min(b[1],20),*b[2:]); NID.add(id(NEAR[k_]))
for b in NEAR:
    P,h,a,cx,cy,r_=b; first=min(abs(q[1]) for q in P)<30; h=max(h,(r_.uniform(15,23) if cx<112 else r_.uniform(10,16)) if first else 11); n=len(P); st=r_.choice([0,0,1,1,2,3,4]); m=r_.choice(N7.WALLS); done=0; st=0 if st==4 and -9<cx<48 else st
    for i in range(n):
        p,q=P[i],P[(i+1)%n]
        if math.dist(p,q)<.5: continue
        W=N7.Wall(p,q); L=W.L; canal=W.n[1]*(-cy)>.5*abs(cy); west=W.n[0]<-.6
        if W.n[0]>.8 or (not canal and not west and W.n[0]>-.2): W.flat(m,0,L,0,h,0); continue
        nb=max([o[1] for o in NEAR if o is not b and abs(o[3]-(cx+W.n[0]*(L*.5+4)))<9 and abs(o[4]-cy)<9]+[0]) if west else 0
        N7.front(W,h,r_,(st if canal or not first else r_.choice([0,1]) if cx<15 else 5 if r_.random()<.6 else st),m,cy>0,shop=(canal and first) or (not first and L>6 and r_.random()<.6))
        if canal and first and cx<(8 if cy<0 else 12):
            k=int(L/r_.uniform(3.2,5.5)); k=max(1,k)
            for j in range(k):
                z0=r_.uniform(4.9,6.5); a_=L*(j+r_.uniform(.25,.75))/k
                while z0<min(h-3,26):
                    kd=0 if r_.random()<.75 else 1; ow=r_.uniform(1.0,1.5) if kd==0 else r_.uniform(1.6,2.3); hh=ow/(.25 if kd==0 else .62)
                    if z0+hh>h+2: break
                    X_=W.at(a_,1,0)
                    if r_.random()<.95 and not any(False for _ in ()) and not any(abs(X_[0]-u_)<4.6 and X_[1]*v_>0 for u_,v_ in ()): N7.blade(W,a_,z0,z0+hh,ow,N7.pick(r_,kd),r_)
                    z0+=hh+r_.uniform(.4,2.5)
        if west and first and cx<15 and L>8:
            for k_ in range(3):
                a_=L*(k_+.5)/3+r_.uniform(-.6,.6); z_=r_.uniform(5.2,max(5.4,h-7.5)); w_=r_.uniform(2.6,3.6); W.box('steel',a_-w_/2,a_+w_/2,z_,z_+w_/.62,.02,.4,'signs',N7.cell(N7.pick(r_,1)))
        if west and first and cx<120 and L>5 and h-nb>5.5 and r_.random()<.8:      # the bare side above the neighbour's roof
            z0=nb+1.6; ww=min(L-1.2,(h-z0)*1.5,5.2); hh=min(h-z0-.3,ww/(.62 if ww<(h-z0)*.8 else 1.6)); ww=min(ww,hh*(.62 if ww<(h-z0)*.8 else 1.6)); hh>3 and W.box('steel',L/2-ww/2,L/2+ww/2,z0,z0+hh,.02,.45,'signs',N7.cell(N7.pick(r_,1 if ww<hh else 2)))
    N7.quad(m,[(x,y,h) for x,y in P]); N7.roof(P,h,r_,cx,cy,a); H_.append((cx,cy,h,P))
    if h>48: red.append((cx,cy,h+1.5))
def top(x,y): return max([h for cx,cy,h,P in H_ if min(q[0] for q in P)-1<x<max(q[0] for q in P)+1 and min(q[1] for q in P)-1<y<max(q[1] for q in P)+1]+[0])
# roof boards turned towards the way in
rb=random.Random(8)
for x,y,ww,k in ((-236,-31,10,2),(-206,-31,13,2),(-176,-30,11,2),(-150,-29,9,1),(-124,-28,11,2),(-98,-27,9,1),(-226,15,12,2),(-196,16,14,2),(-172,17,10,1),(-144,19,12,2),(-118,20,14,2),(-92,17,12,2)):
    z=top(x,y); 
    if z: a_=math.pi-(.42 if y>0 else -.42); hh=ww/(1.6 if k==2 else .62)*(1 if k==2 else .8); N7.board(x,y+(-3 if y>0 else 3),z+1.6,z+1.6+hh,ww*(1 if k==2 else .8),a_,N7.cell(N7.pick(rb,k)),legs=z)
exec(open(D+'walls8.py').read())
N7.quay(random.Random(4)); N7.crowd(random.Random(6)); N7.cars(random.Random(9)); N7.wheel(196,15.05)
for q in ((-88,-3.2,.03),(-150,-7.2,-.05),(26.9,3.0,.0)): N7.boat(*q)
for P,h,a,cx,cy,r_ in [b for b in B if id(b) not in NID]:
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
m1,_=material('facade',fa,3.1,wa,rough=.35); t_=m1.node_tree; b_=t_.nodes['Principled BSDF']; l_=b_.inputs['Base Color'].links[0]; hs=t_.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Value'].default_value=.38; t_.links.new(l_.from_socket,hs.inputs['Color']); t_.links.new(hs.outputs[0],b_.inputs['Base Color']); m2,_=material('roof',None,col=(.12,.12,.13),rough=.9); mesh('city',V,F,UV,[m1,m2],MI)
n1,f1=material('facade2',fa,3.1,wa,rough=.35,fade=True); n2,f2=material('roof2',None,col=(.075,.075,.082),rough=.9,fade=True); F2 and mesh('front',V2,F2,U2,[n1,n2],M2)
def em(n,c,s): m=bpy.data.materials.new(n); m.use_nodes=True; q=m.node_tree.nodes['Principled BSDF']; q.inputs['Emission Color'].default_value=(*c,1); q.inputs['Emission Strength'].default_value=s; q.inputs['Base Color'].default_value=(.02,.02,.02,1); return m
def pl(n,c,ro=.8,**k): return material(n,None,col=c,rough=ro,**k)[0]
def rooms(n,s): 
    m,_=material(n,img('t_room.png'),s,col=(.015,.017,.02),rough=.12); return m
M7=dict(w0=pl('w0',(.23,.22,.21)),w1=pl('w1',(.16,.16,.17)),w2=pl('w2',(.30,.26,.21)),w3=pl('w3',(.045,.06,.12),.45),w4=pl('w4',(.34,.34,.35),.6),w5=pl('w5',(.17,.085,.06)),w6=pl('w6',(.07,.07,.08),.4),w7=pl('w7',(.21,.25,.25)),frame=pl('frame7',(.05,.05,.055),.4),dark=pl('dark',(.02,.02,.022),.5),steel=pl('steel',(.075,.075,.085),.45),ac=pl('ac',(.38,.38,.37)),tank=pl('tank',(.30,.31,.30)),glass=pl('glass',(.01,.012,.016),.08),
 awr=pl('awr',(.42,.03,.03)),awb=pl('awb',(.04,.10,.34)),awg=pl('awg',(.03,.22,.12)),awy=pl('awy',(.50,.30,.04)),c0=pl('c0',(.03,.032,.04)),c1=pl('c1',(.10,.10,.11)),c2=pl('c2',(.26,.20,.13)),c3=pl('c3',(.07,.12,.24)),c4=pl('c4',(.32,.31,.30)),skin=pl('skin',(.36,.22,.15)),hair=pl('hair',(.02,.015,.012)),boat=pl('boat',(.55,.56,.58),.35),boatd=pl('boatd',(.16,.10,.06)),mark=pl('mark',(.6,.6,.6)),
 rooms=rooms('rooms',1.5),rooms_hi=rooms('rooms_hi',2.3),rooms_c=em('rooms_c',(1,.80,.52),.9),strip=em('strip',(1,.78,.50),2.6),white=em('white',(1,.95,.86),6),warm=em('warm',(1,.72,.40),5),lred=em('lred',(1,.10,.035),2.6),lwht=em('lwht',(1,.80,.52),3.0),head=em('head',(1,.95,.85),9),tail=em('tail',(1,.03,.02),5),gold=em('gold',(1,.52,.06),.85),goldb=em('goldb',(1,.66,.20),1.5),
 signs=material('signs7',img('t_sign2.png'),1.25,col=(.02,.02,.02),rough=.35)[0],photo_s=material('photo_s',img('t_sign.png'),1.35,col=(.02,.02,.02),rough=.35)[0])
M7['w0'].node_tree; _p,_=material('pave',None,col=(.06,.058,.056),rough=.32); _t=_p.node_tree; _b=_t.nodes['Principled BSDF']; _bk=_t.nodes.new('ShaderNodeTexBrick'); _bk.inputs['Scale'].default_value=1.6; _bk.inputs['Color1'].default_value=(.085,.082,.080,1); _bk.inputs['Color2'].default_value=(.055,.053,.054,1); _bk.inputs['Mortar'].default_value=(.018,.018,.018,1); _bk.inputs['Mortar Size'].default_value=.022; _uv=_t.nodes.new('ShaderNodeUVMap'); _t.links.new(_uv.outputs[0],_bk.inputs['Vector']); _t.links.new(_bk.outputs[0],_b.inputs['Base Color']); _ns=_t.nodes.new('ShaderNodeTexNoise'); _ns.inputs['Scale'].default_value=.22; _ns.inputs['Detail'].default_value=4; _t.links.new(_uv.outputs[0],_ns.inputs['Vector']); _mr=_t.nodes.new('ShaderNodeMapRange'); _mr.inputs['From Min'].default_value=.38; _mr.inputs['From Max'].default_value=.62; _mr.inputs['To Min'].default_value=.10; _mr.inputs['To Max'].default_value=.42; _t.links.new(_ns.outputs[0],_mr.inputs[0]); _t.links.new(_mr.outputs[0],_b.inputs['Roughness']); _b.inputs['IOR'].default_value=1.8; M7['pave']=_p
def pjm():
    im=bpy.data.images.load(D+'shots/photo.jpg'); W_,H_=im.size; q=np.empty(W_*H_*4,np.float32); im.pixels.foreach_get(q); q=q.reshape(-1,4); c=q[:,:3]; c=np.where(c<.04045,c/12.92,((c+.055)/1.055)**2.4); hi=c>.6; c=np.where(hi,.6-.4*np.log(1-np.clip((c-.6)/.4,0,.86)),c); q[:,:3]=c; q[:,3]=1
    g=bpy.data.images.new('pj',W_,H_,float_buffer=True); g.colorspace_settings.name='Non-Color'; g.pixels.foreach_set(q.ravel()); g.pack()
    m=bpy.data.materials.new('pj'); m.use_nodes=True; t=m.node_tree; L=t.links; N=t.nodes.new; b=t.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.004,.004,.005,1); b.inputs['Roughness'].default_value=.5
    ge=N('ShaderNodeNewGeometry'); sb=N('ShaderNodeVectorMath'); sb.operation='SUBTRACT'; sb.inputs[1].default_value=P0; L.new(ge.outputs['Position'],sb.inputs[0])
    cy_,sy_,cp,sp=math.cos(YW),math.sin(YW),math.cos(PT),math.sin(PT)
    def dot(v): o=N('ShaderNodeVectorMath'); o.operation='DOT_PRODUCT'; o.inputs[1].default_value=v; L.new(sb.outputs[0],o.inputs[0]); return o.outputs['Value']
    def ma(op,a,b_,c_=None):
        o=N('ShaderNodeMath'); o.operation=op
        for k,x in enumerate((a,b_,c_)):
            if x is None: continue
            if isinstance(x,(int,float)): o.inputs[k].default_value=x
            else: L.new(x,o.inputs[k])
        return o.outputs[0]
    f=dot((cy_*cp,sy_*cp,sp)); r=dot((sy_,-cy_,0)); u=dot((-cy_*sp,-sy_*sp,cp)); cb=N('ShaderNodeCombineXYZ'); L.new(ma('MULTIPLY_ADD',ma('DIVIDE',r,f),FP/1920,.5),cb.inputs[0]); L.new(ma('MULTIPLY_ADD',ma('DIVIDE',u,f),FP/1280,.5),cb.inputs[1])
    x=N('ShaderNodeTexImage'); x.image=g; x.extension='EXTEND'; L.new(cb.outputs[0],x.inputs[0]); L.new(x.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=1; return m
M7['pj']=pjm()
for n_,(v_,f_,u_) in N7.G.items(): mesh('n7_'+n_,v_,f_,u_,M7[n_])
print('DETAIL',sum(len(g[1]) for g in N7.G.values()),'faces',len(NEAR),'buildings',flush=True)
ms,_=material('signs',img('t_sign2.png'),1.35,col=(.02,.02,.02),rough=.4); so=mesh('signs',sV,sF,sU,ms); print('SIGNS',len(sF),'NEAR',len(F2),flush=True)
mr=bpy.data.materials.new('red'); mr.use_nodes=True; mr.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=(1,.03,.02,1); mr.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=9
rv=[];rf=[]
for x,y,z in red: o=len(rv); s=.7; rv+=[(x-s,y-s,z),(x+s,y-s,z),(x+s,y+s,z),(x-s,y+s,z),(x,y,z+1.1)]; rf+=[(o,o+1,o+4),(o+1,o+2,o+4),(o+2,o+3,o+4),(o+3,o,o+4)]
mesh('red',rv,rf,None,mr)
FL=[]
for i_,x_ in enumerate(range(-250,120,34)):
    l_=bpy.data.lights.new('n','AREA'); l_.shape='RECTANGLE'; l_.size=30; l_.size_y=9; l_.color=((1,.32,.62),(.30,.62,1),(1,.66,.32),(.52,.36,1))[i_%4]; l_.energy=5200; o_=bpy.data.objects.new('n',l_); sc.collection.objects.link(o_); o_.location=(x_,-2,33); o_.visible_camera=False; o_.visible_glossy=False
# bridges
mbl=bpy.data.materials.new('bl'); mbl.use_nodes=True; q=mbl.node_tree.nodes['Principled BSDF']; q.inputs['Emission Color'].default_value=(1,.80,.55,1); q.inputs['Emission Strength'].default_value=1.6
mb,_=material('bridge',None,col=(.09,.09,.10),rough=.7)
for x,wd in ((-27,36),(512,21),(-175,14),(255,12),(360,14)):
    a,b=x-wd*.41,x+wd*.41; y0,y1=-15,15; mesh('deck',[(a,y0,3.4),(b,y0,3.4),(b,y1,3.4),(a,y1,3.4)],[(0,1,2,3)],[((X+1500)/4800,(Y+1600)/3200) for X,Y in ((a,y0),(b,y0),(b,y1),(a,y1))],mg)
    mesh('side',[(a,y0,1.8),(a,y1,1.8),(a,y1,4.4),(a,y0,4.4),(b,y0,1.8),(b,y1,1.8),(b,y1,4.4),(b,y0,4.4)],[(3,2,1,0),(4,5,6,7)],None,mb)
    for s_ in (a,b): bpy.ops.mesh.primitive_cube_add(size=1,location=(s_,0,4.45)); o=bpy.context.object; o.scale=(.10,30,.07); o.data.materials.append(mbl)

FV=49.0; T2=math.tan(math.radians(FV/2))
cd=bpy.data.cameras.new('c'); CAM=bpy.data.objects.new('c',cd); sc.collection.objects.link(CAM); sc.camera=CAM; cd.sensor_fit='VERTICAL'; cd.clip_start=.5; cd.clip_end=20000
FE=FV if TALL else math.degrees(2*math.atan(T2*1.5/(1920/1080))); cd.angle_y=math.radians(FE)
from path8 import P6,P7
if 'half' in A: P6=P7
vl=sc.view_layers[0]; vl.use_pass_z=True; sc.render.image_settings.media_type='MULTI_LAYER_IMAGE'; sc.render.image_settings.file_format='OPEN_EXR_MULTILAYER'; sc.render.image_settings.color_depth='32'
if __name__=="__main__":
    for n in FR:
        x,y,z,pt=P6[n]; 
        if os.path.exists(OUT+'/f%03d.exr'%n): continue
        CAM.location=(x,y,z); CAM.rotation_euler=(math.pi/2+math.radians(pt),0,-math.pi/2+YAW); sc.render.filepath=f"{OUT}/f{n:03d}.exr"; bpy.ops.render.render(write_still=True); print("DONE",n,flush=True)

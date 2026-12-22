# Camera sequence for the combined draft: one detailed camera, path traced frame by frame.
# usage: blender -b -P cam2.py -- <wide|tall> <scale%> <samples> <outdir> <frame list "0,5,9" or "a-b/step">
import bpy, math, sys, os, numpy as np
from mathutils import Vector
A=sys.argv[sys.argv.index('--')+1:]; TALL=A[0]=='tall'; SC=int(A[1]); SPP=int(A[2]); OUT=A[3]; os.makedirs(OUT,exist_ok=True); NF=132
if '-' in A[4]: r,_,s=A[4].partition('/'); a,b=map(int,r.split('-')); FR=list(range(a,b+1,int(s or 1)))
else: FR=[int(x) for x in A[4].split(',')]
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
bpy.ops.preferences.addon_enable(module='cycles'); p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='OPTIX'; p.get_devices()
for d in p.devices: d.use=(d.type=='OPTIX')
sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='GPU'; cy.samples=SPP; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.02; cy.use_denoising=True; cy.denoiser='OPTIX'; cy.max_bounces=14; cy.transmission_bounces=14; cy.transparent_max_bounces=16; cy.glossy_bounces=5; cy.diffuse_bounces=2; cy.sample_clamp_indirect=3; cy.blur_glossy=.6; cy.caustics_refractive=False; cy.caustics_reflective=False
sc.render.use_persistent_data=True; sc.render.film_transparent=True; cy.film_transparent_glass=True
sc.render.resolution_x,sc.render.resolution_y=(900,1800) if TALL else (1920,1080); sc.render.resolution_percentage=SC
sc.render.image_settings.file_format='OPEN_EXR'; sc.render.image_settings.color_mode='RGBA'; sc.render.image_settings.color_depth='16'; sc.render.image_settings.exr_codec='ZIP'
sc.view_settings.view_transform='Standard'; w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[1].default_value=0

# ── materials
def mat(n,col,rough,metal=0,bump=None,coat=0,**k):
    m=bpy.data.materials.new(n); m.use_nodes=True; t=m.node_tree; b=t.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.12
    tc=t.nodes.new('ShaderNodeTexCoord')
    if bump:
        kind,scale,dist=bump; bm=t.nodes.new('ShaderNodeBump'); bm.inputs['Distance'].default_value=dist; bm.inputs['Strength'].default_value=1
        if kind=='leather':
            v=t.nodes.new('ShaderNodeTexVoronoi'); v.feature='SMOOTH_F1'; v.inputs['Scale'].default_value=scale; v.inputs['Smoothness'].default_value=.35; n2=t.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=scale*.35; ad=t.nodes.new('ShaderNodeVectorMath'); ad.operation='ADD'; sl=t.nodes.new('ShaderNodeVectorMath'); sl.operation='SCALE'; sl.inputs['Scale'].default_value=.03
            t.links.new(tc.outputs['Object'],n2.inputs['Vector']); t.links.new(n2.outputs['Color'],sl.inputs[0]); t.links.new(tc.outputs['Object'],ad.inputs[0]); t.links.new(sl.outputs[0],ad.inputs[1]); t.links.new(ad.outputs[0],v.inputs['Vector']); bm.invert=True; t.links.new(v.outputs['Distance'],bm.inputs['Height'])
        else:
            v=t.nodes.new('ShaderNodeTexNoise'); v.inputs['Scale'].default_value=scale; v.inputs['Detail'].default_value=4; t.links.new(tc.outputs['Object'],v.inputs['Vector']); t.links.new(v.outputs['Fac'],bm.inputs['Height'])
        t.links.new(bm.outputs[0],b.inputs['Normal'])
    # small wear in the finish, so that no surface is perfectly even
    n3=t.nodes.new('ShaderNodeTexNoise'); n3.inputs['Scale'].default_value=5; n3.inputs['Detail'].default_value=6; mr=t.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.3; mr.inputs['From Max'].default_value=.7; mr.inputs['To Min'].default_value=rough*.82; mr.inputs['To Max'].default_value=min(1,rough*1.18); t.links.new(tc.outputs['Object'],n3.inputs['Vector']); t.links.new(n3.outputs['Fac'],mr.inputs['Value']); t.links.new(mr.outputs[0],b.inputs['Roughness'])
    if k.get('spin'): b.inputs['Anisotropic'].default_value=k['spin']; tg=t.nodes.new('ShaderNodeTangent'); tg.direction_type='RADIAL'; tg.axis='Y'; t.links.new(tg.outputs[0],b.inputs['Tangent'])
    return m
def emis(n,c,s):
    m=bpy.data.materials.new(n); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); e=t.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(*c,1); e.inputs[1].default_value=s; o=t.nodes.new('ShaderNodeOutputMaterial'); t.links.new(e.outputs[0],o.inputs[0]); return m
MT=dict(chrome=mat('chrome',(.62,.61,.59),.27,1,('n',420,.0006)),black=mat('black',(.018,.018,.020),.36,0,('n',300,.0006),.25),anod=mat('anod',(.030,.030,.034),.30,.6,None,0,spin=.6),alu=mat('alu',(.56,.57,.60),.24,1,None,0,spin=.7),brass=mat('brass',(.78,.53,.22),.22,1,None,0,spin=.6),gold=mat('gold',(.95,.66,.27),.2,1),
 rubber=mat('rubber',(.014,.014,.015),.62,0,('n',240,.0012)),leather=mat('leather',(.016,.015,.015),.50,0,('leather',46,.012)),inner=mat('inner',(.006,.006,.007),.75),steel=mat('steel',(.42,.43,.45),.30,1,None,0,spin=.8),red=mat('red',(.30,.008,.012),.35,0,None,.3),white=mat('white',(.75,.74,.70),.5),amber=mat('amber',(.9,.38,.04),.5),blade=mat('blade',(.20,.205,.22),.30,.95),screw=mat('screw',(.5,.5,.5),.25,1))

def add(name,me,mt,par,smooth=.6):
    o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); o.data.materials.append(MT[mt] if isinstance(mt,str) else mt); o.parent=par
    if smooth: bpy.context.view_layer.objects.active=o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=smooth)
    return o
def grp(n): e=bpy.data.objects.new(n,None); sc.collection.objects.link(e); return e
def chamfer(pr,c):
    out=[]; n=len(pr)
    for i in range(n):
        a,b,d=Vector(pr[i-1]),Vector(pr[i]),Vector(pr[(i+1)%n]); u,v=a-b,d-b; k=min(c,u.length*.4,v.length*.4); out+= [tuple(b+u.normalized()*k),tuple(b+(u.normalized()+v.normalized())*k*.29),tuple(b+v.normalized()*k)]
    return out
def lathe(name,pr,mt,par,c=.010,seg=256,knurl=None,smooth=.6,closed=True):
    """closed outline of (radius, y) turned round the lens axis; knurl=(rmin,count,depth,kind)"""
    if c: pr=chamfer(pr,c)
    if knurl: seg=knurl[1]*(8 if knurl[3]!='dia' else 6)
    pr=np.array(pr)
    if knurl:      # more rings along the knurled face
        q=[]
        for i in range(len(pr)):
            a,b=pr[i],pr[(i+1)%len(pr)]; q.append(a)
            if min(a[0],b[0])>=knurl[0]-1e-6 and abs(a[1]-b[1])>.05: q+= [a+(b-a)*t for t in np.linspace(0,1,(26 if knurl[3]=='dia' else 6)+2)[1:-1]]
        pr=np.array(q)
    P=len(pr); an=np.arange(seg)/seg*math.tau; V=np.zeros((seg,P,3)); R=np.repeat(pr[None,:,0],seg,0).copy()
    if knurl:
        r0,cnt,dep,kind=knurl; on=pr[:,0]>=r0-1e-6
        if kind=='rib': x=(an*cnt/math.tau)%1; pat=np.clip((np.abs(x-.5)*2-.42)*4,0,1)[:,None]*np.ones((1,P)); ys=pr[:,1]; lo,hi=ys[on].min(),ys[on].max(); edge=np.clip(np.minimum(ys-lo,hi-ys)/.02,0,1); pat=pat*edge[None]
        else:
            u=an[:,None]*cnt/math.tau; ys=pr[:,1][None]*cnt/math.tau; t1=np.abs(((u+ys)%1)-.5)*2; t2=np.abs(((u-ys)%1)-.5)*2; pat=np.clip(np.maximum(t1,t2)*1.6-.6,0,1)
        R-= dep*pat*on[None]
    V[:,:,0]=R*np.cos(an)[:,None]; V[:,:,2]=R*np.sin(an)[:,None]; V[:,:,1]=pr[None,:,1]
    F=[]
    for k in range(seg):
        k2=(k+1)%seg
        for i in range(P if closed else P-1): j=(i+1)%P; F.append((k*P+i,k2*P+i,k2*P+j,k*P+j))
    me=bpy.data.meshes.new(name); me.from_pydata(V.reshape(-1,3).tolist(),[],F); me.validate()
    import bmesh; bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    return add(name,me,mt,par,smooth)
def ring(name,ri,ro,y0,y1,mt,par,c=.010,**k): return lathe(name,[(ri,y0),(ro,y0),(ro,y1),(ri,y1)],mt,par,c,**k)
def prim(name,mt,par,kind,loc,size,bev=.02,seg=4,rot=(0,0,0),v=96):
    if kind=='box': bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot)
    else: bpy.ops.mesh.primitive_cylinder_add(vertices=v,radius=.5,depth=1,location=loc,rotation=rot)
    o=bpy.context.object; o.scale=size; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.name=name
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=.7; bpy.ops.object.modifier_apply(modifier='b')
    o.data.materials.clear(); o.data.materials.append(MT[mt]); bpy.ops.object.shade_smooth_by_angle(angle=.6); o.parent=par; return o
FONT=None
for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'):
    if os.path.exists(f): FONT=bpy.data.fonts.load(f); break
def glyph(ch,size,mt,par,loc,rot):
    cu=bpy.data.curves.new('t','FONT'); cu.body=ch; cu.size=size; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.extrude=.0015; cu.resolution_u=6
    if FONT: cu.font=FONT
    o=bpy.data.objects.new('t',cu); sc.collection.objects.link(o); o.data.materials.append(MT[mt]); o.location=loc; o.rotation_euler=rot; o.parent=par; return o
W_={'1':.62,'i':.42,'l':.42,'I':.5,'t':.55,'f':.5,'/':.5,'.':.42,':':.42,' ':.5,'m':1.35,'A':1.0,'S':.92,'s':.8,'n':.92,'o':.92,'h':.92}
def facetext(s,r,y,size,mt,par,mid,up=1):      # letters round the front face, tops outwards, read by the viewer
    ws=[W_.get(c,.88)*size*.80 for c in s]; tot=sum(ws); x=-tot/2
    for c,wd in zip(s,ws):
        a=mid-up*(x+wd/2)/r; x+=wd
        if c!=' ': glyph(c,size,mt,par,(r*math.cos(a),y,r*math.sin(a)),(math.pi/2,-(a-up*math.pi/2),0))
def sidetext(items,r,y,size,mt,par):      # figures on the outside of a ring
    for s,a,m in items: glyph(s,size,m or mt,par,(r*math.cos(a),y,r*math.sin(a)),(0,-(a-math.pi/2),0))

# ── glass: a real lens with coating; close to the viewer it turns into a thin clear sheet, so the view passes cleanly
GL=[]
def lens(name,r,y,c1,c2,t,par,nm):
    k=22; pr=[(r*i/k,y-t/2-c1*(1-(i/k)**2)) for i in range(k+1)]+[(r*i/k,y+t/2+c2*(1-(i/k)**2)) for i in range(k,-1,-1)]
    pr[0]=(1e-4,pr[0][1]); pr[-1]=(1e-4,pr[-1][1]); m=bpy.data.materials.new(name); m.use_nodes=True; T=m.node_tree; b=T.nodes['Principled BSDF']; b.inputs['Transmission Weight'].default_value=1; b.inputs['Roughness'].default_value=0; b.inputs['IOR'].default_value=1.52; b.inputs['Thin Film Thickness'].default_value=nm; b.inputs['Thin Film IOR'].default_value=1.33
    tr=T.nodes.new('ShaderNodeBsdfTransparent'); mx=T.nodes.new('ShaderNodeMixShader'); o=T.nodes['Material Output']; T.links.new(b.outputs[0],mx.inputs[1]); T.links.new(tr.outputs[0],mx.inputs[2]); T.links.new(mx.outputs[0],o.inputs[0])
    ob=lathe(name,pr,m,par,0,160,None,1.2,False); mx.inputs[0].default_value=0; GL.append((ob,b,par,y)); return ob
def cell(ri,ro,y0,y1,mt,par,edge='anod'):
    ring('cell',ri,ro,y0,y1,mt,par,.012); ring('lip',ri-.02,ri+.02,y0-.012,y0+.02,edge,par,.006)
    for i in range(3): a=i/3*math.tau+.5; r=(ri+ro)/2+.005; prim('notch','inner',par,'box',(r*math.cos(a),y0-.001,r*math.sin(a)),(.075,.02,.035),.004,2,(0,-a,0))

G=[grp('g%d'%i) for i in range(11)]
# 0 front ring with stepped light trap and engraving
st=[(.99,-1.80),(.99,-1.60),(.72,-1.60)]; r_,y_=.72,-1.60
for i in range(5): st+=[(.72+i*.012,-1.60-i*.016-.016),(.72+(i+1)*.012,-1.60-i*.016-.016)]
st+=[(.93,-1.690),(.93,-1.80)]; lathe('front',st,'black',G[0],.004); ring('fl',.952,.972,-1.806,-1.79,'alu',G[0],.004)
facetext('ALSTON SHI',.862,-1.6935,.098,'white',G[0],math.pi/2); facetext('35mm  1:1.4',.862,-1.6935,.082,'white',G[0],-math.pi/2,-1)
for a in (.0,math.pi): prim('dot','red' if a else 'white',G[0],'cyl',(.862*math.cos(a),-1.692,.862*math.sin(a)),(.035,.035,.01),.002,2,(math.pi/2,0,0),32)
# 1 front glass
lens('L1',.685,-1.56,.13,.02,.05,G[1],410); cell(.685,.765,-1.60,-1.42,'anod',G[1],'red')
# 2 focus ring
lathe('focus',[(.82,-1.585),(1.005,-1.585),(1.03,-1.56),(1.03,-1.20),(1.005,-1.17),(.82,-1.17)],'rubber',G[2],.008,knurl=(1.028,56,.040,'rib'))
ring('fscale',.82,.995,-1.17,-1.06,'black',G[2]); ring('fr',.86,1.012,-1.60,-1.585,'alu',G[2],.004); sidetext([(t,1.57+i*.27,None) for i,t in enumerate(('∞','10','5','3','2','1.5','1.2','1','.9','.8','.7'))],.997,-1.115,.074,'white',G[2]); sidetext([('m',1.57-.27,'amber')],.997,-1.115,.074,'amber',G[2])
# 3 second glass in brass
lens('L2',.60,-1.30,.07,.07,.05,G[3],340); cell(.60,.70,-1.40,-1.20,'brass',G[3],'anod')
# 4 brass focusing thread
th=[(.715,-1.16),(.79,-1.16)]
for i in range(13): y=-1.14+i*.027; th+=[(.795,y),(.83,y+.008),(.83,y+.016),(.795,y+.024)]
th+=[(.79,-.77),(.715,-.77)]; lathe('helix',th,'brass',G[4],0,256,None,.35)
for i in range(4): a=i/4*math.tau+.4; prim('slot','inner',G[4],'box',(.715*math.cos(a),-.80,.715*math.sin(a)),(.05,.09,.13),.01,2,(0,-a,0))
# 5 iris
ring('iris',.50,.735,-.975,-.90,'anod',G[5]); ring('iris2',.47,.70,-.90,-.86,'black',G[5]); ring('irise',.725,.745,-.985,-.93,'alu',G[5],.005)
for i in range(11): a=i/11*math.tau; prim('sc','screw',G[5],'cyl',(.665*math.cos(a),-.978,.665*math.sin(a)),(.042,.042,.012),.004,2,(math.pi/2,0,0),24)
CL=0.545; BL=[]; nb=11
for i in range(nb):
    a=i/nb*math.tau; Rp=.603; pts=[]; n=30
    for s,rr in ((1,.712),(-1,.495)):
        for k in range(n): t=(k/(n-1)) if s>0 else 1-k/(n-1); q=-.06+t*1.75; pts.append((rr*math.cos(q),rr*math.sin(q)))
    me=bpy.data.meshes.new('bl'); me.from_pydata([(x-Rp,0,z) for x,z in pts],[],[tuple(range(len(pts)))]); o=add('bl',me,'blade',G[5],0); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.004; o.location=(Rp*math.cos(a),-.918+.0042*(i%3),Rp*math.sin(a)); BL.append((o,a))
# 6 third glass
lens('L3',.52,-.74,-.03,.07,.09,G[6],470); cell(.52,.62,-.84,-.64,'alu',G[6],'anod')
# 7 aperture ring
ring('ap',.80,1.0,-1.05,-.94,'black',G[7]); lathe('apk',[(.80,-.94),(1.015,-.94),(1.015,-.77),(.80,-.77)],'alu',G[7],.010,knurl=(1.01,120,.018,'dia')); sidetext([(t,1.57+i*.20-.7,'amber' if t=='1.4' else None) for i,t in enumerate(('16','11','8','5.6','4','2.8','2','1.4'))],1.002,-.995,.078,'white',G[7])
# 8 barrel
lathe('barrel',[(.78,-.75),(.985,-.75),(.985,-.42),(.93,-.36),(.93,-.27),(.78,-.27)],'black',G[8],.012); ring('bl1',.90,.992,-.76,-.735,'alu',G[8],.005); prim('idx','red',G[8],'cyl',(0,-.60,.986),(.06,.06,.012),.004,2,(0,0,0),40)
# 9 rear glass
lens('L4',.49,-.38,.05,.06,.06,G[9],380); cell(.49,.60,-.48,-.26,'anod',G[9],'brass')
# 10 mount
mo=[(.60,-.25),(.90,-.25),(.90,-.10),(.78,-.10),(.78,.02),(.60,.02)]; lathe('mount',mo,'chrome',G[10],.012); ring('mi',.555,.605,-.20,.0,'inner',G[10])
for i in range(3): a=i/3*math.tau+.25; me=bpy.data.meshes.new('tab'); n=20; V=[];F=[]
for i in range(3):
    a0=i/3*math.tau+.25; n=24; V=[]; F=[]
    for k in range(n+1):
        a=a0+k/n*.95
        for r,y in ((.77,-.03),(.865,-.03),(.865,.02),(.77,.02)): V.append((r*math.cos(a),y,r*math.sin(a)))
    for k in range(n):
        for j in range(4): F.append((k*4+j,k*4+(j+1)%4,k*4+4+(j+1)%4,k*4+4+j))
    F+=[(0,1,2,3),(n*4+3,n*4+2,n*4+1,n*4)]; me=bpy.data.meshes.new('tab'); me.from_pydata(V,[],F); add('tab',me,'chrome',G[10],.5)
for i in range(6): a=i/6*math.tau+.52; prim('ms','screw',G[10],'cyl',(.84*math.cos(a),-.252,.84*math.sin(a)),(.062,.062,.02),.006,3,(math.pi/2,0,0),32); prim('mx','inner',G[10],'box',(.84*math.cos(a),-.262,.84*math.sin(a)),(.042,.006,.008),0,1,(0,a*2.1,0))
for i in range(8): a=-math.pi/2+(i-3.5)*.115; prim('ct','gold',G[10],'cyl',(.645*math.cos(a),-.252,.645*math.sin(a)),(.036,.036,.02),.008,3,(math.pi/2,0,0),24)

# ── body
B=grp('body'); BW,BH,BD=4.3,2.12,.86
def plate(name,mt,w,h,d,z,y=BD/2,r=.40,bev=.05,hole=None,x=0):      # rounded-end slab, long axis x
    n=20; pts=[]
    rr=min(r,d/2-.001)
    for cx,cy,a0 in ((w/2-rr,d/2-rr,0),(-w/2+rr,d/2-rr,90),(-w/2+rr,-d/2+rr,180),(w/2-rr,-d/2+rr,270)):
        for k in range(n+1): a=math.radians(a0+90*k/n); pts.append((cx+rr*math.cos(a),cy+rr*math.sin(a)))
    import bmesh; bm=bmesh.new(); vs=[bm.verts.new((px,py,-h/2)) for px,py in pts]; f=bm.faces.new(vs); e=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)],vec=(0,0,h)); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); o.location=(x,y,z); o.data.materials.append(MT[mt]); bpy.context.view_layer.objects.active=o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.transform_apply()
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=5; b.limit_method='ANGLE'; b.angle_limit=.9; bpy.ops.object.modifier_apply(modifier='b')
    if hole:
        bpy.ops.mesh.primitive_cylinder_add(vertices=160,radius=hole,depth=4,location=(0,.3,0),rotation=(math.pi/2,0,0)); c=bpy.context.object; bo=o.modifiers.new('c','BOOLEAN'); bo.object=c; bo.operation='DIFFERENCE'; bo.solver='EXACT'; bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier='c'); bpy.data.objects.remove(c)
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.shade_smooth_by_angle(angle=.6); o.parent=B; return o
plate('skin','leather',BW,1.36,BD,-.06,bev=.015,hole=.80); plate('base','chrome',BW+.03,.20,BD+.03,-.84,bev=.05); plate('top','chrome',BW+.03,.40,BD+.03,.83,bev=.06,hole=.80); plate('seam','inner',BW-.02,1.62,BD-.03,-.02,bev=0,hole=.80)
plate('hump','chrome',1.75,.20,BD-.08,1.10,bev=.07,x=.05); plate('step','chrome',1.0,.10,BD-.16,1.06,bev=.04,x=-1.45)
ring('collar',.80,1.0,-.10,.02,'chrome',B,.018); ring('collar2',.80,.90,-.135,-.08,'alu',B,.01); lathe('chamber',[(.80,-.05),(.82,-.05),(.82,BD),(.74,BD),(.74,BD-.03),(.80,BD-.06)],'inner',B,0)
# grip, windows, controls
prim('grip','leather',B,'cyl',(-1.72,-.06,-.06),(.50,.46,1.34),.09,6); prim('win1','black',B,'box',(1.42,-.02,.84),(.52,.06,.25),.025); prim('win2','black',B,'box',(.62,-.02,.90),(.26,.06,.15),.02); prim('sfin','black',B,'cyl',(-1.18,-.02,.86),(.15,.15,.05),.01,3,(math.pi/2,0,0))
for x,z,wx,wz in ((1.42,.84,.42,.17),(.62,.90,.19,.09)):
    bpy.ops.mesh.primitive_plane_add(size=1,location=(x,-.052,z),rotation=(math.pi/2,0,0)); o=bpy.context.object; o.scale=(wx,wz,1); o.data.materials.append(GLM:=MT.setdefault('pane',mat('pane',(.01,.012,.03),.04,0,None,1))); o.parent=B
prim('lev','chrome',B,'box',(1.12,-.075,.30),(.07,.05,.44),.02,4,(0,.12,0)); prim('levp','chrome',B,'cyl',(1.09,-.06,.50),(.20,.20,.09),.02,4,(math.pi/2,0,0)); prim('rel','alu',B,'cyl',(1.12,-.04,-.40),(.17,.17,.12),.02,4,(math.pi/2,0,0))
def dial(x,y,z,r,h,mt='alu',cnt=64):
    o=lathe('dial',[(1e-3,-h/2),(r,-h/2),(r,h/2),(1e-3,h/2)],mt,B,.012,knurl=(r-.004,cnt,.014,'rib')); o.rotation_euler=(math.pi/2,0,0); o.location=(x,y,z); return o
dial(-1.05,.42,1.18,.27,.17); dial(1.55,.42,1.13,.30,.16); dial(-1.72,.36,1.16,.17,.10); prim('shut','chrome',B,'cyl',(-1.72,.36,1.23),(.17,.17,.08),.03,5); prim('shoe','steel',B,'box',(.05,.42,1.215),(.46,.44,.03),.008)
for x in (-1,1): prim('sr','steel',B,'box',(.05+x*.215,.42,1.245),(.03,.44,.05),.006); prim('lug','chrome',B,'cyl',(x*2.18,.30,.62),(.13,.13,.16),.02,3,(0,math.pi/2,0)); 
for x,z in ((-1.95,-.84),(1.95,-.84),(1.95,.80),(-1.95,.80)): prim('bs','screw',B,'cyl',(x,-.012,z),(.075,.075,.02),.006,3,(math.pi/2,0,0),32)
glyph('Alston Shi',.105,'black',B,(-.62+.0,-.018,.93),(math.pi/2,0,0))
def glow():
    m=emis('bdm',(.0125,.0115,.0175),1); t=m.node_tree; e=[n for n in t.nodes if n.type=='EMISSION'][0]; tc=t.nodes.new('ShaderNodeTexCoord'); l=t.nodes.new('ShaderNodeVectorMath'); l.operation='LENGTH'; r=t.nodes.new('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'; r.inputs['From Min'].default_value=0; r.inputs['From Max'].default_value=9; r.inputs['To Min'].default_value=1; r.inputs['To Max'].default_value=.22; t.links.new(tc.outputs['Object'],l.inputs[0]); t.links.new(l.outputs['Value'],r.inputs['Value']); t.links.new(r.outputs[0],e.inputs[1]); return m
# dark sheet behind the camera, open only where the light goes in
bd=lathe('back',[(1.0,BD-.05),(80,BD-.05),(80,BD),(1.0,BD)],mat('bd',(.0,.0,.0),1),None,0,96); bd.data.materials.clear(); bd.data.materials.append(glow()); bd.visible_glossy=False

# ── the photograph, in the front glass
im=np.load('/mnt/hdd/scratch/combo/photo_lin.npy'); hh,ww=im.shape[:2]; I=bpy.data.images.new('ph',ww,hh,float_buffer=True); I.colorspace_settings.name='Non-Color'; px=np.ones((hh,ww,4),np.float32); px[:,:,:3]=im[::-1]; I.pixels.foreach_set(px.ravel()); I.pack()
F0=34 if not TALL else 46       # vertical field of view at the start
asp=sc.render.resolution_x/sc.render.resolution_y; RD=.672; YD=-1.535
th0=math.tan(math.radians(F0/2)); half=RD/math.hypot(1,asp)*1.0; d0=half/th0*.985      # the frame's corners sit just inside the disc
ph_h=2*half*max(1,asp/1.5)*.985; ph_w=ph_h*1.5
pm=bpy.data.materials.new('pm'); pm.use_nodes=True; t=pm.node_tree; t.nodes.clear(); tc=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/ph_w,1/ph_h,1); mp.inputs['Location'].default_value=(.5,.5,0); MP=mp; ti=t.nodes.new('ShaderNodeTexImage'); ti.image=I; ti.extension='MIRROR'; ti.interpolation='Cubic'
ln=t.nodes.new('ShaderNodeVectorMath'); ln.operation='LENGTH'; mr=t.nodes.new('ShaderNodeMapRange'); mr.interpolation_type='SMOOTHSTEP'; mr.inputs['From Min'].default_value=RD*.72; mr.inputs['From Max'].default_value=RD; mr.inputs['To Min'].default_value=1; vg=mr.inputs['To Max']; em=t.nodes.new('ShaderNodeEmission'); mu=t.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY'; tr=t.nodes.new('ShaderNodeBsdfTransparent'); mx=t.nodes.new('ShaderNodeMixShader'); ou=t.nodes.new('ShaderNodeOutputMaterial')
for a,b in ((tc.outputs['Object'],mp.inputs[0]),(mp.outputs[0],ti.inputs[0]),(ti.outputs[0],em.inputs[0]),(tc.outputs['Object'],ln.inputs[0]),(ln.outputs['Value'],mr.inputs['Value']),(mr.outputs[0],mu.inputs[0]),(mu.outputs[0],em.inputs[1]),(tr.outputs[0],mx.inputs[1]),(em.outputs[0],mx.inputs[2]),(mx.outputs[0],ou.inputs[0])): t.links.new(a,b)
bpy.ops.mesh.primitive_circle_add(vertices=128,radius=RD,fill_type='NGON',location=(0,YD,0),rotation=(math.pi/2,0,0)); DISC=bpy.context.object; DISC.data.materials.append(pm); DISC.parent=G[1]

def box_m(c,s):      # bright in the middle, soft towards the edges, like cloth over a lamp
    m=emis('s',c,s); t=m.node_tree; e=[n for n in t.nodes if n.type=='EMISSION'][0]; tc=t.nodes.new('ShaderNodeTexCoord'); sx=t.nodes.new('ShaderNodeSeparateXYZ'); t.links.new(tc.outputs['Object'],sx.inputs[0]); v=[]
    for k in 'XY':
        a=t.nodes.new('ShaderNodeMath'); a.operation='ABSOLUTE'; t.links.new(sx.outputs[k],a.inputs[0]); r=t.nodes.new('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'; r.inputs['From Min'].default_value=.12; r.inputs['From Max'].default_value=.5; r.inputs['To Min'].default_value=1; r.inputs['To Max'].default_value=0; t.links.new(a.outputs[0],r.inputs['Value']); v.append(r)
    q=t.nodes.new('ShaderNodeMath'); q.operation='MULTIPLY'; t.links.new(v[0].outputs[0],q.inputs[0]); t.links.new(v[1].outputs[0],q.inputs[1]); w=t.nodes.new('ShaderNodeMath'); w.operation='MULTIPLY'; w.inputs[1].default_value=s; t.links.new(q.outputs[0],w.inputs[0]); t.links.new(w.outputs[0],e.inputs[1]); return m
# ── light: soft boxes far away, with the pink and blue of the canal at the edges
def soft(loc,size,col,s,look=(0,-5,0)):
    bpy.ops.mesh.primitive_plane_add(size=1,location=loc); o=bpy.context.object; o.scale=(*size,1); o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('Z','Y').to_euler(); o.data.materials.append(box_m(col,s)); o.visible_camera=False; o.visible_transmission=False; return o
soft((-2,-9,17),(30,16),(1,.95,.88),9); soft((-20,-10,4),(9,26),(1,.28,.50),11); soft((21,-7,3),(8,26),(.30,.52,1),13); soft((6,-36,14),(26,7),(1,.93,.85),11); soft((-16,-34,-2),(6,22),(1,.82,.70),6); soft((0,-12,-16),(26,8),(.45,.5,.9),1.6)

# ── pose: u runs 0..1 over the sequence
cd=bpy.data.cameras.new('c'); CAM=bpy.data.objects.new('c',cd); sc.collection.objects.link(CAM); sc.camera=CAM; CAM.rotation_euler=(math.pi/2,0,0); cd.sensor_fit='VERTICAL' ; cd.clip_start=.004; cd.clip_end=300
sm=lambda a,b,x: (lambda t: t*t*t*(t*(t*6-15)+10))(min(1,max(0,(x-a)/(b-a)))); mix=lambda a,b,t:a+(b-a)*t; lg=lambda a,b,t: math.exp(mix(math.log(a),math.log(b),t))
EX=[-13.4,-12.1,-10.9,-9.5,-8.3,-6.9,-5.7,-4.7,-3.6,-2.5,-1.5]; mid=[-1.70,-1.52,-1.33,-1.30,-.96,-.92,-.74,-.91,-.52,-.37,-.10]
FAR=5.6 if not TALL else 11.5
def pose(u):
    e=sm(.27,.56,u)
    for i,g in enumerate(G):
        k=sm(.27+.012*(10-i)*0+.010*i,.50+.006*i,u); g.location.y=(EX[i]-mid[i])*k
    back=sm(0,.25,u); go=max(0,(u-.63)/.37)
    # distance from the glass while pulling back, then the wide view of the parts, then straight in
    v0=Vector((0,YD-lg(d0,FAR,back),0)); f0=F0
    vE=Vector((15.0,-29.0,7.4)) if not TALL else Vector((6.2,-34.0,15.0)); fE=26.5 if not TALL else 34
    v=v0.lerp(vE,e); f=mix(f0,fE,e); tgt=Vector((0,mix(0,-10.0,e),0)); 
    if u>.63:
        a=sm(0,.46,go); b=go**1.55*1.0                                     # onto the axis first, then down the middle
        v=Vector((vE.x*(1-a),0,vE.z*(1-a))); g_=go*go*(3-2*go)*.35+go*.65; v.y=mix(vE.y,.50,(go*go/.4 if go<.2 else go-.1)/.9); f=mix(fE,52 if not TALL else 74,sm(.15,.80,go)); tgt=Vector((0,-10.0,0)); s=1-a
    else: s=1
    CAM.location=v; tv=math.tan(math.radians(f/2)); cd.angle_y=math.radians(f)
    # look straight ahead always; sliding the picture (lens shift) keeps the subject in frame, so nothing turns
    d=max(.6,tgt.y-v.y); ox=.0 if TALL else .0; sx=(-v.x/d)/(2*tv); sz=(-v.z/d)/(2*tv); m=max(1,asp); cd.shift_x=(sx)/1 if asp<=1 else sx/1; cd.shift_y=sz+.030*e*s; cd.shift_x+=(.045 if TALL else -.012)*e*s
    cl=sm(.30,.52,u)*(1-sm(.79,.885,u)); ang=CL*cl
    for o,a in BL: o.rotation_euler=(0,-a-ang,0)
    for k,(ob,bs,par,y) in enumerate(GL):
        dist=(y+par.location.y)-v.y; q=min(1,max(0,(dist-.15)/1.5))
        if k==0: q=min(q,mix(.0,.10,sm(.02,.14,u))+.90*sm(.30,.48,u))
        bs.inputs['IOR'].default_value=1.0002+.52*q; bs.inputs['Thin Film IOR'].default_value=1.0002+.33*q
    mx.inputs[0].default_value=1-sm(.30,.46,u); vg.default_value=mix(1,.10,sm(0,.10,u)); DISC.hide_render=u>.47; h_=mix(ph_h,max(ph_h,2*RD*1.03),sm(0,.13,u)); MP.inputs['Scale'].default_value=(1/(h_*1.5),1/h_,1)
    return f,tuple(v)
if __name__=='__main__':
    for n in FR:
        pose(n/(NF-1)); sc.render.filepath=f'{OUT}/f{n:03d}.exr'; bpy.ops.render.render(write_still=True); print('DONE',n,flush=True)

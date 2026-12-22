# city8 for the page: records what the city is made of (boxes, faces, lamps, people, footprints) instead of rendering it, and bakes the light on a grid of points
# usage: blender -b -P rt_export.py -- wide 100 44 out/rt 0 [nobake]
import sys,os,math,struct,gzip,json,numpy as np
D='/mnt/hdd/scratch/combo/'; sys.path.insert(0,D); O=D+'rt/'; os.makedirs(O,exist_ok=True)
import near8 as N7
PR={'box':[],'face':[],'orb':[],'ppl':[]}; MISC=[]; depth=[0]
W=N7.Wall; oq=N7.quad; ob,of=W.box,W.flat; os_,oo,or_=N7.solid,N7.orb,N7.rod
def cellof(uv):
    if len(uv)<3: return 255
    (a,b),(c,d)=uv[0],uv[2]; 
    if abs(a)<1e-9 and abs(c-1)<1e-9: return 255
    m,n=(a+c)/2,(b+d)/2; r=int(n*8); return int(m*8)+(7-r)*8
def inner(f,*a,**k):
    depth[0]+=1
    try: return f(*a,**k)
    finally: depth[0]-=1
UV0=((0,0),(1,0),(1,1),(0,1))
def flat(s,m,a0,a1,z0,z1,d,uv=UV0):
    if not depth[0]: c=s.at((a0+a1)/2,d,(z0+z1)/2); PR['face'].append((m,*c,abs(a1-a0)/2,0,(z1-z0)/2,math.atan2(s.t[1],s.t[0]),cellof(uv)+(256 if uv[0][0]>uv[1][0] else 0)))
    inner(of,s,m,a0,a1,z0,z1,d,uv)
def box(s,m,a0,a1,z0,z1,d0,d1,front=None,uv=UV0):
    if not depth[0]:
        c=s.at((a0+a1)/2,(d0+d1)/2,(z0+z1)/2); PR['box'].append((m,*c,abs(a1-a0)/2,abs(d1-d0)/2,(z1-z0)/2,math.atan2(s.t[1],s.t[0]),None))
        if front: c=s.at((a0+a1)/2,d1+.012,(z0+z1)/2); PR['face'].append((front,*c,abs(a1-a0)/2,0,(z1-z0)/2,math.atan2(s.t[1],s.t[0]),cellof(uv)))
    inner(ob,s,m,a0,a1,z0,z1,d0,d1,front,uv)
def solid(m,x,y,z,sx,sy,sz,rz=0):
    if not depth[0]: PR['box'].append((m,x,y,z+sz/2,sx/2,sy/2,sz/2,rz,None))
    inner(os_,m,x,y,z,sx,sy,sz,rz)
def orb(m,x,y,z,r,rz=None,n=8,k=5):
    if not depth[0]: PR['orb'].append((m,x,y,z,r,rz or r))
    inner(oo,m,x,y,z,r,rz,n,k)
def rod(m,a,b,r=.05):
    if not depth[0]: PR['box'].append((m,*[(a[i]+b[i])/2 for i in range(3)],r,r,0,0,[(b[i]-a[i])/2 for i in range(3)]))
    inner(or_,m,a,b,r)
def quad(m,p,uv=UV0):
    if not depth[0]: MISC.append((m,[tuple(q) for q in p],[tuple(u) for u in uv[:len(p)]] if len(p)<=4 else None))
    oq(m,p,uv)
W.flat,W.box=flat,box; N7.solid,N7.orb,N7.rod,N7.quad=solid,orb,rod,quad
# people: one record each, made from the cones and the head that crowd() draws
oc=N7.crowd
def crowd(r):
    a=len(MISC); b=len(PR['orb']); oc(r); q=MISC[a:]; h=PR['orb'][b:]; del MISC[a:]; del PR['orb'][b:]
    for i,o in enumerate(h): m=q[i*18+6]; x,y=o[1],o[2]; z=min(p[2] for p in q[i*18][1]); H=(o[3]-z)/.94; PR['ppl'].append((m[0],o[0],x,y,z,H))
N7.crowd=crowd
src=open(D+'city8.py').read(); src=src[:src.index('from path8 import P6,P7')]
G={'__name__':'city8'}; exec(compile(src,'city8.py','exec'),G); sV,sF,sU,red,H_=[G[k] for k in ('sV','sF','sU','red','H_')]
# ── the lists
mats=sorted({p[0] for k in PR for p in PR[k]}|{m[0] for m in MISC}|{p[1] for p in PR['ppl']}|{'sign','deck','side','rail','red','roofb'}); mi={m:i for i,m in enumerate(mats)}
for q in range(0,len(sV),4):
    p=sV[q:q+4]; u=sU[q:q+4]; MISC.append(('signs',p,[tuple(x) for x in u]))
for x,wd in ((-27,36),(512,21),(-175,14),(255,12),(360,14)):
    a,b=x-wd*.41,x+wd*.41; MISC.append(('deck',[(a,-15,3.4),(b,-15,3.4),(b,15,3.4),(a,15,3.4)],None))
    for s in (a,b): PR['box'].append(('side',s,0,3.1,.12,15,1.3,0,None)); PR['box'].append(('rail',s,0,4.45,.06,15,.04,0,None))
for x,y,z in red: PR['orb'].append(('red',x,y,z,.6,.7))
def boxes(L):
    n=len(L); P=np.zeros((n,3),'f4'); H=np.zeros((n,3),'f4'); Q=np.zeros((n,4),'f4'); M=np.zeros(n,'u1'); C=np.zeros(n,'u1'); FL=np.zeros(n,'u1')
    from mathutils import Matrix,Quaternion,Vector
    for i,(m,x,y,z,a,b,c,w,e) in enumerate(L):
        P[i]=x,y,z; M[i]=mi[m]
        if isinstance(e,list): v=Vector(e); H[i]=a,b,v.length; q=Vector((0,0,1)).rotation_difference(v); Q[i]=q.x,q.y,q.z,q.w
        else: H[i]=a,b,c; Q[i]=0,0,math.sin(w/2),math.cos(w/2); C[i]=255 if e is None else e&255; FL[i]=0 if e is None else e>>8
    return P,H,Q,M,C,FL
buf=[]; head={}
def put(n,a):
    a=np.ascontiguousarray(a); b=a.tobytes(); pad=(-sum(map(len,buf)))%4; buf.append(b'\0'*pad); head[n]=[sum(map(len,buf)),a.dtype.str[1:],list(a.shape)]; buf.append(b)
LO=np.array([-340,-135,-2],'f4'); SZ=np.array([1000,270,130],'f4')
qp=lambda P:np.clip((P-LO)/SZ*65535+.5,0,65535).astype('u2')
B=[b for b in PR['box'] if max(b[4:7])>.03 or isinstance(b[8],list)]
for nme,L in (('box',B),('face',PR['face'])):
    P,H,Q,M,C,FL=boxes(L); o=np.argsort(P[:,0],kind='stable'); put(nme+'P',qp(P)[o]); put(nme+'H',np.clip(H/80*65535+.5,0,65535).astype('u2')[o]); put(nme+'Q',(Q*32767).astype('i2')[o]); put(nme+'M',np.stack([M,C,FL,FL*0],1)[o])
A=np.array([(o[1],o[2],o[3]) for o in PR['orb']],'f4'); put('orbP',qp(A)); put('orbR',np.array([(min(255,o[4]*200),min(255,o[5]*200),mi[o[0]],0) for o in PR['orb']],'u1'))
A=np.array([(o[2],o[3],o[4]) for o in PR['ppl']],'f4'); put('pplP',qp(A)); put('pplR',np.array([(o[5]*100,mi[o[0]],mi[o[1]],(i*97)%256) for i,o in enumerate(PR['ppl'])],'u1'))
mp,mu,mm=[],[],[]
for m,p,u in MISC:
    u=u or [(0,0)]*len(p)
    T=[(0,k,k+1) for k in range(1,len(p)-1)]
    if len(p)>4:
        from mathutils import Vector; from mathutils.geometry import tessellate_polygon; T=tessellate_polygon([[Vector(q) for q in p]])
    for t in T:
        for j in t: mp.append(p[j]); mu.append(u[j]); mm.append(mi[m])
put('mP',qp(np.array(mp,'f4'))); put('mU',(np.clip(np.array(mu,'f4'),0,1)*65535).astype('u2')); put('mM',np.array(mm,'u1'))

# ── every other building: its outline and height
NID=G['NID']; L=[b for b in G['B'] if id(b) not in NID]; F0,FS=-3000.,9000.
fp=np.clip((np.array([q for b in L for q in b[0]],'f4')-F0)/FS*65535+.5,0,65535).astype('u2'); put('farP',fp); put('farN',np.array([len(b[0]) for b in L],'u1')); put('farH',np.array([min(65535,b[1]*100) for b in L],'u2'))
print('PRIMS',{k:len(v) for k,v in PR.items()},'tri',len(mp)//3,'far',len(L),'mats',mats,flush=True)
raw=b''.join(buf); json.dump(dict(v=head,mats=mats,lo=LO.tolist(),sz=SZ.tolist(),far=[F0,FS]),open(O+'city.json','w'),separators=(',',':')); open(O+'city.bin','wb').write(raw); z=gzip.compress(raw,9); print('BIN',len(raw)//1024,'KB, gz',len(z)//1024,'KB',flush=True)
if 'nobake' in sys.argv: sys.exit()
# ── the light: six directions at every point of a grid
import bpy
X=np.arange(-335,176,2.5); Y=np.arange(-46,47,2.0); Zs=np.array([.35,1.2,2.4,4,6,8,10,12,14,16,18,20,22.5,25,28,31,35,40]); nx,ny,nz=len(X),len(Y),len(Zs)
g=np.stack(np.meshgrid(X,Y,Zs,indexing='ij'),-1).reshape(-1,3).astype('f4'); DR=np.array([(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)],'f4'); n=len(g)
T1=np.array([(0,1,0),(0,-1,0),(-1,0,0),(1,0,0),(1,0,0),(1,0,0)],'f4'); T2_=np.cross(DR,T1); e=.03
V=(g[:,None,None]+DR[None,:,None]*e+e*np.stack([-T1-T2_,2*T1,-T1+T2_],1)[None]).reshape(-1,3); print('GRID',nx,ny,nz,n*6,'faces',flush=True)
me=bpy.data.meshes.new('probe'); N=len(V); me.vertices.add(N); me.vertices.foreach_set('co',V.ravel()); me.loops.add(N); me.loops.foreach_set('vertex_index',np.arange(N,dtype='i4')); me.polygons.add(N//3); me.polygons.foreach_set('loop_start',np.arange(0,N,3,dtype='i4')); me.polygons.foreach_set('loop_total',np.full(N//3,3,'i4')); me.update(calc_edges=True)
ca=me.color_attributes.new('L','FLOAT_COLOR','CORNER'); me.color_attributes.active_color=ca; me.color_attributes.render_color_index=0
m=bpy.data.materials.new('pr'); m.use_nodes=True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(1,1,1,1); m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=1; m.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=0; me.materials.append(m)
o=bpy.data.objects.new('probe',me); sc=bpy.context.scene; sc.collection.objects.link(o)
for k in ('visible_diffuse','visible_glossy','visible_shadow','visible_transmission','visible_volume_scatter'): setattr(o,k,False)
bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
sc.cycles.samples=192; sc.cycles.use_adaptive_sampling=False; sc.cycles.max_bounces=3; sc.cycles.diffuse_bounces=2; sc.render.bake.margin=0
bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},target='VERTEX_COLORS')
c=np.empty(N*4,'f4'); me.color_attributes['L'].data.foreach_get('color',c); c=c.reshape(nx,ny,nz,6,3,4)[...,:3].mean(4); print('LIGHT',c.mean(),np.percentile(c,[1,50,90,99,100]),(c.sum((3,4))<1e-4).mean(),flush=True); np.save(O+'light.npy',c.astype('f2')); np.save(O+'gridz.npy',Zs)

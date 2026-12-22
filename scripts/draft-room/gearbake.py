# light on every corner of the gear, a light picture for the shelf, and one small file for the page (called from gear.py)
import time
t0=time.time(); R_=8.0
rs=np.random.RandomState(3); VP=[Vector((x,y,z)) for x,y,z in[(0,-1.6,0),(-1.2,-1.4,.3),(1.2,-1.4,.3),(-.9,-1.2,-.5),(.9,-1.2,-.5),(0,-1.2,.35),(-3.5,-1.8,-.2),(3.5,-1.8,-.2),(0,-6,-.2),(-2,-1.0,.2),(2,-1.0,.2),(0,-1.1,-.6)]]+[Vector((rs.uniform(-4,4),-rs.uniform(1.1,5),rs.uniform(-.6,.4))) for _ in range(14)]
dg=bpy.context.evaluated_depsgraph_get(); G=[]; big=bmesh.new()
for o in list(ITEMS.values())+[S]: big.from_mesh(o.data)
T=BVHTree.FromBMesh(big); big.free()
for n,o in ITEMS.items():      # what nobody can ever see goes
    me=o.data; bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm,faces=bm.faces); F=list(bm.faces); C=np.array([f.calc_center_median() for f in F]); Nn=np.array([f.normal for f in F]); vp=np.array(VP); fr=np.einsum('fvc,fc->fv',vp[None]-C[:,None],Nn)>0; kill=[]
    for i,f in enumerate(F):
        ok=False; c=Vector(C[i]); P=[c]+[c.lerp(v.co,.8) for v in f.verts]
        for j in np.nonzero(fr[i])[0]:
            for q in P:
                d=VP[j]-q; L=d.length; d/=L
                if T.ray_cast(q+f.normal*2e-4+d*1e-4,d,L-.01)[0] is None: ok=True; break
            if ok: break
        if not ok: kill.append(f)
    a=len(F); bmesh.ops.delete(bm,geom=kill,context='FACES'); bm.to_mesh(me); bm.free(); print('SEEN',n,a,'->',len(me.polygons))
print('culled',round(time.time()-t0))
b=sc.render.bake; b.use_pass_direct=True; b.use_pass_indirect=True; b.use_pass_color=False; b.margin=6; b.margin_type='EXTEND'
for o in ITEMS.values():
    ca=o.data.color_attributes.new('ir','FLOAT_COLOR','CORNER'); o.data.color_attributes.active_color=ca
b.target='VERTEX_COLORS'
for n,o in ITEMS.items(): act(o); bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'})
print('gear baked',round(time.time()-t0))
# the shelf: a light picture
b.target='IMAGE_TEXTURES'; SZ=1024; img=bpy.data.images.new('lm',SZ,SZ,float_buffer=True,alpha=True); me=S.data; act(S)
uv=me.uv_layers.get('UVMap') or me.uv_layers.new(name='UVMap')
for q in me.polygons:
    a=max(range(3),key=lambda i:abs(q.normal[i])); s_=q.bounds if False else None
    for l in q.loop_indices: v=me.vertices[me.loops[l].vertex_index].co; uv.data[l].uv=((v.x,v.z) if a==1 else (v.x,v.y+3.1) if a==2 else (v.z+7.3,v.y+1.7))
lm=me.uv_layers.new(name='Light'); me.uv_layers.active=lm
for m in me.materials: tn=m.node_tree.nodes.new('ShaderNodeTexImage'); tn.image=img; m.node_tree.nodes.active=tn
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(66),island_margin=.004,area_weight=0,correct_aspect=True,scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
cy.samples=max(SPP,256); bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'}); a=np.array(img.pixels[:],np.float32).reshape(SZ,SZ,4)[::-1,:,:3]; np.save(D+'shelf.npy',a); print('shelf baked',round(time.time()-t0),a.mean(),np.percentile(a,99))
# ── the file: a list, then positions (16 bit), normals (8 bit), light (8 bit, square root), material
out=[]; H=dict(R=R_,mats=[dict(n=m[0],c=m[1],r=m[2],m=m[3],b=m[4],k=m[5]) for m in MAT],items=[])
def pad(x): return x+b'\0'*(-len(x)%4)
off=0
def put(arr):
    global off
    x=pad(arr.tobytes()); o_=off; out.append(x); off+=len(x); return o_
for n,o in list(ITEMS.items())+[('shelf',S)]:
    me=o.data; bmx=bmesh.new(); bmx.from_mesh(me); bmesh.ops.triangulate(bmx,faces=bmx.faces); bmx.to_mesh(me); bmx.free(); L=len(me.loops); vi=np.empty(L,np.int32); me.loops.foreach_get('vertex_index',vi); co=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)[vi]; no=np.empty(L*3,np.float32); me.corner_normals.foreach_get('vector',no); no=no.reshape(-1,3); mi=np.empty(len(me.polygons),np.int32); me.polygons.foreach_get('material_index',mi); mt=np.array([MI[m.name] for m in me.materials],np.int32)[mi].repeat(3)
    k_=o['k'] if 'k' in o else 0
    co=np.stack([co[:,0],co[:,2],-co[:,1]],1); no=np.stack([no[:,0],no[:,2],-no[:,1]],1); lo,hi=co.min(0),co.max(0); q=np.round((co-(lo+hi)/2)/((hi-lo)/2)*32767).astype(np.int16); nq=np.round(no*127).astype(np.int8)
    if n!='shelf':
        ir=np.empty(L*4,np.float32); me.color_attributes['ir'].data.foreach_get('color',ir); ir=ir.reshape(-1,4)[:,:3]
        key=np.concatenate([q,nq,mt[:,None]],1); u,first,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.ravel(); s_=np.stack([np.bincount(inv,ir[:,c]) for c in range(3)],1)/np.bincount(inv)[:,None]
        # a corner that lies inside another part is black; it takes the light of its neighbours
        tri=inv.reshape(-1,3)
        for _ in range(2):
            y=s_.sum(1); bad=y<1e-4; acc=np.zeros_like(s_); cnt=np.zeros(len(s_))
            for a_,b_ in((0,1),(1,2),(2,0),(1,0),(2,1),(0,2)): g=~bad[tri[:,b_]]; np.add.at(acc,tri[g,a_],s_[tri[g,b_]]); np.add.at(cnt,tri[g,a_],1)
            w_=bad&(cnt>0); s_[w_]=acc[w_]/cnt[w_][:,None]*.5
        ex={'c':put(np.concatenate([np.round(np.sqrt(np.clip(s_/R_,0,1))*255).astype(np.uint8),u[:,6:7].astype(np.uint8)],1))}
    else:
        U=np.empty(L*2,np.float32); me.uv_layers['UVMap'].data.foreach_get('uv',U); U=U.reshape(-1,2); V2=np.empty(L*2,np.float32); me.uv_layers['Light'].data.foreach_get('uv',V2); V2=V2.reshape(-1,2).copy(); V2[:,1]=1-V2[:,1]; led=(mt==MI['led']).astype(np.float32)[:,None]
        key=np.concatenate([q,nq,np.round(U*4000),np.round(V2*65535),led],1); u,first,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.ravel(); ex={'u':put(np.concatenate([U,V2,led],1)[first].astype(np.float32))}
    # neighbours in the list lie near each other in the file
    od=np.full(len(u),-1,np.int64); seq=inv; _,fi=np.unique(seq,return_index=True); order=seq[np.sort(fi)]; od[order]=np.arange(len(order)); ix=od[inv]
    def re(o_,arr): pass
    P=u[:,:3].astype(np.int16)[order]; Nq=u[:,3:6].astype(np.int8)[order]
    # attributes written above follow the same order
    last=out.pop(); off-=len(last); arr=np.frombuffer(last,np.uint8 if n!='shelf' else np.float32); arr=arr.reshape(len(u),-1)[order]; ex={list(ex)[0]:put(arr)}
    it=dict(n=n,lo=lo.tolist(),hi=hi.tolist(),k=k_,nv=len(u),ni=len(ix),p=put(np.concatenate([P,np.zeros((len(P),1),np.int16)],1)),o=put(np.concatenate([Nq,np.zeros((len(Nq),1),np.int8)],1)),i=put(ix.astype(np.uint32 if len(u)>65535 else np.uint16)),**ex); H['items'].append(it); print('OUT',n,'corners',len(u),'triangles',len(ix)//3)
    if n!='shelf': print('   light',np.percentile(s_,50).round(3),np.percentile(s_,99).round(3))
# the outer display of the phone, for the photograph on it
o=ITEMS['duo']; me=o.data; si=[i for i,m in enumerate(me.materials) if m.name=='screen'][0]; vs=np.array([me.vertices[v].co for f in me.polygons if f.material_index==si for v in f.vertices]); vs=np.stack([vs[:,0],vs[:,2],-vs[:,1]],1); y0,y1=vs[:,1].min(),vs[:,1].max(); a_=vs[vs[:,0].argmin()]; b_=vs[vs[:,0].argmax()]; H['screen']=dict(a=[float(a_[0]),float(y0),float(a_[2])],b=[float(b_[0]),float(y1),float(b_[2])])
j=json.dumps(H,separators=(',',':')).encode(); j+=b' '*(-len(j)%4); open(D+'gear.bin','wb').write(struct.pack('<I',len(j))+j+b''.join(out)); print('FILE',os.path.getsize(D+'gear.bin'),round(time.time()-t0))

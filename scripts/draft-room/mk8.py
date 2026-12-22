# city8.py = city7.py without the screen: the walls along the canal carry the photograph itself, projected from the place where it was taken
D='/mnt/hdd/scratch/combo/'; s=open(D+'city7.py').read(); n=open(D+'near7.py').read()
def sub(a,b,k=1):
    global s; assert s.count(a)>=1,a[:70]; s=s.replace(a,b) if k==0 else s.replace(a,b,k)
def nub(a,b):
    global n; assert n.count(a)>=1,a[:70]; n=n.replace(a,b,1)
nub("if gap(x) or gap(x+13): continue","if gap(x) or gap(x+13) or x>-9: continue")
nub("    for _ in range(70): one(r.choice([-41.0,-13.0])+r.uniform(-1.2,1.2),r.uniform(-15,15),3.4)","    for _ in range(80):\n        X_,Y_=r.choice([-41.0,-13.0])+r.uniform(-1.2,1.2),r.uniform(-15,15)\n        if X_<-30 or abs(Y_)>5: one(X_,Y_,3.4)\n    for _ in range(90): one(r.uniform(60.6,70.4),r.uniform(-12,11),3.62)")
nub("            z=3.42 if abs(y)<15 else .16;","            if lane>-31 and abs(y)<7: y+=7; continue\n            z=3.42 if abs(y)<15 else .16;")
open(D+'near8.py','w').write(n.replace('used by city7.py','used by city8.py'))
sub("import near7 as N7","import near8 as N7\nfrom cast import on,ray,P0,YW,PT,F as FP")
sub("PX,PZ=25.0,10.6; YAW=math.radians(3.4)","PX,PZ=P0[0],P0[2]; YAW=YW")
# own buildings give way where the photograph shows the real ones
sub("NID={id(b) for b in NEAR}","NID={id(b) for b in NEAR}\ndef real(b): xs=[q[0] for q in b[0]]; a,c=min(xs),max(xs); return min(abs(q[1]) for q in b[0])<24 and ((b[4]<0 and c>26.8 and a<118) or (b[4]>0 and a>20 and a<114))\nNEAR=[b for b in NEAR if not real(b)]\nfor k_,b in enumerate(NEAR):\n    if 18<b[3]<300: NEAR[k_]=(b[0],min(b[1],20),*b[2:]); NID.add(id(NEAR[k_]))")
sub("h=max(h,r_.uniform(15,23) if first else 11)","h=max(h,(r_.uniform(15,23) if cx<112 else r_.uniform(10,16)) if first else 11)")
sub("if canal and first and cx<70:","if canal and first and cx<(8 if cy<0 else 12):")
i=s.index("def ph4(i)"); j=s.index("N7.quay(random.Random(4))"); s=s[:i].rstrip().rsplit('\n',1)[0]+r"""
exec(open(D+'walls8.py').read())
"""+s[j:]
sub("(6,-3.6,.03)","(26.9,3.0,.0)")
sub("ms,_=material('signs',img('t_sign2.png')","ms,_=material('signs',img('t_sign2.png')")
# the photograph as light, undone from the tone curve so that the finished picture shows its own colours
sub("for n_,(v_,f_,u_) in N7.G.items():","""def pjm():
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
for n_,(v_,f_,u_) in N7.G.items():""")
i=s.index("FV=49.0; T2=math.tan(math.radians(FV/2))\n# ── the screen"); j=s.index("FV=49.0; T2=math.tan(math.radians(FV/2))\ncd=bpy"); s=s[:i]+s[j:]
sub("from path6 import P6","from path8 import P6,P7\nif 'half' in A: P6=P7")
sub("CAM.location=(x,y,z);","\n        if os.path.exists(OUT+'/f%03d.exr'%n): continue\n        CAM.location=(x,y,z);")
open(D+'city8.py','w').write(s)
s=open(D+'city8.py').read()
sub("z0=nb+1.6; ww=min(L-1.2,(h-z0)*1.5)","z0=nb+1.6; ww=min(L-1.2,(h-z0)*1.5,5.2)")
sub("st=0 if st==4 and 8<cx<48 and cy<0 else st","st=0 if st==4 and -9<cx<48 else st")
sub("if r_.random()<.72 and not any(","if r_.random()<.95 and not any(False for _ in ()) and not any(")
sub("in ((30,-1),(15.5,-1),(1,-1),(-49,-1),(29,1),(10,1),(-46,1))","in ()")
open(D+'city8.py','w').write(s)
n=open(D+'near8.py').read()
nub("W.box('strip',0,W.L,.50,.56,-.21,.21);","x<-9 and W.box('strip',0,W.L,.50,.56,-.21,.21);")
nub("if r.random()<.20 and x<30:","if r.random()<.20 and x<-9:")
nub("(RE,-1,240),(LE,1,280)","(RE,-1,330),(LE,1,400)")
open(D+'near8.py','w').write(n)
s=open(D+'city8.py').read()
sub("        if west and first and cx<120","""        if west and first and cx<15 and L>8:
            for k_ in range(3):
                a_=L*(k_+.5)/3+r_.uniform(-.6,.6); z_=r_.uniform(5.2,max(5.4,h-7.5)); w_=r_.uniform(2.6,3.6); W.box('steel',a_-w_/2,a_+w_/2,z_,z_+w_/.62,.02,.4,'signs',N7.cell(N7.pick(r_,1)))
        if west and first and cx<120""")
open(D+'city8.py','w').write(s)
s=open(D+'city8.py').read()
sub("N7.wheel(196,21)","N7.wheel(196,15.05)")
sub("(st if canal or not first else 5 if r_.random()<.6 else st)","(st if canal or not first else r_.choice([0,1]) if cx<15 else 5 if r_.random()<.6 else st)")
open(D+'city8.py','w').write(s)
n=open(D+'near8.py').read()
nub("w,h,z0=9.5,58,16","w,h,z0=9.5,62.5,17"); nub("for y in (-2.2,2.2):","for y in (-3.4,3.4):"); nub("cy-2.2,a[1]),(cx+a[0],cy+2.2,a[1])","cy-3.4,a[1]),(cx+a[0],cy+3.4,a[1])"); nub("cy,a[1]-1.2,1.9,2.6,2.3","cy,a[1]-1.2,1.9,3.0,2.3")
open(D+'near8.py','w').write(n)

s=open('/mnt/hdd/scratch/combo/city6.py').read()
def sub(a,b,n=1):
    global s
    assert s.count(a)>=1,a[:80]; s=s.replace(a,b) if n==0 else s.replace(a,b,n)
sub("# city6: everything sharp.","# city7: signs on the same banks as in the photograph, detailed streets by the canal.\n# city6: everything sharp.")
sub("from mathutils import Vector\n","from mathutils import Vector\nimport near7 as N7\n")
# sky: city glow low, dark above
sub("w.node_tree.nodes['Background'].inputs[1].default_value=1\n","""w.node_tree.nodes['Background'].inputs[1].default_value=1
_t=w.node_tree; _tc=_t.nodes.new('ShaderNodeTexCoord'); _sp=_t.nodes.new('ShaderNodeSeparateXYZ'); _r=_t.nodes.new('ShaderNodeValToRGB'); _t.links.new(_tc.outputs['Generated'],_sp.inputs[0]); _t.links.new(_sp.outputs['Z'],_r.inputs[0]); _t.links.new(_r.outputs[0],_t.nodes['Background'].inputs[0])
_e=_r.color_ramp.elements; _e[0].position=0; _e[0].color=(.026,.020,.034,1); _e[1].position=.62; _e[1].color=(.0032,.0040,.0085,1); _q=_e.new(.10); _q.color=(.0165,.0145,.0275,1); _q=_e.new(.28); _q.color=(.0075,.0080,.0165,1)
""")
sub("FOG=(.0100,.0098,.0175)","FOG=(.0165,.0145,.0275)")
# small signs elsewhere use the new designs
sub("def sign(p,q,z0,z1,off,nx,ny):\n","def sign(p,q,z0,z1,off,nx,ny):\n    a_=math.hypot(q[0]-p[0],q[1]-p[1])/(z1-z0); i=N7.pick(rnd,0 if a_<.42 else 1 if a_<1.05 else 2 if a_<2.6 else 3); u=N7.cell(i); o=len(sV); sV.extend([(p[0]+nx*off,p[1]+ny*off,z0),(q[0]+nx*off,q[1]+ny*off,z0),(q[0]+nx*off,q[1]+ny*off,z1),(p[0]+nx*off,p[1]+ny*off,z1)]); sF.append((o,o+1,o+2,o+3)); sU.extend(u); return\n")
sub("for P,h,a,cx,cy,r_ in B:\n    fr=infront(P);","""NEAR=[b for b in B if (-262<b[3]<150 and abs(b[4]+1)<43 and min(abs(q[1]) for q in b[0])<38) or (-330<b[3]<130 and abs(b[4])<125)]; NID={id(b) for b in NEAR}
for b in NEAR:
    P,h,a,cx,cy,r_=b; first=min(abs(q[1]) for q in P)<30; h=max(h,r_.uniform(15,23) if first else 11); n=len(P); st=r_.choice([0,0,1,1,2,3,4]); m=r_.choice(N7.WALLS); done=0; st=0 if st==4 and 8<cx<48 and cy<0 else st
    for i in range(n):
        p,q=P[i],P[(i+1)%n]
        if math.dist(p,q)<.5: continue
        W=N7.Wall(p,q); L=W.L; canal=W.n[1]*(-cy)>.5*abs(cy); west=W.n[0]<-.6
        if W.n[0]>.8 or (not canal and not west and W.n[0]>-.2): W.flat(m,0,L,0,h,0); continue
        nb=max([o[1] for o in NEAR if o is not b and abs(o[3]-(cx+W.n[0]*(L*.5+4)))<9 and abs(o[4]-cy)<9]+[0]) if west else 0
        N7.front(W,h,r_,(st if canal or not first else 5 if r_.random()<.6 else st),m,cy>0,shop=(canal and first) or (not first and L>6 and r_.random()<.6))
        if canal and first and cx<70:
            k=int(L/r_.uniform(3.2,5.5)); k=max(1,k)
            for j in range(k):
                z0=r_.uniform(4.9,6.5); a_=L*(j+r_.uniform(.25,.75))/k
                while z0<min(h-3,26):
                    kd=0 if r_.random()<.75 else 1; ow=r_.uniform(1.0,1.5) if kd==0 else r_.uniform(1.6,2.3); hh=ow/(.25 if kd==0 else .62)
                    if z0+hh>h+2: break
                    X_=W.at(a_,1,0)
                    if r_.random()<.72 and not any(abs(X_[0]-u_)<4.6 and X_[1]*v_>0 for u_,v_ in ((30,-1),(15.5,-1),(1,-1),(-49,-1),(29,1),(10,1),(-46,1))): N7.blade(W,a_,z0,z0+hh,ow,N7.pick(r_,kd),r_)
                    z0+=hh+r_.uniform(.4,2.5)
        if west and first and cx<120 and L>5 and h-nb>5.5 and r_.random()<.8:      # the bare side above the neighbour's roof
            z0=nb+1.6; ww=min(L-1.2,(h-z0)*1.5); hh=min(h-z0-.3,ww/(.62 if ww<(h-z0)*.8 else 1.6)); ww=min(ww,hh*(.62 if ww<(h-z0)*.8 else 1.6)); hh>3 and W.box('steel',L/2-ww/2,L/2+ww/2,z0,z0+hh,.02,.45,'signs',N7.cell(N7.pick(r_,1 if ww<hh else 2)))
    N7.quad(m,[(x,y,h) for x,y in P]); N7.roof(P,h,r_,cx,cy,a); H_.append((cx,cy,h,P))
    if h>48: red.append((cx,cy,h+1.5))
def top(x,y): return max([h for cx,cy,h,P in H_ if min(q[0] for q in P)-1<x<max(q[0] for q in P)+1 and min(q[1] for q in P)-1<y<max(q[1] for q in P)+1]+[0])
# roof boards turned towards the way in
rb=random.Random(8)
for x,y,ww,k in ((-236,-31,10,2),(-206,-31,13,2),(-176,-30,11,2),(-150,-29,9,1),(-124,-28,11,2),(-98,-27,9,1),(-226,15,12,2),(-196,16,14,2),(-172,17,10,1),(-144,19,12,2),(-118,20,14,2),(-92,17,12,2)):
    z=top(x,y); 
    if z: a_=math.pi-(.42 if y>0 else -.42); hh=ww/(1.6 if k==2 else .62)*(1 if k==2 else .8); N7.board(x,y+(-3 if y>0 else 3),z+1.6,z+1.6+hh,ww*(1 if k==2 else .8),a_,N7.cell(N7.pick(rb,k)),legs=z)
# the signs of the photograph, on the banks where they really are: the runner, the dragon and the beer on the right, the child and the pharmacy on the left
def ph4(i): return N7.cell(i,4,.012)
RT,LF=math.pi-.62,math.pi+.62
for i,x,y,z0,z1,ww,an in ((7,30.0,-12.9,4.4,27.4,8.6,RT),(8,15.5,-19.4,16.2,26.6,9.6,RT),(9,15.5,-19.0,6.0,15.2,9.0,RT),(10,1.0,-18.6,6.0,17.6,5.0,RT),(14,1.0,-18.6,18.4,28.0,4.3,RT),(5,-49.0,-20.6,16.0,33.0,11.5,RT),(11,-60.5,-20.5,5.6,18.0,5.6,RT)): N7.board(x,y,z0,z1,ww,an,ph4(i),'photo_s',legs=.2)
for i,x,y,z0,z1,ww,an in ((4,29.0,13.4,6.0,13.2,9.2,LF),(3,29.0,13.4,14.2,19.6,9.6,LF),(2,10.0,12.4,14.6,24.6,8.8,LF),(0,-46.0,12.6,14.0,34.0,8.4,LF)): N7.board(x,y,z0,z1,ww,an,ph4(i),'photo_s',legs=.2)
N7.quay(random.Random(4)); N7.crowd(random.Random(6)); N7.cars(random.Random(9)); N7.wheel(196,21)
for q in ((-88,-3.2,.03),(-150,-7.2,-.05),(6,-3.6,.03)): N7.boat(*q)
for P,h,a,cx,cy,r_ in [b for b in B if id(b) not in NID]:
    fr=infront(P);""")
sub("sV=[];sF=[];sU=[]; red=[]","sV=[];sF=[];sU=[]; red=[]; H_=[]")
sub("ms,_=material('signs',img('t_sign.png'),1.5,","""def em(n,c,s): m=bpy.data.materials.new(n); m.use_nodes=True; q=m.node_tree.nodes['Principled BSDF']; q.inputs['Emission Color'].default_value=(*c,1); q.inputs['Emission Strength'].default_value=s; q.inputs['Base Color'].default_value=(.02,.02,.02,1); return m
def pl(n,c,ro=.8,**k): return material(n,None,col=c,rough=ro,**k)[0]
def rooms(n,s): 
    m,_=material(n,img('t_room.png'),s,col=(.015,.017,.02),rough=.12); return m
M7=dict(w0=pl('w0',(.23,.22,.21)),w1=pl('w1',(.16,.16,.17)),w2=pl('w2',(.30,.26,.21)),w3=pl('w3',(.045,.06,.12),.45),w4=pl('w4',(.34,.34,.35),.6),w5=pl('w5',(.17,.085,.06)),w6=pl('w6',(.07,.07,.08),.4),w7=pl('w7',(.21,.25,.25)),frame=pl('frame7',(.05,.05,.055),.4),dark=pl('dark',(.02,.02,.022),.5),steel=pl('steel',(.075,.075,.085),.45),ac=pl('ac',(.38,.38,.37)),tank=pl('tank',(.30,.31,.30)),glass=pl('glass',(.01,.012,.016),.08),
 awr=pl('awr',(.42,.03,.03)),awb=pl('awb',(.04,.10,.34)),awg=pl('awg',(.03,.22,.12)),awy=pl('awy',(.50,.30,.04)),c0=pl('c0',(.03,.032,.04)),c1=pl('c1',(.10,.10,.11)),c2=pl('c2',(.26,.20,.13)),c3=pl('c3',(.07,.12,.24)),c4=pl('c4',(.32,.31,.30)),skin=pl('skin',(.36,.22,.15)),hair=pl('hair',(.02,.015,.012)),boat=pl('boat',(.55,.56,.58),.35),boatd=pl('boatd',(.16,.10,.06)),mark=pl('mark',(.6,.6,.6)),
 rooms=rooms('rooms',1.5),rooms_hi=rooms('rooms_hi',2.3),rooms_c=em('rooms_c',(1,.80,.52),.9),strip=em('strip',(1,.78,.50),2.6),white=em('white',(1,.95,.86),6),warm=em('warm',(1,.72,.40),5),lred=em('lred',(1,.10,.035),2.6),lwht=em('lwht',(1,.80,.52),3.0),head=em('head',(1,.95,.85),9),tail=em('tail',(1,.03,.02),5),gold=em('gold',(1,.52,.06),.85),goldb=em('goldb',(1,.66,.20),1.5),
 signs=material('signs7',img('t_sign2.png'),1.25,col=(.02,.02,.02),rough=.35)[0],photo_s=material('photo_s',img('t_sign.png'),1.35,col=(.02,.02,.02),rough=.35)[0])
M7['w0'].node_tree; _p,_=material('pave',None,col=(.06,.058,.056),rough=.32); _t=_p.node_tree; _b=_t.nodes['Principled BSDF']; _bk=_t.nodes.new('ShaderNodeTexBrick'); _bk.inputs['Scale'].default_value=1.6; _bk.inputs['Color1'].default_value=(.085,.082,.080,1); _bk.inputs['Color2'].default_value=(.055,.053,.054,1); _bk.inputs['Mortar'].default_value=(.018,.018,.018,1); _bk.inputs['Mortar Size'].default_value=.022; _uv=_t.nodes.new('ShaderNodeUVMap'); _t.links.new(_uv.outputs[0],_bk.inputs['Vector']); _t.links.new(_bk.outputs[0],_b.inputs['Base Color']); _ns=_t.nodes.new('ShaderNodeTexNoise'); _ns.inputs['Scale'].default_value=.22; _ns.inputs['Detail'].default_value=4; _t.links.new(_uv.outputs[0],_ns.inputs['Vector']); _mr=_t.nodes.new('ShaderNodeMapRange'); _mr.inputs['From Min'].default_value=.38; _mr.inputs['From Max'].default_value=.62; _mr.inputs['To Min'].default_value=.10; _mr.inputs['To Max'].default_value=.42; _t.links.new(_ns.outputs[0],_mr.inputs[0]); _t.links.new(_mr.outputs[0],_b.inputs['Roughness']); _b.inputs['IOR'].default_value=1.8; M7['pave']=_p
for n_,(v_,f_,u_) in N7.G.items(): mesh('n7_'+n_,v_,f_,u_,M7[n_])
print('DETAIL',sum(len(g[1]) for g in N7.G.values()),'faces',len(NEAR),'buildings',flush=True)
ms,_=material('signs',img('t_sign2.png'),1.35,""")
sub("rough=.06,bump=(.55,.22))","rough=.07,bump=(.42,.30)); mw.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=2.3")
sub("m2,_=material('roof',None,col=(.075,.075,.082)","m2,_=material('roof',None,col=(.12,.12,.13)")
sub("# bridges\n","FL=[]\nfor i_,x_ in enumerate(range(-250,120,34)):\n    l_=bpy.data.lights.new('n','AREA'); l_.shape='RECTANGLE'; l_.size=30; l_.size_y=9; l_.color=((1,.32,.62),(.30,.62,1),(1,.66,.32),(.52,.36,1))[i_%4]; l_.energy=5200; o_=bpy.data.objects.new('n',l_); sc.collection.objects.link(o_); o_.location=(x_,-2,33); o_.visible_camera=False; o_.visible_glossy=False\n# bridges\n")
sub("cy.sample_clamp_indirect=2","cy.sample_clamp_indirect=3")
sub("    for n in FR:\n","    for n in FR:\n        if os.path.exists(f"{OUT}/f{n:03d}.exr"): continue      # already there\n")
open('/mnt/hdd/scratch/combo/city7.py','w').write(s)

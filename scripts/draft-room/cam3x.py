# pieces of the body, a back door, light in the corners (ambient occlusion per corner), and the file for the page
import mathutils
for o in list(bpy.data.objects):
    if o.parent is not B: continue
    z=o.location.z if abs(o.location.z)>1e-6 else sum(v.co.z for v in o.data.vertices)/max(1,len(o.data.vertices)) if o.type=="MESH" else o.location.z
    n=o.name.split(".")[0]
    if n in("top","hump","step","win1","win2","sfin") or (n=="Plane") or (n=="bs" and o.location.z>0) or o.type in("FONT","CURVE"): o.parent=BT
    elif n in("dial","shut","shoe","sr"): o.parent=BK
    elif n=="base" or (n=="bs" and o.location.z<0): o.parent=BB
plate("door","leather",BW-.06,1.34,.10,-.06,y=BD+.02,r=.04,bev=.03,hole=None); door=bpy.data.objects["door"]
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,BD,0)); c=bpy.context.object; c.scale=(1.72,2,1.15); bo=door.modifiers.new("c","BOOLEAN"); bo.object=c; bo.operation="DIFFERENCE"; bo.solver="EXACT"; bpy.context.view_layer.objects.active=door; bpy.ops.object.modifier_apply(modifier="c"); bpy.data.objects.remove(c); door.parent=BR
for (w_,h_,x_,z_) in ((1.80,.05,0,.60),(1.80,.05,0,-.60),(.05,1.25,.885,0),(.05,1.25,-.885,0)): prim("gate","alu",BR,"box",(x_,BD-.03,z_),(w_,.06,h_),.01,3)
for sx in (-1,1): prim("rail","steel",BR,"box",(0,BD-.045,sx*.655),(3.2,.02,.025),.006,2)
for x in (-1.35,1.35): prim("spool","alu",BR,"cyl",(x,BD-.12,0),(.42,.42,1.05),.03,4)
bpy.context.view_layer.update()
# everything to meshes, per group and material one mesh; blades stay apart because they turn
groups={g.name:g for g in G+[B,BT,BK,BB,BR]}; dg=bpy.context.evaluated_depsgraph_get(); lens_obs=[g[0] for g in GL]; bl_obs=[b[0] for b in BL]
pieces={}
for o in list(bpy.data.objects):
    if o.type not in("MESH","FONT","CURVE") or o.parent is None: continue
    e=o.evaluated_get(dg); me=bpy.data.meshes.new_from_object(e,preserve_all_data_layers=True,depsgraph=dg)
    if o in bl_obs: key=("blade%d"%bl_obs.index(o),"blade"); M=mathutils.Matrix.Identity(4)
    elif o in lens_obs: key=("lens%d"%lens_obs.index(o),"glass"); M=o.matrix_world
    else: key=(o.parent.name,o.data.materials[0].name); M=o.matrix_world
    me.transform(M); me.materials.clear(); pieces.setdefault(key,[]).append(me)
bpos=[tuple(b[0].location)+(b[1],) for b in BL]
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
import bmesh
out=[]
for (g,m),L in pieces.items():
    bm=bmesh.new()
    for me in L: bm.from_mesh(me)
    if m!="glass" and not g.startswith("blade"):
        # long flat faces get a few more corners, so that the shading has something to hold on to
        ed=[e for e in bm.edges if e.calc_length()>.45]
        if g.startswith("b") : 
            for _ in range(2):
                ed=[e for e in bm.edges if e.calc_length()>.4]
                if ed: bmesh.ops.subdivide_edges(bm,edges=ed,cuts=1,use_grid_fill=False)
            bmesh.ops.triangulate(bm,faces=[f for f in bm.faces if len(f.verts)>4])
    me=bpy.data.meshes.new(g+"|"+m); bm.to_mesh(me); bm.free(); mt=bpy.data.materials.get(m) or bpy.data.materials.new(m); me.materials.append(mt); o=bpy.data.objects.new(g+"|"+m,me); sc.collection.objects.link(o); out.append(o)
    if m!="glass":
        bpy.context.view_layer.objects.active=o; bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=.6); bpy.ops.object.modifier_apply(modifier=o.modifiers[0].name) if o.modifiers else None
        ca=me.color_attributes.new("ao","FLOAT_COLOR","CORNER"); me.color_attributes.active_color=ca
w.light_settings.distance=2.5; cy.samples=48; sc.render.bake.target="VERTEX_COLORS"; sc.render.bake.margin=0
grps=sorted({o.name.split("|")[0] for o in out})
for g in grps:
    if g.startswith("lens"): continue
    same=[o for o in out if (o.name.split("|")[0]==g or (g.startswith("b") and not g.startswith("blade") and o.name.split("|")[0] in("body","btop","bknob","bbase","bback")))]
    for o in out: o.hide_render=o not in same
    for o in same:
        if o.name.split("|")[0]!=g: continue
        bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.bake(type="AO")
for o in out: o.hide_render=False
tot=0
for o in out: o.data.calc_loop_triangles(); n=len(o.data.loop_triangles); tot+=n; print("PIECE",o.name,n)
print("TRIS",tot); json_=__import__("json"); json_.dump(bpos,open("/mnt/hdd/scratch/combo/blades.json","w"))
bpy.ops.object.select_all(action="SELECT")
bpy.ops.export_scene.gltf(filepath="/mnt/hdd/scratch/combo/cam3.glb",export_format="GLB",export_yup=False,export_texcoords=False,export_normals=True,export_vertex_color="ACTIVE",export_all_vertex_colors=False,export_materials="EXPORT",export_apply=True)

# The record shelf on the wall above the sideboard, with its own light picture (vinyl/crate3d/wall.bin.gz, wall-light.webp).
# blender -b -t 4 -P wall.py -- outdir <view|bake> size samples      Uses the room of model.py; EVE=1 for the evening.
import os,sys
HERE=os.path.dirname(os.path.abspath(__file__)); src=open(HERE+'/model.py').read()
head,rest=src.split('# never seen: undersides',1); rest='# never seen: undersides'+rest
light,tail=rest.split("if MODE=='view':",1)
exec(head)
parts['shelf']=[]; SX0,SX1,SY,ROW,SD=-30,132,64.0,36.0,33.0; BT=2.4   # from, to, top of the lowest board, height of a row, depth; numbers used in dig3d.js too
for i in range(3): y=SY+i*ROW; box('shelf',WALNUT,SX0,SX1,y-BT,y,-34.9,-35+SD,.14,3,tone=(.96,1.04,.92)[i])
for x in (SX0+1.1,(SX0+SX1)/2,SX1-1.1):
    for i in range(2): y=SY+i*ROW; box('shelf',WALNUT,x-1.1,x+1.1,y+.02,y+ROW-BT-.02,-34.9,-35+SD-.5,.12,3,grain='z',tone=.9)
for x in (SX0+22,(SX0+SX1)/2,SX1-22): box('shelf',DARK,x-1.5,x+1.5,SY-BT-.35,SY-BT,-34.9,-8,.08,2); box('shelf',DARK,x-1.5,x+1.5,SY-BT-9,SY-BT-.3,-34.9,-34.4,.08,2)
patch=raw(-120,222,18,168,-35.2,-34.96); keep(patch,(0,0,1)); done(patch,'shelf',WALL)
shelf=parts.pop('shelf'); parts_all=dict(parts); parts={**parts,'shelf':shelf}
# the undersides of the shelf are seen from below, so they stay
light=light.replace("for o in parts['back']+parts['front']:","for o in parts['back']+parts['front']:",1)
if os.environ.get('EVE'): light=light.replace("lamp((62,58,-9),60000)","lamp((62,46,4),30000)").replace("area((40,150,170),(55,8,0),90,70,150000","area((45,165,170),(52,80,-20),120,80,330000")
exec(light)
# (long boards repeat the wood picture, so each face starts again at 0: the numbers in the file are small)
if MODE=='view':
    sc.cycles.use_denoising=True; sc.cycles.denoiser='OPTIX'; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.2
    import colorsys; r=random.Random(3); x=SX0+1.6
    for i in range(120):
        t=1.0
        if abs(x-(SX0+SX1)/2)<2: x+=2.6
        if x>SX1-2: break
        m=bpy.data.materials.new('s'); m.use_nodes=True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*colorsys.hsv_to_rgb(r.random(),r.random()*.8,r.random()*.8+.05),1); o=raw(x,x+t*.96,SY+ROW,SY+ROW+31.5,-34.5,-3.2-r.random()*.3); o.data.materials.append(m); x+=t
    cam(51,92,-2,.10,190,1440,900,8.6,'v-wall'); bpy.ops.render.render(write_still=True); cam(51,76,-2,.06,260,1440,900,5.6,'v-room'); bpy.ops.render.render(write_still=True); sys.exit()
B=None
os_=parts['shelf']; [x.select_set(False) for x in bpy.context.selected_objects]; [o.select_set(True) for o in os_]; bpy.context.view_layer.objects.active=os_[0]; bpy.ops.object.join(); B=bpy.context.object; B.name='shelf'
t=B.modifiers.new('t','TRIANGULATE'); t.keep_custom_normals=True; bpy.ops.object.modifier_apply(modifier='t')
l=B.data.uv_layers.new(name='light'); B.data.uv_layers.active=l; pick(B)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=.0,area_weight=0,correct_aspect=False); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
uv=B.data.uv_layers['light'].data; at=B.data.attributes['m'].data
for p in B.data.polygons:
    k=.6 if at[p.index].value==WALL else 1
    for li in p.loop_indices: uv[li].uv=uv[li].uv*k
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(margin=.003,rotate=True); bpy.ops.object.mode_set(mode='OBJECT')
bk_src=open(HERE+'/bake.py').read(); a=bk_src.index("img=bpy.data.images.new"); b=bk_src.index("[x.select_set(False)",a); exec(bk_src[a:b])
pick(B); bpy.ops.object.bake(type='DIFFUSE'); px=np.empty(SIZE*SIZE*4,np.float32); img.pixels.foreach_get(px); np.save(OUT+'/light.npy',px.reshape(SIZE,SIZE,4)[::-1].astype(np.float16))
c=bk_src[bk_src.index("blob=b''"):].replace('u0[~w]=0','u0[~w]=0; u0-=np.repeat(2*np.floor(u0.reshape(-1,3,2).min(1)/2),3,axis=0)').replace("(('back',B),('front',F),('arm',R))","(('shelf',B),)").replace('/scene.bin.gz','/wall.bin.gz'); exec(c)

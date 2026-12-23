# Light of the close-up pieces, seen from above. blender -b -P relief.py -- <folder> <samples> <code> ...
import bpy,sys,math,os,numpy as np
from mathutils import Vector
A=sys.argv[sys.argv.index('--')+1:]; D=A[0]; SP=int(A[1])
for code in A[2:]:
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; z=np.load(f'{D}/{code}-h.npz'); h=z['h']; m=z['m']>100; s=float(z['s']); H,W=h.shape
    Z=np.where(m,h*1.25+float(z['BASE']),0).astype(np.float32); yy,xx=np.mgrid[0:H,0:W]; V=np.stack([(xx+.5)/s,-(yy+.5)/s,Z],-1).reshape(-1,3).astype(np.float32)
    i=np.arange(H*W,dtype=np.int32).reshape(H,W); Q=np.stack([i[1:,:-1],i[1:,1:],i[:-1,1:],i[:-1,:-1]],-1).reshape(-1,4)
    me=bpy.data.meshes.new('l'); me.vertices.add(len(V)); me.vertices.foreach_set('co',V.ravel()); me.loops.add(Q.size); me.loops.foreach_set('vertex_index',Q.ravel()); me.polygons.add(len(Q)); me.polygons.foreach_set('loop_start',np.arange(0,Q.size,4,dtype=np.int32)); me.update(); me.shade_smooth()
    k=bpy.data.materials.new('m'); k.use_nodes=True; b=k.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.7,.7,.7,1); b.inputs['Roughness'].default_value=1; b.inputs['Specular IOR Level'].default_value=0; me.materials.append(k); sc.collection.objects.link(bpy.data.objects.new('l',me))
    l=bpy.data.lights.new('s','SUN'); l.energy=2.3; l.angle=math.radians(7); so=bpy.data.objects.new('s',l); so.rotation_euler=Vector((.62,-.62,-.62)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(so)
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.55
    c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=max(W,H)/s; c.clip_end=500; co=bpy.data.objects.new('c',c); co.location=(W/s/2,-H/s/2,200); sc.collection.objects.link(co); sc.camera=co
    sc.render.engine='CYCLES'; p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='OPTIX'; p.get_devices(); [setattr(d,'use',d.type=='OPTIX') for d in p.devices]
    sc.cycles.device='GPU'; sc.cycles.samples=SP; sc.cycles.use_denoising=True; sc.cycles.denoiser='OPTIX'; sc.cycles.max_bounces=3; sc.render.resolution_x=W; sc.render.resolution_y=H; sc.view_settings.view_transform='Raw'; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='BW'; sc.render.image_settings.color_depth='16'; sc.render.filepath=os.path.abspath(f'{D}/{code}-l.png'); bpy.ops.render.render(write_still=True); print('LIT',code,flush=True)

# Light of the relief: every piece white, seen straight from above. blender -b -P bake.py -- <px per unit> <samples>
import bpy,sys,math,numpy as np
A=sys.argv[sys.argv.index('--')+1:]; PX=int(A[0]); SP=int(A[1])
bpy.ops.wm.read_factory_settings(use_empty=True)
z=np.load('fine.npz'); sh=tuple(z['shape']); F=int(z['F']); BASE=float(z['BASE']); m=np.unpackbits(z['m'])[:sh[0]*sh[1]].reshape(sh).astype(bool)
HG=np.load('hg.npy')
H,W=sh
# heights at the corners of the fine cells
gy,gx=np.mgrid[0:H+1,0:W+1]
S=5; fx=np.clip(gx/F*S-.5,0,HG.shape[1]-1.001); fy=np.clip(gy/F*S-.5,0,HG.shape[0]-1.001); ix=fx.astype(int); iy=fy.astype(int); tx=fx-ix; ty=fy-iy
Z=(HG[iy,ix]*(1-tx)+HG[iy,ix+1]*tx)*(1-ty)+(HG[iy+1,ix]*(1-tx)+HG[iy+1,ix+1]*tx)*ty+BASE
c=np.zeros((H+1,W+1),bool); c[:-1,:-1]|=m; c[1:,:-1]|=m; c[:-1,1:]|=m; c[1:,1:]|=m
idT=np.full((H+1,W+1),-1,np.int64); n=c.sum(); idT[c]=np.arange(n)
yy,xx=np.where(c); top=np.stack([xx/F,-yy/F,Z[c]],1); bot=top.copy(); bot[:,2]=-.05
r,q=np.where(m); quads=[np.stack([idT[r+1,q],idT[r+1,q+1],idT[r,q+1],idT[r,q]],1)]
def wall(cond,a,b):
    r,q=np.where(cond); p0=idT[r+a[0],q+a[1]]; p1=idT[r+b[0],q+b[1]]; quads.append(np.stack([p0,p0+n,p1+n,p1],1))
pad=np.pad(m,1)
wall(m&~pad[:-2,1:-1],(0,1),(0,0)); wall(m&~pad[2:,1:-1],(1,0),(1,1)); wall(m&~pad[1:-1,:-2],(0,0),(1,0)); wall(m&~pad[1:-1,2:],(1,1),(0,1))
V=np.vstack([top,bot]).astype(np.float32); Q=np.vstack(quads).astype(np.int32)
me=bpy.data.meshes.new('land'); me.vertices.add(len(V)); me.vertices.foreach_set('co',V.ravel()); me.loops.add(Q.size); me.loops.foreach_set('vertex_index',Q.ravel())
me.polygons.add(len(Q)); me.polygons.foreach_set('loop_start',np.arange(0,Q.size,4,dtype=np.int32)); me.polygons.foreach_set('use_smooth',np.arange(len(Q))<len(quads[0])); me.update()
o=bpy.data.objects.new('land',me); sc=bpy.context.scene; sc.collection.objects.link(o)
def mat(v):
    k=bpy.data.materials.new('m'); k.use_nodes=True; b=k.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(v,v,v,1); b.inputs['Roughness'].default_value=1; b.inputs['Specular IOR Level'].default_value=0; return k
me.materials.append(mat(.78))
bpy.ops.mesh.primitive_plane_add(size=4000,location=(320,-360,0)); bpy.context.object.data.materials.append(mat(.78))
s=bpy.data.lights.new('s','SUN'); s.energy=2.3; s.angle=math.radians(9); so=bpy.data.objects.new('s',s); so.rotation_euler=(math.radians(50),0,math.radians(-42+180+180-6)); sc.collection.objects.link(so)
# from the north-west, as on printed relief maps
from mathutils import Vector
so.rotation_euler=Vector((.62,-.62,-.62)).to_track_quat('-Z','Y').to_euler()
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.55
cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; cam.ortho_scale=720; cam.clip_end=500; co=bpy.data.objects.new('c',cam); co.location=(320,-360,200); sc.collection.objects.link(co); sc.camera=co
sc.render.engine='CYCLES'; p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='OPTIX'; p.get_devices(); [setattr(d,'use',d.type=='OPTIX') for d in p.devices]
sc.cycles.device='GPU'; sc.cycles.samples=SP; sc.cycles.use_denoising=True; sc.cycles.denoiser='OPTIX'; sc.cycles.max_bounces=3
sc.render.resolution_x=640*PX; sc.render.resolution_y=720*PX; sc.view_settings.view_transform='Raw'; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='BW'; sc.render.image_settings.color_depth='16'; sc.render.filepath='//light'; import os; sc.render.filepath=os.getcwd()+'/light.png'
bpy.ops.render.render(write_still=True)

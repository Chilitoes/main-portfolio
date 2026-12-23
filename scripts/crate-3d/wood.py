# Renders two flat wood pictures (80 x 40 cm). blender -b -P wood.py -- outdir
import bpy, sys, math
out=sys.argv[sys.argv.index('--')+1]
def hexl(h):
    f=lambda c:(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4); return [f(int(h[i:i+2],16)/255) for i in (1,3,5)]+[1]
def wood(name,dark,mid,light,pore,poreamt,ring,seed,contrast):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
    bpy.ops.mesh.primitive_plane_add(size=1); o=bpy.context.object; o.scale=(80,40,1)
    m=bpy.data.materials.new('w'); m.use_nodes=True; o.data.materials.append(m); n=m.node_tree.nodes; l=m.node_tree.links; n.clear()
    N=lambda t,**k:[n.new(t),[None for _ in ()]][0]
    geo=n.new('ShaderNodeNewGeometry')
    def mapped(sx,sy,off):
        v=n.new('ShaderNodeMapping'); v.inputs['Scale'].default_value=(sx,sy,1); v.inputs['Location'].default_value=(off,off*1.7,seed); l.new(geo.outputs['Position'],v.inputs['Vector']); return v
    def noise(sx,sy,off,det,rough=.55,dist=0):
        t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=1; t.inputs['Detail'].default_value=det; t.inputs['Roughness'].default_value=rough; t.inputs['Distortion'].default_value=dist; l.new(mapped(sx,sy,off).outputs[0],t.inputs['Vector']); return t.outputs[0]
    def math_(op,a,b,c=None):
        t=n.new('ShaderNodeMath'); t.operation=op
        for i,x in enumerate((a,b,c)):
            if x is None: continue
            if isinstance(x,(int,float)): t.inputs[i].default_value=x
            else: l.new(x,t.inputs[i])
        return t.outputs[0]
    # Growth rings around a trunk axis that dips slowly: arches in the middle, straight lines at the sides.
    sep=n.new('ShaderNodeSeparateXYZ'); l.new(geo.outputs['Position'],sep.inputs[0]); X,Y=sep.outputs[0],sep.outputs[1]
    w1=math_('MULTIPLY',math_('SUBTRACT',noise(.03,.09,3,3,.5),.5),5.5); w2=math_('MULTIPLY',math_('SUBTRACT',noise(.12,.6,11,4,.55),.5),.8)
    y1=math_('ADD',math_('SUBTRACT',math_('PINGPONG',math_('ADD',Y,40+seed),13),6.5),math_('ADD',w1,w2))
    z1=math_('ADD',math_('ADD',1.5,math_('MULTIPLY',X,.055)),math_('MULTIPLY',math_('SUBTRACT',noise(.02,.05,31,2),.5),7))
    d=math_('SQRT',math_('ADD',math_('MULTIPLY',y1,y1),math_('MULTIPLY',z1,z1)),0)
    saw=math_('FRACT',math_('DIVIDE',d,ring),0)
    r1=math_('POWER',saw,1.7); fall=math_('SMOOTH_MIN',math_('MULTIPLY',math_('SUBTRACT',1,saw),9),1,.3)
    rr=math_('MULTIPLY',r1,fall)
    fib=noise(.10,7,5,5,.7); fine=noise(.35,26,9,3,.65)
    tone=noise(.012,.06,21,2)
    v=math_('ADD',math_('MULTIPLY',rr,.50*contrast),math_('ADD',math_('MULTIPLY',math_('SUBTRACT',fib,.5),.62*contrast),math_('MULTIPLY',math_('SUBTRACT',tone,.5),.5)))
    v=math_('ADD',v,.22)
    ramp=n.new('ShaderNodeValToRGB'); e=ramp.color_ramp; e.elements[0].color=hexl(light); e.elements[0].position=.05; e.elements[1].color=hexl(dark); e.elements[1].position=.95; x=e.elements.new(.45); x.color=hexl(mid)
    l.new(v,ramp.inputs[0])
    p=n.new('ShaderNodeMapRange'); p.inputs['From Min'].default_value=.60; p.inputs['From Max'].default_value=.74; l.new(fine,p.inputs['Value'])
    mix=n.new('ShaderNodeMixRGB'); mix.blend_type='MIX'; mix.inputs[2].default_value=hexl(pore); l.new(math_('MULTIPLY',p.outputs[0],poreamt),mix.inputs[0]); l.new(ramp.outputs[0],mix.inputs[1])
    em=n.new('ShaderNodeEmission'); l.new(mix.outputs[0],em.inputs[0]); ou=n.new('ShaderNodeOutputMaterial'); l.new(em.outputs[0],ou.inputs[0])
    c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=80; co=bpy.data.objects.new('c',c); co.location=(0,0,10); sc.collection.objects.link(co); sc.camera=co
    sc.render.engine='CYCLES'; sc.cycles.samples=16; sc.cycles.use_denoising=False; sc.view_settings.view_transform='Standard'; sc.render.resolution_x=2048; sc.render.resolution_y=1024; sc.render.filepath=f'{out}/{name}.png'
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices(); [setattr(d,'use',d.type=='OPTIX') for d in pr.devices]; sc.cycles.device='GPU'
    bpy.ops.render.render(write_still=True)
wood('walnut','#3a2316','#5f3d27','#7d553a','#24140c',.85,9,2,1.0)
wood('pine','#b98a55','#d8b17c','#ecd0a2','#a87643',.35,1.15,17,.8)

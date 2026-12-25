# Facade, roof and ground tiles for Kerbside's 3D map. Everything is modelled, then rendered straight on.
# blender -b -P city_tex.py -- <outdir> [only,these]
import bpy, bmesh, sys, os, math, random
from mathutils import Vector
A = sys.argv[sys.argv.index("--") + 1:]; OUT = A[0]; ONLY = A[1].split(",") if len(A) > 1 else None
os.makedirs(OUT, exist_ok=True)
sc = bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
sc.render.engine = "CYCLES"; c = sc.cycles; c.samples = 48; c.use_denoising = True; c.max_bounces = 4
try:
    P = bpy.context.preferences.addons["cycles"].preferences
    for k in ("OPTIX", "CUDA"):
        try: P.compute_device_type = k; break
        except Exception: pass
    P.get_devices()
    for d in P.devices: d.use = d.type != "CPU"
    c.device = "GPU"; print("devices", [(d.name, d.type, d.use) for d in P.devices])
except Exception as e: print("cpu", e)
sc.view_settings.view_transform = "Standard"; sc.render.image_settings.file_format = "PNG"; sc.render.film_transparent = False
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
BG = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND")
sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN")); sc.collection.objects.link(sun)
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); cam.data.type = "ORTHO"; cam.data.clip_end = 200; sc.camera = cam

def lin(h): return [((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (1, 3, 5)] + [1]
MATS, KIND = {}, {}
def mat(name, hexc, kind=.5, rough=.8, noise=0, scale=3, metal=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(hexc); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    MATS[name] = m; KIND[name] = kind; m["noise"] = noise; m["scale"] = scale; m["hex"] = hexc
    return name
mat("paint", "#ececea", 0, noise=.05); mat("paint2", "#d2d2cf", 0, noise=.05)       # both take the building's own colour
mat("conc", "#b9b6ae", .5, noise=.12); mat("white", "#e6e4df"); mat("dark", "#3a3d40"); mat("slab", "#a6a39b", noise=.1)
mat("frame", "#d9dbdc"); mat("dframe", "#4b4f55"); mat("ac", "#dfe0de"); mat("fan", "#5a5d60"); mat("steel", "#9aa0a4", rough=.4)
mat("glass", "#4d606d", 1, .3); mat("glass2", "#5d707b", 1, .3); mat("curt", "#a9aaa2", 1, .7); mat("curt2", "#8d958f", 1, .7); mat("gdeep", "#2f3c46", 1, .3)
mat("off", "#5d6d76", 1, .2); mat("off2", "#4f616b", 1, .2); mat("spand", "#4b5961", .8, .3)
mat("inner", "#8b8a84"); mat("vd", "#dcd8ce"); mat("door", "#6b4a33"); mat("door2", "#3f5a6a"); mat("door3", "#8a3d34"); mat("gate", "#c9ccca")
for i, h in enumerate(["#b98d88", "#7d93ab", "#d6c9a4", "#e8e6e1", "#5f8a62", "#8f88a0", "#d8bcc0"]): mat(f"cl{i}", h)
for i, h in enumerate(["#b9382f", "#1f5f9c", "#e3a52e", "#2c7a4b", "#e9e7e2", "#d9662b", "#234"+"a5c"]): mat(f"sg{i}", h, .5)
mat("wood", "#7d5a3c"); mat("shut", "#4f7a6d"); mat("tile", "#b7a48c")

class B:
    def __init__(s): s.bm = bmesh.new(); s.mats = []
    def mi(s, m):
        if m not in s.mats: s.mats.append(m)
        return s.mats.index(m)
    def box(s, x0, x1, y0, y1, z0, z1, m):
        i = s.mi(m); v = [s.bm.verts.new((x, y, z)) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]
        for f in ((0, 1, 5, 4), (1, 3, 7, 5), (3, 2, 6, 7), (2, 0, 4, 6), (4, 5, 7, 6), (0, 2, 3, 1)):
            s.bm.faces.new([v[k] for k in f]).material_index = i
    def quad(s, pts, m):
        f = s.bm.faces.new([s.bm.verts.new(p) for p in pts]); f.material_index = s.mi(m); return f
    def cyl(s, x, y, z, r, d, m, n=14):   # disc facing the viewer
        s.quad([(x + r * math.cos(-a), y - d, z + r * math.sin(-a)) for a in [k * 2 * math.pi / n for k in range(n)]], m)
    # wall sheet at y=0 with rectangular holes (x0,x1,z0,z1), 0.12.. deep reveals
    def wall(s, W, H, holes, m="paint", y=0, deep=.22):
        xs = sorted({0, W, *[h[0] for h in holes], *[h[1] for h in holes]}); zs = sorted({0, H, *[h[2] for h in holes], *[h[3] for h in holes]})
        for a, b in zip(xs, xs[1:]):
            for p, q in zip(zs, zs[1:]):
                cx, cz = (a + b) / 2, (p + q) / 2
                if any(h[0] < cx < h[1] and h[2] < cz < h[3] for h in holes): continue
                s.quad([(a, y, p), (b, y, p), (b, y, q), (a, y, q)], m)
        for x0, x1, z0, z1 in holes:
            s.quad([(x0, y, z0), (x0, y + deep, z0), (x0, y + deep, z1), (x0, y, z1)], m); s.quad([(x1, y, z0), (x1, y, z1), (x1, y + deep, z1), (x1, y + deep, z0)], m)
            s.quad([(x0, y, z0), (x1, y, z0), (x1, y + deep, z0), (x0, y + deep, z0)], m); s.quad([(x0, y, z1), (x0, y + deep, z1), (x1, y + deep, z1), (x1, y, z1)], m)
    def window(s, x0, x1, z0, z1, n, y=.18, fr="frame", rng=None, trans=False, gl=("glass", "glass2", "curt", "curt2")):
        s.quad([(x0, y + .04, z0), (x1, y + .04, z0), (x1, y + .04, z1), (x0, y + .04, z1)], "gdeep")
        t = .05
        for k in range(n):
            a = x0 + (x1 - x0) * k / n; b = x0 + (x1 - x0) * (k + 1) / n
            s.quad([(a, y + .02, z0), (b, y + .02, z0), (b, y + .02, z1), (a, y + .02, z1)], rng.choice(gl) if rng else gl[0])
            s.box(a - t / 2, a + t / 2, y - .04, y + .03, z0, z1, fr)
        s.box(x1 - t, x1, y - .04, y + .03, z0, z1, fr); s.box(x0, x1, y - .04, y + .03, z0, z0 + t, fr); s.box(x0, x1, y - .04, y + .03, z1 - t, z1, fr)
        if trans: s.box(x0, x1, y - .04, y + .03, z1 - .5, z1 - .5 + t, fr)

R = random.Random(7)
def hdb_win():                      # 12 m x 4 floors: living room window, bedroom window, kitchen, air-con ledges, laundry
    b = B(); W, F = 12, 2.8; holes = []
    for k in range(4):
        z = k * F
        for o in (0, 6): holes += [(o + .5, o + 2.7, z + .95, z + 2.35), (o + 3.4, o + 4.9, z + .95, z + 2.35)]
    b.wall(W, 4 * F, holes)
    for i, h in enumerate(holes): b.window(*h, 3 if h[1] - h[0] > 2 else 2, rng=R)
    for k in range(4):
        z = k * F
        b.box(0, W, -.10, .02, z - .09, z + .09, "paint2")
        for o in (0, 6):
            b.box(o + .4, o + 2.8, -.34, 0, z + 2.38, z + 2.46, "paint"); b.box(o + 3.3, o + 5, -.34, 0, z + 2.38, z + 2.46, "paint")   # sun hood
            b.box(o + 5.05, o + 5.9, -.62, 0, z + .28, z + .36, "slab")                                                               # air-con ledge
            b.box(o + 5.1, o + 5.85, -.5, -.12, z + .38, z + .98, "ac"); b.cyl(o + 5.42, -.5, z + .68, .23, .01, "fan")
            if R.random() < .6: b.box(o + 5.1, o + 5.85, -.5, -.12, z + 1.05, z + 1.62, "ac"); b.cyl(o + 5.42, -.5, z + 1.33, .22, .01, "fan")
            if R.random() < .3:                                                                                                         # bamboo poles
                for q in range(3):
                    x = o + 3.55 + q * .5; b.box(x, x + .04, -1.5, 0, z + .82, z + .86, "wood")
                    if R.random() < .75: b.quad([(x + .02 - .22, -.9 - q * .1, z + .1 + R.random() * .2), (x + .24, -.9 - q * .1, z + .12), (x + .24, -.9 - q * .1, z + .84), (x - .2, -.9 - q * .1, z + .84)], f"cl{R.randrange(7)}")
    for o in (2.98, 8.98): b.box(o, o + .24, -.16, 0, 0, 4 * F, "paint2")
    return b, W, 4 * F
def hdb_corr():                     # 12 m x 4 floors: common corridor with doors and windows behind a parapet
    b = B(); W, F = 12, 2.8
    b.quad([(0, 1.5, 0), (W, 1.5, 0), (W, 1.5, 4 * F), (0, 1.5, 4 * F)], "paint")
    for k in range(4):
        z = k * F
        b.box(0, W, 0, 1.6, z - .12, z + .12, "paint2"); b.box(0, W, -.06, .06, z - .12, z + 1.05, "paint"); b.box(0, W, -.12, .12, z + 1.05, z + 1.13, "paint2")
        for o in (0, 6):
            d = R.choice(["door", "door2", "door3"]); b.box(o + .7, o + 1.6, 1.42, 1.5, z + .12, z + 2.2, d)
            for q in range(6): b.box(o + .72 + q * .16, o + .75 + q * .16, 1.36, 1.4, z + .12, z + 2.2, "gate")
            b.window(o + 2.1, o + 3.9, z + 1.0, z + 2.2, 3, y=1.42, rng=R); b.window(o + 4.4, o + 5.3, z + 1.2, z + 2.2, 2, y=1.42, rng=R)
            if R.random() < .5: b.box(o + 4.5, o + 4.9, .25, .55, z + 1.13, z + 1.5, "cl4")
            b.box(o + 2.9, o + 3.1, .7, .9, z + 2.6, z + 2.67, "white")
    for o in (0, 6): b.box(o - .14 if o else 0, o + .14, -.1, .35, 0, 4 * F, "paint2")
    b.box(W - .14, W, -.1, .35, 0, 4 * F, "paint2")
    return b, W, 4 * F
def gable():                        # end wall: mostly plain, one line of small windows
    b = B(); W, F = 8, 2.8; holes = [(5.6, 6.5, k * F + 1.1, k * F + 2.2) for k in range(4)]
    b.wall(W, 4 * F, holes)
    for h in holes: b.window(*h, 2, rng=R)
    for k in range(4):
        b.box(0, W, -.05, .02, k * F - .05, k * F + .05, "paint2"); b.box(5.5, 6.6, -.3, 0, k * F + 2.24, k * F + 2.3, "paint")
    b.box(2.4, 2.55, -.09, 0, 0, 4 * F, "paint2")
    return b, W, 4 * F
def condo():                        # 12 m x 4 floors: balconies with glass rails
    b = B(); W, F = 12, 3.0; holes = []
    for k in range(4):
        z = k * F
        for o in (0, 6): holes += [(o + .3, o + 3.3, z + .12, z + 2.6), (o + 4.1, o + 5.5, z + .6, z + 2.6)]
    b.wall(W, 4 * F, holes, deep=1.3)
    for k in range(4):
        z = k * F
        for o in (0, 6):
            b.window(o + .3, o + 3.3, z + .12, z + 2.6, 3, y=1.2, fr="dframe", rng=R); b.window(o + 4.1, o + 5.5, z + .6, z + 2.6, 2, y=.2, fr="dframe", rng=R)
            b.box(o + .1, o + 3.5, -.9, .1, z - .1, z + .1, "white"); b.box(o + .14, o + 3.46, -.86, -.82, z + .1, z + 1.05, "glass2"); b.box(o + .1, o + 3.5, -.9, -.8, z + 1.05, z + 1.12, "steel")
            for q in range(4): b.box(o + 3.62 + q * .1, o + 3.67 + q * .1, -.12, 0, z + .2, z + 2.8, "dframe")
            if R.random() < .5: b.cyl(o + .6, -.3, z + .6, .3, .01, "cl4")
        b.box(0, W, -.08, .02, z - .1, z + .1, "paint2")
    return b, W, 4 * F
def office():                       # curtain wall
    b = B(); W, F = 12, 4.0
    for k in range(4):
        z = k * F
        for q in range(8):
            x = q * 1.5; b.quad([(x, .05, z + .9), (x + 1.5, .05, z + .9), (x + 1.5, .05, z + F), (x, .05, z + F)], R.choice(["off", "off", "off2", "glass"]))
            b.quad([(x, .05, z), (x + 1.5, .05, z), (x + 1.5, .05, z + .9), (x, .05, z + .9)], "spand")
            b.box(x - .03 if q else 0, x + .04, -.12, .06, z, z + F, "steel")
        b.box(0, W, -.06, .06, z + .88, z + .94, "steel"); b.box(0, W, -.1, .06, z - .04, z + .05, "steel")
    b.box(W - .03, W, -.12, .06, 0, 4 * F, "steel")
    return b, W, 4 * F
def ribbon():                       # concrete bands and strip windows with sun shades
    b = B(); W, F = 12, 3.8; holes = [(q * 6 + .35, q * 6 + 5.65, k * F + 1.0, k * F + 2.9) for k in range(4) for q in range(2)]
    b.wall(W, 4 * F, holes, deep=.35)
    for h in holes: b.window(*h, 4, y=.3, fr="dframe", rng=R, gl=("off", "off2", "glass", "curt2"))
    for k in range(4): b.box(0, W, -.5, 0, k * F + 2.95, k * F + 3.07, "paint2"); b.box(0, W, -.03, .02, k * F - .02, k * F + .02, "dark")
    return b, W, 4 * F
def landed():                       # 10 m x 2 floors: house front
    b = B(); W, F = 10, 3.2; holes = []
    for k in range(2):
        z = k * F; holes += [(.8, 3.0, z + .9, z + 2.5), (4.2, 6.6, z + .1, z + 2.5), (7.9, 9.1, z + 1.0, z + 2.5)]
    b.wall(W, 2 * F, holes, deep=.3)
    for i, h in enumerate(holes): b.window(*h, 4 if i % 3 == 1 else 3 if i % 3 == 0 else 2, y=.25, rng=R, fr="dframe" if i % 2 else "frame", trans=i % 3 == 0)
    for k in range(2):
        z = k * F
        b.box(3.9, 6.9, -1.0, 0, z - .12, z + .06, "white"); b.box(3.9, 6.9, -1.0, -.95, z + .95, z + 1.0, "dframe")
        for q in range(16): x = 3.95 + q * .195; b.box(x, x + .03, -.99, -.96, z + .06, z + .95, "dframe")
        b.box(.6, 3.2, -.45, 0, z + 2.56, z + 2.66, "paint2"); b.box(7.7, 9.3, -.45, 0, z + 2.56, z + 2.66, "paint2"); b.box(0, W, -.06, .01, z - .08, z + .06, "paint2")
        b.box(3.35, 3.8, -.4, -.05, z + .5, z + 1.1, "ac"); b.cyl(3.55, -.4, z + .8, .2, .01, "fan")
    return b, W, 2 * F
def shophouse():                    # 6 m front x 2 floors: three louvred windows, pilasters, plaster trim
    b = B(); W, F = 6, 3.6; holes = [(.75 + q * 1.62, 1.85 + q * 1.62, k * F + .5, k * F + 2.8) for k in range(2) for q in range(3)]
    b.wall(W, 2 * F, holes, deep=.2)
    for x0, x1, z0, z1 in holes:
        b.quad([(x0, .2, z0), (x1, .2, z0), (x1, .2, z1), (x0, .2, z1)], "gdeep"); zz = z1 - .55
        b.box(x0, x1, .05, .15, zz, zz + .07, "white"); b.window(x0, x1, zz + .07, z1, 2, y=.1, rng=R)
        for a, d in ((x0, (x0 + x1) / 2 - .02), ((x0 + x1) / 2 + .02, x1)):
            b.box(a, a + .07, .04, .14, z0, zz, "shut"); b.box(d - .07, d, .04, .14, z0, zz, "shut")
            n = 14
            for q in range(n): z = z0 + (zz - z0) * q / n; b.quad([(a + .07, .06, z), (d - .07, .06, z), (d - .07, .13, z + .1), (a + .07, .13, z + .1)], "shut")
        b.box(x0 - .1, x1 + .1, -.09, 0, z1 + .02, z1 + .12, "white"); b.box(x0 - .1, x1 + .1, -.12, 0, z0 - .12, z0, "white")
    for k in range(2):
        z = k * F; b.box(0, W, -.22, 0, z - .16, z + .12, "white"); b.box(0, W, -.12, 0, z + 3.12, z + 3.2, "white")
        for q in range(9): b.box(.45 + q * .6, .75 + q * .6, -.05, 0, z + .2, z + .36, "paint2")
    b.box(0, .3, -.15, 0, 0, 2 * F, "white"); b.box(W - .3, W, -.15, 0, 0, 2 * F, "white")
    return b, W, 2 * F
def factory():                      # 12 m x 2 floors: ribbed cladding, high windows, louvres
    b = B(); W, F = 12, 4.5; n = 48
    for q in range(n):
        x = q * W / n; b.box(x, x + W / n * .55, -.07, .02, 0, 2 * F, "paint"); b.quad([(x + W / n * .55, 0, 0), (x + W / n, 0, 0), (x + W / n, 0, 2 * F), (x + W / n * .55, 0, 2 * F)], "paint2")
    for k in range(2):
        z = k * F
        for q in range(2):
            x = q * 6; b.box(x + .5, x + 3.9, -.12, -.09, z + 2.3, z + 3.7, "dark")
            for p in range(4): b.box(x + .55 + p * .84, x + 1.33 + p * .84, -.15, -.11, z + 2.36, z + 3.64, R.choice(["glass", "glass2", "off2"]))
            for p in range(10): b.box(x + 4.4, x + 5.6, -.2 + .0, -.08, z + 2.3 + p * .14, z + 2.36 + p * .14, "steel")
        b.box(0, W, -.14, 0, z - .12, z + .14, "conc")
    return b, W, 2 * F
def school():                       # 12 m x 3 floors: open gallery, tall windows, fins
    b = B(); W, F = 12, 3.6; b.quad([(0, 1.9, 0), (W, 1.9, 0), (W, 1.9, 3 * F), (0, 1.9, 3 * F)], "paint")
    for k in range(3):
        z = k * F; b.box(0, W, -.05, 2, z - .18, z + .18, "paint2"); b.box(0, W, -.02, .02, z + 1.18, z + 1.24, "steel")
        for q in range(40): b.box(q * .3 + .1, q * .3 + .14, -.02, .02, z + .18, z + 1.2, "steel")
        for q in range(4): b.window(q * 3 + .5, q * 3 + 2.5, z + 1.0, z + 2.9, 4, y=1.84, rng=R); 
        b.box(2.6, 3.4, 1.8, 1.9, z + .18, z + 2.4, "door2"); b.box(8.6, 9.4, 1.8, 1.9, z + .18, z + 2.4, "door2")
    for q in range(5): x = q * 3; b.box(max(0, x - .16), min(W, x + .16), -.35, .3, 0, 3 * F, "paint")
    return b, W, 3 * F
def hdb_new():                      # flats since about 2005: tall windows, coloured fins, air-con ledges behind louvres
    b = B(); W, F = 12, 2.8; holes = []
    for k in range(4):
        z = k * F
        for o in (0, 6): holes += [(o + .35, o + 2.55, z + .35, z + 2.45), (o + 3.0, o + 4.1, z + .35, z + 2.45), (o + 4.55, o + 5.75, z + .12, z + 2.5)]
    b.wall(W, 4 * F, holes, deep=.4)
    for i, h in enumerate(holes):
        if i % 3 == 2:                # ledge for the condensers behind a grille
            b.quad([(h[0], .38, h[2]), (h[1], .38, h[2]), (h[1], .38, h[3]), (h[0], .38, h[3])], "inner"); b.box(h[0] + .15, h[1] - .25, .12, .36, h[2] + .1, h[2] + .75, "ac"); b.cyl(h[0] + .5, .11, h[2] + .42, .23, .01, "fan")
            for q in range(9): b.box(h[0], h[1], -.02, .02, h[2] + .15 + q * .27, h[2] + .20 + q * .27, "steel")
        else: b.window(*h, 3 if h[1] - h[0] > 2 else 2, y=.3, fr="dframe", rng=R, trans=True); b.box(h[0], h[1], .02, .06, h[2] + .55, h[2] + .59, "steel")
    for k in range(4): b.box(0, W, -.05, .02, k * F - .08, k * F + .08, "paint2"); b.box(.2, 4.3, -.42, 0, k * F + 2.5, k * F + 2.6, "white"); b.box(6.2, 10.3, -.42, 0, k * F + 2.5, k * F + 2.6, "white")
    for x in (0, 2.72, 6, 8.72): b.box(x, x + .14, -.38, 0, 0, 4 * F, "white" if x % 6 else "paint2")
    return b, W, 4 * F
def condo_new():                    # newer private flats: deep balconies the full width, dark frames, timber screens
    b = B(); W, F = 12, 3.15; b.quad([(0, 1.9, 0), (W, 1.9, 0), (W, 1.9, 4 * F), (0, 1.9, 4 * F)], "gdeep")
    for k in range(4):
        z = k * F
        for o, n in ((0, 5), (7.2, 3)): b.window(o + .1, o + (6.4 if n == 5 else 4.6), z + .15, z + 2.8, n, y=1.75, fr="dframe", rng=R, gl=("glass", "glass2", "curt", "curt2", "gdeep"))
        b.box(0, W, -.35, 1.9, z - .16, z + .12, "white"); b.box(0, 6.6, -.32, -.29, z + .12, z + 1.12, "glass2"); b.box(0, 6.6, -.36, -.27, z + 1.12, z + 1.18, "dframe"); b.box(7.1, W, -.32, -.29, z + .12, z + 1.12, "glass2"); b.box(7.1, W, -.36, -.27, z + 1.12, z + 1.18, "dframe")
        s_ = R.choice((0, 2.6, 4.4))
        for q in range(9): b.box(s_ + q * .2, s_ + .11 + q * .2, -.2, -.12, z + .14, z + 2.95, "wood")
        if R.random() < .6: b.cyl(R.uniform(1, 5), -.1, z + .75, .36, .01, "cl4")
        if R.random() < .5: b.box(8.3, 9.3, .4, .9, z + .15, z + .6, "wood")
    b.box(6.6, 7.1, -.45, 1.9, 0, 4 * F, "paint"); b.box(11.8, W, -.4, 1.9, 0, 4 * F, "paint")
    return b, W, 4 * F
def office_bands():                 # tower with deep sun shades and glass bands
    b = B(); W, F = 12, 4.1
    for k in range(4):
        z = k * F
        for q in range(4): x = q * 3; b.quad([(x, .2, z + .75), (x + 3, .2, z + .75), (x + 3, .2, z + F - .35), (x, .2, z + F - .35)], R.choice(["off", "off", "off2", "glass"])); b.box(max(0, x - .03), x + .03, .08, .2, z + .75, z + F - .35, "steel")
        b.box(0, W, 0, .3, z - .35, z + .75, "paint"); b.box(0, W, -.75, 0, z + .70, z + .80, "white"); b.box(0, W, -.45, 0, z - .38, z - .30, "white")
    return b, W, 4 * F
def office_grid():                  # stone grid with one window per bay
    b = B(); W, F = 12, 4.0; holes = [(q * 1.5 + .28, q * 1.5 + 1.22, k * F + .55, k * F + 3.35) for k in range(4) for q in range(8)]
    b.wall(W, 4 * F, holes, deep=.5)
    for h in holes: b.quad([(h[0], .48, h[2]), (h[1], .48, h[2]), (h[1], .48, h[3]), (h[0], .48, h[3])], R.choice(["off", "off2", "glass", "gdeep", "curt2"])); b.box(h[0], h[1], .36, .46, h[2] + .9, h[2] + .96, "dframe")
    for k in range(4): b.box(0, W, -.05, .02, k * F - .03, k * F + .03, "dark")
    return b, W, 4 * F
def carpark():                      # open parking decks: low parapets, dark inside, cars behind
    b = B(); W, F = 12, 2.9; b.quad([(0, 9, 0), (W, 9, 0), (W, 9, 4 * F), (0, 9, 4 * F)], "inner")
    for k in range(4):
        z = k * F; b.box(0, W, 0, 9, z - .25, z + .05, "conc"); b.box(0, W, -.08, .06, z - .3, z + .95, "paint"); b.box(0, W, -.12, .1, z + .95, z + 1.02, "paint2")
        for x in (0, 6, 12): b.box(max(0, x - .28), min(W, x + .28), .1, .7, z, z + F, "conc")
        for q in range(4):
            if R.random() < .72: x = .6 + q * 2.9; cl = R.choice(["ac", "dark", "sg0", "sg1", "steel", "ac", "white"]); b.box(x, x + 1.8, .9, 5, z + .3, z + 1.0, cl); b.box(x + .15, x + 1.65, 1.6, 4, z + 1.0, z + 1.5, "gdeep")
        b.box(2.4, 3.6, 3, 3.1, z + 2.45, z + 2.5, "white"); b.box(8.4, 9.6, 3, 3.1, z + 2.45, z + 2.5, "white")
    return b, W, 4 * F
def mall():                         # shopping centre: big panels, glass boxes, a screen
    b = B(); W, F = 12, 4.8; b.quad([(0, .3, 0), (W, .3, 0), (W, .3, 2 * F), (0, .3, 2 * F)], "gdeep")
    for k in range(2):
        z = k * F
        for q in range(8 if k == 0 else 5): x = q * 1.5; b.box(x + .02, x + 1.48, .02, .28, z + .1, z + F - .25, "paint" if (q + k) % 3 else "paint2")
        b.box(0, W, -.18, .3, z + F - .25, z + F, "white")
    for q in range(3): b.quad([(7.5 + q * 1.5, .05, F + .1), (9 + q * 1.5, .05, F + .1), (9 + q * 1.5, .05, 2 * F - .25), (7.5 + q * 1.5, .05, 2 * F - .25)], R.choice(["off", "off2", "glass"])); b.box(7.47 + q * 1.5, 7.53 + q * 1.5, -.05, .06, F + .1, 2 * F - .25, "steel")
    b.box(0, W, -.10, .05, F * .30, F * .34, "paint2")
    return b, W, 2 * F
def roofdeck(b, S):                 # flat roof as it really is: slabs, stains, pipes, a gutter
    n = 4; s = S / n; b.quad([(0, .05, 0), (S, .05, 0), (S, .05, S), (0, .05, S)], "conc")
    for i in range(n):
        for j in range(n): b.box(i * s + .012, (i + 1) * s - .012, -.008 * R.random(), .05, j * s + .012, (j + 1) * s - .012, R.choice(["r0", "r1", "r0", "r2"]))
    for _ in range(7): x = R.uniform(.4, S - .4); z = R.uniform(.4, S - .4); b.box(x - .16, x + .16, -.3, .02, z - .16, z + .16, "conc")
# ground floors: 12 m x one floor
def voiddeck():
    b = B(); W, H = 12, 3.6; b.quad([(0, 9, 0), (W, 9, 0), (W, 9, H), (0, 9, H)], "vd"); b.box(0, W, 0, 9, -.1, .02, "slab"); b.box(0, W, 0, 9, H - .5, H + .1, "white")
    for x in (0, 4, 8, 12): b.box(max(0, x - .35), min(W, x + .35), 0, .7, 0, H, "paint"); b.box(max(0, x - .35), min(W, x + .35), 4, 4.7, 0, H, "paint")
    b.box(5, 7.2, 5.2, 5.6, .5, 1.9, "steel"); b.box(1.45, 2.55, 2.2, 2.6, .68, .76, "conc"); b.box(1.85, 2.15, 2.4, 2.6, 0, .7, "conc"); b.box(1.1, 1.4, 2.3, 2.6, 0, .45, "conc"); b.box(2.6, 2.9, 2.3, 2.6, 0, .45, "conc")
    b.box(9, 11, 3, 3.3, .35, .45, "wood"); b.box(9, 11, 3.2, 3.3, .45, .9, "wood")
    return b, W, H
def shops():
    b = B(); W, H = 12, 3.9
    for q in range(3):
        x = q * 4; b.box(x + .18, x + 3.82, .3, .6, 0, H - 1.0, "gdeep"); s = f"sg{R.randrange(7)}"
        b.window(x + .25, x + 2.4, .3, 2.75, 2, y=.2, fr="dframe", rng=R, gl=("glass2", "curt")); b.window(x + 2.5, x + 3.75, .05, 2.75, 1, y=.2, fr="dframe", rng=R, gl=("glass",)); b.box(x + .2, x + 2.45, .1, .25, 0, .3, "conc")
        b.box(x + .15, x + 3.85, -.2, .3, 2.85, 3.55, s); b.box(x + .8, x + 3.1, -.22, -.2, 3.05, 3.33, "sg4" if s != "sg4" else "sg0")
        a = f"sg{(R.randrange(6) + 1) % 7}"
        for p in range(10): b.quad([(x + .15 + p * .37, -1.4, 2.45), (x + .52 + p * .37, -1.4, 2.45), (x + .52 + p * .37, -.05, 2.85), (x + .15 + p * .37, -.05, 2.85)], a if p % 2 else "sg4")
        b.box(max(0, x - .16), x + .16, -.05, .5, 0, H, "paint")
    b.box(W - .16, W, -.05, .5, 0, H, "paint"); b.box(0, W, -.1, .5, 3.55, H + .1, "paint2")
    return b, W, H
def lobby():
    b = B(); W, H = 12, 4.8; b.quad([(0, .8, 0), (W, .8, 0), (W, .8, H), (0, .8, H)], "gdeep")
    for q in range(6): x = q * 2; b.window(x, x + 2, .15, 4.1, 1, y=.6, fr="steel", rng=R, gl=("off", "off2", "glass2")); 
    for x in (0, 6, 12): b.box(max(0, x - .35), min(W, x + .35), -.1, .7, 0, H, "conc")
    b.box(0, W, -.7, .8, 4.1, H + .1, "white"); b.box(0, W, 0, .8, 0, .15, "conc"); b.box(2.4, 3.6, .5, .58, .15, 2.5, "dframe")
    return b, W, H
def base():                         # plain ground floor: doors, shutters, small windows
    b = B(); W, H = 12, 3.4; holes = [(.6, 3.6, .02, 2.6), (4.8, 5.8, .02, 2.2), (6.8, 8.2, 1, 2.3), (9.2, 11.2, 1, 2.3)]; b.wall(W, H, holes, deep=.35)
    for q in range(16): b.box(.6, 3.6, .22 + (q % 2) * .03, .32, .02 + q * .162, .17 + q * .162, "gate")
    b.box(4.8, 5.8, .2, .3, .02, 2.2, "door"); b.window(*holes[2], 2, rng=R); b.window(*holes[3], 3, rng=R); b.box(4.5, 6.1, -.8, 0, 2.35, 2.45, "white"); b.box(0, W, -.04, .02, 0, .25, "conc"); b.box(0, W, -.06, .02, H - .1, H + .1, "paint2")
    return b, W, H
# flat tiles, seen from above: x right, y = up in the picture
def flat(fn, S):
    b = B(); fn(b, S); return b, S, S
def grass(b, S):
    b.quad([(0, .06, 0), (S, .06, 0), (S, .06, S), (0, .06, S)], "g0")
    for _ in range(26000):
        x, z = R.random() * S, R.random() * S; a = R.random() * 6.28; l = .10 + R.random() * .16; h = .04 + R.random() * .10; t = .013 + .012 * R.random(); dx, dz = math.cos(a), math.sin(a)
        b.quad([(x - dz * t, .05, z + dx * t), (x + dz * t, .05, z - dx * t), (x + dx * l, .05 - h, z + dz * l)], R.choice(["g1", "g1", "g2", "g3", "g1", "g2"]))
def asphalt(b, S):
    b.quad([(0, 0, 0), (S, 0, 0), (S, 0, S), (0, 0, S)], "a0")
    for _ in range(16000):
        x, z = R.random() * S, R.random() * S; r = .012 + .02 * R.random(); a = R.random() * 6; b.quad([(x + r * math.cos(a + k * 1.57), -.012, z + r * math.sin(a + k * 1.57)) for k in range(4)], R.choice(["a1", "a2", "a3"]))
def paving(b, S):
    n = 8; s = S / n; b.quad([(0, .03, 0), (S, .03, 0), (S, .03, S), (0, .03, S)], "p9")
    for i in range(n):
        for j in range(n * 2):
            o = (j % 2) * s / 2; x0 = i * s + o; b.box(x0 + .012, x0 + s - .012, -.01 - R.random() * .008, .03, j * s / 2 + .012, (j + 1) * s / 2 - .012, R.choice(["p0", "p1", "p2", "p0"]))
            if x0 + s > S: b.box(x0 - S + .012, x0 + s - S - .012, -.012, .03, j * s / 2 + .012, (j + 1) * s / 2 - .012, "p0")
def roofc(b, S):
    n = 5; s = S / n; b.quad([(0, .05, 0), (S, .05, 0), (S, .05, S), (0, .05, S)], "dark")
    for i in range(n):
        for j in range(n): b.box(i * s + .03, (i + 1) * s - .03, -.01 * R.random(), .05, j * s + .03, (j + 1) * s - .03, R.choice(["r0", "r1", "r0"]))
    for _ in range(3): x = R.randrange(n) * s + s / 2; z = R.randrange(n) * s + s / 2; b.cyl(x, 0, z, .18, .03, "steel")
def clay(b, S):
    n = 16; m = 12; s = S / n; t = S / m
    b.quad([(0, .2, 0), (S, .2, 0), (S, .2, S), (0, .2, S)], "dark")
    for j in range(m):
        for i in range(n):
            q = R.choice(["c0", "c1", "c2", "c0"]); x = (i + .5) * s; k = 6
            for a in range(k):
                p0, p1 = math.pi * a / k, math.pi * (a + 1) / k; X0, X1 = x - math.cos(p0) * s * .5, x - math.cos(p1) * s * .5; Y0, Y1 = -math.sin(p0) * s * .38, -math.sin(p1) * s * .38
                b.quad([(X0, Y0 - .05, j * t), (X1, Y1 - .05, j * t), (X1, Y1 + .04, (j + 1) * t + .02), (X0, Y0 + .04, (j + 1) * t + .02)], q)
                b.quad([(X0, Y0 - .05, j * t), (X0, .1, j * t), (X1, .1, j * t), (X1, Y1 - .05, j * t)], "dark")
def metal(b, S):
    n = 20; s = S / n; b.quad([(0, .02, 0), (S, .02, 0), (S, .02, S), (0, .02, S)], "m0")
    for i in range(n): b.box(i * s + s * .4, i * s + s * .6, -.05, .02, 0, S, "m1")
    for j in range(2): b.box(0, S, .0, .03, j * S / 2, j * S / 2 + .05, "dark")
def sand(b, S): b.quad([(0, 0, 0), (S, 0, 0), (S, 0, S), (0, 0, S)], "s0")
def scrub(b, S):                    # forest floor seen from above: leaf clumps
    b.quad([(0, .6, 0), (S, .6, 0), (S, .6, S), (0, .6, S)], "g0")
    for _ in range(1500):
        x, z = R.random() * S, R.random() * S; y = .5 - R.random() * .9; r = .3 + R.random() * .5; q = R.choice(["g1", "g2", "f1", "f1", "f2"])
        for _ in range(12):
            a, d = R.random() * 6.28, r * math.sqrt(R.random()); X, Z = x + d * math.cos(a), z + d * math.sin(a); l = .10 + .10 * R.random(); a2 = R.random() * 6.28; h = (1 - d / r) * .35
            b.quad([(X + l * math.cos(a2 + k * 1.57) * (1 if k % 2 else .55), y - h + .08 * math.sin(k * 2 + a), Z + l * math.sin(a2 + k * 1.57) * (1 if k % 2 else .55)) for k in range(4)], q)
for n, h, no in (("g0", "#4f6b35", .2), ("g1", "#79a04c", .2), ("g2", "#8fb25a", .2), ("g3", "#a9b76a", .2), ("f1", "#54793f", .15), ("f2", "#9dbb62", .15), ("a0", "#85878a", .10), ("a1", "#9b9da0", 0), ("a2", "#707276", 0), ("a3", "#b2b1ad", 0),
                 ("p0", "#d3cbbd", .06), ("p1", "#c8bfb0", .06), ("p2", "#dbd5ca", .06), ("p9", "#9b9488", 0), ("r0", "#c9c5bb", .20), ("r1", "#bfbbb1", .22), ("r2", "#aeaaa0", .24), ("c0", "#b5623f", .12), ("c1", "#a65535", .12), ("c2", "#c4754f", .12), ("m0", "#d3d7d9", .05), ("m1", "#e1e4e5", .04), ("s0", "#d8d2c5", .14)):
    mat(n, h, 0 if n[0] in "rmsagfp" else .5, noise=no, scale=1.6 if n == "a0" else 1)
TILES = [("hdbwin", hdb_win), ("hdbcorr", hdb_corr), ("gable", gable), ("condo", condo), ("office", office), ("ribbon", ribbon), ("landed", landed), ("shophouse", shophouse), ("factory", factory), ("school", school),
         ("voiddeck", voiddeck), ("shops", shops), ("lobby", lobby), ("base", base), ("roof", lambda: flat(roofc, 12)), ("clay", lambda: flat(clay, 4)), ("metal", lambda: flat(metal, 8)),
         ("grass", lambda: flat(grass, 6)), ("asphalt", lambda: flat(asphalt, 6)), ("paving", lambda: flat(paving, 4.8)), ("plain", lambda: flat(sand, 8)), ("scrub", lambda: flat(scrub, 12)),
         ("hdbnew", hdb_new), ("condonew", condo_new), ("bands", office_bands), ("grid", office_grid), ("carpark", carpark), ("mall", mall), ("roofdeck", lambda: flat(roofdeck, 12))]
def dirt(m, S0, S1):                # soft stains that repeat with the tile (4D noise on a torus)
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    for n in [n for n in nt.nodes if n.name.startswith("dirt")]: nt.nodes.remove(n)
    if not m["noise"]: b.inputs["Base Color"].default_value = lin(m["hex"]); return
    N = lambda t: (lambda n: (setattr(n, "name", "dirt"), n)[1])(nt.nodes.new(t)); L = nt.links.new
    g = N("ShaderNodeNewGeometry"); s = N("ShaderNodeSeparateXYZ"); L(g.outputs["Position"], s.inputs[0]); out = []
    for ax, S in ((0, S0), (2, S1)):
        k = N("ShaderNodeMath"); k.operation = "MULTIPLY"; k.inputs[1].default_value = 2 * math.pi / S; L(s.outputs[ax], k.inputs[0])
        for op in ("COSINE", "SINE"):
            q = N("ShaderNodeMath"); q.operation = op; L(k.outputs[0], q.inputs[0]); r = N("ShaderNodeMath"); r.operation = "MULTIPLY"; r.inputs[1].default_value = S / 6.28 * .35 * m["scale"]; L(q.outputs[0], r.inputs[0]); out.append(r.outputs[0])
    v = N("ShaderNodeCombineXYZ"); [L(out[i], v.inputs[i]) for i in range(3)]
    t = N("ShaderNodeTexNoise"); t.noise_dimensions = "4D"; t.inputs["Detail"].default_value = 7; t.inputs["Roughness"].default_value = .62; L(v.outputs[0], t.inputs["Vector"]); L(out[3], t.inputs["W"])
    mr = N("ShaderNodeMapRange"); mr.inputs["From Min"].default_value = .3; mr.inputs["From Max"].default_value = .7; mr.inputs["To Min"].default_value = 1 - m["noise"] * 1.6; mr.inputs["To Max"].default_value = 1 + m["noise"]; L(t.outputs[0], mr.inputs[0])
    mx = N("ShaderNodeVectorMath"); mx.operation = "SCALE"; mx.inputs[0].default_value = lin(m["hex"])[:3]; L(mr.outputs[0], mx.inputs["Scale"]); L(mx.outputs[0], b.inputs["Base Color"])
MASK = {}
def maskmat(k):
    if k not in MASK:
        m = bpy.data.materials.new(f"mask{k}"); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); e = nt.nodes.new("ShaderNodeEmission"); o = nt.nodes.new("ShaderNodeOutputMaterial"); e.inputs[0].default_value = (k, k, k, 1); nt.links.new(e.outputs[0], o.inputs[0]); MASK[k] = m
    return MASK[k]
for idx, (name, fn) in enumerate(TILES):
    R.seed(100 + idx)
    if ONLY and name not in ONLY: continue
    b, W, H = fn(); me = bpy.data.meshes.new(name); b.bm.normal_update(); b.bm.to_mesh(me); b.bm.free(); fl = 14 <= idx < 22 or name == 'roofdeck'
    for m in b.mats: dirt(MATS[m], W, H); me.materials.append(MATS[m])
    obs = []
    for i in (-1, 0, 1):
        for k in ((0,) if 10 <= idx < 14 else (-1, 0, 1)): o = bpy.data.objects.new(name, me); o.location = (i * W, 0, k * H); sc.collection.objects.link(o); obs.append(o)
    vb = MATS["vd"].node_tree.nodes["Principled BSDF"]; vb.inputs["Emission Color"].default_value = (.62, .60, .55, 1); vb.inputs["Emission Strength"].default_value = .34
    BG.inputs[0].default_value = (.80, .89, 1, 1); BG.inputs[1].default_value = .62 if fl else .78
    sun.data.energy = 1.35 if fl else 1.5; sun.data.angle = math.radians(12 if fl else 20); sun.data.color = (1, .95, .87)
    sun.rotation_euler = Vector((.45, .85, -.75) if not fl else (.5, .8, -.55)).to_track_quat("-Z", "Y").to_euler()
    cam.location = (W / 2, -60, H / 2); cam.rotation_euler = (math.pi / 2, 0, 0); cam.data.ortho_scale = max(W, H)
    px = 1024; sc.render.resolution_x = round(px * W / max(W, H)); sc.render.resolution_y = round(px * H / max(W, H)); sc.render.resolution_percentage = 100
    sc.view_settings.view_transform = "Standard"; c.samples = 48; c.use_denoising = True; sc.render.filepath = f"{OUT}/{name}.png"; bpy.ops.render.render(write_still=True)
    for i, m in enumerate(b.mats): me.materials[i] = maskmat(KIND[m])
    sc.view_settings.view_transform = "Raw"; c.samples = 8; c.use_denoising = False; sc.render.filepath = f"{OUT}/{name}_m.png"; bpy.ops.render.render(write_still=True)
    for o in obs: bpy.data.objects.remove(o)
    print("TILE", name, W, H, flush=True)
if not ONLY or "water" in ONLY:     # wave normals from Blender's ocean, repeats by itself
    bpy.ops.mesh.primitive_plane_add(size=1); o = bpy.context.object; m = o.modifiers.new("o", "OCEAN"); m.geometry_mode = "GENERATE"; m.resolution = 16; m.spatial_size = 24; m.wave_scale = .55; m.choppiness = .6; m.wind_velocity = 6; m.wave_alignment = .2; m.repeat_x = m.repeat_y = 2
    mt = bpy.data.materials.new("nrm"); mt.use_nodes = True; nt = mt.node_tree; nt.nodes.clear(); g = nt.nodes.new("ShaderNodeNewGeometry"); v = nt.nodes.new("ShaderNodeVectorMath"); v.operation = "MULTIPLY_ADD"; v.inputs[1].default_value = v.inputs[2].default_value = (.5,) * 3; e = nt.nodes.new("ShaderNodeEmission"); u = nt.nodes.new("ShaderNodeOutputMaterial"); nt.links.new(g.outputs["Normal"], v.inputs[0]); nt.links.new(v.outputs[0], e.inputs[0]); nt.links.new(e.outputs[0], u.inputs[0])
    m.use_normals = False; dg = bpy.context.evaluated_depsgraph_get(); ev = o.evaluated_get(dg); xs = [p.co for p in ev.data.vertices]; x0, x1 = min(p.x for p in xs), max(p.x for p in xs); y0, y1 = min(p.y for p in xs), max(p.y for p in xs); print("ocean", x0, x1, y0, y1)
    nm = bpy.data.meshes.new_from_object(ev); nm.materials.clear(); nm.materials.append(mt); [setattr(p, "use_smooth", True) for p in nm.polygons]; n = bpy.data.objects.new("sea", nm); sc.collection.objects.link(n); bpy.data.objects.remove(o)
    s = 24; cam.rotation_euler = (0, 0, 0); cam.location = ((x0 + x1) / 2, (y0 + y1) / 2, 60); cam.data.ortho_scale = s; sc.render.resolution_x = sc.render.resolution_y = 512; sc.view_settings.view_transform = "Raw"; c.samples = 16; c.use_denoising = False; sc.render.filepath = f"{OUT}/water.png"; bpy.ops.render.render(write_still=True); print("TILE water")

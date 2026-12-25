# Eight Singapore trees modelled leaf by leaf and photographed from five heights: colour + shape pictures for the 3D map.
# blender -b -P trees.py -- <outdir> [species,..] [px]
import bpy, sys, os, math, random
import numpy as np
from mathutils import Vector, Matrix
A = sys.argv[sys.argv.index("--") + 1:]; OUT = A[0]; ONLY = A[1].split(",") if len(A) > 1 and A[1] != "all" else None; PX = int(A[2]) if len(A) > 2 else 512; os.makedirs(OUT, exist_ok=True)
sc = bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
sc.render.engine = "CYCLES"; c = sc.cycles; c.max_bounces = 2; c.transparent_max_bounces = 8
P = bpy.context.preferences.addons["cycles"].preferences
for k in ("OPTIX", "CUDA"):
    try: P.compute_device_type = k; break
    except Exception: pass
P.get_devices(); [setattr(d, "use", d.type != "CPU") for d in P.devices]; c.device = "GPU"
sc.render.film_transparent = True; sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"; sc.view_settings.view_transform = "Raw"; sc.render.resolution_x = sc.render.resolution_y = PX
w = bpy.data.worlds.new("w"); sc.world = w
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); cam.data.type = "ORTHO"; cam.data.clip_end = 500; sc.camera = cam
R = random.Random()
# name: height, crown radius, crown base, clumps, clump radius, flatness, leaf length, leaf colours, bark, shape
SP = {
 "rain":    dict(h=16, r=11.5, b=6.5, n=58, cr=2.7, flat=.50, leaf=.34, col=["#4f6d2c", "#5d7c34", "#6b8a3c", "#45622a"], bark="#6a5c4c", form="umbrella", twigs=84),
 "angsana": dict(h=17, r=8.2, b=4.6, n=54, cr=2.5, flat=.75, leaf=.36, col=["#4a7030", "#5a8238", "#6e9742", "#3e6029"], bark="#77695a", form="dome", twigs=52),
 "mahogany":dict(h=19, r=6.6, b=5.6, n=50, cr=2.2, flat=.85, leaf=.32, col=["#3b5b28", "#476a2e", "#557a35", "#334f25"], bark="#5e5146", form="oval", twigs=56),
 "tembusu": dict(h=20, r=6.4, b=5.0, n=34, cr=2.0, flat=.60, leaf=.28, col=["#4d6e33", "#5f8140", "#73934b", "#3f5c2b"], bark="#4d443b", form="tiers", twigs=84),
 "slim":    dict(h=16, r=3.7, b=2.6, n=40, cr=1.45, flat=.95, leaf=.26, col=["#456a34", "#54793b", "#658a45", "#395829"], bark="#6d6255", form="cone", twigs=52),
 "flower":  dict(h=8, r=4.0, b=2.0, n=34, cr=1.35, flat=.8, leaf=.22, col=["#5b7f38", "#6c9142", "#4a6c2f", "#86a552"], bark="#8a7d6e", form="dome", twigs=54, bloom="#d86f9a"),
 "palm":    dict(h=14, r=3.9, b=10.5, n=0, cr=0, flat=1, leaf=.9, col=["#58793a", "#6a8b45", "#4a682f", "#839c54"], bark="#8d857a", form="palm", twigs=0),
 "shrub":   dict(h=4.2, r=2.6, b=.5, n=24, cr=1.1, flat=.8, leaf=.2, col=["#4c7031", "#5f863b", "#739a47", "#3d5b28"], bark="#6a5c4c", form="dome", twigs=56),
}
def lin(h): return [((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (1, 3, 5)]
class M:
    def __init__(s): s.v = []; s.f = []; s.col = []; s.nrm = []; s.leaf = []
    def face(s, pts, col, nrm=None, leaf=1):
        b = len(s.v); s.v += pts; s.f.append(tuple(range(b, b + len(pts)))); s.col.append(col); s.nrm.append(nrm or [None] * len(pts)); s.leaf.append(leaf)
    def limb(s, p, r, col, k=7):       # tube along points
        rings = []
        for i, (q, rad) in enumerate(zip(p, r)):
            d = (p[min(i + 1, len(p) - 1)] - p[max(i - 1, 0)]).normalized(); u = d.cross(Vector((.31, .72, .2))).normalized(); w = d.cross(u); rings.append([(q + (u * math.cos(a) + w * math.sin(a)) * rad, (u * math.cos(a) + w * math.sin(a))) for a in [j * 2 * math.pi / k for j in range(k)]])
        for a, b in zip(rings, rings[1:]):
            for j in range(k): e = (j + 1) % k; s.face([a[j][0], a[e][0], b[e][0], b[j][0]], col, [a[j][1], a[e][1], b[e][1], b[j][1]], 0)
def bez(a, b, c_, d, n): return [a * (1 - t) ** 3 + b * 3 * t * (1 - t) ** 2 + c_ * 3 * t * t * (1 - t) + d * t ** 3 for t in [i / n for i in range(n + 1)]]
def rnd(): 
    while True:
        v = Vector((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-1, 1)))
        if .01 < v.length < 1: return v.normalized()
def grow(q):
    m = M(); bark = lin(q["bark"]); cols = [lin(x) for x in q["col"]]; H, r, b = q["h"], q["r"], q["b"]
    if q["form"] == "palm":
        top = Vector((.35, .2, b)); m.limb(bez(Vector((0, 0, 0)), Vector((.1, 0, b * .35)), Vector((.4, .2, b * .7)), top, 10), [.30, .24, .21, .20, .19, .18, .18, .17, .17, .19, .16], bark, 10); m.limb([top, top + Vector((0, 0, 1.2))], [.2, .12], lin("#6f8a4a"), 8); top += Vector((0, 0, 1.0))
        for i in range(30):
            a = i * 2.39996 + R.uniform(-.2, .2); t = i / 30; lift = 1.15 - 1.75 * t; L = 4.3 - .7 * abs(t - .4); d = Vector((math.cos(a), math.sin(a), 0)); p1 = top + d * L * .35 + Vector((0, 0, lift * 1.7)); p2 = top + d * L * .8 + Vector((0, 0, lift * 1.8 - .5)); p3 = top + d * L + Vector((0, 0, lift * 1.3 - 1.9)); pts = bez(top, p1, p2, p3, 22); m.limb(pts, [.045 - .0015 * j for j in range(23)], cols[1], 4)
            for j in range(3, 22):
                tan = (pts[j + 1] - pts[j - 1]).normalized() if j < 22 else tan; sd = tan.cross(Vector((0, 0, 1))).normalized(); l = .95 * math.sin(math.pi * min(1, (j + 1) / 23)) ** .5
                for s_ in (-1, 1):
                    for o_ in (0, .5): q0 = pts[j].lerp(pts[min(j + 1, 22)], o_); e = q0 + sd * s_ * l + tan * .35 * l + Vector((0, 0, -.42 * l + R.uniform(-.06, .06))); wv = tan * .045; n = (Vector((0, 0, 1)) + sd * s_ * .45).normalized(); m.face([q0 - wv, q0 + wv, e], cols[R.randrange(4)], [n] * 3)
        return m
    # where the leaf clumps sit
    C = []; tries = 0
    while len(C) < q["n"] and tries < 6000:
        tries += 1; a = R.random() * 6.283; u = math.sqrt(R.random()); f = q["form"]
        if f == "umbrella": x = u * r * .86; z = b + (H - b) * (.96 - .62 * u ** 2.6) - q["cr"] * .5 - (0 if R.random() < .78 else R.random() * 1.6)
        elif f == "dome": x = u * r * .84; top = b + (H - b) * math.sqrt(max(0, 1 - (u * .92) ** 2)); z = b * .9 + (top - b * .9 - q["cr"] * .5) * (1 - .65 * R.random() ** 2.2)
        elif f == "oval": t = R.random(); x = r * .84 * math.sin(math.pi * (.12 + .82 * t)) ** .7 * (1 - .45 * R.random() ** 2); z = b + (H - b - q["cr"] * .6) * (1 - t * .96)
        elif f == "tiers": k = R.randrange(5); z = b + (H - b - 1.2) * (k + .4 + .25 * R.random()) / 5; x = r * (1 - .13 * k) * (.30 + .62 * u) if k < 4 else r * .32 * u
        else: t = R.random() ** 1.25; z = b + (H - b - .8) * t; x = r * .8 * (1 - t) ** .75 * (.45 + .55 * u)
        p = Vector((x * math.cos(a), x * math.sin(a), z))
        if all((p - o).length > q["cr"] * (.86 if tries < 3500 else .6) for o in C): C.append(p)
    lean = Vector((R.uniform(-.05, .05) * H, R.uniform(-.05, .05) * H, 0)); fork = Vector((lean.x * .4, lean.y * .4, b * (.62 if q["form"] != "cone" else .8))); tr = .036 * H * (1.25 if q["form"] == "umbrella" else .8)
    m.limb(bez(Vector((0, 0, -.1)), Vector((0, 0, b * .3)), fork * .8, fork, 6), [tr * 1.45, tr * 1.08, tr, tr * .95, tr * .9, tr * .88, tr * .85], bark, 10)
    if q["form"] in ("oval", "tiers", "cone"): m.limb(bez(fork, fork + Vector((0, 0, H * .2)), Vector((lean.x, lean.y, H * .7)), Vector((lean.x, lean.y, H * .93)), 8), [tr * .8 * (1 - i / 9.5) for i in range(9)], bark, 8)
    ctr = Vector((lean.x * .7, lean.y * .7, b + (H - b) * .32)); boughs = [Vector((math.cos(a), math.sin(a), 0)) for a in [i * 6.283 / 6 + R.uniform(-.3, .3) for i in range(6)]]
    for p in C:
        if q["form"] in ("oval", "tiers", "cone"): s0 = Vector((lean.x * p.z / H, lean.y * p.z / H, max(b * .6, p.z - .35 * math.hypot(p.x, p.y) - .4)))
        else: s0 = fork
        d = max(boughs, key=lambda k: k.dot(p - s0)); L = (p - s0).length; mid = s0 + d * L * .30 + Vector((0, 0, L * .30)); pts = bez(s0, mid, p - Vector((p.x, p.y, 0)) * .18 - Vector((0, 0, L * .06)), p, 8); r0 = tr * .27 * min(1, L / r + .25); m.limb(pts, [r0 * (1 - i / 9.2) + .02 for i in range(9)], bark, 6)
        cr = q["cr"] * R.uniform(.78, 1.18); tint = R.uniform(.86, 1.14)
        for _ in range(3): e = p + Vector((*(rnd().xy * cr * .8), cr * .3 * R.random())); m.limb([pts[5], pts[5].lerp(e, .55) + Vector((0, 0, .2)), e], [.06, .04, .015], bark, 4)
        # twigs with their leaves, thicker towards the outside and the top of the clump
        for _ in range(q["twigs"]):
            v = rnd(); v.z = abs(v.z) * .95 - (.32 if R.random() < .3 else 0); k = R.random() ** .42; t0 = p + Vector((v.x * cr * k, v.y * cr * k, v.z * cr * k * q["flat"])); 
            out = (v + (t0 - ctr).normalized() * .8 + Vector((0, 0, .35))).normalized(); cn = ((t0 - ctr) * .5 / r + v * .75 + Vector((0, 0, .45))).normalized(); g = tint * (.70 + .42 * k); flower = q.get("bloom") and k > .72 and v.z > .1 and R.random() < .34
            for i in range(13):
                a = rnd(); l = q["leaf"] * R.uniform(.75, 1.3); pos = t0 + out * (.06 + .045 * i) * (q["leaf"] / .3) * 1.5 + a * q["leaf"] * .75; ax = (out * .6 + a).normalized(); sd = ax.cross(rnd()).normalized() * l * .30; n = ax.cross(sd).normalized(); n = n if n.dot(cn) > 0 else -n; nn = (n * .42 + cn).normalized(); cc = lin(q["bloom"]) if flower and i > 6 else cols[R.randrange(4)]; f_ = g * R.uniform(.82, 1.2); cc = [min(1, x * f_) for x in cc]
                m.face([pos, pos + ax * l * .45 + sd, pos + ax * l, pos + ax * l * .45 - sd], cc, [nn] * 4)
    return m
def material(kind):                    # colour | shape: normal seen from the camera (x, y) + how open the spot is
    mt = bpy.data.materials.new(kind); mt.use_nodes = True; nt = mt.node_tree; nt.nodes.clear(); N = nt.nodes.new; L = nt.links.new; e = N("ShaderNodeEmission"); o = N("ShaderNodeOutputMaterial"); L(e.outputs[0], o.inputs[0])
    at = N("ShaderNodeAttribute"); at.attribute_name = "col" if kind == "colour" else "nor"
    if kind == "colour": g = N("ShaderNodeGamma"); g.inputs[1].default_value = 1 / 2.2; L(at.outputs["Color"], g.inputs[0]); L(g.outputs[0], e.inputs[0])
    else:
        t = N("ShaderNodeVectorTransform"); t.vector_type = "NORMAL"; t.convert_from = "OBJECT"; t.convert_to = "CAMERA"; L(at.outputs["Vector"], t.inputs[0]); s = N("ShaderNodeSeparateXYZ"); L(t.outputs[0], s.inputs[0]); k = N("ShaderNodeCombineXYZ")
        for i in (0, 1): q = N("ShaderNodeMath"); q.operation = "MULTIPLY_ADD"; q.inputs[1].default_value = .5; q.inputs[2].default_value = .5; L(s.outputs[i], q.inputs[0]); L(q.outputs[0], k.inputs[i])
        ao = N("ShaderNodeAttribute"); ao.attribute_name = "ao"; L(ao.outputs["Fac"], k.inputs[2]); L(k.outputs[0], e.inputs[0])
    return mt
MC, MS = material("colour"), material("shape"); EL = [4, 24, 46, 68, 90]
for idx, (name, q) in enumerate(SP.items()):
    if ONLY and name not in ONLY: continue
    R.seed(40 + idx); m = grow(q); me = bpy.data.meshes.new(name); me.from_pydata(m.v, [], m.f); ca = me.attributes.new("col", "FLOAT_COLOR", "CORNER"); na = me.attributes.new("nor", "FLOAT_VECTOR", "CORNER"); cc = []; nn = []
    for f, col, nr in zip(me.polygons, m.col, m.nrm):
        for n in nr: cc += [*col, 1]; nn += list(n if n else f.normal)
    ca.data.foreach_set("color", cc); na.data.foreach_set("vector", nn); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o)
    # how open each leaf lies: light that gets through the leaves around it, over many directions
    ctr = np.array([np.mean([m.v[i] for i in f], 0) for f in m.f]); lf = np.array(m.leaf, bool); lo = ctr.min(0) - 1; vx = .5; dim = np.ceil((ctr.max(0) + 1 - lo) / vx).astype(int) + 1; vol = np.zeros(dim); np.add.at(vol, tuple(((ctr[lf] - lo) / vx).astype(int).T), (q["leaf"] / .3) ** 2); ao = np.zeros(len(ctr)); wt = 0
    for i in range(26):
        z = 1 - (i + .5) / 26 * 1.35; ph = i * 2.39996; d = np.array([math.cos(ph) * math.sqrt(max(0, 1 - z * z)), math.sin(ph) * math.sqrt(max(0, 1 - z * z)), z]); acc = np.zeros(len(ctr))
        for k in range(1, 15): p_ = ((ctr + d * k * vx * 1.05 - lo) / vx).astype(int); ok = ((p_ >= 0) & (p_ < dim)).all(1); acc[ok] += vol[tuple(p_[ok].T)]
        w_ = .35 + max(0, z); ao += w_ * np.exp(-acc * .055); wt += w_
    ao = np.clip(ao / wt, 0, 1); print("open", round(float(ao.min()), 2), round(float(ao.mean()), 2), round(float(ao.max()), 2)); ao = np.clip((ao - .08) / .8, .04, 1); aa = me.attributes.new("ao", "FLOAT", "FACE"); aa.data.foreach_set("value", ao.astype("f4"))
    rad = max(math.hypot(v.x, v.y) for v in m.v); top = max(v.z for v in m.v); mid = top / 2; size = 2.04 * max(math.hypot(rad * 1.0, 0), math.hypot(mid, 0) , math.hypot(rad * .8, mid * .72)); print("TREE", name, "faces", len(m.f), "rad", round(rad, 2), "top", round(top, 2), "size", round(size, 2), flush=True)
    for k, e in enumerate(EL):
        a = math.radians(e); d = Vector((0, -math.cos(a), math.sin(a))); cam.location = Vector((0, 0, mid)) + d * 100; cam.rotation_euler = (math.pi / 2 - a, 0, 0); cam.data.ortho_scale = size
        for mt, tag, s_ in ((MC, "c", 48), (MS, "n", 48)): me.materials.clear(); me.materials.append(mt); c.samples = s_; c.use_denoising = False; sc.render.filepath = f"{OUT}/{name}_{k}_{tag}.png"; bpy.ops.render.render(write_still=True)
    bpy.data.objects.remove(o)

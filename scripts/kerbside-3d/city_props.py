# Roof objects for the 3D map: lift room, water tank, cooling units, solar rows, small condensers, mast. -> JSON
import bpy, bmesh, sys, json, math, random
from mathutils import Vector
from mathutils.bvhtree import BVHTree
OUT = sys.argv[sys.argv.index("--") + 1]
C = lambda h: [int(h[i:i + 2], 16) for i in (1, 3, 5)]
class M:
    def __init__(s): s.bm = bmesh.new(); s.col = s.bm.faces.layers.int.new("c"); s.pal = []
    def ci(s, h):
        if h not in s.pal: s.pal.append(h)
        return s.pal.index(h)
    def box(s, x0, x1, y0, y1, z0, z1, h, top=None, tilt=0):
        v = [s.bm.verts.new((x, y, z + (tilt * (y - y0) if tilt else 0))) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]
        for k, f in enumerate(((0, 1, 5, 4), (1, 3, 7, 5), (3, 2, 6, 7), (2, 0, 4, 6), (4, 5, 7, 6))): s.bm.faces.new([v[i] for i in f])[s.col] = s.ci(top if top and k == 4 else h)
    def cyl(s, x, y, r, z0, z1, h, top=None, n=12):
        a = [(x + r * math.cos(2 * math.pi * k / n), y + r * math.sin(2 * math.pi * k / n)) for k in range(n)]; lo = [s.bm.verts.new((*p, z0)) for p in a]; hi = [s.bm.verts.new((*p, z1)) for p in a]
        for k in range(n): s.bm.faces.new([lo[k], lo[(k + 1) % n], hi[(k + 1) % n], hi[k]])[s.col] = s.ci(h)
        s.bm.faces.new(hi)[s.col] = s.ci(top or h)
def lift():
    m = M(); m.box(-3, 3, -2.2, 2.2, 0, 3.1, "#d9d6cf"); m.box(-3.3, 3.3, -2.5, 2.5, 3.1, 3.35, "#c9c6be"); m.box(-2.2, -1.2, -2.26, -2.2, 0, 2.1, "#6d7a80")
    for k in range(5): m.box(.2, 2.3, -2.3, -2.2, 1.3 + k * .26, 1.42 + k * .26, "#8b9195")
    m.box(-1, 1, -1, 1, 3.35, 4.2, "#d2cfc7"); m.cyl(2.2, 1.4, .12, 3.35, 4.6, "#9aa0a4", n=6); return m
def tank():
    m = M(); m.box(-4.2, 4.2, -2.4, 2.4, .5, 3, "#cfccc4", "#bdbab1")
    for x in (-3.6, 0, 3.6): m.box(x - .2, x + .2, -2.2, 2.2, 0, .5, "#a9a69e")
    m.box(-4.35, 4.35, -2.55, 2.55, 3, 3.15, "#b8b5ad"); m.box(-3.4, -2.6, -.4, .4, 3.15, 3.4, "#8f9498"); m.box(2.6, 3.4, -.4, .4, 3.15, 3.4, "#8f9498"); m.cyl(4.6, 1, .09, 0, 3.2, "#7f868b", n=6); m.cyl(4.6, .5, .09, 0, 3.2, "#7f868b", n=6); return m
def cool():
    m = M()
    for i in range(3):
        x = -4.2 + i * 2.9; m.box(x, x + 2.6, -1.6, 1.6, .3, 2.5, "#c5cacd", "#d6dadc"); m.cyl(x + 1.3, 0, 1.05, 2.5, 2.95, "#aeb5b9", "#44494d", 14); m.box(x + .1, x + 2.5, -1.64, -1.6, .6, 2.1, "#71787d")
    m.box(-4.4, 4.4, -1.4, 1.4, 0, .3, "#8d9296"); m.box(-4.4, 4.4, 1.9, 2.2, .3, .6, "#9aa1a5"); return m
def solar():
    m = M()
    for r in range(3):
        y = -4.2 + r * 2.9
        for q in range(6): m.box(-6 + q * 2, -4.06 + q * 2, y, y + 2, .35, .42, "#c9d0d6", "#22395c", tilt=.16)
        for q in range(4): m.box(-5.7 + q * 3.7, -5.6 + q * 3.7, y + 1.7, y + 1.8, 0, .6, "#9aa0a4")
    return m
def acs():
    m = M()
    for i in range(4): x = -2.6 + i * 1.35; m.box(x, x + 1.05, -.45, .45, .15, 1.25, "#dcdedd"); m.box(x + .15, x + .9, -.49, -.45, .35, 1.05, "#5d6367")
    m.box(-2.8, 2.9, .55, .7, .1, .3, "#a3a8ab"); return m
def mast():
    m = M(); m.box(-.8, .8, -.8, .8, 0, .4, "#a7a49c"); m.cyl(0, 0, .16, .4, 9, "#c9cdd0", n=6); m.cyl(0, 0, .3, 9, 9.5, "#c8342c", n=8)
    for z in (4, 6): m.box(-.7, .7, -.05, .05, z, z + .1, "#b2b7ba"); m.box(-.75, -.6, -.1, .1, z - .6, z + .7, "#e5e6e6"); m.box(.6, .75, -.1, .1, z - .6, z + .7, "#e5e6e6")
    return m
out = {}; R = random.Random(3); dirs = []
while len(dirs) < 48:
    v = Vector((R.gauss(0, 1), R.gauss(0, 1), abs(R.gauss(0, 1)))); dirs.append(v.normalized())
for n, f in (("lift", lift), ("tank", tank), ("cool", cool), ("solar", solar), ("acs", acs), ("mast", mast)):
    m = f(); bm = m.bm; bm.normal_update(); fl = [bm.verts.new(p) for p in ((-30, -30, 0), (30, -30, 0), (30, 30, 0), (-30, 30, 0))]; g = bm.faces.new(fl); bm.normal_update(); T = BVHTree.FromBMesh(bm); P, N, K, I = [], [], [], []
    for fc in bm.faces:
        if fc is g: continue
        b = len(P) // 3; h = C(m.pal[fc[m.col]])
        for v in fc.verts:
            p = v.co.lerp(fc.calc_center_median(), .06) + fc.normal * .02; q = [d for d in dirs if d.dot(fc.normal) > .05]; o = sum(1 for d in q if T.ray_cast(p, d, 3)[0] is None) / max(1, len(q)); a = .45 + .55 * o
            P += [round(c * 100) for c in v.co]; N += [round(c * 127) for c in fc.normal]; K += [min(255, round(c * a)) for c in h]
        for k in range(1, len(fc.verts) - 1): I += [b, b + k, b + k + 1]
    out[n] = {"p": P, "n": N, "c": K, "i": I}; print("PROP", n, len(P) // 3, len(I) // 3)
json.dump(out, open(OUT, "w"), separators=(",", ":"))

# Trees, street lamp and bus stop. Same file format as the buses. A tree is drawn up to 1600 times, so it has to stay under about 230 triangles.
import bpy, bmesh, math, random
from mathutils import Vector, Matrix, noise
def build(B):
    out = {}; M, hx = B.Model, B.hx; MATTE, PAINT, GLASS, METAL, CEIL, HEAD = B.MATTE, B.PAINT, B.GLASS, B.METAL, B.CEIL, B.HEAD
    BARK, LEAF = hx(0x7A5C41), (255, 255, 255)          # the page tints the leaves, each tree a little differently
    def crown(m, blobs, tris, seed):
        """Several overlapping clumps joined into one skin, then thinned out."""
        bm = bmesh.new()
        for (x, y, z, r, f) in blobs: bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1, matrix=Matrix.Translation((x, y, z)) @ Matrix.Diagonal((r, r, r * f, 1)))
        me = bpy.data.meshes.new("c"); bm.to_mesh(me); bm.free(); ob = bpy.data.objects.new("c", me); bpy.context.collection.objects.link(ob)
        a = ob.modifiers.new("r", 'REMESH'); a.mode = 'VOXEL'; a.voxel_size = .34
        s = ob.modifiers.new("s", 'SMOOTH'); s.factor = .5; s.iterations = 1
        d = ob.modifiers.new("d", 'DECIMATE')
        n = len(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh().loop_triangles) or 1; d.ratio = min(1, tris / n)
        ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()); r = bmesh.new(); r.from_mesh(ev.to_mesh()); bpy.data.objects.remove(ob)
        for v in r.verts:
            q = noise.noise_vector(v.co * .8 + Vector((seed, 0, 0))); v.co += q * .42
        bmesh.ops.triangulate(r, faces=r.faces[:]); r.normal_update()
        k = len(r.faces); m.add_bm(r, lambda f: (LEAF, 1)); r.free(); return k
    def limb(m, a, b, ra, rb, n):
        a, b = Vector(a), Vector(b); d = (b - a).normalized(); t = d.orthogonal().normalized(); u = d.cross(t)
        ring = lambda c, r: [c + (t * math.cos(2 * math.pi * k / n) + u * math.sin(2 * math.pi * k / n)) * r for k in range(n)]
        A, C = ring(a, ra), ring(b, rb)
        for k in range(n): j = (k + 1) % n; m.f.append(([A[k], A[j], C[j], C[k]], BARK, MATTE, 0, 0.0))
    kinds = {   # rain tree (wide umbrella), angsana (rounder, hanging), a slimmer young tree
        "tree0": dict(limbs=[((0, 0, 0), (0, 0, 2.6), .46, .34), ((0, 0, 2.5), (1.9, .5, 5.4), .27, .12), ((0, 0, 2.5), (-1.6, 1.0, 5.3), .26, .12), ((0, 0, 2.5), (-.2, -1.8, 5.2), .25, .12)], blobs=[(0, 0, 6.5, 3.2, .52), (2.5, .7, 6.1, 2.5, .50), (-2.2, 1.5, 6.0, 2.4, .52), (-.3, -2.5, 5.9, 2.5, .5), (.7, .3, 7.4, 2.2, .55)]),
        "tree1": dict(limbs=[((0, 0, 0), (.1, 0, 3.0), .40, .28), ((.1, 0, 2.9), (1.2, -.6, 5.2), .20, .10), ((.1, 0, 2.9), (-1.0, .8, 5.3), .20, .10)], blobs=[(0, 0, 6.4, 2.9, .85), (1.6, -.8, 5.6, 2.1, .85), (-1.5, .9, 5.5, 2.2, .82), (.2, .3, 7.9, 1.9, .9)]),
        "tree2": dict(limbs=[((0, 0, 0), (0, 0, 3.4), .24, .16)], blobs=[(0, 0, 5.2, 2.0, 1.05), (.6, .3, 6.7, 1.45, 1.1), (-.6, -.3, 4.6, 1.5, .9)]) }
    for name, k in kinds.items():
        for lo in (False, True):
            m = M(); n = 4 if lo else 6
            for l in k["limbs"][: 1 if lo else 9]: limb(m, l[0], (l[1][0], l[1][1], 5.2) if lo else l[1], *l[2:], n)
            crown(m, k["blobs"], 84 if lo else 196, 3.1); vb = B.finish(m, ang=34, rays=48, ao_min=.10, ao_reach=5.5); out[name + ("lo" if lo else "")] = (*vb, {})
    # street lamp: tapered pole, curved arm over the road (+x), flat LED head
    for lo in (False, True):
        m = M(); P = hx(0x9AA2A8); n = 5 if lo else 8
        def tube(pts, n):
            R = []
            for i, (p, r) in enumerate(pts):
                p = Vector(p); a = Vector(pts[max(0, i - 1)][0]); c = Vector(pts[min(len(pts) - 1, i + 1)][0]); d = (c - a).normalized(); t = Vector((0, 1, 0)); u = d.cross(t).normalized()
                R.append([p + (t * math.cos(2 * math.pi * k / n) + u * math.sin(2 * math.pi * k / n)) * r for k in range(n)])
            for A, C in zip(R, R[1:]):
                for k in range(n):
                    j = (k + 1) % n; q = [A[k], A[j], C[j], C[k]]; nn = (q[1] - q[0]).cross(q[2] - q[0]); o = (q[0] + q[1]) / 2 - sum(A, Vector()) / n
                    m.f.append((q if nn.dot(o) > 0 else q[::-1], P, METAL, 0, 0.0))
        arc = [((0, 0, 0), .15), ((0, 0, 7.6), .085)] + ([((2.1, 0, 9.0), .05)] if lo else [((.10, 0, 8.25), .075), ((.42, 0, 8.72), .065), ((1.0, 0, 8.93), .055), ((1.95, 0, 9.0), .05)])
        tube(arc, n); m.box(1.0, .34, .09, 2.35, 0, 9.0, P, METAL, bev=0 if lo else .03, seg=1); m.box(.8, .26, .03, 2.38, 0, 8.945, hx(0xFFF1CF), CEIL)
        if not lo: m.cyl(.24, .5, (0, 0, .25), 'z', hx(0x6F777D), METAL, 8)
        out["lamp" + ("lo" if lo else "")] = (*B.finish(m, rays=32), {})
    # bus stop: x along the road (the way the buses go), kerb at y = 0, shelter behind it (y > 0), 9 m long
    m = M(); ST, RF, WD, GL, PV = hx(0x5E676E), hx(0xE4E8E5), hx(0xB98A5B), hx(0x2B3A44), hx(0xC9C6BF)
    m.box(12.4, 3.5, .14, 0, 1.75, .07, PV, MATTE, bev=.03, seg=1, skip=[(0, 0, -1)])                       # pavement
    m.box(12.4, .30, .012, 0, .42, .146, hx(0xF1C43A), MATTE, skip=[(0, 0, -1)])                              # yellow strip along the kerb
    for x in (-4.2, -1.4, 1.4, 4.2): m.box(.11, .11, 2.55, x, 2.65, 1.40, ST, METAL, bev=.02, seg=1); m.box(.08, 1.9, .09, x, 1.85, 2.66, ST, METAL, rot=Matrix.Rotation(.045, 3, 'X'))
    m.box(9.6, 2.7, .10, 0, 1.72, 2.76, RF, PAINT, bev=.04, seg=2, rot=Matrix.Rotation(.045, 3, 'X')); m.box(9.62, .05, .20, 0, .37, 2.70, hx(0x4FB235), PAINT, bev=.015, seg=1); m.box(8.6, .10, .03, 0, 1.5, 2.685, hx(0xFFF3DA), CEIL, rot=Matrix.Rotation(.045, 3, 'X'))
    for x in (-2.8, 0, 2.8): m.box(2.55, .02, 1.55, x, 2.66, 1.35, GL, GLASS, skip=[(0, 0, 1), (0, 0, -1), (1, 0, 0), (-1, 0, 0)])
    for x in (-2.8, 2.8):
        for y in (2.05, 2.23): m.box(2.1, .14, .05, x, y, .60, WD, MATTE, bev=.012, seg=1)
        for s in (-.85, .85): m.box(.06, .36, .43, x + s, 2.14, .36, ST, METAL)
    m.box(1.0, .10, 1.55, 0, 2.38, 1.42, ST, METAL, bev=.03, seg=1); m.box(.84, .02, 1.3, 0, 2.325, 1.42, hx(0xEFF3F1), CEIL)                                # information board
    for i in range(5): m.box(.60 - .1 * (i % 2), .012, .05, -.06, 2.312, 1.92 - .2 * i, hx(0x4FB235) if i == 0 else hx(0x8A949A), MATTE)
    m.box(.09, .09, 3.0, 5.3, .62, 1.64, ST, METAL, bev=.015, seg=1); m.box(.62, .06, .62, 5.3, .62, 3.0, hx(0xD8322E), PAINT, bev=.05, seg=2)                # stop pole; the bus on it is a drawing of its own
    for s in (-1, 1): m.box(.42, .012, .26, 5.3, .62 + s * .035, 3.04, hx(0xFFFFFF), MATTE); m.box(.36, .012, .10, 5.3, .62 + s * .042, 3.07, hx(0xD8322E), MATTE)
    for s in (-1, 1):
        for w in (-.12, .12): m.cyl(.038, .012, (5.3 + w, .62 + s * .038, 2.89), 'y', hx(0xFFFFFF), MATTE, 8)
    m.cyl(.23, .75, (-5.3, 2.4, .5), 'z', hx(0x3F7F46), PAINT, 12); out["stop"] = (*B.finish(m), {})
    return out

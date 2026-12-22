# Kerbside vehicles, modelled in Blender: single-decker, double-decker, bendy, each in three designs (STYLES), and the passengers. Metres, x forward, y left (kerb side), z up.
# Run: blender -b -P bus.py -- <outdir>
import bpy, bmesh, math, sys, json, struct, random
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
OUT = sys.argv[sys.argv.index("--") + 1]
MATTE, PAINT, GLASS, HEAD, TAIL, IND, INSIDE, CEIL, METAL, BRAKE = range(10)
def hx(h): return ((h >> 16) & 255, (h >> 8) & 255, h & 255)
GREEN, DEEP, LIME, BLACK, GASKET = hx(0x4FB235), hx(0x2F8530), hx(0xA6D84B), hx(0x15191D), hx(0x0E1012)
WHITE, POD, GREY, TYRE, RIM, HUB = hx(0xDFE5E1), hx(0xC6CFCC), hx(0x5B636A), hx(0x1C1D20), hx(0xB4BCC2), hx(0x7D868D)
GLASSC, FLOOR, SEAT, SEAT2, POLE, WALL = hx(0x22303A), hx(0x6E7880), hx(0x2E7F8C), hx(0xC8743A), hx(0xF4C531), hx(0xC9CFD0)
LAMP, RED, AMBER, CEILC, SKIRT = hx(0xF7FAFF), hx(0xC4202A), hx(0xFF9A1F), hx(0xFFF3DA), hx(0x24292D)
W = 2.5; HW = W / 2; Z0 = 0.30

# The three designs: 1 rounded, 2 square with separate windows, 3 swept electric. R edge radius, rake how far the windscreen
# leans back, curve how round the front is seen from above, pitch window length, mask colour round the windows.
class Style:
    def __init__(s, n, **k): s.n = n; s.__dict__.update(k)
BRIGHT, NAVY, PLUM = hx(0x5DBB45), hx(0x2B4A78), hx(0x7A4A86)
STYLES = {1: Style(1, R=.24, rake=.34, rakedd=.22, curve=.10, pitch=1.55, mask=BLACK, seat=SEAT, seat2=SEAT2),
          2: Style(2, R=.12, rake=.12, rakedd=.07, curve=.05, pitch=1.16, mask=GREEN, seat=NAVY, seat2=NAVY),
          3: Style(3, R=.30, rake=.66, rakedd=.46, curve=.17, pitch=2.05, mask=BLACK, seat=PLUM, seat2=SEAT)}
S = STYLES[1]

class Model:
    """Collects faces: (list of coords, colour, material, part, bend)"""
    def __init__(s): s.f = []
    def add_bm(s, bm, key, part=0, bend=0.0, M=None):
        for f in bm.faces:
            col, mat = key(f)
            pts = [(M @ v.co if M else v.co).copy() for v in f.verts]
            s.f.append((pts, col, mat, part, bend))
    def box(s, L, WW, H, x, y, z, col, mat=MATTE, part=0, bev=0.0, seg=2, skip=(), bend=0.0, rot=None, taper=None):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
        for v in bm.verts:
            v.co = Vector((v.co.x * L, v.co.y * WW, v.co.z * H))
            if taper and v.co.z > 0: v.co.x *= taper[0]; v.co.y *= taper[1]
        if bev: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bev, segments=seg, affect='EDGES', profile=.5, clamp_overlap=True)
        dead = [f for f in bm.faces if any(f.normal.dot(Vector(d)) > .99 for d in skip)]
        if dead: bmesh.ops.delete(bm, geom=dead, context='FACES')
        M = Matrix.Translation((x, y, z)) @ (rot.to_4x4() if rot else Matrix())
        s.add_bm(bm, lambda f: (col, mat), part, bend, M); bm.free()
    def cyl(s, r, h, c, axis, col, mat=MATTE, n=16, part=0, r2=None, caps=True, bend=0.0):
        bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=caps, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=h)
        R = {'x': Matrix.Rotation(math.pi / 2, 4, 'Y'), 'y': Matrix.Rotation(-math.pi / 2, 4, 'X'), 'z': Matrix()}[axis]
        s.add_bm(bm, lambda f: (col, mat), part, bend, Matrix.Translation(c) @ R); bm.free()
    def lathe(s, prof, c, side, n, part, bend):   # profile [(r, y, colour, material)]; revolved about the axle, y outwards
        for i in range(len(prof) - 1):
            r0, y0, _, _ = prof[i]; r1, y1, col, mat = prof[i + 1]
            for k in range(n):
                a0, a1 = 2 * math.pi * k / n, 2 * math.pi * (k + 1) / n
                P = lambda r, a, y: Vector((c[0] + r * math.cos(a), c[1] + side * y, c[2] + r * math.sin(a)))
                q = [P(r0, a0, y0), P(r0, a1, y0), P(r1, a1, y1), P(r1, a0, y1)]
                if r1 < 1e-4: q = q[:3]
                if r0 < 1e-4: q = [q[0], q[2], q[3]]
                nrm = (q[1] - q[0]).cross(q[2] - q[0]); mid = sum(q, Vector()) / len(q) - Vector(c)
                want = Vector((mid.x, 0, mid.z)) * (1 if abs(y1 - y0) > abs(r1 - r0) else 0) + Vector((0, side, 0)) * (1 if abs(r1 - r0) >= abs(y1 - y0) else 0)
                if nrm.dot(want) < 0: q.reverse()
                s.f.append((q, col, mat, part, bend))

def wheel(m, x, part, lo, bend=0.0):
    for side in (1, -1):
        c = (x, side * 0.93, 0.5)
        if lo: m.lathe([(.5, 0, TYRE, MATTE), (.5, .27, TYRE, MATTE), (.31, .27, TYRE, MATTE), (0, .25, RIM, METAL)], c, side, 12, part, bend); continue
        if S.n == 3:   # flat cover with dark slots
            m.lathe([(.5, .0, TYRE, MATTE), (.5, .24, TYRE, MATTE), (.465, .285, TYRE, MATTE), (.335, .29, TYRE, MATTE), (.32, .275, HUB, METAL), (.10, .30, RIM, METAL), (0, .305, HUB, METAL)], c, side, 18, part, bend)
            for k in range(5):
                a = 2 * math.pi * k / 5; m.box(.15, .012, .05, c[0] + .2 * math.cos(a), c[1] + side * .296, c[2] + .2 * math.sin(a), GASKET, MATTE, part, bend=bend, rot=Matrix.Rotation(-a, 3, 'Y'))
            continue
        if S.n == 2:   # deep dark rim, big hub
            m.lathe([(.5, .0, TYRE, MATTE), (.5, .24, TYRE, MATTE), (.465, .285, TYRE, MATTE), (.33, .29, TYRE, MATTE), (.315, .27, HUB, METAL), (.29, .12, GREY, METAL), (.17, .10, GREY, METAL), (.155, .26, WHITE, METAL), (0, .28, WHITE, METAL)], c, side, 18, part, bend)
            for k in range(8):
                a = 2 * math.pi * k / 8; m.box(.05, .03, .05, c[0] + .235 * math.cos(a), c[1] + side * .125, c[2] + .235 * math.sin(a), GASKET, MATTE, part, bend=bend)
            continue
        m.lathe([(.5, .0, TYRE, MATTE), (.5, .24, TYRE, MATTE), (.465, .285, TYRE, MATTE), (.315, .29, TYRE, MATTE), (.3, .27, RIM, METAL), (.285, .17, RIM, METAL), (.14, .14, HUB, METAL), (.13, .245, RIM, METAL), (0, .255, HUB, METAL)], c, side, 18, part, bend)
        for k in range(6):   # wheel nuts: they show that the wheel turns
            a = 2 * math.pi * k / 6
            m.box(.045, .05, .045, c[0] + .215 * math.cos(a), c[1] + side * .165, c[2] + .215 * math.sin(a), GASKET if k % 2 else RIM, METAL, part, skip=[(0, -side, 0)], bend=bend)

def cut(bm, co, no):
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=co, plane_no=no, dist=1e-4)

def boolean_wells(bm, axles, lo):
    me = bpy.data.meshes.new("s"); bm.to_mesh(me); ob = bpy.data.objects.new("s", me); bpy.context.collection.objects.link(ob)
    cb = bmesh.new()
    for ax in axles:
        for side in (1, -1): bmesh.ops.create_cone(cb, cap_ends=True, segments=16 if lo else 32, radius1=.63, radius2=.63, depth=1.0, matrix=Matrix.Translation((ax, side * 1.28, .5)) @ Matrix.Rotation(math.pi / 2, 4, 'X'))
    cm = bpy.data.meshes.new("c"); cb.to_mesh(cm); cb.free(); co = bpy.data.objects.new("c", cm); bpy.context.collection.objects.link(co)
    md = ob.modifiers.new("b", 'BOOLEAN'); md.operation = 'DIFFERENCE'; md.object = co; md.solver = 'EXACT'
    ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()); r = bmesh.new(); r.from_mesh(ev.to_mesh()); bm.free()
    bpy.data.objects.remove(ob); bpy.data.objects.remove(co); return r

def shell(m, x0, x1, H, axles, doors, bands, dd=False, front=True, rear=True, lo=False, bend=0.0, deck2=None):
    """bands: [(z bottom, z top)] of side glazing."""
    L, cx = x1 - x0, (x0 + x1) / 2
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = Vector((cx + v.co.x * L, v.co.y * W, Z0 + (v.co.z + .5) * (H - Z0)))
    R = S.R; keep = []
    for e in bm.edges:
        a, b = e.verts[0].co, e.verts[1].co
        if abs(a.x - b.x) < 1e-5:
            atf, atr = a.x > cx, a.x < cx
            if (atf and not front) or (atr and not rear): continue
        if a.z < Z0 + 1e-4 and b.z < Z0 + 1e-4: continue
        keep.append(e)
    bmesh.ops.bevel(bm, geom=keep, offset=R, segments=2 if lo else 5, affect='EDGES', profile=.5)
    # panes
    first, last = x0 + (.75 if rear else .12), x1 - (.62 if front else .12)
    n = max(1, round((last - first) / S.pitch)); pw = (last - first) / n
    panes = {1: [], -1: []}
    for side in (1, -1):
        xs = [first]
        if side == 1:
            for d in sorted(doors): xs += [d - .70, d + .70]
        xs.append(last)
        for i in range(0, len(xs), 2):
            a, b = xs[i], xs[i + 1]
            if b - a < .3: continue
            k = max(1, round((b - a) / S.pitch))
            for j in range(k): panes[side].append((a + (b - a) * j / k + .035, a + (b - a) * (j + 1) / k - .035))
    zs = {Z0 + .32, 1.0}
    for b in bands: zs |= {b[0] - .06, b[0], b[1], b[1] + .06}
    for z in sorted(zs): cut(bm, (0, 0, z), (0, 0, 1))
    xc = set()
    for side in panes:
        for a, b in panes[side]: xc |= {round(a, 3), round(b, 3)}
    if dd:
        for j in range(n): xc |= {round(first + pw * j + .035, 3), round(first + pw * (j + 1) - .035, 3)}
    for d in doors: xc |= {round(d - .62, 3), round(d + .62, 3)}
    if front:
        for z in ((.62, .92) if not lo else ()): cut(bm, (0, 0, z), (0, 0, 1))
        for y in ((-.95, -.5, 0, .5, .95) if not lo else (0,)): cut(bm, (0, y, 0), (0, 1, 0))
    for x in sorted(xc): cut(bm, (x, 0, 0), (1, 0, 0))
    ztop = 2.36
    if doors:
        cut(bm, (0, 0, ztop), (0, 0, 1)); cut(bm, (0, 0, .36), (0, 0, 1))
    # livery: a light diagonal sash towards the back
    sash = x0 + L * (.26 if rear else .5); sl = .55
    trailer = not front and rear
    if S.n == 1 and not trailer:
        for dx in (0, .5, .75, .95): cut(bm, (sash + dx, 0, 1.0), Vector((1, 0, -sl)).normalized())
    if S.n == 2: cut(bm, (0, 0, 1.13), (0, 0, 1))
    if S.n == 3 and not trailer:
        sash = x0 + L * (.40 if rear else .42); sl = -.62
        for dx in (0, .34, .48): cut(bm, (sash + dx, 0, 1.0), Vector((1, 0, -sl)).normalized())
    bm = boolean_wells(bm, axles, lo)
    # nose and tail shaping
    def shape(p):
        x, y, z = p; bot = 1.05
        if front:
            t = max(0, (x - (x1 - 1.2)) / 1.2)
            k = max(0, (z - bot) / (H - bot)); x -= t * (S.rake if not dd else S.rakedd) * k ** 1.8
            x += t * S.curve * (1 - (y / HW) ** 2)
        if rear:
            t = max(0, ((x0 + .7) - x) / .7); k = max(0, (z - 1.4) / (H - 1.4)); x += t * .10 * k * k
        y *= 1 - .022 * max(0, (z - 1.1) / 2)
        return Vector((x, y, z))
    lay = bm.faces.layers.int.new("k"); dead, ftag = [], {}
    inr = lambda v, a, b: a - 1e-3 <= v <= b + 1e-3
    bm.faces.ensure_lookup_table(); bm.normal_update()
    groups = {}
    for f in bm.faces:
        c, nn = f.calc_center_median(), f.normal
        side = 1 if c.y > 0 else -1; side_face = abs(nn.y) > .85 and abs(c.y) > HW - .06
        col, mat = GREEN, PAINT
        inwell = any((c.x - a) ** 2 + (c.z - .5) ** 2 < .632 ** 2 and abs(c.y) > .7 for a in axles) and not (abs(c.y) > HW - .01 and abs(nn.y) > .9 and ((c.x - a) ** 2 + (c.z - .5) ** 2) > .4)
        if inwell and (abs(c.y) < HW - .02): col, mat = GASKET, MATTE
        elif c.z < Z0 + .01: col, mat = GASKET, MATTE
        elif c.z < Z0 + .32: col, mat = SKIRT if not front or c.x < x1 - .3 else DEEP, PAINT
        elif c.z < 1.0 and side_face: col = DEEP
        livery = mat == PAINT and (c.z >= 1.0 or side_face) and (side_face or nn.z > .1)
        if S.n == 2 and mat == PAINT:
            if Z0 + .32 < c.z < 1.0: col = WHITE
            elif 1.0 < c.z < 1.13: col = LIME
        elif S.n == 3 and mat == PAINT and c.z > Z0 + .32:
            d = (c.x - sash) - sl * (c.z - 1.0); col = BRIGHT
            if trailer or d < 0: col = DEEP
            elif livery and d < .34: col = LIME
            elif livery and d < .48: col = WHITE
        elif S.n == 1 and (mat == PAINT and not trailer and c.z >= 1.0 or (mat == PAINT and col == DEEP and side_face)):
            d = (c.x - sash) - sl * (c.z - 1.0)
            if 0 < d < .5 and (side_face or nn.z > .1): col = LIME
            elif .75 < d < .95 and (side_face or nn.z > .1): col = LIME
        if c.z > bands[-1][1] + .06 and nn.z > .35: col = (WHITE if not dd else GREEN) if S.n != 3 else (DEEP if dd else WHITE)
        if not front and nn.x > .9 and c.x > x1 - .01: dead.append(f); continue
        if not rear and nn.x < -.9 and c.x < x0 + .01: dead.append(f); continue
        if side_face:
            hit = False
            if side == 1:
                for d in doors:
                    if inr(c.x, d - .62, d + .62) and inr(c.z, .36, ztop): dead.append(f); hit = True
            if hit: continue
            for bi, b in enumerate(bands):
                if inr(c.z, b[0] - .06, b[1] + .06) and inr(c.x, first - .08, last + .3): col, mat = S.mask, PAINT
                rows = panes[side] if bi == 0 else [(first + pw * j + .035, first + pw * (j + 1) - .035) for j in range(n)]
                if inr(c.z, *b):
                    for j, (a, bb) in enumerate(rows):
                        if inr(c.x, a, bb): groups.setdefault((side, bi, j), []).append(f)
        if front and nn.x > .25 and c.x > x1 - .5:
            fb = [(1.12, bands[0][1] + .06)] + ([(bands[1][0], bands[1][1])] if dd else [])
            for bi, b in enumerate(fb):
                if inr(c.z, *b) and (nn.x > .55): groups.setdefault(("f", bi), []).append(f)
                elif inr(c.z, b[0] - .06, b[1] + .3) : col, mat = BLACK, PAINT
            if S.n == 3 and dd and bands[0][1] < c.z < bands[1][0]: col, mat = BLACK, PAINT   # one tall dark front
            if .60 < c.z < .92 and nn.x > .8 and abs(c.y) < .5: col, mat = BLACK, PAINT
        if rear and nn.x < -.6 and c.x < x0 + .5:
            b = bands[-1]
            if inr(c.z, b[0], b[1]) and nn.x < -.9 : groups.setdefault(("r", 0), []).append(f)
            elif dd and inr(c.z, bands[0][0] , bands[0][1]) and nn.x < -.9: col, mat = BLACK, PAINT
        ftag[f] = (col, mat)
    tags = []
    for f, t in ftag.items(): tags.append(t); f[lay] = len(tags)
    gi, ri = len(tags) + 1, len(tags) + 2; tags += [(GLASSC, GLASS), (GASKET, MATTE)]
    for g in groups.values():
        g = [f for f in g if f.is_valid and f not in dead]
        if not g: continue
        if lo:
            for f in g: f[lay] = gi
            continue
        r = bmesh.ops.inset_region(bm, faces=g, thickness=.022, depth=-.018, use_even_offset=True, use_boundary=True)
        for f in r['faces']: f[lay] = ri
        for f in g: f[lay] = gi
    bmesh.ops.delete(bm, geom=[f for f in dead if f.is_valid], context='FACES')
    if doors and not lo:   # door surrounds: give the opening some depth
        be = [e for e in bm.edges if e.is_boundary and all(abs(v.co.y - HW) < .02 and any(abs(abs(v.co.x - d) - .62) < .01 or (abs(v.co.x - d) < .63 and (abs(v.co.z - .36) < .01 or abs(v.co.z - ztop) < .01)) for d in doors) for v in e.verts)]
        r = bmesh.ops.extrude_edge_only(bm, edges=be); 
        for v in [g for g in r['geom'] if isinstance(g, bmesh.types.BMVert)]: v.co.y -= .10
        for f in [g for g in r['geom'] if isinstance(g, bmesh.types.BMFace)]: f[lay] = ri
    for v in bm.verts: v.co = shape(v.co)
    m.add_bm(bm, lambda f: tags[f[lay] - 1] if f[lay] else (GASKET, MATTE), 0, bend); bm.free()
    # door leaves: two glazed panels that slide apart
    yk = lambda z: HW * (1 - .022 * max(0, (z - 1.1) / 2))
    for d in doors:
        for lf, s in ((8, 1), (9, -1)):
            xc_ = d + s * .305
            if lo: m.box(.6, .03, ztop - .38, xc_, HW - .03, (.38 + ztop) / 2, GLASSC, GLASS, lf, skip=[(0, -1, 0)], bend=bend); continue
            fw = .075
            for (l, h, x, z) in ((fw, ztop - .40, xc_ - .3 + fw / 2, 0), (fw, ztop - .40, xc_ + .3 - fw / 2, 0)): m.box(l, .045, h, x, HW - .035, (.38 + ztop) / 2, BLACK, PAINT, lf, bend=bend)
            for (h, z) in ((.13, .445), (.10, ztop - .07)): m.box(.6 - 2 * fw, .045, h, xc_, HW - .035, z, BLACK, PAINT, lf, bend=bend)
            m.box(.6 - 2 * fw, .012, ztop - .63, xc_, HW - .035, (.51 + ztop - .12) / 2, GLASSC, GLASS, lf, skip=[(1, 0, 0), (-1, 0, 0), (0, 0, 1), (0, 0, -1), (0, -1, 0)], bend=bend)
            m.box(.03, .04, .8, xc_ - s * .2, HW - .09, 1.35, POLE, METAL, lf, bend=bend)
    return shape

def interior(m, x0, x1, H, doors, axles, front, rear, deck2=None, bend=0.0):
    """Returns (seats, standing places): [x, y, z, bend, turn]. z = top of the cushion / the floor."""
    sit, stand = [], []
    up = [(0, 0, -1)]
    m.box(x1 - x0 - .35, 1.5, .05, (x0 + x1) / 2, 0, .37, FLOOR, INSIDE, skip=up, bend=bend)
    cuts_ = [x0 + .175] + [v for q in sorted(axles) if x0 < q < x1 for v in (q - .66, q + .66)] + [x1 - .175]
    for a, b in zip(cuts_[::2], cuts_[1::2]):   # beside the wheels the floor stops
        for side in (1, -1): m.box(b - a, W / 2 - .83, .05, (a + b) / 2, side * (.75 + W / 2 - .08) / 2, .37, FLOOR, INSIDE, skip=up, bend=bend)
    for side in (1, -1): m.box(x1 - x0 - 1.4, .16, .03, (x0 + x1) / 2 , side * .5, (deck2 - .06 if deck2 else H - .16), CEILC, CEIL, bend=bend)
    lift = lambda x: .40 + (.34 if any(-1.12 < x - q < .85 for q in axles) else 0)
    def seats(z, a, b, skipdoor, c):
        x = a
        while x < b:
            for side in (1, -1):
                if skipdoor and side == 1 and any(abs(x - d) < 1.05 for d in doors): continue
                if skipdoor: z = lift(x)   # seats over a wheel stand higher
                m.box(.42, .84, .10, x, side * .74, z + .46, c, INSIDE, skip=up, bend=bend)
                for y in (.54, .95): sit.append((x - .07, side * y, z + .51, bend, 0))
                m.box(.08, .84, .42, x - .22, side * .74, z + .70, c, INSIDE, skip=up, bend=bend)
                m.box(.09, .80, .045, x - .22, side * .74, z + .925, POLE if side == 1 else c, INSIDE, skip=up, bend=bend)
            x += .82
    seats(.40, x0 + .8, x1 - (2.0 if front else .7), True, S.seat)
    if deck2:
        m.box(x1 - x0 - .5, W - .12, .06, (x0 + x1) / 2 - .05, 0, deck2, FLOOR, INSIDE, bend=bend)
        for side in (1, -1): m.box(x1 - x0 - 1.4, .16, .03, (x0 + x1) / 2, side * .5, H - .14, CEILC, CEIL, bend=bend)
        seats(deck2 + .02, x0 + .8, x1 - .9, False, S.seat2)
    a, b = x0 + .75, x1 - (2.1 if front else .6); n = int((b - a) / .31)
    for i in range(n): stand.append((a + (i + .5) * (b - a) / n, .15 * (1 if i % 2 else -1), .395, bend, (i * 73) % 5 - 2))
    for d in doors:   # room by the doors, out of the way of the leaves
        for i, (dx, y) in enumerate(((-.62, .55), (.60, .50), (-.25, .58), (.22, .62))):
            if a < d + dx < b: stand.append((d + dx, y, .395, bend, (3, -3, 2, 4)[i]))
    top = (deck2 or H) - .1
    for d in doors:
        for s in [q for q in (.78, -.78) if not (front and d + q > x1 - 1.0)]: m.cyl(.022, top - .4, (d + s, .62, (top + .4) / 2), 'z', POLE, INSIDE, 6, caps=False, bend=bend)
    if front:
        m.box(.42, 2.05, .62, x1 - .52, 0, .80, GREY, INSIDE, bev=.05, seg=1)                     # dashboard
        m.box(.45, .5, .12, x1 - 1.25, -.62, .95, BLACK, INSIDE); m.box(.12, .5, .85, x1 - 1.5, -.62, 1.35, BLACK, INSIDE, bev=.04, seg=1)   # driver's seat
        m.cyl(.2, .03, (x1 - .85, -.62, 1.2), 'z', GASKET, INSIDE, 14)
        m.box(.04, 1.0, 1.0, x1 - 1.72, -.68, .92, WALL, INSIDE)                                      # cab partition
        person(m, "drive", at=(x1 - 1.32, -.62, 1.01))
    return sit, stand

# ---- people: x forward. Seated: 0 = top of the cushion; standing: 0 = floor. Clothes, skin and hair get their colour in the app.
SHIRT, LEGS, SKIN, HAIR = (255, 0, 0), (0, 255, 0), (0, 0, 255), (255, 255, 0)
def person(m, kind, at=(0, 0, 0)):
    pal = {SHIRT: hx(0x3E5C86), LEGS: hx(0x23272E), SKIN: hx(0xC99A72), HAIR: hx(0x1E1A18)} if kind == "drive" else {}
    put = lambda q, c, mat=INSIDE: m.f.append(([Vector(at) + v for v in q], pal.get(c, c), mat, 0, 0.0))
    def loft(rings, n, col, cap=True):   # rings: (x, y, z, half depth, half width)
        P = [[Vector((x + a * math.cos(2 * math.pi * (k + .5) / n), y + b * math.sin(2 * math.pi * (k + .5) / n), z)) for k in range(n)] for x, y, z, a, b in rings]
        for i, (A, B) in enumerate(zip(P, P[1:])):
            for k in range(n):
                j = (k + 1) % n; q = [A[k], A[j], B[j], B[k]]; put(q, col(sum(q, Vector()) / 4) if callable(col) else col)
        if cap: put(P[-1], col(P[-1][0]) if callable(col) else col)
    def tube(pts, col, n=5):
        R = []
        for i, (p, r) in enumerate(pts):
            p = Vector(p); d = (Vector(pts[min(i + 1, len(pts) - 1)][0]) - Vector(pts[max(0, i - 1)][0])).normalized(); u = d.orthogonal().normalized(); w = d.cross(u)
            if R and u.dot(last) < 0: u, w = -u, -w
            last = u; R.append([p + (u * math.cos(2 * math.pi * k / n) + w * math.sin(2 * math.pi * k / n)) * r for k in range(n)])
        for i, (A, B) in enumerate(zip(R, R[1:])):
            for k in range(n): j = (k + 1) % n; put([A[k], A[j], B[j], B[k]], col[i] if isinstance(col, list) else col)
    up = kind.startswith("st"); h = .86 if up else 0; look = kind[-1]
    loft([(0, 0, h + .0, .115, .165), (0, 0, h + .20, .105, .145), (.005, 0, h + .40, .115, .185), (-.005, 0, h + .50, .085, .165), (0, 0, h + .55, .05, .055)], 7, SHIRT)
    tube([((.005, 0, h + .53), .048), ((.015, 0, h + .62), .046)], SKIN)
    hz = h + .725; hairy = {"a": .035, "b": .0, "c": .02, "d": .05}.get(look, .035)
    head = lambda c: HAIR if (c.z > hz + .055 - (.0 if c.x > .06 else .03) or c.x < -.015 - (0 if look != "d" else .02)) else SKIN
    loft([(.03, 0, hz - .125, .045, .040), (.02, 0, hz - .075, .085, .070), (.012, 0, hz, .102, .083), (.0, 0, hz + .065, .100, .085), (-.005, 0, hz + .11, .062, .055)], 8, head)
    if look == "b": loft([(-.055, 0, hz - .24, .035, .075), (-.05, 0, hz - .08, .062, .095), (-.03, 0, hz + .06, .085, .096), (-.01, 0, hz + .122, .06, .06)], 7, HAIR)      # long hair
    if look == "c": loft([(-.10, 0, hz + .02, .02, .02), (-.115, 0, hz + .06, .05, .05), (-.11, 0, hz + .11, .03, .03)], 6, HAIR)                                               # bun
    if look == "d": loft([(.01, 0, hz + .045, .115, .096), (.0, 0, hz + .12, .085, .078)], 8, SHIRT); put([Vector((.09, -.07, hz + .05)), Vector((.19, -.05, hz + .035)), Vector((.19, .05, hz + .035)), Vector((.09, .07, hz + .05))], SHIRT)   # cap
    sh = h + .455
    if up:
        for s in (1, -1): tube([((0, s * .085, h + .03), .085), ((.015, s * .09, .46), .062), ((0, s * .095, .07), .048)], LEGS); m_ = [Vector((x, s * .095 + y, z)) for x, y, z in ((-.08, -.04, .08), (.16, -.04, .05), (.16, .04, .05), (-.08, .04, .08))]; put(m_, hx(0x2A2C30))
        if look in "ab": tube([((0, .19, sh), .05), ((.10, .25, sh + .20), .040), ((.12, .20, sh + .47), .034)], [SHIRT, SKIN])      # holds on to the rail
        else: tube([((0, .19, sh), .05), ((.05, .23, sh - .24), .042), ((.24, .10, sh - .14), .034)], [SHIRT, SKIN])
        if look == "c": tube([((0, -.19, sh), .05), ((.05, -.23, sh - .24), .042), ((.24, -.05, sh - .12), .034)], [SHIRT, SKIN])
        else: tube([((0, -.19, sh), .05), ((-.01, -.225, sh - .26), .042), ((.05, -.21, sh - .50), .034)], [SHIRT, SKIN])
        if look == "a": loft([(-.20, 0, h + .10, .07, .13), (-.21, 0, h + .30, .085, .14), (-.18, 0, h + .47, .05, .11)], 6, LEGS)       # backpack
    else:
        for s in (1, -1):
            tube([((.0, s * .085, .075), .085), ((.40, s * .10, .085), .065), ((.42, s * .10, -.42), .045)] if kind != "drive" else [((.0, s * .085, .075), .085), ((.40, s * .12, .06), .065)], LEGS)
            tube([((0, s * .19, sh), .05), ((.07, s * .235, sh - .24), .042), ((.30, s * .07, sh - .27), .034)] if kind != "drive" else [((0, s * .19, sh), .05), ((.17, s * .235, sh - .17), .042), ((.42, s * .15, sh - .12), .034)], [SHIRT, SKIN])
    if look == "c":   # a phone, and its light at night
        z = (sh - .10) if up else (sh - .235); q = [Vector((x, y, z + dz)) for x, y, dz in ((.26, -.035, 0), (.26, .035, 0), (.33, .035, .11), (.33, -.035, .11))]; put(q, hx(0x17191C)); put([v + Vector((-.012, 0, .008)) for v in q[::-1]], hx(0xBFD8F2), CEIL)

def people():
    out = {}
    for k in ("sita", "sitb", "sitc", "sitd", "sta", "stb", "stc", "std"):
        m = Model(); person(m, k); vb = finish(m, ang=75, rays=48, ground=False, ao_min=.35, ao_reach=.9); out["p_" + k] = (*vb, {})
    return out

def nose(m, x1, H, dd, lo):
    f = x1 + S.curve
    for s in (1, -1):
        y = s * .82; x = x1 + S.curve * (1 - (y / HW) ** 2)
        if lo:
            m.box(.05, .42, .15, x + .005, y, .78, LAMP, HEAD); m.box(.05, .12, .15, x - .06, s * 1.10, .78, AMBER, IND); continue
        Rz = Matrix.Rotation(s * .19, 3, 'Z'); at = lambda dx, dy, z: (x + dx * math.cos(.19) - abs(1) * dy * s * math.sin(s * .19) * s, y + dy * math.cos(.19) + dx * s * math.sin(.19), z)
        if S.n == 1:
            m.box(.09, .54, .22, *at(-.012, 0, .775), GASKET, PAINT, bev=.03, rot=Rz)
            for k in (-1, 1): m.cyl(.068, .05, at(.030, k * .105, .765), 'x', LAMP, HEAD, 14)
            m.box(.03, .44, .020, *at(.034, 0, .862), LAMP, HEAD, rot=Rz)
            m.box(.05, .07, .15, x - .05, s * 1.13, .775, AMBER, IND, bev=.012, seg=1)
        elif S.n == 2:   # two square lamps and a round amber one
            xx = x1 + S.curve * (1 - (s * .86 / HW) ** 2); m.box(.07, .60, .26, xx - .004, s * .80, .80, GREY, METAL, bev=.02, seg=1)
            for k, w in ((.95, .20), (.72, .20)): m.box(.05, w, .17, xx + .022, s * k, .80, LAMP, HEAD, bev=.015, seg=1)
            m.cyl(.06, .05, (xx - .005, s * 1.115, 1.02), 'x', AMBER, IND, 12)
        else:   # a thin bright blade, lamps low in the bumper
            cx = lambda q: x1 + S.curve * (1 - (q / HW) ** 2) - max(0, q - .98) * .9
            for k in range(5):
                a, b = .46 + k * .15, .61 + k * .15; m.box(.07, (b - a) * 1.25, .05, (cx(a) + cx(b)) / 2 - .004, s * (a + b) / 2, .885, LAMP, HEAD, rot=Matrix.Rotation(-s * math.atan2(cx(a) - cx(b), b - a) * -1, 3, 'Z'))
            for k in (.72, .90): m.cyl(.05, .05, (x1 + S.curve * (1 - (k / HW) ** 2) + .0, s * k, .70), 'x', LAMP, HEAD, 12)
            m.box(.05, .10, .03, x - .055, s * 1.12, .93, AMBER, IND)
        # mirrors on arms, ahead of the windscreen
        zt = 2.72 if dd else H - .42
        if S.n == 1: m.box(.34, .035, .035, x1 + .12, s * 1.12, zt, BLACK, PAINT); m.box(.10, .20, .40, x1 + .27, s * 1.16, zt - .22, BLACK, PAINT, bev=.035)
        elif S.n == 2: m.box(.05, .20, .04, x1 - .02, s * 1.30, zt - .2, BLACK, PAINT); m.box(.09, .24, .46, x1 + .02, s * 1.46, zt - .40, GREEN, PAINT, bev=.03); m.box(.02, .19, .40, x1 - .035, s * 1.46, zt - .40, RIM, METAL)
        else: m.box(.24, .07, .06, x1 - .62, s * 1.26, zt + (.10 if not dd else .0), BLACK, PAINT, bev=.02); m.box(.20, .10, .12, x1 - .50, s * 1.33, zt + (.09 if not dd else -.01), BLACK, PAINT, bev=.035)   # cameras instead of mirrors
        m.box(.07, .02, .05, x1 - 3.45, s * (HW + .010), 1.12, AMBER, IND)
    m.box(.10, 2.12 if S.n != 3 else 1.75, .16, x1 + S.curve - .045, 0, .46, SKIRT if S.n != 2 else GREY, PAINT, bev=.04, seg=1 if lo else 2)
    if lo: return
    m.box(.03, .52, .13, f + .012, 0, .50, WHITE, MATTE, bev=.01, seg=1)
    if S.n != 3:
        for k in range(3): m.box(.03, .92, .018, f + .005, 0, .67 + .07 * k, GREY, METAL)
    else: m.box(.03, .62, .03, f + .004, 0, .90, LIME, PAINT)
    for s, r in ((1, .5), (-1, .32)): m.box(.02, .62, .022, f + .025, s * .28 + .1, 1.24, GASKET, MATTE, rot=Matrix.Rotation(r * .35, 3, 'X'))

def tail(m, x0, H, dd, lo, bend=0.0):
    for s in (1, -1):
        if S.n == 2 and not lo:
            for z, c, k in ((1.27, RED, TAIL), (1.07, AMBER, IND), (.87, LAMP, MATTE)): m.cyl(.082, .05, (x0 - .012, s * .98, z), 'x', c, k, 14, bend=bend); m.cyl(.10, .02, (x0 - .006, s * .98, z), 'x', GASKET, MATTE, 14, bend=bend)
            continue
        for z, h, c, k in ((1.22, .30, RED, TAIL), (.985, .13, AMBER, IND), (.86, .09, LAMP, MATTE)) if S.n != 3 else ((1.52, .95, RED, TAIL), (.96, .13, AMBER, IND), (.84, .07, LAMP, MATTE)):
            m.box(.05, .17 if S.n != 3 else .075, h, x0 - .012 + (.03 if S.n == 3 and h > .9 else 0), s * (.98 if S.n != 3 else 1.04), z, c, k, bev=0 if lo else .02, seg=1, bend=bend)
    m.box(.05, .5, .05, x0 + (.06 if not dd else .07), 0, H - .28, RED, BRAKE, bend=bend)
    m.box(.09, 2.14, .22, x0 - .02, 0, .50, SKIRT, PAINT, bev=.04, seg=1 if lo else 2, bend=bend)
    if lo: return
    m.box(.03, .52, .13, x0 - .012, 0, .76, WHITE, MATTE, bend=bend)
    if S.n == 3: m.box(.03, 1.98, .035, x0 - .008, 0, 1.12, RED, TAIL, bend=bend); return
    m.box(.02, 1.5, .42, x0 - .004, 0, 1.12, SKIRT, PAINT, bend=bend)
    for k in range(6): m.box(.03, 1.42, .022, x0 - .018, 0, .96 + .064 * k, GREY, METAL, bend=bend)

def roof(m, x0, x1, H, dd, lo, bend=0.0, pods=()):
    L = x1 - x0; up = [(0, 0, -1)]
    if S.n == 3:   # long smooth cover over the batteries, solar panels on top
        a, b = x0 + .55, x1 - (1.9 if L > 7 else .9); c = (a + b) / 2; l = b - a; h = .26 if not dd else .10
        m.box(l, 1.95, h, c, 0, H + h / 2 - .03, WHITE if not dd else DEEP, PAINT, bev=.08 if not dd else .03, seg=1 if lo else 3, skip=up, bend=bend, taper=(.97, .93))
        k = max(2, round(l / 1.7)); w = (l - .5) / k
        for i in range(k):
            m.box(w - .10, 1.5, .02, a + .25 + (i + .5) * w, 0, H + h - .022, hx(0x1C2B45), PAINT, skip=up, bend=bend)
            if not lo:
                for q in (-.375, 0, .375): m.box(w - .12, .012, .006, a + .25 + (i + .5) * w, q, H + h - .010, hx(0x6F86A8), METAL, skip=up, bend=bend)
        return
    if S.n == 2:   # one square cooler at the back, hatches
        pods = ((x0 + 2.0, 2.9),) if not dd else ((x0 + 1.5, 1.8),)
        for (c, l) in pods:
            m.box(l, 1.95, .30, c, 0, H + .13, WHITE if not dd else POD, PAINT, bev=.03, seg=1, skip=up, bend=bend)
            if lo: continue
            for k in range(2): m.cyl(.36, .02, (c + (k - .5) * l * .46, 0, H + .285), 'z', GREY, METAL, 18, bend=bend); m.cyl(.09, .03, (c + (k - .5) * l * .46, 0, H + .29), 'z', GASKET, METAL, 10, bend=bend)
            for s in (1, -1):
                for k in range(5): m.box(l * .16, .02, .16, c + (k - 2) * l * .19, s * .98, H + .14, GREY, METAL, bend=bend)
        if not lo:
            for x in ((x0 + 4.9, x1 - 3.6, x1 - 1.9) if L > 8 else (x1 - 1.2,)): m.box(.8, .8, .06, x, 0, H + .02, POD if not dd else DEEP, PAINT, bev=.02, seg=1, skip=up, bend=bend)
            for s in (1, -1): m.box(L - 1.0, .03, .03, (x0 + x1) / 2, s * .98, H + .012, POD, METAL, skip=up, bend=bend)
        return
    for (c, l) in pods:
        m.box(l, 1.7, .24, c, 0, H + .10, POD, PAINT, bev=.07, seg=1 if lo else 3, skip=[(0, 0, -1)], bend=bend, taper=(.95, .92))
        if lo: continue
        for s in (1, -1):
            for k in range(3): m.cyl(.17, .02, (c + (k - 1) * l * .27, s * .38, H + .225), 'z', GREY, METAL, 14, bend=bend)
            m.box(l * .8, .02, .07, c, s * .83, H + .09, GREY, METAL, bend=bend)
    if not lo:
        for x in ((x0 + 1.3, x1 - 2.4) if x1 - x0 > 8 else ()): m.box(.75, .75, .05, x, 0, H + .015, POD if not dd else DEEP, PAINT, bev=.02, seg=1, skip=[(0, 0, -1)], bend=bend)

def bellows(m, xa, xb, H, lo):
    n = 6 if lo else 16
    for k in range(n):
        def ring(i):
            t = i / n; x = xa + (xb - xa) * t; o = (.0 if i % 2 else .075) + .02
            return x, HW - .03 - o, Z0 + .08 + o, H - .06 - o, t
        a, b = ring(k), ring(k + 1)
        def pts(r):
            x, y, z0, z1, t = r; c = .2
            return [Vector((x, y, z0)), Vector((x, y, z1 - c)), Vector((x, y - c, z1)), Vector((x, -y + c, z1)), Vector((x, -y, z1 - c)), Vector((x, -y, z0))], t
        (pa, ta), (pb, tb) = pts(a), pts(b)
        for i in range(5): m.f.append(([pa[i], pb[i], pb[i + 1], pa[i + 1]], hx(0x454B52) if k % 2 else hx(0x33383E), MATTE, 0, (ta, tb, tb, ta)))

def build(kind, lo, style=1):
    global S; S = STYLES[style]; m = Model(); meta = {}; sit, stand = [], []
    if kind == "SD":
        x0, x1, H, ax, drs = -6, 6, 2.98, [3.45, -2.95], [4.9, -.45] if style < 3 else [4.9, .35, -4.55]
        shell(m, x0, x1, H, ax, drs, [(1.30, 2.48)], lo=lo); 
        if not lo: sit, stand = interior(m, x0, x1, H, drs, ax, True, True)
        roof(m, x0, x1, H, False, lo, pods=[(1.2, 2.9), (-3.6, 2.2)]); nose(m, x1, H, False, lo); tail(m, x0, H, False, lo)
        meta = dict(len=12, x0=x0, x1=x1, axles=ax, hitch=0, sg=[2.70, 1.5, .235])
    elif kind == "DD":
        x0, x1, H, ax, drs = -5.65, 5.65, 4.38, [3.1, -2.5], [4.55, -.6]
        shell(m, x0, x1, H, ax, drs, [(1.28, 2.18), (2.78, 3.88)], dd=True, lo=lo)
        if not lo: sit, stand = interior(m, x0, x1, H, drs, ax, True, True, deck2=2.42)
        roof(m, x0, x1, H, True, lo); nose(m, x1, H, True, lo); tail(m, x0, H, True, lo)
        meta = dict(len=11.3, x0=x0, x1=x1, axles=ax, hitch=0, sg=[2.52, 1.7, .26])
    else:
        x0, x1, H, ax, drs = -5.8, 5.8, 2.98, [3.25, -3.1], [4.7, -.6]
        shell(m, x0, x1, H, ax, drs, [(1.30, 2.48)], rear=False, lo=lo); roof(m, x0, x1, H, False, lo, pods=[(1.2, 2.9)]); nose(m, x1, H, False, lo)
        t0, t1, tx, td = -12.5, -6.95, -10.9, [-8.75]
        shell(m, t0, t1, H, [tx], td, [(1.30, 2.48)], front=False, rear=True, lo=lo, bend=1.0); roof(m, t0, t1, H, False, lo, bend=1.0, pods=[(-9.8, 2.4)]); tail(m, t0, H, False, lo, bend=1.0)
        if not lo: A, B = interior(m, x0, x1, H, drs, ax, True, False), interior(m, t0, t1, H, td, [tx], False, True, bend=1.0); sit, stand = A[0] + B[0], A[1] + B[1]
        bellows(m, x0, t1, H, lo); wheel(m, tx, 3, lo, 1.0)
        meta = dict(len=18.3, x0=t0, x1=x1, axles=ax + [tx], hitch=(x0 + t1) / 2, sg=[2.70, 1.5, .235])
    wheel(m, meta["axles"][0], 1, lo); wheel(m, meta["axles"][1], 2, lo)
    # where the number plates go: laid on the finished body
    tree = BVHTree.FromPolygons([p for f in m.f for p in f[0]], [list(range(a, a + n)) for a, n in spans(m.f)])
    hit = lambda o, d: tree.ray_cast(Vector(o), Vector(d), 60)[0]
    z, w, h = meta.pop("sg"); a, c = [max(hit((30, y, q), (-1, 0, 0)).x for y in (0, w / 2, -w / 2)) for q in (z - h / 2, z + h / 2)]
    mid = max(hit((30, y, z), (-1, 0, 0)).x for y in (0, w / 4, w / 2, -w / 4)) - (a + c) / 2
    meta["sign"] = [round((a + c) / 2 + max(0, mid) + .008, 3), z, w, h]; meta["tilt"] = round(-math.atan2(a - c, h), 3)
    d = drs[0]; zs = 2.45 if kind != "DD" else 2.50; meta["side"] = [d, round(hit((d, 9, zs), (0, -1, 0)).y + .012, 3), zs]
    zr = 2.68 if kind != "DD" else 2.45; meta["rear"] = [round(hit((-30, .62, zr), (1, 0, 0)).x - .015, 3), zr]
    if not lo: meta["sit"], meta["stand"] = [[round(v, 2) for v in p] for p in sit], [[round(v, 2) for v in p] for p in stand]
    return m, meta

def spans(f):
    a = 0
    for q in f: yield a, len(q[0]); a += len(q[0])

# ---- shading and export ----
def finish(m, ang=38, rays=72, ground=True, ao_min=.22, ao_reach=2.6, scale=2000.0):
    faces = m.f; V = []; F = []; idx = {}
    for pts, *_ in faces:
        F.append([idx.setdefault((round(p.x, 4), round(p.y, 4), round(p.z, 4)), len(idx)) for p in pts])
    V = [None] * len(idx)
    for k, i in idx.items(): V[i] = Vector(k)
    nrm, area = [], []
    for f in F:
        n = Vector()
        for i in range(len(f)): n += V[f[i]].cross(V[f[(i + 1) % len(f)]])
        area.append(n.length / 2); nrm.append(n.normalized() if n.length > 1e-12 else Vector((0, 0, 1)))
    by = [[] for _ in V]
    for fi, f in enumerate(F):
        for i in f: by[i].append(fi)
    cosA = math.cos(math.radians(ang))
    op = [f for f, q in zip(F, faces) if q[2] != GLASS and len(set(f)) > 2]
    n0 = len(V); GV = V + ([Vector((-60, -60, 0)), Vector((60, -60, 0)), Vector((60, 60, 0)), Vector((-60, 60, 0))] if ground else [])
    bvh = BVHTree.FromPolygons(GV, op + ([[n0, n0 + 1, n0 + 2, n0 + 3]] if ground else []))
    random.seed(4); dirs = []
    for i in range(rays):
        u = (i + .5) / rays; a = i * 2.399963; r = math.sqrt(u); dirs.append((r * math.cos(a), r * math.sin(a), math.sqrt(1 - u)))
    cache = {}
    def ao(p, n, k):
        if k in cache: return cache[k]
        t = n.orthogonal().normalized(); b = n.cross(t); o = p + n * .012; s = 0
        for dx, dy, dz in dirs:
            h = bvh.ray_cast(o, t * dx + b * dy + n * dz, ao_reach)
            s += 1 if h[0] is None else min(1, h[3] / ao_reach) ** .7
        cache[k] = s / rays; return cache[k]
    vb, vmap, opaque, glass, box = bytearray(), {}, [], [], None
    for fi, (f, (pts, col, mat, part, bend)) in enumerate(zip(F, faces)):
        if area[fi] < 1e-8: continue
        ids = []
        for c, i in enumerate(f):
            n = Vector()
            for g in by[i]:
                if faces[g][2] in (GLASS,) and mat != GLASS: continue
                if nrm[g].dot(nrm[fi]) > cosA: n += nrm[g] * area[g]
            n = n.normalized() if n.length > 1e-9 else nrm[fi]
            nk = (round(n.x * 24), round(n.y * 24), round(n.z * 24)); a = ao(V[i], n, (i, nk))
            a = max(0, min(1, ao_min + (1 - ao_min) * a)); bw = bend[c] if isinstance(bend, tuple) else bend
            p = V[i]; q = tuple(int(round(v * scale)) for v in p); assert all(abs(v) < 32767 for v in q), p
            rec = struct.pack("<4h4b4B4B", *q, 0, *(int(round(v * 127)) for v in n), 0, *col, int(a * 255), mat, part, int(round(bw * 255)), 0)
            if rec not in vmap: vmap[rec] = len(vmap); vb += rec
            ids.append(vmap[rec])
        # triangulate (robust for the n-gons round the wheel arches)
        if len(f) == 3: tr = [(0, 1, 2)]
        elif len(f) == 4: tr = [(0, 1, 2), (0, 2, 3)]
        else:
            from mathutils.geometry import tessellate_polygon
            tr = [t for t in tessellate_polygon([[V[i] for i in f]])]
            fixed = []
            for t in tr:
                g = (V[f[t[1]]] - V[f[t[0]]]).cross(V[f[t[2]]] - V[f[t[0]]]); fixed.append(t if g.dot(nrm[fi]) >= 0 else (t[0], t[2], t[1]))
            tr = fixed
        for t in tr: (glass if mat == GLASS else opaque).extend(ids[k] for k in t)
    assert len(vmap) < 65536
    return bytes(vb), len(vmap), opaque, glass

def pack(models, path):
    """File: "KB3E", length of the header, header (JSON), then per model the vertices and triangles, laid out so that they pack
    well: number by number over all vertices (positions as steps from the vertex before, low and high bytes apart), triangles as
    distance back from the newest vertex (0 = a new one)."""
    head, blob = {}, bytearray()
    for name, (vb, nv, op, gl, meta) in models.items():
        order, seen = [], {}
        for i in op + gl:
            if i not in seen: seen[i] = len(order); order.append(i)
        rows = [struct.unpack_from("<4h4b4B4B", vb, i * 20) for i in order]; a = len(blob)
        for k in range(3):
            p, d = 0, []
            for q in rows: d.append((q[k] - p) & 0xffff); p = q[k]
            d = [((v << 1) ^ (0xffff if v & 0x8000 else 0)) & 0xffff for v in d]
            blob += bytes(v & 255 for v in d) + bytes(v >> 8 for v in d)
        for k in (4, 5, 6): blob += bytes(q[k] & 255 for q in rows)
        for k in (8, 9, 10, 11, 12, 13, 14): blob += bytes(q[k] for q in rows)
        hw, c = 0, []
        for i in op + gl:
            v = hw - seen[i]; c.append(v); hw += v == 0
        blob += bytes(v & 255 for v in c) + bytes(v >> 8 for v in c)
        head[name] = dict(a=a, nv=len(rows), no=len(op), ng=len(gl), **meta); print(name, "verts", len(rows), "tris", (len(op) + len(gl)) // 3, "glass", len(gl) // 3)
    j = json.dumps(head, separators=(",", ":")).encode(); j += b" " * (-len(j) % 4)
    open(path, "wb").write(b"KB3E" + struct.pack("<I", len(j)) + j + bytes(blob)); print(path, 8 + len(j) + len(blob))

if __name__ == "__main__":
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    out = {}
    for k in ("SD", "DD", "BD"):
        for st in (1, 2, 3):
            for lo in (False, True): m, meta = build(k, lo, st); out[k + ("" if st == 1 else str(st)) + ("lo" if lo else "")] = (*finish(m, rays=40 if lo else 72), meta)
    out.update(people())
    import importlib.util, os; sp = importlib.util.spec_from_file_location("scenery", os.path.join(os.path.dirname(os.path.abspath(__file__)), "scenery.py")); sc = importlib.util.module_from_spec(sp); sp.loader.exec_module(sc); out.update(sc.build(sys.modules[__name__]))
    pack(out, OUT + "/models3d.bin")

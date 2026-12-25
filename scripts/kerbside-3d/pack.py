# Pictures for the 3D city: facades, roofs and ground (city-*.webp), what each spot is (city-mask.webp), trees (trees-*.webp)
# python pack.py <tiles> <trees> <out>
import sys; import numpy as np; from PIL import Image; from scipy import ndimage as ndi
d, tr, out = sys.argv[1:4]
L = ["hdbwin","hdbcorr","gable","condo","office","ribbon","landed","shophouse","factory","school","voiddeck","shops","lobby","base","roof","clay","metal","grass","asphalt","paving","plain","scrub","water","hdbnew","condonew","bands","grid","carpark","mall","roofdeck","clouds"]
n = len(L)
def clouds(S=1024):                 # the sky over the town, looking up (edge = horizon): red = cloud, green = how sunlit, blue = skyline
    r = np.random.RandomState(5); y, x = np.mgrid[0:S, 0:S] / S * 2 - 1; rr = np.hypot(x, y); el = 1 - np.clip(rr, 0, 1); f = np.zeros((S, S)); g = np.zeros((S, S)); u = x / (.22 + el * 1.6) * 1.7; v = y / (.22 + el * 1.6) * 1.7
    for o in range(6): t = r.rand(64, 64); a = .5 ** o; k = 2 ** o; f += a * ndi.map_coordinates(t, [(v * k * 2.2 + 31) % 63, (u * k * 2.2 + 17) % 63], order=1, mode="grid-wrap"); g += a * ndi.map_coordinates(t, [(v * k * 2.2 + 31 + .22) % 63, (u * k * 2.2 + 17 + .22) % 63], order=1, mode="grid-wrap")
    c = np.clip((f / 1.97 - .47) / .17, 0, 1); c = c * c * (3 - 2 * c); lit = np.clip(.62 + (g - f) * 1.6 + .25 * (1 - c), 0, 1); an = np.arctan2(y, x); sk = r.rand(140); sk2 = r.rand(61); h = .012 + .055 * sk[((an + np.pi) / 6.2832 * 139.99).astype(int)] ** 2 + .05 * (sk2[((an + np.pi) / 6.2832 * 60.99).astype(int)] > .84); s = (el < h).astype(float)
    return Image.fromarray((np.dstack([c, lit, s]) * 255).astype("u1")).resize((512, 512), Image.LANCZOS)
P = {k: (clouds() if k == "clouds" else Image.open(f"{d}/{k}.png").convert("RGB")) for k in L}
for S, q in ((512, 80), (256, 80)):
    c = Image.new("RGB", (S, S * n)); [c.paste(P[k].resize((S, S), Image.LANCZOS), (0, i * S)) for i, k in enumerate(L)]; c.save(f"{out}/city-{S}.webp", quality=q, method=6)
m = Image.new("L", (256, 256 * n))
for i, k in enumerate(L):
    if k not in ("water", "clouds"): m.paste(Image.open(f"{d}/{k}_m.png").convert("L").resize((256, 256), Image.BOX), (0, i * 256))
m.convert("RGB").save(f"{out}/city-mask.webp", quality=60, method=6)
# trees: 8 kinds across, 5 heights of view down; colour bled past the edges so that no dark rims appear
K = ["rain", "angsana", "mahogany", "tembusu", "slim", "flower", "palm", "shrub"]
def bleed(a):
    f = a[..., 3] > 40; i = ndi.distance_transform_edt(~f, return_distances=False, return_indices=True); return a[..., :3][tuple(i)]
for C in (256, 128):
    c = np.zeros((5 * C, 8 * C, 4), "u1"); s = np.zeros((5 * C, 8 * C, 3), "u1")
    for i, k in enumerate(K):
        for e in range(5):
            a = np.asarray(Image.open(f"{tr}/{k}_{e}_c.png").convert("RGBA")); b = np.asarray(Image.open(f"{tr}/{k}_{e}_n.png").convert("RGBA")); al = Image.fromarray(a[..., 3]).resize((C, C), Image.BOX)
            y, x = e * C, i * C; c[y:y + C, x:x + C, :3] = np.asarray(Image.fromarray(bleed(a)).resize((C, C), Image.BOX)); c[y:y + C, x:x + C, 3] = np.asarray(al); s[y:y + C, x:x + C] = np.asarray(Image.fromarray(bleed(b)).resize((C, C), Image.BOX))
    Image.fromarray(np.vstack([c[..., :3], s, np.repeat(c[..., 3:], 3, 2)])).save(f"{out}/trees-{C}.webp", quality=82, method=6)      # colour, shape, outline below each other

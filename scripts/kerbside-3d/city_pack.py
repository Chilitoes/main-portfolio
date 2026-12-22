import sys, json; from PIL import Image
d, out = sys.argv[1:3]
L = ["hdbwin","hdbcorr","gable","condo","office","ribbon","landed","shophouse","factory","school","voiddeck","shops","lobby","base","roof","clay","metal","grass","asphalt","paving","plain","scrub","water"]
n = len(L)
for S, q in ((512, 80), (256, 80)):
    c = Image.new("RGB", (S, S * n))
    for i, k in enumerate(L): c.paste(Image.open(f"{d}/{k}.png").convert("RGB").resize((S, S), Image.LANCZOS), (0, i * S))
    c.save(f"{out}/city-{S}.webp", quality=q, method=6)
m = Image.new("L", (256, 256 * n))
for i, k in enumerate(L):
    if k != "water": m.paste(Image.open(f"{d}/{k}_m.png").convert("L").resize((256, 256), Image.BOX), (0, i * 256))
m.convert("RGB").save(f"{out}/city-mask.webp", quality=60, method=6)
for i, k in enumerate(L):
    a = Image.open(f"{d}/{k}.png").convert("RGB").resize((1, 1), Image.BOX).getpixel((0, 0)); print(k, "#%02x%02x%02x" % a, end="  ")

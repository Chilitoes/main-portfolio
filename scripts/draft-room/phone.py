# phone versions of the night maps, rooms and facades: half the pixels, which is the size phones draw them at
import os, sys
from PIL import Image
S = os.path.join(sys.argv[1] if len(sys.argv) > 1 else '.', 'room/')
for n in ['map/' + k for k in 'abcdefgh'] + ['city/rooms', 'city/facade']:
    i = Image.open(S + n + '.webp').convert('RGB')
    i.resize((round(i.width / 2), round(i.height / 2)), Image.LANCZOS).save(S + n + '-s.webp', quality=82, method=6)
    print(n, os.path.getsize(S + n + '-s.webp') // 1024)

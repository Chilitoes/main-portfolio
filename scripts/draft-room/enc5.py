# files 27..84 of the city: post5 frames 1..58.  usage: enc5.py <pngdir> <outdir> W H Q
import os,sys
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
S,O,W,H,Q=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:6])
def j(n):
    o=f'{O}/{26+n}.webp'; q=Q if n<46 else Q+(n-45)*2; Image.open(f'{S}/f{n:03d}.png').convert('RGB').resize((W,H),3).save(o,quality=min(q,Q+20),method=6); return os.path.getsize(o)
if __name__=='__main__':
    with ProcessPoolExecutor(3) as ex: R=list(ex.map(j,range(1,59)))
    print(O,len(R),sum(R)//1024,'KB, largest',max(R)//1024)

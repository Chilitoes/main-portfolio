# the city as 89 files: city4 frames 0..52, then city5 frames 1..36 (the photograph itself is drawn live).  usage: enc6.py <pngA> <pngB> <outdir> W H Q
import os,sys
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
A,B,O,W,H,Q=*sys.argv[1:4],*map(int,sys.argv[4:7]); F=[f'{A}/f{n:03d}.png' for n in range(53)]+[f'{B}/f{n:03d}.png' for n in range(1,37)]
def j(a): k,f=a; o=f'{O}/{k}.webp'; Image.open(f).convert('RGB').resize((W,H),3).save(o,quality=Q,method=6); return os.path.getsize(o)
if __name__=='__main__':
    os.makedirs(O,exist_ok=True)
    with ProcessPoolExecutor(2) as ex: R=list(ex.map(j,enumerate(F)))
    print(O,len(R),sum(R)//1024,'KB')

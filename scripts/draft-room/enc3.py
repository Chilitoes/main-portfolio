import os,sys
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
S,O,W,H,Q=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:6]); F=list(range(0,51,2))+list(range(51,86))
def j(a):
    k,n=a; o=f'{O}/{k}.webp'; Image.open(f'{S}/f{n:03d}.png').convert('RGB').resize((W,H),3).save(o,quality=Q if n<75 else Q+int((n-74)*2.6),method=6); return os.path.getsize(o)
if __name__=='__main__':
    os.makedirs(O,exist_ok=True)
    with ProcessPoolExecutor(3) as ex: R=list(ex.map(j,enumerate(F)))
    print(O,len(R),sum(R)//1024,'KB')

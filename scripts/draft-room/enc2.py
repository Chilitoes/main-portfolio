import sys,glob,os
from PIL import Image
import numpy as np
from concurrent.futures import ProcessPoolExecutor
S,D,Q=sys.argv[1],sys.argv[2],int(sys.argv[3]); os.makedirs(D,exist_ok=True)
def j(f):
    im=Image.open(f); a=np.asarray(im)[...,3]; n=int(os.path.basename(f)[1:4]); o=f'{D}/{n}.webp'
    if a.min()>=250: im.convert('RGB').save(o,quality=Q,method=5)
    else:      # colour under see-through parts is blended by the page: store it multiplied
        b=np.asarray(im).copy(); Image.fromarray(b).save(o,quality=Q,alpha_quality=85,method=5,exact=False)
    return os.path.getsize(o),int(a.min())
if __name__=='__main__':
    with ProcessPoolExecutor(3) as ex: R=list(ex.map(j,sorted(glob.glob(S+'/f*.png'))))
    print(D,len(R),'KB',sum(r[0] for r in R)//1024,'max',max(r[0] for r in R)//1024,'first see-through',[i for i,r in enumerate(R) if r[1]<250][:1])

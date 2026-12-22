# city6 pictures -> web files: <out>/<n>.webp (picture) and <out>/d<n>.webp (depth, 8 bit, logarithmic 4..4000 m)
# usage: post6.py <exrdir> <outdir> W H Q dw dh [list]
import sys,os,glob,numpy as np,cv2,OpenEXR
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
from post import tone,srgb
S,O=sys.argv[1:3]; W,H,Q,dw,dh=map(int,sys.argv[3:8]); os.makedirs(O,exist_ok=True)
def one(f):
    cv2.setNumThreads(1); n=int(os.path.basename(f)[1:4]); c={k:v for p in OpenEXR.File(f).parts for k,v in p.channels.items()}; k=next(x for x in c if 'Combined' in x); z=next(x for x in c if 'Depth' in x); im=c[k].pixels.astype(np.float32)[...,:3][...,::-1]; d=c[z].pixels.astype(np.float32); d=d[...,0] if d.ndim>2 else d; h=im.shape[0]
    hi=np.minimum(np.maximum(im-.9,0),6); im=im+sum(cv2.GaussianBlur(hi,(0,0),h*s)*w for s,w in ((.006,.16),(.02,.07),(.06,.035)))
    r=np.clip(srgb(tone(im)),0,1); r=cv2.resize(r.astype(np.float32),(W,H),interpolation=cv2.INTER_AREA); r=r+(np.random.default_rng(1).random(r.shape[:2])[...,None]-.5)/255
    Image.fromarray((np.clip(r,0,1)*255+.5).astype(np.uint8)[...,::-1]).save(f'{O}/{n}.webp',quality=Q,method=6)
    ys=((np.arange(dh)+.5)*h/dh).astype(int); xs=((np.arange(dw)+.5)*d.shape[1]/dw).astype(int); d=d[ys][:,xs]; e=np.clip(np.log(np.clip(d,4,4000)/4)/np.log(1000)*255+.5,0,255).astype(np.uint8)
    Image.fromarray(np.dstack([e]*3)).save(f'{O}/d{n}.webp',lossless=True,quality=80,method=5); return os.path.getsize(f'{O}/{n}.webp'),os.path.getsize(f'{O}/d{n}.webp')
if __name__=='__main__':
    L=[int(x) for x in sys.argv[8].split(',')] if len(sys.argv)>8 else None; fs=[f for f in sorted(glob.glob(S+'/f*.exr')) if not L or int(os.path.basename(f)[1:4]) in L]
    with ProcessPoolExecutor(int(os.environ.get("J","3"))) as ex: R=list(ex.map(one,fs))
    print(O,len(R),'pictures',sum(a for a,_ in R)//1024,'KB, depth',sum(b for _,b in R)//1024,'KB')

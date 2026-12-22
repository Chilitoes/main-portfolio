import sys,os,glob,numpy as np,subprocess
os.environ['OPENCV_IO_ENABLE_OPENEXR']='1'
import cv2
from concurrent.futures import ProcessPoolExecutor
def tone(x): x=np.maximum(x,0); return np.where(x<.6,x,.6+.4*(1-np.exp(-(x-.6)/.4)))
def srgb(x): return np.where(x<.0031308,x*12.92,1.055*np.power(np.maximum(x,1e-9),1/2.4)-.055)
def one(a):
    f,o=a; import OpenEXR; im=OpenEXR.File(f).channels()["RGBA"].pixels.astype(np.float32)[...,[2,1,0,3]]; c,al=im[...,:3],np.clip(im[...,3:],0,1); h=c.shape[0]
    hi=np.minimum(np.maximum(c-.9,0),6); g=sum(cv2.GaussianBlur(hi,(0,0),h*s)*w for s,w in ((.006,.16),(.02,.07),(.06,.035))); c=c+g
    r=srgb(tone(c)); r=np.clip(r,0,1); out=np.dstack([r,al]); rng=np.random.default_rng(1); out[...,:3]+= (rng.random(r.shape[:2])[...,None]-.5)/255
    cv2.imwrite(o,(np.clip(out,0,1)*255+.5).astype(np.uint8)); return o
if __name__=='__main__':
    s,d=sys.argv[1:3]; os.makedirs(d,exist_ok=True); fs=sorted(glob.glob(s+'/f*.exr')); 
    with ProcessPoolExecutor(int(os.environ.get("J","3"))) as ex: list(ex.map(one,[(f,f'{d}/{os.path.basename(f)[:-4]}.png') for f in fs]))
    if len(sys.argv)>3:
        cols=int(sys.argv[3]); w=int(sys.argv[4]); T=[]
        for f in fs: i=cv2.imread(f'{d}/{os.path.basename(f)[:-4]}.png',cv2.IMREAD_UNCHANGED).astype(np.float32); a=i[...,3:]/255; i=i[...,:3]+(1-a)*np.array([60,40,90],np.float32); i=np.clip(cv2.resize(i,(w,int(i.shape[0]*w/i.shape[1])),interpolation=cv2.INTER_AREA),0,255).astype(np.uint8).copy(); cv2.putText(i,os.path.basename(f)[1:4],(8,24),0,.7,(0,255,255),2); T.append(i)
        while len(T)%cols: T.append(T[0]*0)
        cv2.imwrite(d+'/sheet.jpg',np.vstack([np.hstack(T[k:k+cols]) for k in range(0,len(T),cols)]),[1,90])

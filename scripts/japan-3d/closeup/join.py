# colour x light -> one picture per piece.  python join.py <folder> <out> <code> ...
import sys,numpy as np,cv2,os,shutil
from PIL import Image
cv2.setNumThreads(2); D,O=sys.argv[1:3]; os.makedirs(O,exist_ok=True)
L2=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4); S2=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.maximum(c,0)**(1/2.4)-.055)
for c in sys.argv[3:]:
    a=L2(cv2.imread(f'{D}/{c}-a.png')[...,::-1].astype(np.float32)/255); l=cv2.imread(f'{D}/{c}-l.png',-1).astype(np.float32)/65535; m=np.load(f'{D}/{c}-h.npz')['m']>200
    flat=np.percentile(l[m],70); l=l/flat*.93; t=np.clip((l-.10)/.88,0,1); t=t*t*(3-2*t); sh=np.array([.60,.66,.80])*.52
    x=a*(sh+(np.array([1.03,1.0,.96])-sh)*t[...,None])*(.70+.36*np.clip(l,0,1.25))[...,None]
    x=S2(np.clip(x,0,1)); k=cv2.erode(m.astype(np.uint8),np.ones((3,3))); # colour runs past the edge so that no seam shows
    dd,lb=cv2.distanceTransformWithLabels(1-k,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); ys,xs=np.where(k>0); near=np.zeros((lb.max()+1,2),np.int32); near[lb[ys,xs]]=np.stack([ys,xs],1); q=near[lb]; x=np.where(((dd>0)&(dd<24))[...,None],x[q[...,0],q[...,1]],x); x[dd>=24]=.8
    Image.fromarray((x*255+.5).clip(0,255).astype(np.uint8)).save(f'{O}/{c}.webp',quality=74,method=5); d=cv2.imread(f'{D}/{c}-d.png')[...,::-1]; Image.fromarray(d).save(f'{O}/{c}-d.webp',quality=92,method=5); shutil.copy(f'{D}/{c}.bin.gz',f'{O}/{c}.bin.gz'); print(c,[os.path.getsize(f'{O}/{c}{e}')//1024 for e in ('.webp','-d.webp','.bin.gz')],flush=True)

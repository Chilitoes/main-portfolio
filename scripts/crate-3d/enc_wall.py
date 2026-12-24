# The shelf's two light pictures: python3 enc_wall.py <folder with day/ and eve/> <vinyl/crate3d>. K as in dig3d.js.
import numpy as np, cv2, sys, shutil
from PIL import Image
cv2.setNumThreads(2); I,O=sys.argv[1:3]
for d,K,n in (('day',2.6,'wall-light'),('eve',1.5,'wall-light-eve')):
    L=np.load(f'{I}/{d}/light.npy').astype(np.float32); print(d,np.percentile(L[...,:3][L[...,3]>.5].mean(-1),[1,50,99]))
    f=cv2.fastNlMeansDenoisingColored((np.clip(L[...,:3]/K,0,1)**.5*255).astype(np.uint8),None,2.2,2.2,5,13); f=cv2.GaussianBlur(f,(0,0),1.1); Image.fromarray(f).resize((1536,1536),Image.LANCZOS).save(f'{O}/{n}.webp',quality=78,method=6)
shutil.copy(f'{I}/day/wall.bin.gz',f'{O}/wall.bin.gz')

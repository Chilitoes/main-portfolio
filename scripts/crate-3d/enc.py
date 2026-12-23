# Pictures for the page: light, room reflection (4 levels of roughness, one under the other), woods.
import numpy as np, cv2, sys, os
from PIL import Image
cv2.setNumThreads(2); I,O=sys.argv[1:3]; os.makedirs(O,exist_ok=True)
L=np.load(I+'/light.npy').astype(np.float32); a=L[...,3]; L=L[...,:3]
print('light pct',np.percentile(L[a>.5].mean(-1),[1,25,50,75,95,99.5]))
K=float(sys.argv[3]); E=float(sys.argv[4])
f=np.clip(L/K,0,1)**.5
f=cv2.fastNlMeansDenoisingColored((f*255).astype(np.uint8),None,2.2,2.2,5,13)
Image.fromarray(f).save(O+'/light.webp',quality=88,method=6)
e=np.load(I+'/env.npy').astype(np.float32); print('env pct',np.percentile(e.mean(-1),[1,25,50,75,95,99.5,100]))
e=np.minimum(e,60); out=[]
h=256; base=cv2.resize(e,(512,256),interpolation=cv2.INTER_AREA)
# blur on the sphere: average of directions in a lobe, on a small picture
def blur(src,ang):
    hh,ww=64,128; s=cv2.resize(src,(ww,hh),interpolation=cv2.INTER_AREA); th=(np.arange(hh)+.5)/hh*np.pi; ph=(np.arange(ww)+.5)/ww*2*np.pi
    d=np.stack([np.sin(th)[:,None]*np.cos(ph)[None],np.cos(th)[:,None]*np.ones(ww)[None],np.sin(th)[:,None]*np.sin(ph)[None]],-1).reshape(-1,3).astype(np.float32); w=np.repeat(np.sin(th),ww).astype(np.float32)
    k=np.exp((d@d.T-1)/(ang*ang))*w[None]; r=(k@s.reshape(-1,3))/k.sum(1,keepdims=True); return cv2.resize(r.reshape(hh,ww,3).astype(np.float32),(512,256),interpolation=cv2.INTER_CUBIC)
for ang in (0,.09,.22,.5): out.append(base if ang==0 else blur(e,ang))
q=np.clip(np.concatenate(out)/E,0,1)**.5; Image.fromarray((q*255+.5).astype(np.uint8)).save(O+'/room.webp',quality=90,method=6)
for n in ('oak','walnut'): Image.open(f'{I}/{n}.png').convert('RGB').resize((2048,1024),Image.LANCZOS).save(f'{O}/{n}.webp',quality=80,method=6)
os.system(f'ls -la {O}')

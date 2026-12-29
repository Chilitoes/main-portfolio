# Pictures for the page: python enc.py <bake folder> <portfolio/lab>. K, E as in lab.js.
import numpy as np, cv2, sys, os, shutil
from PIL import Image
cv2.setNumThreads(2); I,O=sys.argv[1:3]; os.makedirs(O,exist_ok=True); K,E=2.0,24.0
for n in ('c0','c1','m0','m1','n0','n1','floor'):
    L=np.load(f'{I}/{n}.npy').astype(np.float32); a=L[...,3]; L=L[...,:3]; m=L[a>.5].mean(-1); print(n,L.shape,np.percentile(m,[1,25,50,75,95,99.5]).round(3),'used',round(float((L.sum(-1)>0).mean()),2))
    f=(np.clip(L/K,0,1)**.5*255).astype(np.uint8); f=cv2.fastNlMeansDenoisingColored(f,None,3,3,5,13) if n!='floor' else cv2.GaussianBlur(f,(0,0),2.5); f=cv2.resize(f,(1536,1536),interpolation=cv2.INTER_AREA) if n[0]=='n' else f; Image.fromarray(f).save(f'{O}/{n}.webp',quality=84,method=6)
    if n!='floor': Image.fromarray(f).resize((1024,1024),Image.LANCZOS).save(f'{O}/{n}-s.webp',quality=86,method=6)
e=np.minimum(np.load(I+'/env.npy').astype(np.float32),80); print('env',np.percentile(e.mean(-1),[25,50,95,99.5,100]).round(3)); out=[]
def blur(src,ang):
    hh,ww=64,128; s=cv2.resize(src,(ww,hh),interpolation=cv2.INTER_AREA); th=(np.arange(hh)+.5)/hh*np.pi; ph=(np.arange(ww)+.5)/ww*2*np.pi
    d=np.stack([np.sin(th)[:,None]*np.cos(ph)[None],np.cos(th)[:,None]*np.ones(ww)[None],np.sin(th)[:,None]*np.sin(ph)[None]],-1).reshape(-1,3).astype(np.float32); w=np.repeat(np.sin(th),ww).astype(np.float32)
    k=np.exp((d@d.T-1)/(ang*ang))*w[None]; r=(k@s.reshape(-1,3))/k.sum(1,keepdims=True); return cv2.resize(r.reshape(hh,ww,3).astype(np.float32),(512,256),interpolation=cv2.INTER_CUBIC)
for ang in (0,.10,.24,.52): out.append(cv2.resize(e,(512,256),interpolation=cv2.INTER_AREA) if ang==0 else blur(e,ang))
Image.fromarray((np.clip(np.concatenate(out)/E,0,1)**.5*255+.5).astype(np.uint8)).save(f'{O}/studio.webp',quality=88,method=6); shutil.copy(f'{I}/server.bin.gz',f'{O}/server.bin.gz')

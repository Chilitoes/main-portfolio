# light pictures of the darkroom bench: ldk.webp (quiet room; on the patches: how much the bench shades them), ldr.webp (red lamp)
import numpy as np, sys
from PIL import Image
from scipy.ndimage import median_filter
D=sys.argv[1]; q,r,n=[np.load(f'{D}/{k}.npy') for k in 'qrn']
m=n.sum(-1)>1e-4; ratio=np.clip(q.mean(-1)/np.maximum(n.mean(-1),1e-4),0,1)
f=lambda a:np.stack([median_filter(a[...,c],3) for c in range(3)],-1)
e=lambda a:(np.clip(a/8,0,1)**(1/3)*255+.5).astype('uint8')
Q=e(f(q)); Q[m]=(ratio[m][:,None]*255+.5).astype('uint8'); Image.fromarray(Q).save(f'{D}/ldk.webp',quality=84,method=6)
Image.fromarray(e(f(r)).mean(-1).astype('uint8')).save(f'{D}/ldr.webp',quality=84,method=6); print('spill',m.mean(),'ratio',np.percentile(ratio[m],(1,20,50,90)))

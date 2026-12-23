import numpy as np; from PIL import Image, ImageFilter
a=np.load('light.npy').astype(np.float32); print(np.percentile(a[a.sum(2)>0],[1,25,50,75,90,99,99.9]))
from scipy.ndimage import gaussian_filter
m=(a.sum(2)>0).astype(np.float32)
g=np.stack([gaussian_filter(a[...,i]*m,.8) for i in range(3)],-1)/np.maximum(gaussian_filter(m,.8),1e-3)[...,None]; g=np.where(m[...,None]>0,g,a)
Image.fromarray((np.clip(np.sqrt(g/2.5),0,1)*255+.5).astype('u1')).save('light.png')

import numpy as np
from PIL import Image
from scipy.ndimage import median_filter
R=8.0
for k in range(11):
    a=np.load(f"l{k}.npy"); a=np.stack([median_filter(a[...,c],3) for c in range(3)],-1); v=np.clip(a/R,0,1)**(1/3.0); Image.fromarray((v*255+.5).astype("uint8")).save(f"l{k}.webp",quality=82,method=6); import os; print(k,os.path.getsize(f"l{k}.webp"),a.max())

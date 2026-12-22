import numpy as np,os,shutil
from PIL import Image
a=np.load('/mnt/hdd/scratch/gear/shelf.npy'); print(a.shape,a.max()); a=a[...,:3]; v=np.clip(a/8,0,1)**(1/3.0); W='/mnt/hdd/staging/wt/draft-room/room/'
Image.fromarray((v*255+.5).astype('uint8')).save(W+'lshelf.webp',quality=84,method=6); shutil.copy('/mnt/hdd/scratch/gear/gear.bin',W+'gear.bin'); shutil.copy('/mnt/hdd/scratch/room9/globe.webp',W+'globe.webp'); print(os.path.getsize(W+'lshelf.webp'))

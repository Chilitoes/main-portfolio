import os; os.environ["HF_HOME"]="/mnt/hdd/cache/huggingface"; os.environ["HF_HUB_OFFLINE"]="1"
import numpy as np,torch
from PIL import Image
from transformers import AutoModelForDepthEstimation as A
n="depth-anything/Depth-Anything-V2-Small-hf"; m=A.from_pretrained(n).eval()
im=Image.open("/mnt/hdd/staging/a3d-zoom/images/Japan/IMG_5583-1920.webp").convert("RGB")
x=(np.asarray(im.resize((1176,784),3),np.float32)/255-[.485,.456,.406])/[.229,.224,.225]; i=torch.tensor(x.transpose(2,0,1)[None],dtype=torch.float32)
with torch.no_grad(): d=m(pixel_values=i).predicted_depth[0].numpy()
np.save("photo_disp.npy",d); print(d.shape,d.min(),d.max()); v=(d-d.min())/(d.max()-d.min()); Image.fromarray((v*255).astype("uint8")).resize((960,640)).save("photo_disp.jpg")
H,W=d.shape
for y in (.6,.7,.8,.9,.99): print(y,round(float(d[int(y*H),int(.55*W)]),3))

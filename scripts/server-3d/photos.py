# The photographs that rise out of the storage: python photos.py (from the root of the repo; pillow). Six by four, in this order.
from PIL import Image
P=['images/Taiwan/IMG_4289-480.webp',
   'images/Japan/IMG_6090-480.webp',
   'images/Hong Kong/_U5A9384-480.webp',
   'images/Japan/DSC_0516-480.webp',
   'images/Japan/IMG_8970-480.webp',
   'images/China/IMG_6010-480.webp',
   'images/Japan/IMG_0393-480.webp',
   'images/China/IMG_3228-480.webp',
   'images/Japan/IMG_5583-480.webp',
   'images/Japan/_U5A6285-480.webp',
   'images/Japan/IMG_0496-480.webp',
   'images/China/IMG_8661-480.webp',
   'images/Japan/IMG_0911-480.webp',
   'images/Japan/IMG_5804 3-480.webp',
   'images/China/DSCF7305-480.webp',
   'images/Japan/IMG_2564-480.webp',
   'images/Taiwan/DSCF4224-480.webp',
   'images/Japan/IMG_2253-480.webp',
   'images/Japan/IMG_0544 2-480.webp',
   'images/Japan/IMG_2010-480.webp',
   'images/Japan/_U5A6297-480.webp',
   'images/China/IMG_3029-480.webp',
   'images/Japan/_U5A5591-480.webp',
   'images/Japan/IMG_2269-480.webp']
for w,h,name in ((288,192,'photos'),(160,107,'photos-s')):
    A=Image.new('RGB',(6*w,4*h))
    for k,f in enumerate(P):
        im=Image.open(f).convert('RGB'); W,H=im.size; cw,ch=min(W,int(H*1.5)),min(H,int(W/1.5)); A.paste(im.crop(((W-cw)//2,(H-ch)//2,(W+cw)//2,(H+ch)//2)).resize((w,h),Image.LANCZOS),((k%6)*w,(k//6)*h))
    A.save(f'portfolio/lab/{name}.webp',quality=80,method=6)

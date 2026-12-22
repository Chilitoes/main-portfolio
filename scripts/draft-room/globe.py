import json,urllib.request,numpy as np
from PIL import Image,ImageDraw,ImageFilter
U='https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_land.geojson'; g=json.load(urllib.request.urlopen(urllib.request.Request(U,headers={'User-Agent':'Mozilla/5.0'}),timeout=40))
W,H=4096,2048; m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m); P=lambda r:[((x+180)/360*W,(90-y)/180*H) for x,y in r]
for f in g['features']:
    G=f['geometry']; 
    for poly in (G['coordinates'] if G['type']=='MultiPolygon' else [G['coordinates']]):
        d.polygon(P(poly[0]),fill=255); [d.polygon(P(h),fill=0) for h in poly[1:]]
a=np.asarray(m,np.float32)/255; bl=lambda r: np.asarray(m.filter(ImageFilter.GaussianBlur(r)),np.float32)/255; co=bl(26)*(1-a); edge=np.clip(bl(3)*2,0,1)*(1-a)
rng=np.random.default_rng(3); n=np.asarray(Image.fromarray((rng.random((256,512))*255).astype(np.uint8)).resize((W,H),Image.BICUBIC),np.float32)/255-.5
sea=np.array([26,38,46.]); land=np.array([196,172,132.]); c=sea*(1+.7*co[...,None]+.10*n[...,None]); c=c*(1-a[...,None])+land*(1+.16*n[...,None])*a[...,None]; c=c*(1-.45*edge[...,None])
i=Image.fromarray(np.clip(c,0,255).astype(np.uint8)); d=ImageDraw.Draw(i,'RGBA')
for k in range(0,360,15): d.line([(k/360*W,H*.03),(k/360*W,H*.97)],fill=(214,196,160,34),width=3)
for k in range(15,180,15): d.line([(0,k/180*H),(W,k/180*H)],fill=(214,196,160,70 if k==90 else 34),width=3)
i.resize((2048,1024),Image.LANCZOS).save('/mnt/hdd/scratch/room9/globe.webp',quality=80,method=6); import os; print('globe',os.path.getsize('/mnt/hdd/scratch/room9/globe.webp'))

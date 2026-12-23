# Scanned woods (Poly Haven, CC0) -> three pictures: grain along x, evened out, graded. 120 x 60 cm
import numpy as np, cv2, json, urllib.request, os
C='/mnt/hdd/cache/polyhaven/'; H={'User-Agent':'model-build/1.0'}; g=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=100).read()
def pic(n):
    p=C+n+'_4k.jpg'
    if not os.path.exists(p): open(p,'wb').write(g(json.loads(g('https://api.polyhaven.com/files/'+n))['Diffuse']['4k']['jpg']['url']))
    return cv2.imread(p).astype(np.float32)/255
lin=lambda a:np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4); srgb=lambda a:np.where(a<=.0031308,a*12.92,1.055*np.maximum(a,1e-9)**(1/2.4)-.055)
hexl=lambda h:lin(np.array([int(h[i:i+2],16)/255 for i in (5,3,1)],np.float32))
def grade(a,mid,con,flat=.6,hue=.55):
    a=lin(a); lo=cv2.GaussianBlur(cv2.resize(a,(512,512),interpolation=3),(0,0),60); lo=cv2.resize(lo,(a.shape[1],a.shape[0])); m=a.mean((0,1)); a=a/(lo/m)**flat
    y=a.mean(2,keepdims=True); c=a/y; c=c/c.mean((0,1)); t=np.log(y/y.mean()); return np.clip(hexl(mid)*np.exp(t*con)*c**hue,0,1)
def out(a,n,w=3072,h=1536):
    b=(srgb(a)*255+.5).clip(0,255).astype('u1'); cv2.imwrite(n+'.png',cv2.resize(b,(w,h),interpolation=cv2.INTER_AREA))
oak=cv2.rotate(pic('oak_veneer_01'),cv2.ROTATE_90_CLOCKWISE)[:2048]; out(grade(oak,'#c69a66',.85),'oak')
wal=pic('american_walnut_veneer')[1024:3072]; out(grade(wal,'#5f4130',1.9,.5,.6),'walnut')
b=[cv2.resize(cv2.imread(x+'.png'),(1536,768)) for x in ('oak','walnut')]; cv2.imwrite('woods.jpg',np.vstack(b)[::1])

import numpy as np, sys
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, zoom
Z='/mnt/hdd/scratch/zoom/'; D='/mnt/hdd/scratch/combo/'; O=D+'webp/map/'; import os; os.makedirs(O,exist_ok=True)
lin=lambda f:(np.asarray(Image.open(f).convert('RGB'),np.float32)/255)**2.2
def out(a,n,s,q=82): a=np.clip(a,0,1)**(1/2.2); a+=np.random.default_rng(1).normal(0,.0022,a.shape[:2])[...,None]; im=Image.fromarray((np.clip(a,0,1)*255).astype('uint8')); im=im.resize((s,s),3) if im.width!=s else im; im.save(O+n+'.webp',quality=q,method=6); print(n,s,os.path.getsize(O+n+'.webp')//1024,'KB',flush=True)
def sky(f,exp,g1,land):
    a=lin(f); l=a.max(2,keepdims=True); lit=np.clip((l-.09)/.91,0,1); warm=np.array([1,.70,.36]); core=1-np.exp(-lit*exp); core=np.clip(core+ .9*(core-gf(core,(1.6,1.6,0))),0,1); col=core*(warm*(1-core*.30)+np.array([1,.84,.56])*core*.30)
    return np.array([.0011,.0021,.0050])+a*(1-np.clip(lit*6,0,1))*np.array([.5,.6,.9])*land+col*.95+gf(core,(7,7,0))*warm*g1
out(sky(Z+'nl9000000.png',3.2,.12,1.5),'m0',2048); out(sky(Z+'nl2200000.png',1.7,.12,1.3),'m1',2048)
b2=Image.open(D+'b2-x4.png').convert('RGB'); b2.resize((2048,2048),3).save(O+'m2.webp',quality=82,method=6)
b3=Image.open(D+'b3-x4.png').convert('RGB'); b3.resize((2048,2048),3).save(O+'m3.webp',quality=80,method=6); w=int(4096*.32); o=(4096-w)//2; b3.crop((o,o,o+w,o+w)).resize((1536,1536),3).save(O+'m4.webp',quality=78,method=6)
# clouds: warped noise that tiles
rg=np.random.default_rng(11); N=1024
def noise(p,o0=2,o1=9):
    f=np.fft.fft2(rg.normal(0,1,(N,N))); k=np.hypot(*np.meshgrid(np.fft.fftfreq(N)*N,np.fft.fftfreq(N)*N)); k[0,0]=1; f*=k**-p*(k>=o0); a=np.fft.ifft2(f).real; return (a-a.mean())/a.std()
a=noise(1.75); u,v=noise(2.1),noise(2.1); yy,xx=np.mgrid[0:N,0:N]; s=26; a=a[((yy+u*s).astype(int))%N,((xx+v*s).astype(int))%N]; b=noise(1.5,5); den=np.clip((a*.85+b*.32+.15)*.42+.30,0,1); den=den*den*(3-2*den); lit=np.clip(.5+(np.roll(den,6,0)-np.roll(den,-6,0))*2.2+.25*b*.3,0,1)
Image.fromarray((np.dstack([den,lit,gf(den,9,mode='wrap')])*255).astype('uint8')).save(O+'cloud.webp',quality=84,method=6)
for f in sorted(os.listdir(O)): print(f,os.path.getsize(O+f)//1024)
s=Image.new('RGB',(6*400,400)); [s.paste(Image.open(O+f'{n}.webp').convert('RGB').resize((400,400)),(i*400,0)) for i,n in enumerate(('m0','m1','m2','m3','m4','cloud'))]; s.save(D+'mapsheet.jpg')

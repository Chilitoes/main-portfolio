# everything the live city needs, as small web files: draft/city/*.webp|dat and draft/map/*.webp.  usage: pack8.py <outdir>
import sys,os,json,gzip,math,numpy as np
from PIL import Image; Image.MAX_IMAGE_PIXELS=None
from scipy.ndimage import distance_transform_edt as edt
D='/mnt/hdd/scratch/combo/'; O=sys.argv[1]+'/'; C=O+'city/'; M=O+'map/'; os.makedirs(C,exist_ok=True); os.makedirs(M,exist_ok=True); size=lambda p:print(os.path.basename(p),os.path.getsize(p)//1024,'KB',flush=True)
J=json.load(open(D+'rt/city.json')); raw=open(D+'rt/city.bin','rb').read()
# the boards along the canal: their box belongs behind the picture
raw=bytearray(raw); A=lambda k:np.frombuffer(raw,'<'+J['v'][k][1],int(np.prod(J['v'][k][2])),J['v'][k][0]).reshape(J['v'][k][2]); lo,sz=np.array(J['lo']),np.array(J['sz']); fP,fH,fM,bP,bH,bM=A('faceP'),A('faceH'),A('faceM'),A('boxP'),A('boxH'),A('boxM'); n=0
for i in np.where((fM[:,0]==J['mats'].index('pj'))&(np.abs(A('faceQ')[:,2])%32767<9))[0]:
    k=np.where((bM[:,0]==J['mats'].index('steel'))&(np.abs(bP[:,[0,2]].astype(int)-fP[i,[0,2]].astype(int)).max(1)<3)&(np.abs(bH[:,[0,2]].astype(int)-fH[i,[0,2]].astype(int)).max(1)<3))[0]
    for j in k: y=fP[i,1]/65535*sz[1]+lo[1]; h=bH[j,1]/65535*80; bP[j,1]=round((y+math.copysign(h+.03,y)-lo[1])/sz[1]*65535); n+=1
print('boards',n); q=A('orbR'); q[q[:,2]==J['mats'].index('red'),:2]=0; raw=bytes(raw)
# water outlines (metres) go into the same head
J['water']=[[[round(x,1),round(y,1)] for x,y in (p[:-1] if p[0]==p[-1] else p)] for p in json.load(open(D+'water.json'))]
# mean wall colour of each of the 16 facade styles
w=np.asarray(Image.open(D+'t_wall.png').convert('RGB'),np.float32)/255; w=w**2.2; h=w.shape[0]//4; J['walls']=[[round(float(v)*.38,4) for v in w[r*h:(r+1)*h,c*h:(c+1)*h].mean((0,1))] for r in range(4) for c in range(4)]
# light grid: x 205, y 47, 18 heights at (i/17)^2*40, six directions -> one picture of 9x12 tiles, sqrt(v/6)
L=np.load(D+'rt/light.npy').astype('f4'); Z=np.load(D+'rt/gridz.npy'); nx,ny,nz=L.shape[:3]
dark=L.sum((3,4))<2e-3; i=edt(dark,sampling=(2.5,2,2),return_distances=False,return_indices=True); L=L[tuple(i)]
z2=(np.arange(18)/17)**2*40; k=np.clip(np.searchsorted(Z,z2)-1,0,nz-2); t=np.clip((z2-Z[k])/(Z[k+1]-Z[k]),0,1)[None,None,:,None,None]; L=L[:,:,k]*(1-t)+L[:,:,k+1]*t
im=np.zeros((12*ny,9*nx,3),'f4')
for d in range(6):
    for q in range(18): n=d*18+q; r,c=divmod(n,9); im[r*ny:(r+1)*ny,c*nx:(c+1)*nx]=L[:,:,q,d].transpose(1,0,2)
Image.fromarray((np.clip(np.sqrt(np.maximum(im,0)/6),0,1)*255+.5).astype('u1')).save(C+'light.webp',quality=94,method=6); size(C+'light.webp'); J['light']=dict(n=[nx,ny,18],x=[-335,175],y=[-46,46])
h=json.dumps(J,separators=(',',':')).encode(); h+=b' '*(-(len(h)+4)%4); open(C+'city.dat','wb').write(gzip.compress(len(h).to_bytes(4,'little')+h+raw,9)); size(C+'city.dat')
if 'data' in sys.argv: sys.exit()
def sv(im,p,**k): im.save(p,method=6,**k); size(p)
s=Image.open(D+'t_sign2.png').convert('RGB'); sv(s.resize((4096,4096),Image.LANCZOS),C+'signs.webp',quality=82); sv(s.resize((2048,2048),Image.LANCZOS),C+'signs-s.webp',quality=82)
sv(Image.open(D+'t_room.png').convert('RGB'),C+'rooms.webp',quality=84); f=Image.open(D+'t_facade.png').convert('RGB'); sv(f.resize((2048,4096),Image.BOX),C+'facade.webp',quality=88)
if 'maps' in sys.argv:
  for k,n in zip('abcdefgh',(3072,2048,3072,3072,3072,3072,4096,2400)):
    k=='a' or 0; a=Image.open(D+f'map8/{k}.webp').convert('RGB'); b=a if a.width==n else a.resize((n,round(a.height*n/a.width)),Image.LANCZOS)
    if a.width==n: open(M+k+'.webp','wb').write(open(D+f'map8/{k}.webp','rb').read()); size(M+k+'.webp')
    else: sv(b,M+k+'.webp',quality=82)

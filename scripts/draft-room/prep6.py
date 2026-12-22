# files for the third round: focus steps of the photograph, the mosaic (every pixel is a photo), a leather/grain texture
import numpy as np,cv2,json,os,sys
from PIL import Image,ImageOps
from post import tone,srgb
from post5 import disc
W='/mnt/hdd/staging/wt/draft-room/'; O=W+'draft/'; IM=W+'images/'; os.makedirs(O+'focus',exist_ok=True); os.makedirs(O+'px',exist_ok=True)
LV=[1.5,2.4,3.6,5.2,7.4,10.4,14.5,20,28,39,54,75]; what=sys.argv[1]
def lin(a): a=a/255.; return np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4)
if what=='focus':
    im=np.load('photo_lin.npy')[...,:3].astype(np.float32); h,w=im.shape[:2]; tot=0
    for i,r in enumerate(LV):
        q=min(1,max(.16,9/r)); y=im+1.9*min(1,r*.75/18)*np.maximum(im-.62,0); B=int(r)+4; z=cv2.copyMakeBorder(y,B,B,B,B,cv2.BORDER_REFLECT_101); y=cv2.filter2D(z,-1,disc(r),borderType=cv2.BORDER_REFLECT_101)[B:-B,B:-B]
        g=min(1,r/60); hi=np.minimum(np.maximum(y-.9,0),6); y=y+g*sum(cv2.GaussianBlur(hi,(0,0),h*k)*v for k,v in ((.006,.16),(.02,.07),(.06,.035)))
        c=srgb(tone(y))*g+srgb(np.clip(y,0,1))*(1-g); s=(int(w*q)//2*2,int(h*q)//2*2); c=cv2.resize(c.astype(np.float32),s,interpolation=cv2.INTER_AREA); c+=(np.random.default_rng(i).random(c.shape[:2])[...,None]-.5)/255
        p=f'{O}focus/{i}.webp'; Image.fromarray((np.clip(c,0,1)*255+.5).astype(np.uint8)).save(p,quality=84,method=6); tot+=os.path.getsize(p)
    print('focus',len(LV),tot//1024,'KB')
if what=='px':
    L=json.load(open(W+'scripts/draft-room/photos.json')); N=96; C,TW,TH=11,240,160; R=-(-len(L)//C); A=Image.new('RGB',(C*TW,R*TH)); av=[]
    for i,p in enumerate(L):
        t=ImageOps.fit(Image.open(IM+p['f']+'-480.webp').convert('RGB'),(TW,TH),Image.LANCZOS); A.paste(t,(i%C*TW,i//C*TH)); av.append(lin(np.asarray(t,np.float32)).mean((0,1)))
    A.save(O+'px/atlas.webp',quality=76,method=6); av=np.array(av); la=lambda v: np.cbrt(np.maximum(v,1e-5))
    ph=lin(np.asarray(Image.open(IM+'Japan/IMG_5583-1920.webp').convert('RGB').resize((960,640),Image.LANCZOS),np.float32)); g=cv2.resize(ph.astype(np.float32),(N,N),interpolation=cv2.INTER_AREA)
    fi=[p['f'] for p in L].index('Japan/DSC_0516'); me=[p['f'] for p in L].index('Japan/IMG_5583')
    # the pixel that is Mount Fuji: near the middle, and close in colour
    b=None
    for y in range(int(N*.36),int(N*.60)):
        for x in range(int(N*.36),int(N*.64)):
            d=np.abs(la(g[y,x])-la(av[fi])).sum()+.35*np.hypot((x-N/2)/N,(y-N/2)/N)
            if b is None or d<b[0]: b=(d,x,y)
    _,tx,ty=b; ix=np.zeros((N,N),int)-1; ix[ty,tx]=fi; rng=np.random.default_rng(4)
    # the 24 around it are different photos, landscape ones, from all three countries
    ok=[i for i,p in enumerate(L) if p['w']>p['h'] and i not in(fi,me)]; use=set()
    ring=sorted([(max(abs(a),abs(c)),rng.random(),a,c) for a in range(-2,3) for c in range(-2,3) if a or c]); by={k:[i for i in ok if L[i]['c']==k] for k in('Japan','China','Taiwan')}; ks=['Japan','China','Taiwan']
    for q,(_,_,a,c) in enumerate(ring):
        cand=[i for i in (by[ks[q%3]] or ok) if i not in use] or [i for i in ok if i not in use]; i=min(cand,key=lambda i:np.abs(la(av[i])-la(g[ty+a,tx+c])).sum()+rng.random()*.5); use.add(i); ix[ty+a,tx+c]=i
    order=[(y,x) for y in range(N) for x in range(N) if ix[y,x]<0]; rng.shuffle(order)
    for y,x in order:
        s=np.abs(la(av)-la(g[y,x])).sum(1)+rng.random(len(L))*.22; s[fi]+=.4
        for a in range(-2,3):
            for c in range(-2,3):
                if 0<=y+a<N and 0<=x+c<N and ix[y+a,x+c]>=0: s[ix[y+a,x+c]]+=1.2
        ix[y,x]=int(np.argmin(s))
    m=np.zeros((N+1,2*N,3),np.uint8); m[:N,:N]=(np.clip(srgb(g),0,1)*255+.5); m[:N,N:,0]=ix; m[N,:len(L)]=(np.clip(srgb(av),0,1)*255+.5)
    Image.fromarray(m).save(O+'px/map.png',optimize=True); near=[[int(ix[ty+a,tx+c]) for c in range(-2,3)] for a in range(-2,3)]
    print('PX',json.dumps(dict(N=N,tx=int(tx),ty=int(ty),near=near)),os.path.getsize(O+'px/atlas.webp')//1024,'KB',os.path.getsize(O+'px/map.png')//1024,'KB','used',len(set(ix.ravel())))
if what=='grain':
    n=512; rng=np.random.default_rng(1); P=rng.random((900,2))*n; yy,xx=np.mgrid[0:n,0:n].astype(np.float32); d1=np.full((n,n),1e9,np.float32); d2=d1.copy()
    for px,py in P:
        dx=np.abs(xx-px); dx=np.minimum(dx,n-dx); dy=np.abs(yy-py); dy=np.minimum(dy,n-dy); d=np.sqrt(dx*dx+dy*dy); d2=np.where(d<d1,d1,np.minimum(d2,d)); d1=np.minimum(d1,d)
    H=np.clip((d2-d1)/7,0,1); H=H*H*(3-2*H); bl=lambda a,s: cv2.GaussianBlur(np.tile(a,(3,3)),(0,0),s)[n:2*n,n:2*n]; H=bl(H.astype(np.float32),1.1); w=bl(rng.random((n,n)).astype(np.float32),.8); w=(w-w.mean())/w.std()
    def nm(h,k): gx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; gy=(np.roll(h,-1,0)-np.roll(h,1,0))*k; return np.clip(.5+.5*gx,0,1),np.clip(.5+.5*gy,0,1)
    a,b=nm(H,1.5); c,_=nm(w,.12); Image.fromarray((np.dstack([a,b,c])*255+.5).astype(np.uint8)).save(O+'tex/grain.webp',quality=92,method=6); print('grain',os.path.getsize(O+'tex/grain.webp')//1024,'KB')

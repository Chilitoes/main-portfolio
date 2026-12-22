# joins the city (city5.py, going out of focus) to the photograph (coming into focus). The photograph is only scaled and defocused, never bent.
# usage: post5.py <exrdir> <pngdir> <wide|tall> <W> <H> [j list]   frames: 1..NEND
import sys,os,numpy as np,cv2
from concurrent.futures import ProcessPoolExecutor
from post import tone,srgb
D='/mnt/hdd/scratch/combo/'; NEND=58; C0,C1=28,36; VX,VY=.545,.51
sm=lambda a,b,x: (lambda t:t*t*(3-2*t))(min(1,max(0,(x-a)/(b-a))))
def ext():
    im=np.load(D+'photo_lin.npy')[...,2::-1].astype(np.float32); h,w=im.shape[:2]; p=int(.20*w); return cv2.copyMakeBorder(im,p,p,p,p,cv2.BORDER_REFLECT_101),p,h,w
def disc(r,n=9,rot=.2):      # the opening: nine blades, soft edge
    S=4; k=int(np.ceil(r))+2; m=np.zeros(((2*k+1)*S,)*2,np.float32); c=(k+.5)*S; a=np.arange(n)*2*np.pi/n+rot; pts=np.stack([c+np.cos(a)*r*S*1.03,c+np.sin(a)*r*S*1.03],-1); cv2.fillPoly(m,[np.round(pts*16).astype(np.int32)],1.0,cv2.LINE_8,4); m=cv2.resize(m,(2*k+1,)*2,interpolation=cv2.INTER_AREA); return m/m.sum()
def rad(j): t=min(1,max(0,(j-31)/(NEND-3-31))); return (1-t*t*(3-2*t))**1.15        # 1 = fully out of focus, 0 = sharp for the last 4 frames
def scale(j): t=min(1,max(0,(j-C0)/(NEND-3-C0))); return 1-.17*(1-t)**2.1
def photo(j,W,H,R):
    im,p,h,w=E_; k=max(H/h,W/w)*scale(j) ; a=rad(j); x=im
    # where the picture sits: full height, centred like the page crops it; growing out of the end of the canal
    ox=W/2-(max(H/h,W/w)*w)/2; oy=H/2-(max(H/h,W/w)*h)/2; k1=max(H/h,W/w); fx,fy=ox+VX*w*k1,oy+VY*h*k1
    M=np.float32([[k,0,fx-(p+VX*w)*k],[0,k,fy-(p+VY*h)*k]]); y=cv2.warpAffine(x,M,(W,H),flags=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT_101); y=np.maximum(y,0)
    r=R*a
    if r>.6: y=y+1.9*min(1,r/18)*np.maximum(y-.62,0); B=int(r)+4; z=cv2.copyMakeBorder(y,B,B,B,B,cv2.BORDER_REFLECT_101); y=cv2.filter2D(z,-1,disc(r),borderType=cv2.BORDER_REFLECT_101)[B:-B,B:-B]
    return y,a
def one(a):
    j,s,o,W,H,R=a; w=sm(C0,C1,j); c=0
    if w<1:
        import OpenEXR; im=OpenEXR.File(f'{s}/f{j:03d}.exr').channels()["RGBA"].pixels.astype(np.float32)[...,[2,1,0]]
        if im.shape[0]!=H: im=cv2.resize(im,(W,H),interpolation=cv2.INTER_LINEAR)
        c=im*(1-w)
    g=1
    if w>0: y,g=photo(j,W,H,R); c=c+y*w
    g=1-w+w*g; hi=np.minimum(np.maximum(c-.9,0),6); c=c+g*sum(cv2.GaussianBlur(hi,(0,0),H*q)*v for q,v in ((.006,.16),(.02,.07),(.06,.035)))
    r=np.clip(srgb(tone(c) if g>0 else c),0,1) if g==0 else np.clip(srgb(tone(c))*g+srgb(np.clip(c,0,1))*(1-g),0,1)
    r=r+(np.random.default_rng(1).random(r.shape[:2])[...,None]-.5)/255; cv2.imwrite(f'{o}/f{j:03d}.png',(np.clip(r,0,1)*255+.5).astype(np.uint8)); return j
E_=ext()
if __name__=='__main__':
    s,o,kind,W,H=sys.argv[1:4]+[int(x) for x in sys.argv[4:6]]; os.makedirs(o,exist_ok=True); R=(.044/.3845 if kind=='wide' else .036/.4557)*H/2; J=[int(x) for x in sys.argv[6].split(',')] if len(sys.argv)>6 else range(1,NEND+1); cv2.setNumThreads(1)
    with ProcessPoolExecutor(3) as ex: print(len(list(ex.map(one,[(j,s,o,W,H,R) for j in J]))),'frames')

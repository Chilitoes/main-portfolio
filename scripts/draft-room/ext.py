# the photo and its depth, continued past the edges as soft, darker neighbourhood (only seen in motion around the real photo)
import numpy as np, cv2
D='/mnt/hdd/scratch/combo/'; im=np.load(D+'photo_lin.npy'); d=np.load(D+'photo_disp.npy'); P=.45; h,w=im.shape[:2]; ph,pw=int(h*P),int(w*P); lo=np.minimum(im,1.6)
e=cv2.copyMakeBorder(lo,ph,ph,pw,pw,cv2.BORDER_REFLECT_101); yy,xx=np.mgrid[0:e.shape[0],0:e.shape[1]].astype(np.float32); out=np.maximum(np.maximum(pw-xx,xx-(pw+w-1))/w,np.maximum(ph-yy,yy-(ph+h-1))/h*1.0); out=np.maximum(out,0)
cx,cy=pw+.545*w,ph+.51*h; dx,dy=xx-cx,yy-cy; te=np.minimum(np.where(dx>0,(pw+w-2-cx)/np.maximum(dx,1e-3),(pw+1-cx)/np.minimum(dx,-1e-3)),np.where(dy>0,(ph+h-2-cy)/np.maximum(dy,1e-3),(ph+1-cy)/np.minimum(dy,-1e-3))); te=np.minimum(te,1)
rng=np.random.default_rng(2); r=np.zeros_like(e); K=36; ln=np.clip(out/.12,0,1)*.17+.012
for k in range(K):
    q=te*(1-ln*(k+.5)/K); r+=cv2.remap(e,cx+dx*q,cy+dy*q,cv2.INTER_LINEAR)/K
r=cv2.GaussianBlur(r,(0,0),2)*(1-.60*np.clip(out/P,0,1))[...,None]; a=1-np.clip((out-.27)/(.44-.27),0,1); a=a*a*(3-2*a); r[ph:ph+h,pw:pw+w]=im
np.save(D+'ext_lin.npy',np.dstack([r,a]).astype(np.float32))
gh,gw=d.shape; dh,dw=int(gh*P),int(gw*P); x=np.pad(d,((dh,dh),(dw,dw)),mode='reflect',reflect_type='odd'); m=np.pad(d,((dh,dh),(dw,dw)),mode='reflect'); up=np.arange(x.shape[0])[:,None]<dh; x=np.where(up,m,x); x=cv2.GaussianBlur(x.astype(np.float32),(0,0),5); x[dh:dh+gh,dw:dw+gw]=d; np.save(D+'ext_disp.npy',np.clip(x,0,11)); print(r.shape,x.shape,x.min(),x.max())
cv2.imwrite(D+'ext.jpg',(np.clip(r[...,::-1]*a[...,None],0,1)**(1/2.2)*255).astype(np.uint8)[::3,::3])

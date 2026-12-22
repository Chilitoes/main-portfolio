import cv2,numpy as np
def g(f,n=1024,s=3): a=cv2.resize(cv2.imread(f,0),(n,n),interpolation=cv2.INTER_AREA).astype(np.float32); a=np.log1p(a); a=cv2.GaussianBlur(a,(0,0),s); return (a-a.mean())/a.std()
def ecc(a,b,name):
    M=np.eye(2,3,dtype=np.float32)
    for s in (12,6,3,1.5):
        A=cv2.GaussianBlur(a,(0,0),s);B=cv2.GaussianBlur(b,(0,0),s)
        try: cc,M=cv2.findTransformECC(A,B,M,cv2.MOTION_AFFINE,(3,200,1e-6),None,5)
        except Exception as e: print(name,"fail",s); return
    c=M@np.array([a.shape[1]/2,a.shape[0]/2,1]); print(name,"cc %.3f"%cc,"scale %.4f %.4f"%(M[0,0],M[1,1]),"rot %.4f"%M[0,1],"centre shift px of 1024",(c-a.shape[0]/2).round(1))
ecc(g("map-2.png"),g("b2.jpg"),"b2~map2"); ecc(g("map-3.png"),g("b3.jpg"),"b3~map3")
k=1.4e5/5.5e5; a=cv2.imread("b2-x4.png",0); n=a.shape[0]; w=int(n*k); o=(n-w)//2; cv2.imwrite("tmp.png",a[o:o+w,o:o+w]); ecc(g("tmp.png",512,4),g("b3.jpg",512,4),"b2centre~b3")

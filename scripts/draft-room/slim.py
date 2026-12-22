import os,glob
from multiprocessing import Pool
from PIL import Image
def f(p):
    a=os.path.getsize(p); st=os.stat(p); i=Image.open(p); i.load(); i.save(p+'.t',format='JPEG',quality=86,optimize=True,progressive=True,subsampling=2); os.replace(p+'.t',p); os.utime(p,(st.st_atime,st.st_mtime)); return a,os.path.getsize(p)
if __name__=='__main__':
    P=glob.glob('/mnt/hdd/staging/album-hk-jp/web/images/*/*.JPG'); r=Pool(4).map(f,P); print(len(P),sum(a for a,_ in r)//10**6,sum(b for _,b in r)//10**6)
    for e in ('-1920.avif','-1920.webp','-960.webp','-960.avif'): print(e,sum(os.path.getsize(p) for p in glob.glob('/mnt/hdd/staging/album-hk-jp/web/images/*/*'+e))//10**6)

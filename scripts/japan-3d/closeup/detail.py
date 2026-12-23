# Close-up pieces: one prefecture at a time. python detail.py <out> <code|all> ...   (run geo.py's folder as cwd for the old pieces)
# Outlines: geoBoundaries / OpenStreetMap (ODbL). Heights: Terrain Tiles z11. Ground: ESA WorldCover 2021 (CC BY 4.0).
import json,math,sys,os,gzip,struct,glob
import numpy as np, cv2, shapely, mapbox_earcut as ec
from shapely.geometry import shape,Polygon,MultiPolygon,box
from shapely.ops import unary_union,transform
cv2.setNumThreads(2)
C='/mnt/hdd/cache/japan/'; OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True); JD=sys.argv[2]
import re
M=json.loads(re.search(r'window\.JAPAN_MAP = (\{.*\});',open(JD,encoding='utf-8').read(),re.S)[1]); PF=M['prefectures']; CODES=[p['code'] for p in PF]
CM=math.cos(math.radians(37)); CO=math.cos(math.radians(25.8)); SM,SO=42.2,33.5
def fw(inset): return (lambda lon,lat:(34+(lon-123.4)*CO*SO,44+(27.1-lat)*SO)) if inset else (lambda lon,lat:(26+(lon-128.4)*CM*SM,26+(45.75-lat)*SM))
def bw(inset): return (lambda x,y:(123.4+(x-34)/(CO*SO),27.1-(y-44)/SO)) if inset else (lambda x,y:(128.4+(x-26)/(CM*SM),45.75-(y-26)/SM))
IN,BASE,EX,PAD=.17,2.2,3.2,10.0
geo={f['properties']['shapeISO']:shape(f['geometry']) for f in json.load(open(C+'adm1.geojson'))['features']}
old=np.load('pieces.npy',allow_pickle=True)   # what the overview shows
def allp():
    f='pieces-fine2.pkl'
    import pickle
    if os.path.exists(f): return pickle.load(open(f,'rb'))
    R=[]
    for k,p in enumerate(PF):
        g=transform(lambda x,y,z=None:fw(p.get('inset'))(x,y),geo[p['code']]); keep=[]
        for q in getattr(g,'geoms',[g]):
            if q.area<.006: continue
            if q.intersection(old[k].buffer(.25)).area>.3*q.area: keep.append(q.simplify(.005).buffer(0))
        R.append(unary_union(keep))
    pickle.dump(R,open(f,'wb')); return R
P=allp()
NAMES=json.load(open(C+'places2.json'))
CLS={10:'#A7B88C',20:'#C3C79B',30:'#D6D6A6',40:'#E9E0B8',50:'#CDB9AC',60:'#DCD3C3',70:'#F6F6F4',80:'#B4CFDC',90:'#BFD0BC',95:'#9DB48E',100:'#D2D6BC'}
LUT=np.full((256,3),np.nan,np.float32)
for c,h in CLS.items(): LUT[c]=[int(h[i:i+2],16) for i in (1,3,5)]
def lc(lon,lat):
    out=np.zeros(lon.shape,np.uint8); a=np.floor(lat/3).astype(int)*3; b=np.floor(lon/3).astype(int)*3
    for la in np.unique(a):
        for lo in np.unique(b):
            f=f'{C}wc/N{la:02d}E{lo:03d}.npy'
            if not os.path.exists(f): continue
            m=(a==la)&(b==lo)
            if not m.any(): continue
            t=np.load(f,mmap_mode='r'); r=np.clip(((la+3-lat[m])*3000).astype(int),0,8999); c=np.clip(((lon[m]-lo)*3000).astype(int),0,8999); r0,r1,c0,c1=r.min(),r.max()+1,c.min(),c.max()+1; out[m]=np.array(t[r0:r1,c0:c1])[r-r0,c-c0]
    return out
def dem(lon0,lon1,lat0,lat1):
    n=2**11; tx=lambda lo:(lo+180)/360*n; ty=lambda la:(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n
    x0,x1,y0,y1=int(tx(lon0)),int(tx(lon1)),int(ty(lat1)),int(ty(lat0)); E=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256),np.float32)
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):
            f=f'{C}z11/{x}_{y}.png'
            if os.path.exists(f): a=cv2.imread(f)[...,::-1].astype(np.float32); E[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
    E=np.maximum(E,0); m=cv2.medianBlur(E,5); E=np.where(np.abs(E-m)>260,m,E); E=np.minimum(E,3776)
    def at(lon,lat):
        r=np.radians(lat); X=((lon+180)/360*n-x0)*256-.5; Y=((1-np.arcsinh(np.tan(r))/math.pi)/2*n-y0)*256-.5; return cv2.remap(E,X.astype(np.float32),Y.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    return at
def paint(sh,W,H,b,s,sub=4):
    m=np.zeros((H,W),np.uint8); f=1<<sub
    for g in getattr(sh,'geoms',[sh]):
        if g.geom_type!='Polygon': continue
        rs=[np.round((np.array(r.coords)-[b[0],b[1]])*s*f-f/2).astype(np.int32) for r in [g.exterior,*g.interiors]]; cv2.fillPoly(m,rs,255,cv2.LINE_AA,sub)
    return m
def mesh(Q,step,hat,b):
    V=[];I=[];idx={}
    def vid(x,y,kind):
        k=(round(x,3),round(y,3),kind)
        if k not in idx: idx[k]=len(V); V.append((x,y,kind))
        return idx[k]
    for g in Q.geoms:
        a,bb,c,d=g.bounds
        for i in range(int(a//step),int(c//step)+1):
            col=g.intersection(box(i*step,bb-1,(i+1)*step,d+1))
            if col.is_empty: continue
            shapely.prepare(col)
            for j in range(int(bb//step),int(d//step)+1):
                cell=box(i*step,j*step,(i+1)*step,(j+1)*step)
                if col.covers(cell): parts=[None]
                elif not col.intersects(cell): continue
                else: s=col.intersection(cell); parts=[f for f in getattr(s,'geoms',[s]) if f.geom_type=='Polygon' and f.area>1e-6]
                for f in parts:
                    if f is None: pts=np.array([(i*step,j*step),((i+1)*step,j*step),((i+1)*step,(j+1)*step),(i*step,(j+1)*step)]); tri=[0,1,2,0,2,3] if (i+j)%2 else [1,2,3,1,3,0]
                    else: rs=[np.array(f.exterior.coords)[:-1]]+[np.array(r.coords)[:-1] for r in f.interiors]; pts=np.vstack(rs); tri=ec.triangulate_float64(pts,np.cumsum([len(r) for r in rs]).astype(np.uint32))
                    ids=[vid(x,y,0) for x,y in pts]
                    for t in np.array(tri).reshape(-1,3):
                        p0,p1,p2=pts[t[0]],pts[t[1]],pts[t[2]]; cr=(p1[0]-p0[0])*(p2[1]-p0[1])-(p1[1]-p0[1])*(p2[0]-p0[0]); I.append([ids[t[0]],ids[t[1]],ids[t[2]]] if cr<0 else [ids[t[0]],ids[t[2]],ids[t[1]]])
        for r in [g.exterior,*g.interiors]:
            c=np.array(shapely.segmentize(r,step).coords); area=np.sum(c[:-1,0]*c[1:,1]-c[1:,0]*c[:-1,1])
            if (area>0)==(r is not g.exterior): c=c[::-1]
            for (xa,ya),(xb,yb) in zip(c[:-1],c[1:]): a0,b0,a1,b1=vid(xa,ya,1),vid(xb,yb,1),vid(xa,ya,2),vid(xb,yb,2); I+=[[a0,a1,b0],[b0,a1,b1]]
    V=np.array(V,np.float64); z=np.where(V[:,2]<2,hat(V[:,0],V[:,1]),0); return V,z,np.array(I,np.int64)
def make(k):
    p=PF[k]; ins=bool(p.get('inset')); nb=unary_union([P[j] for j in range(47) if j!=k and P[j].distance(P[k])<1]).intersection(P[k].simplify(.1).buffer(2)).simplify(.01) if not ins else None
    q=P[k]
    if nb is not None and not nb.is_empty: q=q.difference(nb.buffer(IN*2,quad_segs=3))
    tol=.012
    while True:
        Q=q.simplify(tol); Q=MultiPolygon([Polygon(g.exterior,[r for r in g.interiors if Polygon(r).area>.02]) for g in getattr(Q,'geoms',[Q]) if g.geom_type=='Polygon' and g.area>.008]); n=sum(len(g.exterior.coords) for g in Q.geoms)
        if n<5200: break
        tol*=1.3
    b=Q.bounds; long=max(b[2]-b[0],b[3]-b[1])+1; px=3072 if p['code']=='JP-01' else 2048 if long>30 else 1600; s=px/long; W=int(math.ceil((b[2]-b[0]+1)*s/8)*8); H=int(math.ceil((b[3]-b[1]+1)*s/8)*8); o=(b[0]-.5,b[1]-.5)
    inv=bw(ins); L0,A0=inv(o[0]-1,o[1]+H/s+1); L1,A1=inv(o[0]+W/s+1,o[1]-1); at=dem(L0,L1,A0,A1); U=111/(SO if ins else SM)   # km per unit
    def hat(x,y): lo,la=inv(np.asarray(x,np.float64),np.asarray(y,np.float64)); return at(np.atleast_2d(lo).astype(np.float64),np.atleast_2d(la).astype(np.float64)).ravel()/1000/U*EX
    gx,gy=np.meshgrid(o[0]+(np.arange(W)+.5)/s,o[1]+(np.arange(H)+.5)/s); lo,la=inv(gx,gy); E=at(lo,la)
    # ground colours, four samples per pixel, water and towns a little stronger than nature
    acc=np.zeros((H,W,3),np.float32); w=np.zeros((H,W,1),np.float32); wa=np.zeros((H,W),np.float32)
    for dx,dy in ((-.25,-.25),(.25,-.25),(-.25,.25),(.25,.25)):
        l2,a2=inv(gx+dx/s,gy+dy/s); c=LUT[lc(l2,a2)]; ok=~np.isnan(c[...,:1]); acc+=np.where(ok,c,0); w+=ok
    alb=np.where(w>0,acc/np.maximum(w,1),0); wt=(w[...,0]/4).astype(np.float32); f=cv2.GaussianBlur(alb*wt[...,None],(0,0),6)/np.maximum(cv2.GaussianBlur(wt,(0,0),6),1e-3)[...,None]; alb=np.where(w>0,alb,np.where(f>0,f,220))
    soft=cv2.GaussianBlur(alb,(0,0),1.1); alb=alb*.55+soft*.45; km=np.clip(E/1000,0,4)[...,None]
    hi=np.clip((km-.15)/1.2,0,1); alb=alb*(1-.10*hi)+np.array([150,168,150])*.10*hi; sn=np.clip((km-2.35)/.55,0,1); alb=alb*(1-sn)+np.array([246,246,245])*sn
    alb=alb*.90+np.array([244,239,227])*.10
    cv2.imwrite(f'{OUT}/{p["code"]}-a.png',alb[...,::-1].clip(0,255).astype(np.uint8)); m=paint(Q,W,H,o,s); np.savez(f'{OUT}/{p["code"]}-h.npz',h=(E/1000/U*EX).astype(np.float32),m=m,s=s,BASE=BASE)
    # distances: to this piece (inside positive), to any land
    ds=8 if long<70 else 4 if long<140 else 3; bw_=(o[0]-PAD,o[1]-PAD); DW,DH=int((W/s+PAD*2)*ds),int((H/s+PAD*2)*ds); bx=box(bw_[0]-2,bw_[1]-2,bw_[0]+DW/ds+2,bw_[1]+DH/ds+2)
    up=4; mine=paint(Q,DW*up//2,DH*up//2,bw_,ds*up/2); land=paint(unary_union([g.intersection(bx) for g in P if g.intersects(bx)]).buffer(.05),DW*up//2,DH*up//2,bw_,ds*up/2)
    dt=lambda a:cv2.distanceTransform((a>127).astype(np.uint8),cv2.DIST_L2,5)/(ds*up/2); sd=dt(mine)-dt(255-mine); la_=dt(255-land); rs=lambda a:cv2.resize(a.astype(np.float32),(DW,DH),interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'{OUT}/{p["code"]}-d.png',np.dstack([np.zeros((DH,DW)),rs(la_)*24,rs(sd)*32+128]).round().clip(0,255).astype(np.uint8))   # R: this piece, G: land, B unused
    V,z,I=mesh(Q,max(long/95,.22),hat,b); assert len(V)<4e5
    # labels
    LB=[]; reach=Q.buffer(.9)
    fwd=fw(ins); cx,cy=fwd(*CAP[p['code']]) if p['code'] in CAP else (None,None)
    if cx: LB.append(['k',re.sub(r' (City|Prefecture)$','',p['capEn']),p['capJa'],cx,cy])
    for a,t,q0,title,c,ja in NAMES:
        if a!=p['code'][3:] or not c: continue
        x,y=fwd(*c)
        if not reach.contains(shapely.Point(x,y)): continue
        en=re.sub(r' \(.*\)$','',re.sub(r',.*$','',q0)); ja=re.sub(r' \(.*\)$','',ja or en)
        en={'Suzuka International Racing Course':'Suzuka Circuit','21st Century Museum of Contemporary Art':'21st Century Museum','Fukui Prefectural Dinosaur Museum':'Dinosaur Museum','Shirakawa':'Shirakawa-go','Akashi Kaikyo Bridge':'Akashi Kaikyō Bridge','Hiroshima Peace Memorial':'Peace Memorial','Mount Tate':'Mount Tateyama'}.get(en,en)
        if t in 'ct' and (en==LB[0][1] if LB else 0): continue
        if any(l[1]==en for l in LB): continue
        LB.append([t,en,ja,x,y])
    for l in LB: l.append(round(float(max(hat(l[3]+np.linspace(-.25,.25,9),np.full(9,l[4]+d)).max() for d in np.linspace(-.25,.25,9)) if l[0]=='m' else hat([l[3]],[l[4]])[0]),2)); l[3]=round(l[3],2); l[4]=round(l[4],2)
    X=np.round((V[:,0]-o[0])*s_(long)).astype(np.uint16); Y=np.round((V[:,1]-o[1])*s_(long)).astype(np.uint16); Z=np.round(z*3000).clip(0,65535).astype(np.uint16); f=I.ravel(); df=np.diff(f,prepend=0); zz=((df<<1)^(df>>63)).astype(np.uint32)
    head=json.dumps({'n':len(V),'i':len(f),'o':[round(v,4) for v in o],'q':s_(long),'tex':[round(W/s,4),round(H/s,4)],'d':[round(bw_[0],4),round(bw_[1],4),round(DW/ds,4),round(DH/ds,4)],'labels':LB},ensure_ascii=False,separators=(',',':')).encode(); head+=b' '*(-len(head)%4)
    dl=lambda a:np.diff(a.astype(np.int32),prepend=0).astype(np.uint16).tobytes()   # differences pack better
    raw=struct.pack('<I',len(head))+head+dl(X)+dl(Y)+dl(Z)+V[:,2].astype(np.uint8).tobytes(); raw+=b'\0'*(-len(raw)%4)+(zz&0xffff).astype(np.uint16).tobytes()+(zz>>16).astype(np.uint16).tobytes(); open(f'{OUT}/{p["code"]}.bin.gz','wb').write(gzip.compress(raw,9,mtime=0))
    print(p['code'],p['en'],W,H,'px/unit %.1f'%s,'outline',n,'tol %.3f'%tol,'mesh',len(V),len(I),'labels',len(LB),os.path.getsize(f'{OUT}/{p["code"]}.bin.gz')//1024,'KB',flush=True)
s_=lambda long:1000 if long<62 else 250
CAP={c:v for c,v in json.load(open('cap.json')).items()}
for c in (CODES if sys.argv[3]=='all' else sys.argv[3:]): make(CODES.index(c))

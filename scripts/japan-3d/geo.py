# Japan relief: outlines (Natural Earth, public domain) + heights (Terrain Tiles) -> meshes for the page and for Blender
import json,math,re,glob,os,sys
import numpy as np
from PIL import Image
from shapely.geometry import Polygon,MultiPolygon,box
from shapely.ops import unary_union
import shapely, mapbox_earcut as ec
from scipy.ndimage import distance_transform_edt, map_coordinates, gaussian_filter
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../japan/src/map-data.js')
M=json.loads(re.search(r'window\.JAPAN_MAP = (\{.*\});',open(R,encoding='utf-8').read(),re.S)[1])
gj=json.load(open('ne_10m_admin_1_states_provinces-v5.1.2.geojson'))
by={f['properties']['iso_3166_2']:f['geometry'] for f in gj['features'] if f['properties'].get('iso_a2')=='JP'}
W,H=640,720; CM=math.cos(math.radians(37)); CO=math.cos(math.radians(25.8)); SM,SO=42.2,33.5
pm=lambda lon,lat:(26+(lon-128.4)*CM*SM,26+(45.75-lat)*SM)
po=lambda lon,lat:(34+(lon-123.4)*CO*SO,44+(27.1-lat)*SO)
im=lambda x,y:(128.4+(x-26)/(CM*SM),45.75-(y-26)/SM)
io=lambda x,y:(123.4+(x-34)/(CO*SO),27.1-(y-44)/SO)
# heights
Z=8; T={}
for p in glob.glob('tiles/*.png'):
    x,y=map(int,os.path.basename(p)[:-4].split('_')); a=np.asarray(Image.open(p).convert('RGB')).astype(np.float32); T[x,y]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
x0=min(k[0] for k in T);x1=max(k[0] for k in T);y0=min(k[1] for k in T);y1=max(k[1] for k in T)
E=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256),np.float32)
for (x,y),a in T.items(): E[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=a
E=np.maximum(E,0)
from scipy.ndimage import median_filter
_m=median_filter(E,9); E=np.where(E>_m+650,_m,E); E=np.minimum(E,3776)
def elev(lon,lat):
    n=2**Z*256; X=(lon+180)/360*n-x0*256-.5; r=np.radians(lat); Y=(1-np.arcsinh(np.tan(r))/math.pi)/2*n-y0*256-.5
    return map_coordinates(E,[Y,X],order=1,mode='nearest')
S=5 # samples per map unit
gx,gy=np.meshgrid((np.arange(W*S)+.5)/S,(np.arange(H*S)+.5)/S)
ins=M['insetBox']; inI=(gx<ins['x']+ins['w']+4)&(gy<ins['y']+ins['h']+4)
Lo,La=im(gx,gy); Lo2,La2=io(gx,gy)
KM=np.where(inI,elev(Lo2,La2),elev(Lo,La))/1000
EX=6.0 # how much taller than life
HG=np.where(inI,KM/(111/SO)*EX*1.0,KM/(111/SM)*EX).astype(np.float32)
def hat(x,y): return map_coordinates(HG,[np.asarray(y)*S-.5,np.asarray(x)*S-.5],order=1,mode='nearest')
def km(x,y): return map_coordinates(KM,[np.asarray(y)*S-.5,np.asarray(x)*S-.5],order=1,mode='nearest')
# outlines: only the islands the flat map shows
def rings(d): return [Polygon([tuple(map(float,q.split(','))) for q in re.findall(r'-?[\d.]+,-?[\d.]+',s)]).buffer(0) for s in d.split('Z') if s.strip()]
P=[]
for p in M['prefectures']:
    g=by[p['code']]; pr=po if p.get('inset') else pm
    polys=[g['coordinates']] if g['type']=='Polygon' else g['coordinates']
    flat=unary_union(rings(p['d'])); keep=[]
    for q in polys:
        s=Polygon([pr(*c[:2]) for c in q[0]],[[pr(*c[:2]) for c in h] for h in q[1:]]).buffer(0)
        if s.area>.02 and s.intersection(flat).area>.3*s.area: keep.append(s)
    P.append(unary_union(keep))
P=list(shapely.coverage_simplify(np.array(P,dtype=object),.16))
IN=.17
Q=[]
for p in P:
    q=p.buffer(-IN,join_style='round',quad_segs=3); parts=[g for g in getattr(q,'geoms',[q]) if g.area>.12]
    # islands too small to be trimmed keep their full size
    for g in getattr(p,'geoms',[p]):
        if g.area<=3 and g.area>.05 and not any(g.intersects(x) for x in parts): parts.append(g)
    Q.append(MultiPolygon([shapely.set_precision(g,.001) for g in parts if shapely.set_precision(g,.001).geom_type=='Polygon']))
BASE=2.2
def mesh(step):
    V=[];I=[];n=0
    for k,mp in enumerate(Q):
        idx={}
        def vid(x,y,kind,z):
            nonlocal n
            key=(round(x,3),round(y,3),kind)
            if key not in idx: idx[key]=n; V.append((x,y,z,k,kind)); n+=1
            return idx[key]
        for g in mp.geoms:
            a,b,c,d=g.bounds
            for i in range(int(a//step),int(c//step)+1):
                col=g.intersection(box(i*step,b-1,(i+1)*step,d+1))
                if col.is_empty: continue
                for j in range(int(b//step),int(d//step)+1):
                    cell=box(i*step,j*step,(i+1)*step,(j+1)*step); s=col.intersection(cell)
                    for f in getattr(s,'geoms',[s]):
                        if f.geom_type!='Polygon' or f.area<1e-5: continue
                        f=shapely.geometry.polygon.orient(f); rs=[np.array(f.exterior.coords)[:-1]]+[np.array(r.coords)[:-1] for r in f.interiors]
                        pts=np.vstack(rs)
                        if len(rs)==1 and f.area>step*step*.999: tri=[0,1,2,0,2,3] if (i+j)%2 else [1,2,3,1,3,0]; pts=np.array([(i*step,j*step),((i+1)*step,j*step),((i+1)*step,(j+1)*step),(i*step,(j+1)*step)])
                        else: tri=ec.triangulate_float64(pts,np.cumsum([len(r) for r in rs]).astype(np.uint32))
                        ids=[vid(x,y,0,0) for x,y in pts]
                        tri=np.array(tri).reshape(-1,3)
                        for t in tri:
                            p0,p1,p2=pts[t[0]],pts[t[1]],pts[t[2]]; cr=(p1[0]-p0[0])*(p2[1]-p0[1])-(p1[1]-p0[1])*(p2[0]-p0[0])
                            I.append([ids[t[0]],ids[t[1]],ids[t[2]]] if cr<0 else [ids[t[0]],ids[t[2]],ids[t[1]]]) # up = away from the map
            for r in [g.exterior,*g.interiors]:
                c=np.array(shapely.segmentize(r,step).coords)
                area=sum(c[i][0]*c[i+1][1]-c[i+1][0]*c[i][1] for i in range(len(c)-1))
                hole=r is not g.exterior
                if (area>0)==hole: c=c[::-1]
                for (xa,ya),(xb,yb) in zip(c[:-1],c[1:]):
                    a0,b0,a1,b1=(vid(xa,ya,1,0),vid(xb,yb,1,0),vid(xa,ya,2,0),vid(xb,yb,2,0)); I+= [[a0,a1,b0],[b0,a1,b1]]
    V=np.array(V,np.float32); h=hat(V[:,0],V[:,1])
    V[:,2]=np.where(V[:,4]<2,BASE+h,0)
    return V,np.array(I,np.uint32)
if __name__=='__main__':
    V,I=mesh(1.5); print('page mesh',len(V),len(I),V[:,2].max())
    np.savez('page.npz',V=V,I=I)
    # fine mask + distance to the coast for the sea
    from PIL import ImageDraw
    def mask(s):
        m=Image.new('L',(W*s,H*s)); d=ImageDraw.Draw(m)
        for mp in Q:
            for g in mp.geoms: d.polygon([(x*s,y*s) for x,y in g.exterior.coords],fill=255); [d.polygon([(x*s,y*s) for x,y in r.coords],fill=0) for r in g.interiors]
        return np.asarray(m)>0
    F=8; m=mask(F); np.savez_compressed('fine.npz',m=np.packbits(m),shape=m.shape,F=F,BASE=BASE); np.save('hg.npy',HG); np.save('km.npy',KM.astype(np.float32))
    idm=Image.new('L',(W*2,H*2)); d=ImageDraw.Draw(idm)
    for k,p in enumerate(P):
        for g in getattr(p,'geoms',[p]): d.polygon([(x*2,y*2) for x,y in g.exterior.coords],fill=k+1)
    idm.save('id.png',optimize=True)
    # page file: header, vertices, indices as differences (packs better)
    z=np.round(V[:,2]*1000).astype(np.uint16); X=np.round(V[:,0]*64).astype(np.uint16); Y=np.round(V[:,1]*64).astype(np.uint16)
    f=I.ravel().astype(np.int64); df=np.diff(f,prepend=0); zz=((df<<1)^(df>>63)).astype(np.uint32)
    import gzip,struct
    raw=struct.pack('<4sIII',b'JP3D',len(V),len(f),0)+X.tobytes()+Y.tobytes()+z.tobytes()+V[:,3].astype(np.uint8).tobytes()+V[:,4].astype(np.uint8).tobytes()
    raw+=b'\0'*(-len(raw)%4)+(zz&0xffff).astype(np.uint16).tobytes()+(zz>>16).astype(np.uint16).tobytes()
    open('relief.bin.gz','wb').write(gzip.compress(raw,9,mtime=0)); print('bin',len(raw),os.path.getsize('relief.bin.gz'))
    al=unary_union([p.buffer(.05) for p in P]); s=2; mm=Image.new('L',(W*s,H*s)); d=ImageDraw.Draw(mm)
    for g in al.geoms: d.polygon([(x*s,y*s) for x,y in g.exterior.coords],fill=255)
    dist=distance_transform_edt(np.asarray(mm)==0)/s
    Image.fromarray(np.clip(gaussian_filter(dist,1.2)*8,0,255).astype(np.uint8)).save('dist.png')
    Image.fromarray(np.clip(HG*20,0,255).astype(np.uint8)).resize((640,720)).save('h.png')
    print('land cells',m.sum())

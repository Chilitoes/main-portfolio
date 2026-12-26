# One data piece per map tile (zoom 14) for the 3D city: real outlines with their attributes, real trees, roofed walkways, ground colours.
# python data/tiles.py <outdir> [x/y ...]      sources: src/osm.pkl, src/hdb/hdb.csv, src/chm, src/gbh, src/s2.npz
import pickle,csv,sys,os,re,math,json,struct,gzip,colorsys,collections
import numpy as np, rasterio, cv2
from scipy import ndimage as ndi
from scipy.spatial import cKDTree
from shapely.geometry import Polygon,LineString,Point
from shapely import STRtree
from rasterio.windows import from_bounds
import multiprocessing
Z=16384; W=20037508.342789244; Q=20.; OFF=400.
KIND=['hdb','condo','office','ribbon','mall','factory','school','shophouse','landed','canopy','carpark','works','worship','station','tank','block']
SHAPE=['','flat','gabled','hipped','pyramidal','skillion','round','dome','mansard']
MAT={'':0,'concrete':1,'plaster':1,'cement_block':1,'metal':2,'glass':3,'brick':4,'stone':5,'grass':6,'wood':7}
NAMED={'white':'#ffffff','grey':'#9a9a9a','gray':'#9a9a9a','lightgrey':'#d0d0d0','lightgray':'#d0d0d0','silver':'#c4c6c8','darkgrey':'#6f6f6f','darkgray':'#6f6f6f','dimgray':'#696969','brown':'#8a5a3c','teal':'#a9b4b6','black':'#33363a','red':'#b04a40','maroon':'#7a3b3a','beige':'#ece3cc','burlywood':'#d8b98c','tan':'#d2b48c','navy':'#33456b','blue':'#4a6fa5','lightblue':'#a9c4dc','green':'#5f8f62','yellow':'#e3cd76','gold':'#d9b656','orange':'#d98b4a','cream':'#f3ead2','ivory':'#f4f1e2','pink':'#e0b7b7','terracotta':'#b8623f','firebrick':'#a83c30','indianred':'#b8605a','sandybrown':'#dda46c'}
LOOK={'The Wisteria':'#8b918f'}   # wall colours seen on photos, where the map has none
def rgb(c):
    if not c: return None
    c=NAMED.get(c.strip().lower().replace(' ','').replace('_',''),c.strip().split(';')[0])
    if re.fullmatch('#[0-9a-fA-F]{5}',c): c+=c[-1]   # typing slip on the map
    if re.fullmatch('#[0-9a-fA-F]{3}',c): c='#'+''.join(q*2 for q in c[1:])
    return tuple(int(c[i:i+2],16) for i in(1,3,5)) if re.fullmatch('#[0-9a-fA-F]{6}',c) else None
def num(v):
    try: return float(str(v).replace('m','').split(';')[0].strip())
    except (ValueError,TypeError): return None
mx=lambda lo:(np.asarray(lo)+180)/360*Z
my=lambda la:(1-np.arcsinh(np.tan(np.radians(la)))/math.pi)/2*Z
AB={'AVE':'AVENUE','RD':'ROAD','ST':'STREET','DR':'DRIVE','CRES':'CRESCENT','BT':'BUKIT','NTH':'NORTH','STH':'SOUTH','CTRL':'CENTRAL','LOR':'LORONG','JLN':'JALAN','CL':'CLOSE','UPP':'UPPER','PK':'PARK','PL':'PLACE','GDN':'GARDEN','GDNS':'GARDENS','TER':'TERRACE',"C'WEALTH":'COMMONWEALTH','KG':'KAMPONG','TG':'TANJONG','MKT':'MARKET','HTS':'HEIGHTS',"ST.":'SAINT'}
def street(s): return ' '.join(AB.get(w,w) for w in re.sub(r"[^A-Z0-9' .]",' ',s.upper()).split())
def load():
    global D,HD,TP,TB,CEN,LT,LG,SH,PRT,hide,RT,RG
    D=pickle.load(open('src/osm.pkl','rb')); HD={(r['blk_no'].upper(),street(r['street'])):r for r in csv.DictReader(open('src/hdb/hdb.csv'))}
    H2=collections.defaultdict(list); [H2[k[0]].append(k) for k in HD]
    TP=[]; 
    for d,o,h in D['B']:
        o=np.array(o); g=Polygon(np.c_[mx(o[:,0]),my(o[:,1])]*2446,[np.c_[mx(np.array(i)[:,0]),my(np.array(i)[:,1])]*2446 for i in h if len(i)>2]) if len(o)>2 else Polygon()
        TP.append(g if g.is_valid else g.buffer(0))
    CEN=np.array([(g.centroid.x/2446,g.centroid.y/2446) if not g.is_empty else (0,0) for g in TP])
    # an outline that is described by its parts is left out
    PRT=[i for i,(d,_,_) in enumerate(D['B']) if 'building:part' in d and 'building' not in d and TP[i].area>0]; t=STRtree([TP[i] for i in PRT]); hide=set()
    for i,(d,_,_) in enumerate(D['B']):
        if 'building' in d and TP[i].area>20:
            c=sum(TP[PRT[j]].intersection(TP[i]).area for j in t.query(TP[i]) if TP[i].contains(TP[PRT[j]].representative_point()))
            if c>.55*TP[i].area: hide.add(i)
    global LMH,CAP,MI,SH_; rd=lambda f,e:json.load(open(f)) if os.path.exists(f) else e
    LMH=set(rd('src/lmhide.json',[]))|set(rd('src/sthide.json',[])); CAP={int(k):v for f in('src/cap.json',) for k,v in rd(f,{}).items()}; MI={int(k):v for k,v in rd('src/mallidx.json',{}).items()}; SH_={int(k):v for k,v in rd('src/seth.json',{}).items()}
    LG=[]; lk=[]
    for k,o in D['L']:
        if len(o)<3: continue
        o=np.array(o); g=Polygon(np.c_[mx(o[:,0]),my(o[:,1])]*2446); 
        if g.is_valid: LG.append((k,g))
    LT=STRtree([g for _,g in LG]); p=np.array(D['P']); SH=cKDTree(np.c_[mx(p[:,0]),my(p[:,1])]*2446)
    RG=[]
    HW={'motorway':7.2,'trunk':6.6,'primary':6.2,'secondary':5.4,'tertiary':4.8,'unclassified':3.6,'residential':3.5,'living_street':3,'service':2.3,'motorway_link':3.9,'trunk_link':3.9,'primary_link':3.9,'secondary_link':3.9,'tertiary_link':3.6}
    for c,h,ln,one,br,ly in D['R']:
        if h in HW: c=np.array(c); w=HW[h]; w=max(w,ln*1.65) if ln and h not in('service',) else w; RG.append((LineString(np.c_[mx(c[:,0]),my(c[:,1])]*2446),w,br))
    RT=STRtree([g for g,_,_ in RG])
def rast(files,b,shape,idx=1):
    from rasterio.warp import reproject,Resampling,transform_bounds
    out=np.zeros(shape,'f4'); T=rasterio.transform.from_bounds(*b,shape[1],shape[0])
    for f in files:
        with rasterio.open(f) as d:
            B=transform_bounds(d.crs,'EPSG:3857',*d.bounds)
            if B[0]>=b[2] or B[2]<=b[0] or B[1]>=b[3] or B[3]<=b[1]: continue
            o=np.zeros(shape,'f4'); reproject(rasterio.band(d,idx),o,dst_transform=T,dst_crs='EPSG:3857',resampling=Resampling.bilinear); out=np.maximum(out,np.nan_to_num(o))
    return out
S2=None
def s2(b):
    global S2
    from rasterio.warp import reproject,Resampling
    if S2 is None: z=np.load('src/s2.npz'); S2=(z['m'],rasterio.Affine(*z['t']),str(z['crs']))
    o=np.zeros((4,320,320),'f4'); m=(b[2]-b[0])/8; reproject(S2[0].astype('f4'),o,src_transform=S2[1],src_crs=S2[2],dst_transform=rasterio.transform.from_bounds(b[0]-m,b[1]-m,b[2]+m,b[3]+m,320,320),dst_crs='EPSG:3857',resampling=Resampling.bilinear,src_nodata=0); return o    # 1/8 tile margin
def tile(a):
    x,y,out=a; lat=math.atan(math.sinh(math.pi*(1-2*(y+.5)/Z))); S=40075016.686*math.cos(lat)/Z; k=S/2446; s=2*W/Z; b=(-W+x*s,W-(y+1)*s,-W+(x+1)*s,W-y*s); ox,oy=x*2446,y*2446
    I=np.where((CEN[:,0]>=x)&(CEN[:,0]<x+1)&(CEN[:,1]>=y)&(CEN[:,1]<y+1))[0]
    hgt=rast([f'src/gbh/{i}.tif' for i in range(15)],b,(1024,1024)); sat=s2(b)
    def col(px,py,r=1):   # satellite colour around a spot (metres in the tile)
        i,j=int(py/S*256+32),int(px/S*256+32); q=sat[:3,max(0,i-r):i+r+1,max(0,j-r):j+r+1].reshape(3,-1); return q.mean(1) if q.size else np.zeros(3)
    mall={}; recs=[]; foot=np.zeros((2048,2048),'u1'); st=collections.Counter()
    for i in I:
        d,_,_=D['B'][i]; g=TP[i]
        if i in hide or g.is_empty or g.area*k*k<7: continue
        for g in (g.geoms if g.geom_type=='MultiPolygon' else [g]):
            if g.geom_type!='Polygon' or g.area*k*k<7: continue
            if i in LMH: cv2.fillPoly(foot,[np.round((np.array(g.exterior.coords)-(ox,oy))*k/S*2048).astype('i4')],1); continue
            rings=[(np.array(r.coords)[:-1]-(ox,oy))*k for r in [g.exterior,*g.interiors]]; A=g.area*k*k; c=g.representative_point(); cx,cy=(c.x-ox)*k,(c.y-oy)*k; bt=d.get('building') or d.get('building:part') or 'yes'; res=d.get('residential','').lower(); no=d.get('addr:housenumber','').upper(); part='building' not in d
            h=HD.get((no,street(d.get('addr:street','')))) if no else None
            zs=[(LG[j][1].area,LG[j][0]) for j in LT.query(c,predicate='within')]; zs=[z for _,z in sorted(zs)]; z=next((q for q in zs if q in('residential','commercial','retail','industrial','school','college','university','kindergarten','hospital','military','railway','garages','construction','place_of_worship','religious','port')),'')
            n=len(SH.query_ball_point((c.x,c.y),85/k)); msk=np.zeros((1024,1024),'u1'); P=[np.round(r/S*1024).astype('i4') for r in rings]; bb=P[0]; x0,y0=np.clip(bb.min(0),0,1023); x1,y1=np.clip(bb.max(0)+1,1,1024); q=np.zeros((y1-y0,x1-x0),'u1'); cv2.fillPoly(q,[bb-(x0,y0)],1); v=hgt[y0:y1,x0:x1][q>0]; gh=float(np.percentile(v,80)) if v.size else 0
            cv2.fillPoly(foot,[np.round(rings[0]/S*2048).astype('i4')],1)
            lv=num(d.get('building:levels')); H=num(d.get('height')); lo=num(d.get('min_height')); ml=num(d.get('building:min_level')); est=0
            if h and not lv: lv=float(h['max_floor_lvl'] or 0) or None
            big=lv or (H/3.3 if H else 0) or gh/3.3
            # what it is
            U=lambda *a:bt in a
            if U('roof','carport','canopy') or (part and bt=='roof'): K='canopy'
            elif U('construction') or (z=='construction' and not lv and not H): K='works'
            elif U('storage_tank','silo','tank','digester','gasometer') or d.get('man_made') in('storage_tank','silo'): K='tank'
            elif U('parking') or d.get('amenity')=='parking' or (h and h['multistorey_carpark']=='Y' and h['residential']=='N'): K='carpark'
            elif h and h['residential']=='Y' or 'hdb' in res: K='hdb'
            elif 'condo' in res or 'serviced' in res: K='condo' if big>4 else 'landed'
            elif U('house','detached','semidetached_house','terrace','bungalow','semi','villa') or res in('single_family','detached'): K='landed' if big<7 else 'condo'
            elif U('shophouse') or 'shophouse' in d.get('historic','')+d.get('name','').lower(): K='shophouse'
            elif U('apartments','dormitory'): K='condo' if big>=4 else 'landed' if A<420 else 'block'
            elif U('industrial','warehouse','hangar','manufacture','depot','factory'): K='factory' if big<9 else 'ribbon'
            elif U('school','university','college','kindergarten','hospital','civic','public','government'): K='school' if not U('hospital') and big<12 else 'ribbon'
            elif U('temple','church','mosque','chapel','cathedral','shrine','synagogue') or d.get('amenity')=='place_of_worship': K='worship'
            elif U('train_station','transportation','station'): K='station'
            elif U('mall','retail','supermarket'): K='shophouse' if A<330 and big<5 else 'mall' if big<13 else 'ribbon'
            elif U('office','hotel') : K='office' if big>9 and U('office') else 'condo' if U('hotel') and big>7 else 'ribbon'
            elif U('commercial'): K='office' if big>19 else 'shophouse' if A<330 and 1.5<big<5 else 'ribbon'
            elif U('garage','garages','service','shed','guardhouse','hut','toilets','substation','transformer_tower','kiosk','greenhouse','stable','farm_auxiliary'): K='block'
            elif U('residential'): K='landed' if big<6 and A<700 else 'condo'
            elif z in('industrial','port','garages','railway'): K='factory' if big<9 else 'ribbon'
            elif z in('school','college','university','kindergarten'): K='school'
            elif z=='hospital': K='ribbon'
            elif z in('commercial','retail'): K='shophouse' if A<330 and big<6 else 'office' if big>22 else 'ribbon' if big>4 or A<900 else 'mall'
            elif z=='residential': K='landed' if A<650 and big<6 else 'condo' if big>=5 else 'block'
            else: K='shophouse' if n>=9 and 45<A<330 and 1.5<big<6 else 'office' if big>30 and n>10 else 'ribbon' if big>5 else 'landed' if A<450 and big>=1.6 else 'block'
            f={'hdb':2.8,'condo':3.15,'office':4.1,'ribbon':3.8,'mall':4.8,'factory':5,'school':3.6,'shophouse':3.7,'landed':3.3,'carpark':2.9}.get(K,3.4)
            if H is None:
                if lv: H=lv*f+(1.6 if K=='hdb' else .6)
                elif gh>3.2: H=max(3.2,min(gh*1.04,150)); est=1
                else: H={'landed':7,'shophouse':8,'block':3.6,'canopy':4,'works':4,'tank':12,'factory':8,'school':11,'worship':10,'station':8}.get(K,8); est=1
            if K=='canopy' : lo=lo if lo else max(2.4,H-.5); H=max(H,lo+.35)
            if lo is None: lo=ml*f if ml else 0
            if H-lo<.3: 
                if lo>0: H=lo+f*max(1,(lv or 1)-(ml or 0))
                else: H=3.4
            r=SHAPE.index({'equal_hipped':'hipped','side_hipped':'hipped','half-hipped':'hipped','hipped-and-gabled':'hipped','saltbox':'gabled','gambrel':'gabled','round_gabled':'round','onion':'dome'}.get(d.get('roof:shape',''),d.get('roof:shape',''))) if d.get('roof:shape') and {'equal_hipped':'hipped','side_hipped':'hipped','half-hipped':'hipped','hipped-and-gabled':'hipped','saltbox':'gabled','gambrel':'gabled','round_gabled':'round','onion':'dome'}.get(d['roof:shape'],d['roof:shape']) in SHAPE else 0
            rh=num(d.get('roof:height')) or (num(d.get('roof:levels')) or 0)*2.2
            if i in CAP: H=min(H,CAP[i]); r=rh=0; lo=0 if H-lo<3 else lo   # station halls under the platforms, mall podiums below their towers
            if i in SH_: H=SH_[i]; lv=round(H/4.8)   # malls with no height on the map, or with that of the tower above
            if i in MI and K in('block','office','ribbon','works','condo','station') and A>900 and 8<=H<37: K='mall'
            if i in MI: mall[int(i)]=(round(H,2),K,round(A),lo,gh)
            wc=rgb(d.get('building:colour') or LOOK.get(d.get('name',''))); rc=rgb(d.get('roof:colour')); sc=0
            if rc is None and A>60: # colour of the roof as the satellite sees it, relative to the brightest surfaces
                q=col(cx,cy,0 if A<900 else 1)/3000.; q=np.clip(q,0.02,1)**(1/2.0); rc=tuple(int(min(255,v*255)) for v in q); sc=1
            yr=int(h['year_completed']) if h and h['year_completed'].isdigit() else 0
            if not yr: m=re.match(r'(\d{4})',d.get('start_date','')); yr=int(m[1]) if m else 0
            m=MAT.get(d.get('building:material',''),0); rm={'roof_tiles':1,'tile':1,'tiles':1,'metal':2,'metal_sheet':2,'glass':3,'concrete':4,'grass':5,'solar_panels':6}.get(d.get('roof:material',''),0); num_=no if K in('hdb','carpark') and re.fullmatch(r'\d{1,4}[A-F]?',no) and not part else ''
            st[K]+=1; recs.append((KIND.index(K),r,m,rm,min(255,max(0,yr-1880)) if yr else 0,(1 if wc else 0)|(2 if rc and not sc else 0)|(4 if sc and rc else 0)|(8 if est else 0)|(16 if part else 0)|(32 if n>3 else 0),min(255,int(lv or round((H-lo)/f))),min(255,round(rh*10)),round(H*10),round(lo*10),wc or (0,0,0),rc or (0,0,0),num_,rings,A))
    if os.environ.get('MALLS'): return mall   # only the heights, for malls.py
    # ---- trees
    m=np.zeros((2048+128,)*2,'u1'); e=64*s/2048; bb=(b[0]-e,b[1]-e,b[2]+e,b[3]+e)
    m=rast([f'src/chm/{q}.tif' for q in('1322322132','1322322133','1322322310','1322322311')],bb,m.shape); g=ndi.gaussian_filter(m,1.1); px=S/2048; canopy=(g[64:-64,64:-64]>2.5).astype('f4')
    pk=np.zeros(m.shape,bool)
    for lo_,hi,w in((2.6,7,5),(7,12,7),(12,18,9),(18,99,13)): mxf=ndi.maximum_filter(g,footprint=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(w,w))); pk|=(g==mxf)&(g>=lo_)&(g<hi)
    lab,n_=ndi.label(pk); T=[]; ntree=0
    if n_:
        c=np.array(ndi.center_of_mass(pk,lab,range(1,n_+1))); yx=np.argwhere(g>2.2); dd,ii=cKDTree(c).query(yx,distance_upper_bound=9); ok=np.isfinite(dd); cnt=np.bincount(ii[ok],minlength=n_); ht=m[c[:,0].round().astype(int),c[:,1].round().astype(int)]; ht=np.maximum(ht,g[c[:,0].round().astype(int),c[:,1].round().astype(int)])
        R=np.sqrt(cnt*px*px/math.pi)*1.12; X=(c[:,1]-64+.5)*px; Y=(c[:,0]-64+.5)*px; ins=(X>=0)&(X<S)&(Y>=0)&(Y<S); X,Y,ht,R=X[ins],Y[ins],ht[ins],R[ins]
        din=ndi.distance_transform_edt(foot)*px; fi=din[np.clip((Y/px).astype(int),0,2047),np.clip((X/px).astype(int),0,2047)]; ok=(fi<2.2)&~((fi>0)&(ht<4)); X,Y,ht,R=X[ok],Y[ok],ht[ok],R[ok]
        for a,b_,h_,r in zip(X,Y,ht,R):
            p=Point(a/k+ox,b_/k+oy); bad=False
            for j in RT.query(p.buffer(9/k)):
                l,w,br=RG[j]; dist=l.distance(p)*k
                if dist<w+.9:
                    if br: bad=dist<w; 
                    if bad: break
                    q=l.interpolate(l.project(p)); dx,dy=p.x-q.x,p.y-q.y; L=math.hypot(dx,dy)
                    if L*k<.6 or (w+1.1)-dist>4.2: bad=True; break
                    f_=(w+1.1)/k/L; p=Point(q.x+dx*f_,q.y+dy*f_)
            if bad: continue
            T.append(((p.x-ox)*k,(p.y-oy)*k,h_,min(12.7,max(1.1,r)))); ntree+=1
    rs=np.random.RandomState(x*7919+y); T=np.array(T) if T else np.zeros((0,4)); 
    if len(T): T=T[np.argsort(rs.rand(len(T))-np.clip(T[:,2]*T[:,3]/160,0,.9))]
    # ---- roofed walkways and footbridges: [kind, width, points]; kind 1 roof on posts, 2 bridge over a road, 3 stairs up to one
    bl=STRtree([TP[i] for i in I]) if len(I) else None; walk=[]
    for c,h,cov,brg,ly,w,ind,tun in D['F']:
        c=np.array(c); X=mx(c[:,0]); Y=my(c[:,1])
        if not(x<=X[0]<x+1 and y<=Y[0]<y+1) or ind=='yes' and not cov: continue
        kd=2 if brg else 3 if h=='steps' else 1
        if h=='steps' and not cov and not brg: kd=4
        if kd==1 and (tun=='building_passage' or cov=='arcade'): continue
        l=LineString(np.c_[X,Y]*2446)
        if kd in(1,3) and bl is not None:
            near=[TP[I[j]] for j in bl.query(l) if (D['B'][I[j]][0].get('building') not in('roof',))]
            for g in near: l=l.difference(g)
        for q in (l.geoms if hasattr(l,'geoms') else [l]):
            if q.geom_type!='LineString' or q.length*k<2.5: continue
            q=q.simplify(.25); walk.append((kd,min(6,w or (2.4 if kd==1 else 2.8)),1 if cov else 0,(np.array(q.coords)-(ox,oy))*k))
    # ---- write
    o=bytearray(); pk_=lambda f,*v:o.extend(struct.pack('<'+f,*v)); qz=lambda v:np.clip(np.round((np.asarray(v)+OFF)*Q),0,65535).astype('<u2')
    pk_('4sIIII',b'KCT1',len(recs),len(T),len(walk),0); recs.sort(key=lambda r:r[0])
    for j in range(10):
        for r in recs: pk_('H' if j>7 else 'B',int(max(0,min(65535 if j>7 else 255,r[j]))))
    for j in(10,11):
        for r in recs: o.extend(bytes(r[j]))
    for r in recs: o.extend(r[12].encode().ljust(5,b'\0'))
    for r in recs: pk_('B',min(255,len(r[13])))
    for r in recs:
        for g in r[13][:255]: pk_('H',len(g))
    for ax in(0,1):
        for r in recs:
            for g in r[13][:255]: v=qz(g[:,ax]).astype('i4'); o.extend(np.diff(v,prepend=0).astype('<i2',casting='unsafe').tobytes())
    if len(T): o.extend((T[:,0]/S*65535).astype('<u2').tobytes()); o.extend((T[:,1]/S*65535).astype('<u2').tobytes()); o.extend(np.clip(T[:,2]*4,0,255).astype('u1').tobytes()); o.extend(np.clip(T[:,3]*20,0,255).astype('u1').tobytes())
    for kd,w,cv,p in walk: pk_('BBBB',kd,int(min(255,max(10,w*20))),cv,min(255,len(p))); o.extend(qz(p[:255]).tobytes())
    if os.path.exists(f'out/lm/{x}-{y}.lmk'): o.extend(open(f'out/lm/{x}-{y}.lmk','rb').read())
    raw=gzip.compress(bytes(o),9,mtime=0); open(f'{out}/{x}-{y}.bin.gz','wb').write(raw)
    # ---- ground picture: top colour, bottom R greenness, G tree cover, B built
    v=np.clip(sat[:3,32:288,32:288]/3200.,0,1)**(1/2.2); nd=(sat[3]-sat[0])/np.maximum(sat[3]+sat[0],1); nd=np.clip(nd[32:288,32:288],0,1)
    cov=cv2.resize(canopy,(256,256),interpolation=cv2.INTER_AREA); bd=cv2.resize(foot.astype('f4'),(256,256),interpolation=cv2.INTER_AREA)
    from PIL import Image
    im=np.zeros((512,256,3),'u1'); im[:256]=np.moveaxis(v,0,2)*255; im[256:,:,0]=nd*255; im[256:,:,1]=cov*255; im[256:,:,2]=bd*255; Image.fromarray(im).save(f'{out}/{x}-{y}.webp',quality=80,method=6)
    return x,y,len(recs),ntree,len(walk),len(raw),os.path.getsize(f'{out}/{x}-{y}.webp'),dict(st)
if __name__=='__main__':
    import time; t0=time.time(); load(); print('loaded',round(time.time()-t0),len(hide),flush=True); out=sys.argv[1]; os.makedirs(out,exist_ok=True)
    if len(sys.argv)>2: J=[tuple(map(int,a.split('/')))+(out,) for a in sys.argv[2:]]
    else:
        J=sorted({(int(a),int(b),out) for a,b in CEN if a>0}); lim=(mx(103.6),mx(104.05),my(1.475),my(1.2)); J=[j for j in J if lim[0]-1<j[0]<lim[1] and lim[2]-1<j[1]<lim[3]]
    with multiprocessing.get_context("fork").Pool(5) as p:
        if os.environ.get('MALLS'):
            M_={}; [M_.update(r) for r in p.imap_unordered(tile,J)]; json.dump(M_,open('src/mallh.json','w')); sys.exit(print(len(M_),'malls'))
        for r in p.imap_unordered(tile,J): print(r,flush=True)
    print('total',round(time.time()-t0))

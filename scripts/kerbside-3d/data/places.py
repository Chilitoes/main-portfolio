"""Stations above ground and malls -> src/places.json (what landmarks.py builds) and the building outlines they replace.
python data/places.py          sources: src/osm.pkl, src/rail.pkl (rail.py)"""
import pickle,math,json,re,os
import numpy as np
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union
from shapely import STRtree
from shapely.affinity import rotate
O=pickle.load(open('src/rail.pkl','rb')); B=pickle.load(open('src/osm.pkl','rb'))['B']
K=111319.49; LA=1.35; LO=103.8; c=math.cos(math.radians(LA)); X=lambda g:[((x-LO)*K*c,(y-LA)*K) for x,y in g]; ll=lambda x,y:(round(LO+x/K/c,7),round(LA+y/K,7))
TR=[(t['railway'],LineString(X(g))) for t,g in O['track'] if t.get('tunnel') not in('yes',) and not str(t.get('layer','')).startswith('-') and t.get('service') is None and t.get('railway') in('subway','monorail') and len(g)>1]
low=lambda t:any(str(t.get(k,'')).startswith('-') for k in('layer','level'))
PL=[Polygon(X(g)) if len(g)>3 and g[0]==g[-1] else LineString(X(g)) for t,g in O['plat'] if not low(t)]+[Polygon(X(g)) for t,g in O['out'] if 'platform' in(t.get('railway'),t.get('public_transport')) and len(g)>3 and not low(t)]
N={}
short=lambda s:re.sub(r' (MRT|LRT)?/?(MRT|LRT) Station$| Station$','',s)
for t,g in O['out']:
    if (t.get('railway')=='station' or t.get('public_transport')=='station' or t.get('building')=='train_station') and len(g)>3 and t.get('name'): N.setdefault(short(t['name']),[]).append((t,Polygon(X(g)).buffer(0)))
for t,x,y in O['node']:
    if t.get('railway')=='station' and t.get('name'): N.setdefault(t['name'],[]).append((t,Point(*X([(x,y)])[0]).buffer(20)))
SKIP={'A','A South','B','C','D','E','F','Beach','Imbiah','Resorts World','VivoCity','Station G','Brickland','Toh Guan','Bukit Batok Bus Interchange','Bukit Panjang Exit B','Woodlands Integrated Transport Hub'}
S=[]
def across(p,u,n,s,T,w=46):
    a=p+u*s; l=LineString([a-n*w,a+n*w]); o=[]
    for t in T:
        g=t.intersection(l)
        for q in getattr(g,'geoms',[g]):
            if q.geom_type=='Point': o.append((q.x-a[0])*n[0]+(q.y-a[1])*n[1])
    o=sorted(o); r=[]
    for d in o:
        if not r or d-r[-1]>1.6: r.append(d)
    return r
def station(name,refs,kind,T,cen,Lg,pl):
    p=np.array(cen); near=min(T,key=lambda g:g.distance(Point(cen))); k=near.project(Point(cen)); a,b=(np.array(near.interpolate(max(0,min(near.length,k+e))).coords[0]) for e in(-25,25)); u=b-a; u/=np.hypot(*u); u=u if (u[1]>0 or (abs(u[1])<1e-6 and u[0]>0)) else -u; n=np.array((u[1],-u[0]))
    if pl:   # middle of the platforms along the line
        q=np.vstack([np.array(g.coords if g.geom_type=='LineString' else g.exterior.coords) for g in pl]); t=(q-p)@u; p=p+u*(t.min()+t.max())/2; Lg=min(Lg if kind=='lrt' else 150,t.max()-t.min())
    m=across(p,u,n,0,T)
    if not m: return print('no tracks',name)
    # keep the tracks that belong together, follow each of them along the station
    p=p+n*(m[0]+m[-1])/2; m=[d-(m[0]+m[-1])/2 for d in m]; ss=[round(v,1) for v in np.arange(-Lg/2-24,Lg/2+24.1,4)]; D=np.full((len(ss),len(m)),np.nan); i0=min(range(len(ss)),key=lambda i:abs(ss[i])); 
    for step in(1,-1):
        cur=list(m); i=i0
        while 0<=i<len(ss):
            r=across(p,u,n,ss[i],T)
            for j in range(len(m)):
                c_=[d for d in r if abs(d-cur[j])<2.2]
                if c_: cur[j]=min(c_,key=lambda d:abs(d-cur[j]))
                D[i,j]=cur[j]
            i+=step
    S.append(dict(name=name,refs=refs,kind=kind,org=ll(*p),u=[round(float(v),5) for v in u],L=round(float(Lg),1),s=ss,d=np.round(D,2).tolist(),xy=[round(float(v),2) for v in p]))
for n,l in sorted(N.items()):
    if n in SKIP: continue
    refs=sorted({r for t,_ in l for r in (t.get('ref') or '').split(';') if r}); u=unary_union([p for _,p in l])
    if u.centroid.x<-25000: continue
    for kind,rw in(('mrt','subway'),('lrt','monorail')):
        T=[g for r,g in TR if r==rw and g.intersection(u.buffer(6)).length>20]
        if not T: continue
        T=[g for r,g in TR if r==rw and g.distance(u)<60]; pl=[g for g in PL if g.intersects(u.buffer(3)) and min(t.distance(g.centroid) for t in T)<(14 if kind=='mrt' else 8) and (g.length if g.geom_type=='LineString' else g.length/2)>(100 if kind=='mrt' else 25)]
        own=[p for t,p in l if t.get('building')=='train_station' and min(q.distance(p) for q in T)<3]; o=unary_union(own) if own else u; tt=unary_union(T); q=tt.intersection(o.buffer(1)); q=q if not q.is_empty else tt.intersection(u.buffer(6)); e=q.minimum_rotated_rectangle.centroid
        station(n,refs,kind,T,(e.x,e.y),138 if kind=='mrt' else 150 if n=='Punggol' else 47,pl)

# roof style and colours, looked up on photos of each station; the rest gets the look of its line and years
STYLE=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'station_style.json')))
ORDER=['NS','EW','CG','NE','CC','DT','TE','BP','ST','PT','SE','SW','PE','PW']
ROADS=[LineString(X(g)).buffer(4) for g,h,*_ in pickle.load(open('src/osm.pkl','rb'))['R'] if len(g)>1 and h not in('service','footway','path','cycleway','steps','pedestrian','track')]; rt=STRtree(ROADS)
bt=[Polygon(X(g)).buffer(0) if len(g)>3 else Polygon() for _,g,h in B]; tree=STRtree(bt); hide=set(); cap={}
for s in S:
    if s['name']=='Punggol': s['L']=150.   # the long metal roof covers platforms and concourse
    s['refs']=sorted([r for r in s['refs'] if r[:2] in ORDER and (r[:2] in('BP','ST','PT','SE','SW','PE','PW') if s['kind']=='lrt' else r[:2] not in('BP','ST','PT'))],key=lambda r:ORDER.index(r[:2])) or ['EW4' if s['name']=='Tanah Merah' else 'NS']
    if s['name']=='Tanah Merah': s['refs']=['EW4']
    s['style']=STYLE.get(s['name'],STYLE['lrt'+s['refs'][0][:1]] if s['kind']=='lrt' else STYLE['mrt'])
    p,u=np.array(s['xy']),np.array(s['u']); n=np.array((u[1],-u[0])); d=np.array(s['d']); ss=np.array(s['s']); k=np.abs(ss)<=s['L']/2+4; w=9 if d[len(d)//2][-1]-d[len(d)//2][0]<7.6 else 4
    A=[p+u*a+n*(e[0]-w) for a,e in zip(ss[k],d[k])]; Z=[p+u*a+n*(e[-1]+w) for a,e in zip(ss[k],d[k])]; cor=Polygon(A+Z[::-1]).buffer(0); road=[]
    for i in rt.query(cor):
        g=ROADS[i].intersection(cor)
        if g.area>25: q=[(np.array(v)-p)@u for h in getattr(g,'geoms',[g]) for v in h.exterior.coords]; road.append([round(float(min(q))-1,1),round(float(max(q))+1,1)])
    s['road']=road; hs=[]
    for i in tree.query(cor):
        g=bt[i]; t=B[i][0]
        if g.area<4: continue
        f=g.intersection(cor).area/g.area; st=t.get('building')=='train_station' or t.get('building:part')=='train_station'; 
        if f>.45 or st and f>.12 and g.intersection(cor).area>250: hs.append(int(i))
    for i in hs:   # a big station hall stays, low enough to pass under the platforms
        if bt[i].difference(cor.buffer(3)).area>700 and s['name']!='Khatib': cap[i]=8.2
        else: hide.add(i)
    if s['name']=='Punggol': cap.pop(126758,0); cap.pop(126773,0); hide|={126758,126773}
    s['big']=any(i in cap for i in hs)
mrt=[s for s in S if s['kind']=='mrt']; print(len(mrt),'mrt',len(S)-len(mrt),'lrt; outlines replaced',len(hide))
for s in S:
    d=np.array(s['d']); print(s['name'],'/'.join(s['refs']),s['kind'],'L',s['L'],[round(float(v),1) for v in d[len(d)//2]],'road',s['road'],'hall kept' if s['big'] else '',s['style']['roof'])
json.dump([s for s in S if s['name']!='Khatib'],open('src/stations.json','w')); json.dump(sorted(hide),open('src/sthide.json','w')); json.dump(cap,open('src/cap.json','w'))

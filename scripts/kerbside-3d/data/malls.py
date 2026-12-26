"""Malls: names for the map (bus/city/places.json) and where the sign goes on each building (src/mallsigns.json).
python data/malls.py list            -> src/mallidx.json (outlines to measure)
MALLS=1 python data/tiles.py out/x   -> src/mallh.json (their heights as the map draws them)
python data/malls.py signs <places.json>       sources: src/osm.pkl, src/rail.pkl"""
import pickle,json,math,re,sys
import numpy as np
from shapely.geometry import Polygon,Point,LineString
from shapely import STRtree
from shapely.ops import unary_union
B=pickle.load(open('src/osm.pkl','rb')); RD=B['R']; B=B['B']; O=pickle.load(open('src/rail.pkl','rb')); K=111319.49; c=math.cos(math.radians(1.35))
X=lambda g:[((x-103.8)*K*c,(y-1.35)*K) for x,y in g]; ll=lambda p:(round(103.8+p[0]/K/c,6),round(1.35+p[1]/K,6))
# not in Singapore, not a mall, or named twice
NO={'AEON Mall','Beletime Danga Bay','Danga City Mall','Gallaria@Kotaraya','Johor Bahru City Square','Komtar JBCC','Mall of Medini','Plaza Pelangi','R&F Mall','R&F Marina Place','SKS Tower','Terminal Feri Antarabangsa Johor Bahru','The Zon Duty Free','Duo Residences','Knightsbridge','FairPrice','NTUC Fairprice Finest','Orchard Building','Bencoolen','Jewel Changi Basement','Changi Airport Terminal 1','Changi Airport Terminal 2','Changi Airport Terminal 3','Fusionopolis 1','PARKTOWN','Liat Tower','Landmark Orchard','Big Block','Box in Box','South Beach Quarter','18 Tai Seng','Limbang Shopping Centre'}
NAME={'JEM':'Jem','Simei Plaza /Blk 248':'Simei Plaza','imall':'iMall','Roxy Square':'Roxy Square','Old Airport Road Food Centre & Shopping Mall':'Old Airport Road Food Centre','Orchard Gateway @ Emerald':'Orchard Gateway @ Emerald','Bukit Timah Shopping Center':'Bukit Timah Shopping Centre','HillV2 Mall':'HillV2','Sprout @ AMK':'Sprout @ AMK','The Shoppes at Marina Bay Sands':'The Shoppes'}
LABEL={'The Shoppes':'The Shoppes at Marina Bay Sands'}
MODEL={'Wisteria Mall','Jewel Changi Airport','Kallang Wave Mall'}      # have a model of their own: only the label
SETH={'Bedok Mall':13,'Clarke Quay Central':27,'Keat Hong Shopping Centre':9,'Taman Jurong Shopping Centre':13,'Eastlink Mall':8,'East Point':27,'Mandarin Gallery':24,'Zhongshan Mall':19,'Thomson Plaza':17,'City Square Mall':38,'Bugis Junction':26,'Waterway Point':20,'Alexandra Retail Centre':20,'Changi City Point':17,'The Woodleigh Mall':14,'Leisure Park Kallang':20,'Orchard Towers':34,'Forum The Shopping Mall':26,'Delfi Orchard':32,'Parc Point':11,'Sembawang Shopping Centre':18,'Paya Lebar Square':27,'Canberra Plaza':14}
MORE={52:8.2,85961:8.2,168730:9}   # Sengkang: roofed platforms, bus interchange under flats   # storeys seen on photos where the map has none or counts the tower above
BRAND={'Northpoint City':(196,32,60),'ION Orchard':(30,30,34),'VivoCity':(20,110,170),'nex':(120,50,140),'Jurong Point':(206,60,42),'Tampines Mall':(196,40,48),'Causeway Point':(62,132,72),'Junction 8':(206,48,48),'Plaza Singapura':(190,30,60),'Bugis+':(230,96,30),'Bugis Junction':(170,40,90),'Jem':(40,150,150),'Westgate':(60,130,90),'IMM':(212,40,48),'Lot One Shoppers\' Mall':(210,60,60),'White Sands':(30,130,170),'Hougang Mall':(214,104,34),'Compass One':(50,110,170),'Waterway Point':(30,140,160),'Bedok Mall':(200,60,90),'Funan':(26,26,28),'313@Somerset':(206,40,70),'Orchard Central':(40,40,46),'Sun Plaza':(232,140,30),'Great World City':(150,110,60),'City Square Mall':(80,150,70),'Suntec City':(28,96,160),'Paragon':(40,36,34),'Ngee Ann City':(120,40,36),'Wisma Atria':(30,70,140),'Tiong Bahru Plaza':(220,100,50),'Century Square':(170,40,110),'Tampines 1':(226,80,40),'Clementi Mall':(30,130,190)}
PAL=[(38,54,60),(44,62,92),(92,44,58),(52,78,66),(74,58,92),(110,66,40)]
g=[Polygon(X(q)).buffer(0) if len(q)>3 else Polygon() for _,q,_ in B]; T=STRtree(g)
def part_of(i): return [int(j) for j in T.query(g[i]) if j!=i and 'building:part' in B[j][0] and g[j].area>60 and g[i].contains(g[j].representative_point())]
if sys.argv[1]=='list':
    out={}
    def add(n,i):
        if n not in NO and g[i].area>300: out.setdefault(NAME.get(n,n),[]).append(int(i)) if int(i) not in out.get(NAME.get(n,n),[]) else 0
    for i,(t,q,h) in enumerate(B):
        if t.get('name') and (t.get('shop')=='mall' or t.get('building')=='mall'): add(t['name'],i)
    for t,x,y in O['node']:
        if t.get('shop')=='mall' and t.get('name') and t['name'] not in out:
            j=[k for k in T.query(Point(*X([(x,y)])[0]),predicate='intersects') if g[k].area>300 and 'building' in B[k][0]]
            if j: add(t['name'],max(j,key=lambda k:g[k].area))
    for t,q in O['out']:
        if (t.get('shop')=='mall' or t.get('building')=='mall') and t.get('name') and NAME.get(t['name'],t['name']) not in out:
            p=Polygon(X(q)).buffer(0); j=[k for k in T.query(p) if g[k].area>300 and g[k].intersection(p).area>.6*g[k].area and 'building' in B[k][0]]
            if j: add(t['name'],max(j,key=lambda k:g[k].area))
    M={}; 
    for n,I in out.items(): M[n]=dict(i=I,p=sorted({j for i in I for j in part_of(i)}))
    json.dump(M,open('src/malls.json','w')); json.dump({str(i):n for n,m in M.items() for i in m['i']+m['p']},open('src/mallidx.json','w'))
    json.dump({str(i):h for n,h in SETH.items() if n in M for i in M[n]['i']}|{str(k):v for k,v in MORE.items()},open('src/seth.json','w')); print(len(M),'malls'); print('unknown names',[n for n in {*SETH,*BRAND,*MODEL} if n not in M])
    print(*sorted({'%d/%d'%(int((x+180)/360*16384),int((1-math.asinh(math.tan(math.radians(y)))/math.pi)/2*16384)) for m in M.values() for i in m['i']+m['p'] for x,y in B[i][1][:1]}),file=open('src/malltiles.txt','w')); sys.exit()
M=json.load(open('src/malls.json')); H=json.load(open('src/mallh.json')); W={'primary':1.5,'trunk':1.3,'secondary':1.35,'tertiary':1.15,'residential':1,'unclassified':1,'pedestrian':1.1}
R=[(LineString(X(q[0])),W[q[1]]) for q in RD if len(q[0])>1 and q[1] in W]; RT=STRtree([a for a,_ in R]); solid=[k for k in range(len(B)) if B[k][0].get('building','') not in('roof','')]; ST=STRtree([g[k] for k in solid]); S=[]; F=[]
for num,(n,m) in enumerate(sorted(M.items())):
    U=unary_union([g[i] for i in m['i']]); U=max(getattr(U,'geoms',[U]),key=lambda q:q.area); q=U.representative_point() if not U.contains(U.centroid) else U.centroid
    F.append(dict(type='Feature',properties=dict(name=LABEL.get(n,n),big=1 if U.area>5500 else 0),geometry=dict(type='Point',coordinates=ll((q.x,q.y)))))
    if n in MODEL: continue
    own=set(m['i']+m['p']); hosts=[i for i in m['i']+m['p'] if str(i) in H and H[str(i)][3]<max(1.5,.45*H[str(i)][0]) and H[str(i)][0]>5]; hosts=hosts or [i for i in m['i']+m['p'] if str(i) in H and H[str(i)][0]>5]; cand=[]
    for i in hosts:
        P=max(getattr(g[i],'geoms',[g[i]]),key=lambda q:q.area).simplify(1.6); h=H[str(i)][0]; C=np.array(P.exterior.coords); C=C if P.exterior.is_ccw else C[::-1]
        for a,b in zip(C,C[1:]):
            L=float(np.hypot(*(b-a)))
            if L<(9 if len(P.exterior.coords)<14 else 5): continue
            d=(b-a)/L; o=np.array((d[1],-d[0])); mid=(a+b)/2; probe=LineString([mid+o*1.5,mid+o*75]); near=[(probe.intersection(R[j][0]).distance(Point(mid)),R[j][1]) for j in RT.query(probe,predicate='intersects')]
            face=LineString([a+d*L*.15+o*3.5,b-d*L*.15+o*3.5]); wall=sum(face.intersection(g[solid[j]]).length for j in ST.query(face) if solid[j] not in m['i'] or m['p']==[]and solid[j]!=i)/max(1,face.length)
            if m['p']: wall=max(wall,sum(face.intersection(g[j]).length for j in m['p'] if j!=i and str(j) in H and H[str(j)][3]<h-3 and H[str(j)][0]>h-6)/face.length)
            if wall>(.3 if len(hosts)>1 else .6): continue
            if near: dist,w=min(near); ob=LineString([mid+o*2.5,mid+o*max(3,dist)]); blocked=any(solid[j] not in own for j in ST.query(ob,predicate='intersects')); s=w*(1.0 if dist<45 else .75)*(.35 if blocked else 1)
            else: s=.3
            cand.append((s*min(L,70)*min(1.2,.5+h/28),i,a,b,o,L,h))
    cand.sort(key=lambda q:-q[0]); got=[]
    for s,i,a,b,o,L,h in cand:
        if any(o@p>.35 for p in got) or len(got)==(2 if U.area>3000 else 1) or got and s<.3*cand[0][0]: continue
        P=max(getattr(g[i],'geoms',[g[i]]),key=lambda q:q.area); E=np.array(P.exterior.coords); org=(E.min(0)+E.max(0))/2; d=(b-a)/L; mid=(a+b)/2; top=min(h,24 if h<34 else 21); w=len(n)*.60; size=min(5.2,.82*L/(w+1.6),top*.27)
        two=None
        if size<2.2 and ' ' in n:   # long names on two lines
            ws=n.split(' '); two=min((' '.join(ws[:k])+'\n'+' '.join(ws[k:]) for k in range(1,len(ws))),key=lambda t:max(map(len,t.split('\n')))); size=min(4.2,.82*L/(max(map(len,two.split('\n')))*.60+1.6),top*.2)
        if size<1.1: continue
        out=max([0]+[float((v-mid)@o) for v in np.array([q.coords[0] for q in (P.exterior.interpolate(k) for k in np.arange(0,P.exterior.length,1.))]) if abs((v-mid)@d)<w*size/2+1 and abs((v-mid)@o)<4])
        out+={'VivoCity':1.8,'ION Orchard':2.7,'Bugis+':1.0}.get(n,0); got.append(o); S.append(dict(name=n,text=two or n,org=ll(org),H=h,at=[round(float(v),2) for v in mid-org],d=[round(float(v),4) for v in d],out=round(out+.12,2),L=round(L,1),size=round(size,2),top=round(top,1),col=BRAND.get(n,PAL[num%len(PAL)]),door=1 if not got[1:] and H[str(i)][3]<1.5 else 0))
    if not got: print('no wall for a sign:',n,len(hosts),[H.get(str(i)) for i in m['i']])
SK={}   # outlines for the malls with a front of their own
for n,I,top in(('VivoCity',(84771,84772,84767),84771),('ION Orchard',(90871,),0),('Bugis+',(404,),0)):
    u=unary_union([g[i] for i in I]).envelope.exterior.coords; org=np.array([(u[0][0]+u[2][0])/2,(u[0][1]+u[2][1])/2]); P=[]
    for i in I: r=max(getattr(g[i],'geoms',[g[i]]),key=lambda q:q.area).simplify(.4); P.append(dict(ring=[[round(float(v),2) for v in np.array(q)-org] for q in r.exterior.coords[:-1]],per=round(r.length),H=H[str(i)][0],lo=H[str(i)][3],roof=int(i==top)))
    SK[n]=dict(org=ll(org),H=max(p['H'] for p in P),parts=P)
json.dump(SK,open('src/mallskin.json','w')); json.dump(S,open('src/mallsigns.json','w')); w=[f for f in F if f['properties']['name']=='Wisteria Mall'][0]; w['geometry']['coordinates']=[103.84128,1.41811]; w['properties']['big']=1
json.dump(dict(type='FeatureCollection',features=F),open(sys.argv[2],'w'),separators=(',',':'),ensure_ascii=False); print(len(F),'names',len(S),'signs')

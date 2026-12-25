# OpenStreetMap extract -> src/osm.pkl (buildings, roads, footways under roofs, landuse, shops), lng/lat outlines
import osmium, pickle, sys
from osmium.geom import WKBFactory
KEEP=('building','building:part','building:levels','height','min_height','building:min_level','building:colour','building:material','roof:shape','roof:colour','roof:material','roof:height','roof:levels','roof:direction','roof:orientation','addr:housenumber','addr:street','start_date','residential','name','amenity','tourism','man_made','historic','building:use','office','shop','building:flats','layer','location','operator','covered')
B=[];R=[];F=[];L=[];P=[];T=[]
def num(t,k):
    try: return float(str(t.get(k,'')).replace('m','').split(';')[0].strip())
    except ValueError: return None
class H(osmium.SimpleHandler):
    def node(s,n):
        t=n.tags
        if not len(t): return
        if 'shop' in t or t.get('amenity') in('restaurant','cafe','fast_food','bank','bar','pub','atm','food_court') or 'office' in t: P.append((n.location.lon,n.location.lat))
        if t.get('natural')=='tree': T.append((n.location.lon,n.location.lat,t.get('species') or t.get('genus') or t.get('leaf_type') or '',num(t,'height')))
    def way(s,w):
        t=w.tags; h=t.get('highway')
        if h and t.get('area')!='yes':
            try: c=[(n.lon,n.lat) for n in w.nodes]
            except osmium.InvalidLocationError: return
            if len(c)<2: return
            if h in('footway','steps','cycleway','path','pedestrian'):
                if t.get('covered') in('yes','arcade') or t.get('bridge') in('yes','covered') or h=='steps' or t.get('indoor')=='yes': F.append((c,h,t.get('covered') or '',t.get('bridge') or '',t.get('layer') or '',num(t,'width'),t.get('indoor') or '',t.get('tunnel') or ''))
            elif t.get('tunnel') not in('yes',) and h not in('construction','proposed','corridor','bus_guideway'): R.append((c,h,num(t,'lanes'),t.get('oneway')=='yes',t.get('bridge')=='yes',t.get('layer') or ''))
    def area(s,a):
        t=a.tags
        if 'building' in t or 'building:part' in t:
            if t.get('building')=='no' or t.get('location')=='underground': return
        elif not(t.get('landuse') or t.get('amenity') in('school','college','university','kindergarten','hospital','place_of_worship') or t.get('leisure') or t.get('natural') in('water','wood','scrub')or t.get('aeroway')): return
        try: rings=[([(n.lon,n.lat) for n in o][:-1],[[(n.lon,n.lat) for n in i][:-1] for i in a.inner_rings(o)]) for o in a.outer_rings()]
        except osmium.InvalidLocationError: return
        if 'building' in t or 'building:part' in t:
            d={k:t[k] for k in KEEP if k in t}
            for o in rings: B.append((d,o[0],o[1]))
        k=t.get('landuse') or t.get('amenity') or t.get('leisure') or t.get('natural') or t.get('aeroway')
        if k and k not in('parking','swimming_pool','pitch','restaurant'):
            for o in rings: L.append((k,o[0]))
        if t.get('leisure')=='swimming_pool':
            for o in rings: L.append(('pool',o[0]))
H().apply_file('src/osm/sg.osm.pbf',locations=True)
pickle.dump(dict(B=B,R=R,F=F,L=L,P=P,T=T),open('src/osm.pkl','wb'),4); print(len(B),len(R),len(F),len(L),len(P),len(T))

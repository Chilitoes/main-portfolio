# One pass over the extract: tracks, platforms, stations, entrances, station and mall outlines
import osmium,pickle,sys
O=dict(track=[],plat=[],node=[],out=[]); BB=(103.55,1.15,104.10,1.49)
def ok(g): return any(BB[0]<x<BB[2] and BB[1]<y<BB[3] for x,y in g)
class H(osmium.SimpleHandler):
    def node(s,n):
        t=n.tags
        if len(t) and (t.get('railway') in('station','halt','subway_entrance','stop') or t.get('shop') in('mall','department_store')) and ok([(n.location.lon,n.location.lat)]): O['node'].append((dict(t),n.location.lon,n.location.lat))
    def way(s,w):
        t=w.tags; r=t.get('railway'); k='track' if r in('subway','light_rail','rail','monorail') else 'plat' if r=='platform' or (t.get('public_transport')=='platform' and (t.get('subway') or t.get('light_rail') or t.get('train'))) else None
        if not k: return
        try: g=[(n.lon,n.lat) for n in w.nodes]
        except osmium.InvalidLocationError: return
        if ok(g): O[k].append((dict(t),g))
    def area(s,a):
        t=a.tags
        if t.get('building')=='train_station' or t.get('railway') in('station','platform') or t.get('shop') in('mall','department_store') or t.get('building') =='mall' or t.get('public_transport') in('station','platform'):
            for o in a.outer_rings():
                g=[(n.lon,n.lat) for n in o]
                if ok(g): O['out'].append((dict(t),g))
H().apply_file(sys.argv[1],locations=True); pickle.dump(O,open('rail.pkl','wb')); print({k:len(v) for k,v in O.items()})

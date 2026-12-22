import urllib.request,urllib.parse,json,sys,time
from concurrent.futures import ThreadPoolExecutor
LA,LO=34.6687,135.5016
def get(t):
    i,(a,b,c,d)=t; q=f'[out:json][timeout:80];way["building"]({a:.5f},{b:.5f},{c:.5f},{d:.5f});out geom qt;'
    for k in range(5):
        for h in ('https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter'):
            try:
                r=urllib.request.urlopen(urllib.request.Request(h,data=urllib.parse.urlencode({'data':q}).encode(),headers={'User-Agent':'zoom-map-draft/1.0'}),timeout=85).read(); j=json.loads(r)
                if j.get('remark'): raise Exception(j['remark'][:80])
                print(i,len(j['elements']),len(r),flush=True); return j['elements']
            except Exception as e: print(i,h[8:25],str(e)[:80],flush=True)
        time.sleep(4+4*k)
    return []
x0,x1,y0,y1=LO-.0140,LO+.0300,LA-.0120,LA+.0120; T=[]
for i in range(3):
    for j in range(2): T.append((len(T),(y0+(y1-y0)*j/2,x0+(x1-x0)*i/3,y0+(y1-y0)*(j+1)/2,x0+(x1-x0)*(i+1)/3)))
with ThreadPoolExecutor(2) as ex: R=list(ex.map(get,T))
S={e['id']:dict(id=e['id'],h=e.get('tags',{}).get('height'),l=e.get('tags',{}).get('building:levels'),g=[(p['lon'],p['lat']) for p in e['geometry']]) for r in R for e in r}
json.dump(list(S.values()),open('/mnt/hdd/scratch/combo/blds.json','w')); print('total',len(S),'tagged',sum(1 for s in S.values() if s['h'] or s['l']))

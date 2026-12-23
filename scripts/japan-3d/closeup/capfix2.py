import json,urllib.request,urllib.parse,math
C=json.load(open('cap.json')); ne=[(f['properties'],f['geometry']['coordinates']) for f in json.load(open('/mnt/hdd/cache/japan/ne_places.json'))['features'] if f['properties']['ADM0NAME']=='Japan']
S={'JP-07':'福島駅 (福島県)','JP-18':'福井駅 (福井県)','JP-26':'京都駅','JP-37':'高松駅 (香川県)','JP-38':'松山駅 (愛媛県)','JP-40':'天神駅'}
d=json.loads(urllib.request.urlopen(urllib.request.Request('https://ja.wikipedia.org/w/api.php?'+urllib.parse.urlencode({'action':'query','format':'json','redirects':1,'prop':'coordinates','colimit':'max','coprimary':'all','titles':'|'.join(S.values())}),headers={'User-Agent':'map-build/1.0'})).read())['query']; mp={r['from']:r['to'] for k in('normalized','redirects') for r in d.get(k,[])}; pg={p['title']:p for p in d['pages'].values()}
for k,t in S.items():
    c=pg.get(mp.get(mp.get(t,t),mp.get(t,t)),{}).get('coordinates')
    b=[c[0]['lon'],c[0]['lat']] if c else None
    if b: C[k]=b
    n=sorted((math.hypot((g[0]-C[k][0])*91,(g[1]-C[k][1])*111),q['NAME']) for q,g in ne)[:2]
    print(k,t,b,n)
json.dump(C,open('cap.json','w'))
print(len(C)); 
for k in sorted(C):
    n=min((math.hypot((g[0]-C[k][0])*91,(g[1]-C[k][1])*111),q['NAME']) for q,g in ne); print(k,n[1],round(n[0],1),end=' | ')

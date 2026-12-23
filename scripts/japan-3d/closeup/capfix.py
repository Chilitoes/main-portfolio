import json,urllib.request,urllib.parse,re,math
M=json.loads(re.search(r'window\.JAPAN_MAP = (\{.*\});',open('/mnt/hdd/staging/wt/apps3d/japan/src/map-data.js',encoding='utf-8').read(),re.S)[1])['prefectures']; C=json.load(open('cap.json')); ne=[(f['properties'],f['geometry']['coordinates']) for f in json.load(open('/mnt/hdd/cache/japan/ne_places.json'))['features'] if f['properties']['ADM0NAME']=='Japan']; T=[re.sub(' City$','',p['capEn']) for p in M]
# the main station of each capital: the middle of town for a visitor
import time
S={'JP-13':'新宿駅','JP-28':'三ノ宮駅','JP-47':'県庁前駅 (沖縄県)','JP-35':'山口駅 (山口県)','JP-05':'秋田駅','JP-46':'鹿児島中央駅','JP-32':'松江駅','JP-22':'静岡駅','JP-33':'岡山駅','JP-44':'大分駅','JP-34':'広島駅','JP-25':'大津駅','JP-10':'前橋駅','JP-08':'水戸駅','JP-11':'浦和駅'}
s=[S.get(p['code'],re.sub('[市都]$','',p['capJa'])+'駅') for p in M]
d=json.loads(urllib.request.urlopen(urllib.request.Request('https://ja.wikipedia.org/w/api.php?'+urllib.parse.urlencode({'action':'query','format':'json','redirects':1,'prop':'coordinates','colimit':'max','coprimary':'all','titles':'|'.join(s)}),headers={'User-Agent':'map-build/1.0'})).read())['query']; mp={r['from']:r['to'] for k in('normalized','redirects') for r in d.get(k,[])}; pg={p['title']:p for p in d['pages'].values()}
for p,t in zip(M,s):
    c=pg.get(mp.get(t,t),{}).get('coordinates'); n=[g for q,g in ne if q.get('NAME_JA','') and q['NAME_JA'].startswith(p['capJa'].rstrip('市都区'))]; a=C.get(p['code']); km=lambda u,v:round(math.hypot((u[0]-v[0])*91,(u[1]-v[1])*111),1) if u and v else None
    b=[c[0]['lon'],c[0]['lat']] if c else None; f=km(a,b); g=km(b,n[0]) if n and b else None
    if not b or f>6 or (g and g>8): print(p['code'],p['capJa'],t,'city-station',f,'station-NE',g,b)
    if b: C[p['code']]=b
json.dump(C,open('cap.json','w'))

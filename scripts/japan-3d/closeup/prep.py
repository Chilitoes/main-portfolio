# once: old pieces from geo.py, capitals by position
import runpy,numpy as np,json,sys,urllib.request,urllib.parse,re,time
sys.argv=['geo']; g=runpy.run_path('geo.py',run_name='x'); a=np.empty(47,object); a[:]=g['P']; np.save('pieces.npy',a,allow_pickle=True)
M=g['M']['prefectures']; print(M[0]); T=[p['capJa'] for p in M]; T=[t if t.endswith(('市','区')) else t+'市' for t in T]; T=['新宿区' if p['code']=='JP-13' else t for p,t in zip(M,T)]
q={'action':'query','format':'json','redirects':1,'prop':'coordinates','colimit':'max','coprimary':'all','titles':'|'.join(T)}; d=json.loads(urllib.request.urlopen(urllib.request.Request('https://ja.wikipedia.org/w/api.php?'+urllib.parse.urlencode(q),headers={'User-Agent':'map-build/1.0'})).read())['query']; mp={r['from']:r['to'] for k in('normalized','redirects') for r in d.get(k,[])}; pg={p['title']:p for p in d['pages'].values()}; C={}
for p,t in zip(M,T):
    c=pg.get(mp.get(t,t),{}).get('coordinates'); C[p['code']]=[c[0]['lon'],c[0]['lat']] if c else None
print('missing',[k for k in C if not C[k]]); json.dump({k:v for k,v in C.items() if v},open('cap.json','w'))

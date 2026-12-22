import json,re
D='/mnt/hdd/staging/album-hk-jp/'; L=json.load(open(D+'list.json')); rows=json.load(open(D+'rows.json')); W='/mnt/hdd/staging/wt/draft-room/scripts/draft-room/'
REG={'Osaka':'Osaka, Japan','Hirakata':'Hirakata, Osaka, Japan','Amanohashidate':'Amanohashidate, Kyoto, Japan','Miyazu':'Miyazu, Kyoto, Japan','Ine':'Ine, Kyoto, Japan','Toyooka':'Toyooka, Hyogo, Japan','Asago':'Asago, Hyogo, Japan','Shenzhen':'Nanshan, Shenzhen, China','Jeju':'Jeju, South Korea','Hong Kong':'Hong Kong','Central':'Central, Hong Kong','Victoria Harbour':'Victoria Harbour, Hong Kong','Sai Ying Pun':'Sai Ying Pun, Hong Kong','Mong Kok':'Mong Kok, Hong Kong'}
M='January February March April May June July August September October November December'.split(); num=lambda v:('%.1f'%v).rstrip('0').rstrip('.')
CAM={'X100S':'Fujifilm X100S'}
def lens(l):
    if not l: return ''
    if 'TAMRON' in l: return 'Tamron SP 24-70mm f/2.8 G2'
    if 'EF24-70' in l: return 'EF 24-70mm f/4L IS USM'
    m=re.search(r'([\d.]+)mm f/([\d.]+)',l); return 'Back camera, f/'+m.group(2) if m else l
out=[]
for i,c,t,rel,w,h in rows:
    o=L[i]; name,city=t.rsplit(', ',1); f=rel[:-4]; y,m,d=[int(x) for x in o['t'][:10].split(':')]; s=[]
    et=o.get('et'); et=float(et) if et else None
    if o.get('fl') and not 'iPhone' in (o['cam'] or ''): s.append(num(float(o['fl']))+' mm')
    if o.get('fn'): s.append('f/'+num(float(o['fn'])))
    if et: s.append((f'1/{round(1/et)}' if et<.4 else num(et))+' s')
    if o.get('iso'): s.append(f"ISO {int(o['iso'])}")
    out.append(dict(f=f,t=name,p=REG[city],d=f'{d} {M[m-1]} {y}',c=CAM.get(o['cam'],o['cam']) or '',l=lens(o['lens']) or ('23mm f/2, built in' if o['cam']=='X100S' else ''),s=s,_wh=(w,h)))
N=[n for n in json.load(open(W+'notes.json')) if n['f'] not in {o['f'] for o in out}]; new=[{k:v for k,v in o.items() if k!='_wh'} for o in out]
open('/mnt/hdd/scratch/room9/notes.json','w').write('[\n'+',\n'.join(' '+json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in N+new)+'\n]\n')
P=json.load(open(W+'photos.json')); print(len(P),P[0],P[-1]); F={'hong kong':'Hong Kong','china':'China','japan':'Japan','korea':'Korea'}
have={p['f'] for p in P}; from PIL import Image
add=[dict(f=rel[:-4],t=t,c=F[c],**dict(zip('wh',Image.open(D+'web/images/'+rel).size))) for i,c,t,rel,w,h in rows if rel[:-4] not in have]
k=next(i for i,p in enumerate(P) if p['t']==p['c']); print('insert at',k,set(P[0])); Q=P[:k]+add+P[k:]; json.dump(Q,open('/mnt/hdd/scratch/room9/photos.json','w'),ensure_ascii=False,separators=(',',':')); print(len(Q),new[0],new[-1],[n for n in new if not n['s']])

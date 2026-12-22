# the ground of the zoom, one picture per scale, all centred on the canal; sharp at the size it is shown.  usage: maps8.py a|b|c|d|e|g
import json,math,sys,os,urllib.request,numpy as np
from PIL import Image,ImageDraw; Image.MAX_IMAGE_PIXELS=None
from scipy.ndimage import gaussian_filter as gf
R=6378137; X0,Y0=15083936-80,4118850+149; Z='/mnt/hdd/scratch/zoom/'; D='/mnt/hdd/scratch/combo/'; O=D+'map8/'; os.makedirs(O,exist_ok=True)
lin=lambda im:(np.asarray(im.convert('RGB'),np.float32)/255)**2.2
def merc(lon,lat): return R*math.radians(lon)-X0,R*math.log(math.tan(math.pi/4+math.radians(lat)/2))-Y0
def save(a,n,q=80):
    a=np.clip(a,0,1)**(1/2.2)+np.random.default_rng(1).normal(0,.0018,a.shape[:2])[...,None]; Image.fromarray((np.clip(a,0,1)*255+.5).astype('u1')).save(O+n+'.webp',quality=q,method=5); print(n,a.shape,os.path.getsize(O+n+'.webp')//1024,'KB',flush=True)
def nasa(w,n):
    f=f'{D}ref/nl{int(w)}-{n}.png'
    if not os.path.exists(f): h=w/2; urllib.request.urlretrieve(f"https://gibs.earthdata.nasa.gov/wms/epsg3857/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=VIIRS_Black_Marble&CRS=EPSG:3857&STYLES=&FORMAT=image/png&TIME=2016-01-01&WIDTH={n}&HEIGHT={n}&BBOX={X0-h},{Y0-h},{X0+h},{Y0+h}",f)
    return lin(Image.open(f))
def land(w,n):
    f=D+'ref/ne10land.json'
    if not os.path.exists(f): urllib.request.urlretrieve('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_land.geojson',f)
    M=n*2; im=Image.new('L',(M,M)); g=ImageDraw.Draw(im); ln=Image.new('L',(M,M)); gl=ImageDraw.Draw(ln)
    for e in json.load(open(f))['features']:
        G=e['geometry']; 
        for P in (G['coordinates'] if G['type']=='MultiPolygon' else [G['coordinates']]):
            for k,r in enumerate(P):
                if max(p[0] for p in r)<115 or min(p[0] for p in r)>160 or max(p[1] for p in r)<18 or min(p[1] for p in r)>58: continue
                q=[((x/w+.5)*M,(.5-y/w)*M) for x,y in (merc(p[0],max(-80,min(80,p[1]))) for p in r)]; g.polygon(q,fill=0 if k else 255); gl.line(q+q[:1],fill=255,width=2)
    f=lambda i:np.asarray(i.resize((n,n),Image.BOX),np.float32)[...,None]/255
    return f(im),f(ln)
SEA,LAND=np.array([.0010,.0030,.0085]),np.array([.0075,.0088,.0100]); W1,W2=np.array([1,.62,.27]),np.array([1,.87,.62])
def lights(a,L,s=1.0,k=2.6):
    l=a.max(2,keepdims=True); lit=np.clip((l-.05)/.95,0,1)**1.15; big=gf(lit,(16*s,16*s,0)); core=(1-np.exp(-lit*k))*(1-.30*np.clip(big*1.5,0,1)); core=np.clip(core+1.5*(core-gf(core,(1.3*s,1.3*s,0))),0,1.2)
    g=np.random.default_rng(5).normal(0,1,core.shape[:2]); g=gf(g,.8)/gf(g,.8).std()+.8*gf(g,2.2)/gf(g,2.2).std(); sat=np.clip(big*1.8,0,1); core=core*(1-sat*.50+sat*.34*np.clip(g[...,None]+.4,-1,2.6))
    return core*(W1*(1-np.clip(core,0,1))+W2*np.clip(core,0,1))*.95+gf(core,(3*s,3*s,0))*W1*.14+gf(core,(11*s,11*s,0))*W1*.10
def far(w,n,name,s):
    a=nasa(w,n); L,C=land(w,n); rel=np.clip(a.mean(2,keepdims=True)*0+1,0,1); r=np.random.default_rng(2).normal(0,1,(n,n)); r=(gf(r,2*s)/gf(r,2*s).std()*.5+gf(r,9*s)/gf(r,9*s).std())[...,None]
    sh=gf(L,(14*s,14*s,0)); sea=SEA*(1+1.5*sh*(1-L)); save(sea*(1-L)+LAND*L*(1+.10*r)+C*np.array([.030,.036,.045])+lights(a,L,s),name,84)
COL=dict(motorway=((1,.80,.52),9),trunk=((1,.78,.48),8),primary=((1,.74,.42),7),secondary=((1,.68,.36),5),tertiary=((1,.62,.30),4),unclassified=((1,.58,.26),2.4),residential=((1,.56,.25),2.2),living_street=((1,.56,.25),2.2),pedestrian=((1,.70,.42),4))
def roads(files,w,n,wmin,kinds,S=2):
    M=n*S; out=np.zeros((n,n,3),'f4'); by={}
    for f in files:
        for e in json.load(open(Z+f+'.json'))['elements']:
            k=e.get('tags',{}).get('highway','').replace('_link','')
            if k in kinds and 'geometry' in e: by.setdefault(k,{})[e['id']]=e['geometry']
    for k,E in by.items():
        c,rw=COL[k]; im=Image.new('L',(M,M)); g=ImageDraw.Draw(im); pw=max(wmin.get(k,1.)*S,rw*1.5/w*M)
        for G in E.values():
            q=[((x/w+.5)*M,(.5-y/w)*M) for x,y in (merc(p['lon'],p['lat']) for p in G)]
            if max(a[0] for a in q)<-20 or min(a[0] for a in q)>M+20 or max(a[1] for a in q)<-20 or min(a[1] for a in q)>M+20: continue
            g.line(q,fill=255,width=max(1,round(pw)),joint='curve')
        out=np.maximum(out,np.asarray(im.resize((n,n),Image.BOX),'f4')[...,None]/255*np.array(c,'f4')*(.16+rw/9.5))
    return out
def near(w,n,name,files,wmin,kinds,base,hz=1.):
    b=Image.open(D+'b3-x4.png'); o=4096*(1-w/1.4e5)/2; b=lin(b.crop((o,o,4096-o,4096-o)).resize((n,n),3)); s=n/w*1.4e5/4096
    lo=gf(b,(1.6*s,1.6*s,0)); den=np.clip(gf(b.mean(2),16*s)*3.2,0,1)[...,None]; r=roads(files,w,n,wmin,kinds); t=np.random.default_rng(3).gamma(.30,1,(n,n,1)).astype('f4'); t=gf(t,(.55,.55,0))
    save(SEA*.8+lo*base+r*(.30+.75*den)+t*den*np.array([1,.66,.34])*.11*hz+gf(r,(2.2,2.2,0))*.34*den*(.4+.6*hz)+gf(r,(9,9,0))*.30*den*hz,name,80)
for j in sys.argv[1:]:
    if j=='a': far(2.6e6,4096,'a',1.0)
    if j=='b': far(1.1e6,2048,'b',1.1)
    if j=='c': Image.open(D+'b2-x4.png').convert('RGB').resize((3072,3072),3).save(O+'c.webp',quality=80,method=5)
    if j=='d': Image.open(D+'b3-x4.png').convert('RGB').resize((3072,3072),3).save(O+'d.webp',quality=78,method=5)
    if j=='e': near(4.0e4,3072,'e',['far','mid'],dict(motorway=2.6,trunk=2.3,primary=2,secondary=1.5,tertiary=1.2,unclassified=.6,residential=.6),['motorway','trunk','primary','secondary','tertiary','unclassified','residential'],.42,.8)
    if j=='f': near(1.2e4,3072,'f',['far','mid'],dict(tertiary=1.6,unclassified=1.1,residential=1.0),list(COL),.07,.22)
    if j=='g':
        g=np.load(D+'t_ground.npy').astype('f4'); print(g.shape); e=lambda a:(np.clip(np.sqrt(np.maximum(a,0)/6),0,1)*255+.5).astype('u1'); h=g[:6400,:9600]; s=h.reshape(3200,2,4800,2,3).mean((1,3)); Image.fromarray(e(s)).resize((4096,2731),3).save(O+'g.webp',quality=78,method=5)
        x=lambda v:int((v+1500)*2); y=lambda v:int((1600-v)*2); c=h[y(400):y(-400),x(-900):x(300)]; Image.fromarray(e(c)).save(O+'h.webp',quality=78,method=5); print('g',[os.path.getsize(O+k+'.webp')//1024 for k in 'gh'])

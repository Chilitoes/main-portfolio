import json,os,sys,io
from PIL import Image,ImageOps,ImageCms
D='/mnt/hdd/staging/album-hk-jp/'; R='/mnt/hdd/staging/wt/draft-room/'; O=D+'web/'; L=json.load(open(D+'list.json'))
h,c,j,k="hong kong","china","japan","korea"
T={0:(h,"Skyline from the Peak, Hong Kong"),1:(h,"Lion Pavilion, Hong Kong"),2:(h,"Peak Tram, Hong Kong"),3:(h,"South Side, Hong Kong"),4:(h,"Road Through the Trees, Hong Kong"),5:(h,"Tram on the Curve, Central"),6:(h,"Red Ferry, Victoria Harbour"),7:(h,"Kowloon Skyline, Hong Kong"),8:(h,"Harbour Railing, Sai Ying Pun"),9:(h,"Red Light, Hong Kong"),10:(h,"Street from Above, Hong Kong"),11:(h,"Minibus Queue, Mong Kok"),12:(h,"Red Minibuses, Mong Kok"),13:(h,"Night Market, Mong Kok"),21:(h,"Peak Tram Postcard, Hong Kong"),22:(h,"Harbour in Four, Hong Kong"),
14:(c,"Stacked Curves, Shenzhen"),15:(c,"White Pebbles, Shenzhen"),16:(c,"Window in the Curve, Shenzhen"),17:(c,"Winding Path, Shenzhen"),18:(c,"Tunnel Light, Shenzhen"),19:(c,"Man at the Window, Shenzhen"),20:(c,"Oval Windows, Shenzhen"),
23:(j,"Candy Shop Café, Osaka"),24:(j,"Dotonbori Gate, Osaka"),25:(j,"Namba Yasaka Shrine, Osaka"),26:(j,"Lion Head Stage, Osaka"),27:(j,"Lion Head, Osaka"),28:(j,"Unit-01, Hirakata"),29:(j,"Unit-01 in Red Light, Hirakata"),30:(j,"Unit-01 Close Up, Hirakata"),32:(j,"Framed Cel, Hirakata"),33:(j,"Exhibition Wall, Hirakata"),35:(j,"Evangelion Exhibition, Hirakata"),
36:(j,"Sandbar View, Amanohashidate"),37:(j,"Sandbar and Town, Amanohashidate"),38:(j,"Ferris Wheel, Amanohashidate"),39:(j,"Pine Sandbar, Amanohashidate"),40:(j,"Shop at Dusk, Amanohashidate"),41:(j,"Alone at Dusk, Amanohashidate"),42:(j,"Cable Car Line, Amanohashidate"),43:(j,"Under the Clouds, Amanohashidate"),44:(j,"Coffee with a View, Amanohashidate"),45:(j,"Walking the Beach, Miyazu"),46:(j,"Winter Beach, Miyazu"),47:(j,"Stone Seat, Miyazu"),48:(j,"Torii by the Water, Miyazu"),49:(j,"Facing the Torii, Miyazu"),
50:(j,"Lantern by the Sea, Ine"),51:(j,"Ine Bay, Ine"),52:(j,"Boathouses, Ine"),53:(j,"Row of Boathouses, Ine"),54:(j,"Last Light on the Bay, Ine"),55:(j,"Village on the Water, Ine"),56:(j,"Boathouse Café, Ine"),57:(j,"Rough Sea, Ine"),58:(j,"Cliffs, Ine"),59:(j,"Café Counter, Toyooka"),60:(j,"Castle in the Clouds, Asago"),61:(k,"Stone Coffee Bar, Jeju"),62:(k,"Coffee Counter, Jeju")}
F={h:"Hong Kong",c:"China",j:"Japan",k:"Korea"}; N={21:'IMG_1126',22:'IMG_1127',57:'IMG_0544 2'}
srgb=ImageCms.createProfile('sRGB'); have={q:({os.path.splitext(x)[0].lower() for x in os.listdir(R+'images/'+f)} if os.path.isdir(R+'images/'+f) and '--dry' in sys.argv else set()) for q,f in F.items()}; seen=set(); rows=[]; tot=0
for q in (j,h,c,k):
    for i in sorted(T):
        if T[i][0]!=q: continue
        o=L[i]; n=N.get(i) or os.path.splitext(o['n'])[0]
        if n.lower() in have[q]: raise SystemExit(f'clash {i} {n}')
        assert (q,n.lower()) not in seen; seen.add((q,n.lower())); rel=f'{F[q]}/{n}.JPG'; rows.append([i,q,T[i][1],rel,o['w'],o['h']]); p=O+'images/'+rel
        if '--dry' in sys.argv or os.path.exists(p): continue
        os.makedirs(os.path.dirname(p),exist_ok=True); im=Image.open(f"{D}raw/{o['n']}"); icc=im.info.get('icc_profile'); im=ImageOps.exif_transpose(im).convert('RGB')
        if icc: im=ImageCms.profileToProfile(im,ImageCms.ImageCmsProfile(io.BytesIO(icc)),srgb,outputMode='RGB')
        if im.width>1920: im=im.resize((1920,round(im.height*1920/im.width)),Image.LANCZOS)
        im.info.clear(); im.save(p,quality=90,optimize=True,progressive=True,subsampling=0); assert not Image.open(p).getexif(); tot+=os.path.getsize(p)
json.dump(rows,open(D+'rows.json','w'),ensure_ascii=False,indent=0); print(len(rows),tot//10**6,'MB',flush=True)

# Google Open Buildings 2.5D (CC BY 4.0): building heights 2023, 4 m -> src/gbh_*.tif
import s2sphere as s2, urllib.request, json, os, rasterio, numpy as np
from rasterio.warp import transform_bounds
from concurrent.futures import ThreadPoolExecutor
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR')
c=set()
for la in np.arange(1.2,1.48,.03):
    for lo in np.arange(103.6,104.06,.03): c.add(s2.CellId.from_lat_lng(s2.LatLng.from_degrees(la,lo)).parent(7).to_token())
print(c); fs=[]
for t in c:
    j=json.load(urllib.request.urlopen(f'https://storage.googleapis.com/storage/v1/b/open-buildings-temporal-data/o?prefix=v1/geotiffs/{t}_2023_06_30/&fields=items(name,size)')); fs+=[i['name'] for i in j.get('items',[])]
print(len(fs))
def b(n):
    u='/vsicurl/https://storage.googleapis.com/open-buildings-temporal-data/'+n
    with rasterio.open(u) as d: return n,transform_bounds(d.crs,'EPSG:4326',*d.bounds),d.shape,d.descriptions,d.res,str(d.crs)
with ThreadPoolExecutor(12) as ex: r=list(ex.map(b,fs))
r=[x for x in r if x[1][0]<104.05 and x[1][2]>103.6 and x[1][1]<1.475 and x[1][3]>1.2]; print(len(r)); [print(x) for x in r[:3]]
json.dump(r,open('src/gbh.json','w'))

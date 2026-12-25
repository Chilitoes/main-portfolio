import json,os,rasterio
from concurrent.futures import ThreadPoolExecutor
from rasterio.enums import Resampling
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR'); os.makedirs('src/gbh',exist_ok=True)
def f(i,n):
    o=f'src/gbh/{i}.tif'
    if os.path.exists(o): return
    with rasterio.open('/vsicurl/https://storage.googleapis.com/open-buildings-temporal-data/'+n) as d:
        s=(3125,3125); a=d.read([2,3],out_shape=(2,*s),resampling=Resampling.average); p=d.profile; p.update(count=2,width=s[1],height=s[0],transform=d.transform*d.transform.scale(8,8),compress='deflate',driver='GTiff',tiled=False); p.pop('blockxsize',0); p.pop('blockysize',0)
        with rasterio.open(o+'.t','w',**p) as w: w.write(a)
        os.rename(o+'.t',o); print(i,d.overviews(1),a.max(),flush=True)
with ThreadPoolExecutor(5) as ex: list(ex.map(lambda t:f(*t),enumerate(x[0] for x in json.load(open('src/gbh.json')))))
print('all')

# Sentinel-2 median colours of Singapore, clouds left out. 10 m. -> src/s2.npz (r,g,b,nir as uint16 reflectance*10000)
import json,numpy as np,rasterio,sys,os
from rasterio.windows import from_bounds
from rasterio.warp import transform_bounds
from concurrent.futures import ThreadPoolExecutor
os.environ.update(AWS_NO_SIGN_REQUEST='YES',GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',GDAL_HTTP_MULTIRANGE='YES')
f=json.load(open('src/s2.json'))['features']; f.sort(key=lambda a:a['properties']['eo:cloud_cover'])
box=(103.595,1.205,104.045,1.475)
def one(a):
    out=[]; off=None
    for k in ('red','green','blue','nir','scl'):
        with rasterio.open('/vsicurl/'+a['assets'][k]['href']) as d:
            w=from_bounds(*transform_bounds('EPSG:4326',d.crs,*box),d.transform).round_offsets().round_lengths(); 
            if k=='red': W=w; T=d.window_transform(w); shp=(int(w.height),int(w.width)); crs=d.crs
            x=d.read(1,window=w,out_shape=shp,boundless=False); out.append(x)
    b=np.stack(out[:4]).astype('f4'); 
    m=np.isin(out[4],(0,1,3,8,9,10)); 
    if a['properties'].get('earthsearch:boa_offset_applied') is False and a['properties'].get('s2:processing_baseline','0')>='04.00': b-=1000
    b[:,m]=np.nan; print(a['id'],shp,round(float(m.mean()),2),float(np.nanmedian(b[0])),flush=True); return np.nan_to_num(b,nan=-1).clip(-1,30000).astype('i2'),T,str(crs)
with ThreadPoolExecutor(3) as ex: r=list(ex.map(one,f))
st=np.stack([x[0] for x in r]); T=np.array(r[0][1])[:6]; C=r[0][2]; del r
out=np.zeros(st.shape[1:],'u2')
for y in range(0,st.shape[2],128):
    a=st[:,:,y:y+128].astype('f4'); a[a<0]=np.nan; out[:,y:y+128]=np.nan_to_num(np.nanmedian(a,0)).clip(0,20000)
np.savez_compressed('src/s2.npz',m=out,t=T,crs=C); print('done',out.shape,(out[0]==0).mean())

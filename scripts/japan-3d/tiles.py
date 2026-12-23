import math,os,urllib.request,concurrent.futures as F
Z=8
def t(lon,lat): n=2**Z; r=math.radians(lat); return int((lon+180)/360*n), int((1-math.asinh(math.tan(r))/math.pi)/2*n)
jobs=[]
for a in ((122.8,24.0,131.4,27.2),(128.3,27.0,146.0,45.8)):
    x0,y1=t(a[0],a[1]); x1,y0=t(a[2],a[3]); jobs+=[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]
jobs=sorted(set(jobs))
def g(j):
    p=f'tiles/{j[0]}_{j[1]}.png'
    if not os.path.exists(p):
        d=urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{j[0]}/{j[1]}.png',timeout=30).read(); open(p,'wb').write(d)
with F.ThreadPoolExecutor(10) as e: list(e.map(g,jobs))
print(len(jobs))

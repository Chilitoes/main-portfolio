# checks the place the photograph was taken from: real footprints (OpenStreetMap) drawn over the photograph
import json,math,sys,numpy as np
from PIL import Image,ImageDraw
D='/mnt/hdd/scratch/combo/'; K=.8224; R=6378137; X0,Y0=15083936-80,4118850+149
def ll(p): return (R*math.radians(p[0])-X0)*K,(R*math.log(math.tan(math.pi/4+math.radians(p[1])/2))-Y0)*K
px,py,pz,yaw,pitch=map(float,sys.argv[1:6]); F=1375
def proj(X):
    x,y,z=X[0]-px,X[1]-py,X[2]-pz; c,s=math.cos(math.radians(yaw)),math.sin(math.radians(yaw)); f=x*c+y*s; r=x*s-y*c; a=math.radians(pitch); d=f*math.cos(a)+z*math.sin(a); u=-f*math.sin(a)+z*math.cos(a)
    return (750+F*r/d,500-F*u/d) if d>1 else None
im=Image.open(D+'shots/photo.jpg').convert('RGB'); d=ImageDraw.Draw(im); 
def line(a,b,c,w=2):
    n=24; P=[proj([a[i]+(b[i]-a[i])*t/n for i in range(3)]) for t in range(n+1)]
    for p,q in zip(P,P[1:]):
        if p and q: d.line([p,q],fill=c,width=w)
for e in json.load(open('/mnt/hdd/scratch/zoom/near.json'))['elements']:
    if 'building' not in e.get('tags',{}) or 'geometry' not in e: continue
    P=[ll((p['lon'],p['lat'])) for p in e['geometry']]; cx=sum(p[0] for p in P)/len(P)
    if not(5<cx<130) or min(abs(p[1]) for p in P)>22: continue
    c=(255,60,60) if P[0][1]<0 else (60,255,60)
    for a,b in zip(P,P[1:]): line((*a,.1),(*b,.1),c); line((*a,.1),(*a,30),c,1)
    m=min(P,key=lambda q:abs(q[1])+q[0]*.01); q=proj((*m,8)); q and 0<q[0]<1500 and d.text(q,f"{min(p[0] for p in P):.0f}-{max(p[0] for p in P):.0f}",fill='white')
RE=[(-60,-10.2),(0,-8.8),(42,-7.9),(80,-7.0),(150,-6.6)]; LE=[(-60,2.1),(0,4.7),(42,5.6),(80,6.2),(150,6.1)]
for T in (RE,LE):
    for a,b in zip(T,T[1:]): line((*a,.6),(*b,.6),(0,255,255),3)
for x in (59.5,71): line((x,-13,3.4),(x,13,3.4),(255,255,0),3)
im.save(D+'shots/pose.jpg',quality=88)

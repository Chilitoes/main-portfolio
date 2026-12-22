# textures for the night city: facades, signs, and the lit ground, all drawn from map data or noise
import numpy as np, json, math, random
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter as gf
O='/mnt/hdd/scratch/combo/'; Z='/mnt/hdd/scratch/zoom/'; R=6378137; X0,Y0=15083936-80,4118850+149; K=.8224
rg=np.random.default_rng(5); rnd=random.Random(5)
def ll(p): return (R*math.radians(p['lon'])-X0)*K,(R*math.log(math.tan(math.pi/4+math.radians(p['lat'])/2))-Y0)*K
# facades: 4 x 4 styles, each tile 64 m x 64 m
N=1024; at=np.zeros((4*N,4*N,3),np.float32); wall=np.zeros((4*N,4*N,3),np.float32); PM=N/64
WC=[(1,.60,.28),(1,.70,.40),(1,.80,.58),(1,.64,.34),(.70,.86,1)]
for s in range(16):
    t=np.zeros((N,N,3),np.float32); w=np.ones((N,N,3),np.float32)*rg.uniform(.05,.16)*np.array([1,rg.uniform(.93,1),rg.uniform(.86,1)]); office=s%3==0; hotel=s%3==1
    pw=[1.7,3.2,2.6][s%3]*rg.uniform(.9,1.15); ph=[3.9,3.1,3.4][s%3]; mw=.16 if office else .34; p_on=[.42,.30,.24][s%3]
    nx,ny=int(64/pw),int(64/ph)
    for j in range(ny):
        fl=rg.random()<(.45 if office else .05); fc=np.array(WC[rg.integers(5)]); y1=N-int((j+.30)*ph*PM); y0=N-int((j+.82)*ph*PM)
        for i in range(nx):
            on=rg.random()<(.88 if fl else p_on*(.35 if office else 1)); x0=int((i+mw/2)*pw*PM); x1=int((i+1-mw/2)*pw*PM); a,b=max(0,y0),max(1,y1)
            if on:
                c=(fc if office else np.array(WC[rg.integers(4)]))*rg.uniform(.25,1.0)**1.4; gy=np.linspace(1.15,.55,b-a)[:,None,None]; t[a:b,x0:x1]=c*gy
                if rg.random()<.4: k=int((x1-x0)*rg.uniform(.2,.6)); t[a:b,x0:x0+k]*=.35      # curtain
            else: t[a:b,x0:x1]=np.array([.012,.014,.02]); w[a:b,x0:x1]=.02
        if hotel: w[N-int((j+.12)*ph*PM):N-int(j*ph*PM)]*=1.5
    for i in range(12):      # shop fronts at street level
        c=np.array([[1,.85,.62],[.9,.95,1],[1,.55,.40],[1,.75,.35],[.6,.85,1]][rg.integers(5)])*rg.uniform(.35,1.2); x=int(i*N/12); t[N-int(3.4*PM):N-int(.6*PM),x+3:x+int(N/12)-3]=c
        if rg.random()<.6: t[N-int(4.6*PM):N-int(3.7*PM),x+2:x+int(N/12)-2]=np.array([[1,.25,.2],[.25,.5,1],[1,.8,.2],[.2,.9,.55],[1,.4,.75],[1,1,1]][rg.integers(6)])*rg.uniform(.8,2.2)
    r,c=divmod(s,4); at[r*N:(r+1)*N,c*N:(c+1)*N]=t; wall[r*N:(r+1)*N,c*N:(c+1)*N]=w
Image.fromarray((np.clip(at/2.2,0,1)**(1/2.2)*255).astype('uint8')).save(O+'t_facade.png'); Image.fromarray((np.clip(wall,0,1)**(1/2.2)*255).astype('uint8')).resize((2048,2048)).save(O+'t_wall.png')
# signs: 8 x 8 abstract light panels
n=256; sg=np.zeros((8*n,8*n,3),np.float32); PAL=[(1,.12,.10),(.1,.35,1),(1,.78,.08),(.08,.75,.42),(1,.25,.62),(.95,.95,1),(.1,.8,1),(1,.45,.08)]
for k in range(64):
    a=np.array(PAL[rnd.randrange(8)]); b=np.array(PAL[rnd.randrange(8)]); im=np.ones((n,n,3))*a*np.linspace(1.1,.7,n)[:,None,None]
    m=Image.new('L',(n,n)); d=ImageDraw.Draw(m); kind=k%4
    if kind==0:
        for y in range(20,n-40,48): d.rectangle((n*.25,y,n*.75,y+30),fill=255); d.rectangle((n*.4,y+10,n*.6,y+18),fill=0)
    elif kind==1: d.ellipse((n*.18,n*.14,n*.82,n*.62),fill=255); d.rectangle((n*.15,n*.72,n*.85,n*.84),fill=255)
    elif kind==2: d.rectangle((0,0,n,n*.30),fill=255); [d.rectangle((n*(.1+.2*i),n*.42,n*(.22+.2*i),n*.88),fill=255) for i in range(4)]
    else: d.polygon([(0,n),(n,0),(n,n)],fill=255); d.ellipse((n*.1,n*.1,n*.5,n*.4),fill=200)
    q=np.asarray(m,'f')[...,None]/255; im=im*(1-q)+b*q; e=np.ones((n,n)); e[:7]=e[-7:]=.02; e[:,:7]=e[:,-7:]=.02; r,c=divmod(k,8); sg[r*n:(r+1)*n,c*n:(c+1)*n]=im*e[...,None]
Image.fromarray((np.clip(sg,0,1)**(1/2.2)*255).astype('uint8')).save(O+'t_sign.png')
# ground: x -1500..3300, y -1600..1600 at .5 m
gx0,gx1,gy0,gy1=-1500,3300,-1600,1600; S=2; W,H=(gx1-gx0)*S,(gy1-gy0)*S; road=Image.new('L',(W,H)); d1=ImageDraw.Draw(road); wide=Image.new('L',(W,H)); d2=ImageDraw.Draw(wide); lamp=np.zeros((H,W,3),np.float32); cars=np.zeros((H,W,3),np.float32); line=Image.new('L',(W,H)); d3=ImageDraw.Draw(line)
RW=dict(motorway=20,trunk=24,primary=22,secondary=16,tertiary=11,unclassified=7,residential=5.5,living_street=5,pedestrian=8,service=3.5); LC=dict(motorway=(1,.50,.17),trunk=(1,.55,.21),primary=(1,.57,.23),secondary=(1,.60,.27),tertiary=(1,.68,.38),unclassified=(1,.86,.66),residential=(.95,.92,.86),living_street=(1,.86,.70),pedestrian=(1,.80,.62),service=(.8,.85,.95))
px=lambda x,y:((x-gx0)*S,(gy1-y)*S)
seen=set()
for f in ('near','mid','far'):
    for e in json.load(open(Z+f+'.json'))['elements']:
        t=e.get('tags',{}); k=t.get('highway','').replace('_link',''); 
        if k not in RW or 'geometry' not in e or e['id'] in seen or t.get('tunnel')=='yes': continue
        seen.add(e['id']); P=[ll(p) for p in e['geometry']]
        if max(p[0] for p in P)<gx0 or min(p[0] for p in P)>gx1 or max(p[1] for p in P)<gy0 or min(p[1] for p in P)>gy1: continue
        q=[px(*p) for p in P]; w=RW[k]; d1.line(q,fill=255,width=max(2,round(w*S)),joint='curve'); 
        if w>=11: d2.line(q,fill=255,width=round(w*S),joint='curve'); d3.line(q,fill=255,width=1)
        big=w>=11; st=24 if big else 30; lc=np.array(LC[k]); s=rnd.random()*st; side=1
        for (xa,ya),(xb,yb) in zip(P,P[1:]):
            L=math.hypot(xb-xa,yb-ya); 
            if L<.1: continue
            ux,uy=(xb-xa)/L,(yb-ya)/L
            while s<L:
                for sd in ((1,-1) if big else (side,)):
                    X,Y=px(xa+ux*s-uy*sd*w*.46,ya+uy*s+ux*sd*w*.46); X,Y=int(X),int(Y)
                    if 1<X<W-2 and 1<Y<H-2: lamp[Y-1:Y+1,X-1:X+1]+=lc*(1.5 if big else .8)*rnd.uniform(.7,1.3)
                side=-side; s+=st
            s-=L
            if w>=7:
                m=int(L*(.06 if w>=16 else .035 if big else .008)+rnd.random())
                for _ in range(m):
                    u=rnd.random()*L; sd=1 if rnd.random()<.5 else -1; off=rnd.choice((.12,.30)) if w>=16 else .22; X,Y=px(xa+ux*u-uy*sd*w*off,ya+uy*u+ux*sd*w*off); X,Y=int(X),int(Y)
                    if 8<X<W-9 and 8<Y<H-9:
                        hx,hy=ux*(-sd),uy*(-sd)      # driving on the left
                        for o_,cc,g_ in ((3,(1,.95,.85),3.0),(-2,(1,.06,.03),2.0)):
                            a,b=int(X+hx*o_),int(Y-hy*o_); cars[b:b+2,a:a+2]=np.array(cc)*g_
ro=np.asarray(road,'f')[...,None]/255; wi=np.asarray(wide,'f')[...,None]/255; ln=np.asarray(line,'f')[...,None]/255
G=lambda a,s: gf(a,(s,s,0),truncate=2.5)
pool=G(lamp,5)*95+G(lamp,14)*190; em=pool*(ro*.60+.10)+wi*np.array([1,.58,.26])*.05+ln*.05*wi+lamp*1.2+cars*1.6+G(cars,2.5)*14*np.array([1,.9,.8])
X=np.linspace(gx0,gx1,W)[None,:,None]; Y=np.linspace(gy1,gy0,H)[:,None,None]; ne=np.exp(-((Y+15)/55)**2)*np.exp(-np.maximum(np.abs(X-90)-260,0)**2/120**2); neon=np.concatenate([.95+.35*np.sin(X/19),.40+.25*np.sin(X/14+2),.75+.40*np.sin(X/24+4)],-1); em+=ne*neon*(ro*.34+.03+.10*np.clip(gf(rg.normal(0,1,(H,W)).astype(np.float32),1.6)*4,0,1)[...,None])
em*=np.clip(1.15+.3*gf(rg.normal(0,1,(H//8,W//8)),12).repeat(8,0).repeat(8,1)[...,None]*12,.7,1.6)
em=np.minimum(em,6); np.save(O+'t_ground.npy',em.astype(np.float16)); Image.fromarray((np.clip(em/2,0,1)**(1/2.2)*255).astype('uint8')).resize((W//6,H//6),1).save(O+'t_ground.jpg'); print(em.shape,float(em.mean()),em.max())
wp=[[ll(p) for p in e['geometry']] for f in ('near','mid') for e in json.load(open(Z+f+'.json'))['elements'] if e.get('tags',{}).get('natural')=='water' and 'geometry' in e]
wp=[p for p in wp if max(q[0] for q in p)>gx0 and min(q[0] for q in p)<gx1 and max(q[1] for q in p)>gy0 and min(q[1] for q in p)<gy1]; json.dump(wp,open(O+'water.json','w')); print('water',len(wp),[ (round(min(q[0] for q in p)),round(max(q[0] for q in p)),round(min(q[1] for q in p)),round(max(q[1] for q in p))) for p in wp][:12])

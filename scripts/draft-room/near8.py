# everything close to the canal, built in detail (used by city8.py).  +x is the way the camera flies (east), +y is its left hand
import math,random
G={}      # material -> [verts, faces, uvs]
def quad(m,p,uv=((0,0),(1,0),(1,1),(0,1))):
    g=G.setdefault(m,[[],[],[]]); o=len(g[0]); g[0].extend(p); g[1].append(tuple(range(o,o+len(p)))); g[2].extend(uv[:len(p)] if len(p)<=4 else [(0,0)]*len(p))
class Wall:      # a place on a wall: a along it, d out of it, z up
    def __init__(s,p,q): s.p=p; s.L=math.hypot(q[0]-p[0],q[1]-p[1]); s.t=((q[0]-p[0])/s.L,(q[1]-p[1])/s.L); s.n=(s.t[1],-s.t[0])
    def at(s,a,d,z): return (s.p[0]+s.t[0]*a+s.n[0]*d,s.p[1]+s.t[1]*a+s.n[1]*d,z)
    def flat(s,m,a0,a1,z0,z1,d,uv=((0,0),(1,0),(1,1),(0,1))): quad(m,[s.at(a0,d,z0),s.at(a1,d,z0),s.at(a1,d,z1),s.at(a0,d,z1)],uv)
    def box(s,m,a0,a1,z0,z1,d0,d1,front=None,uv=((0,0),(1,0),(1,1),(0,1))):
        A=s.at; s.flat(front or m,a0,a1,z0,z1,d1,uv); quad(m,[A(a0,d0,z0),A(a0,d1,z0),A(a0,d1,z1),A(a0,d0,z1)]); quad(m,[A(a1,d1,z0),A(a1,d0,z0),A(a1,d0,z1),A(a1,d1,z1)]); quad(m,[A(a0,d1,z1),A(a1,d1,z1),A(a1,d0,z1),A(a0,d0,z1)]); quad(m,[A(a0,d0,z0),A(a1,d0,z0),A(a1,d1,z0),A(a0,d1,z0)])
def cell(i,n=8,e=.004): c,r=i%n,n-1-i//n; return ((c/n+e/n,r/n+e/n),((c+1)/n-e/n,r/n+e/n),((c+1)/n-e/n,(r+1)/n-e/n),(c/n+e/n,(r+1)/n-e/n))
def solid(m,x,y,z,sx,sy,sz,rz=0):
    c,s=math.cos(rz),math.sin(rz); f=lambda a,b,e:(x+a*c-b*s,y+a*s+b*c,z+e); X,Y=sx/2,sy/2
    for p in ([f(-X,-Y,0),f(X,-Y,0),f(X,-Y,sz),f(-X,-Y,sz)],[f(X,Y,0),f(-X,Y,0),f(-X,Y,sz),f(X,Y,sz)],[f(-X,Y,0),f(-X,-Y,0),f(-X,-Y,sz),f(-X,Y,sz)],[f(X,-Y,0),f(X,Y,0),f(X,Y,sz),f(X,-Y,sz)],[f(-X,-Y,sz),f(X,-Y,sz),f(X,Y,sz),f(-X,Y,sz)]): quad(m,p)
def orb(m,x,y,z,r,rz=None,n=8,k=5):
    rz=rz or r
    for j in range(k):
        a,b=-math.pi/2+math.pi*j/k,-math.pi/2+math.pi*(j+1)/k
        for i in range(n):
            u,v=i/n*math.tau,(i+1)/n*math.tau; P=lambda t,w:(x+r*math.cos(t)*math.cos(w),y+r*math.cos(t)*math.sin(w),z+rz*math.sin(t)); q=[P(a,u),P(a,v),P(b,v),P(b,u)]
            if j==0: q=[q[0],q[2],q[3]]
            elif j==k-1: q=q[:3]
            quad(m,q)
def rod(m,a,b,r=.05):
    d=[b[i]-a[i] for i in range(3)]; L=math.sqrt(sum(v*v for v in d)) or 1; d=[v/L for v in d]; u=(-d[1],d[0],0) if abs(d[2])<.9 else (1,0,0); l=math.sqrt(sum(v*v for v in u)); u=[v/l for v in u]; w=(d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]); c=[tuple(r*(u[k]*s+w[k]*t) for k in range(3)) for s,t in ((-1,-1),(1,-1),(1,1),(-1,1))]
    for i in range(4): e,f=c[i],c[(i+1)%4]; quad(m,[tuple(a[k]+e[k] for k in range(3)),tuple(a[k]+f[k] for k in range(3)),tuple(b[k]+f[k] for k in range(3)),tuple(b[k]+e[k] for k in range(3))])
used={}
def pick(r,kind):      # tall, portrait, wide, banner: the design used least so far
    L=list(range(kind*16,kind*16+16)); r.shuffle(L); i=min(L,key=lambda k:used.get(k,0)); used[i]=used.get(i,0)+1; return i
def board(cx,cy,z0,z1,w,ang,uv,mat='signs',legs=None,t=.55):
    # a sign in a metal case with its face turned to `ang` (direction of the normal)
    n=(math.cos(ang),math.sin(ang)); tx,ty=-n[1],n[0]; W=Wall((cx-tx*w/2,cy-ty*w/2),(cx+tx*w/2,cy+ty*w/2)); 
    if W.n[0]*n[0]+W.n[1]*n[1]<0: W=Wall((cx+tx*w/2,cy+ty*w/2),(cx-tx*w/2,cy-ty*w/2))
    e=min(.35,w*.03); W.box('steel',-e,w+e,z0-e,z1+e,-t,-.02); W.flat(mat,0,w,z0,z1,.03,uv)
    for a0,a1,b0,b1 in ((-e,w+e,z1,z1+e),(-e,w+e,z0-e,z0),(-e,0,z0,z1),(w,w+e,z0,z1)): W.box('steel',a0,a1,b0,b1,-.05,.12)
    if legs is not None:
        k=max(2,int(w/3))
        for i in range(k+1):
            a=w*i/k; p=W.at(a,-t-.1,legs); q=W.at(a,-t-.1,z1); rod('steel',p,q,.09); b=W.at(a,-t-1.7,legs); rod('steel',b,W.at(a,-t-.1,z0+(z1-z0)*.7),.06)
        for i in range(k): rod('steel',W.at(w*i/k,-t-.1,z0),W.at(w*(i+1)/k,-t-.1,z1),.045)
        for i in range(max(2,int(w/2.2))):      # lamps over the top edge
            a=w*(i+.5)/max(2,int(w/2.2)); rod('steel',W.at(a,0,z1+.2),W.at(a,1.1,z1+.75),.035); orb('white',*W.at(a,1.1,z1+.72),.13,n=6,k=4)
    return W
def blade(W,a,z0,z1,out,i,r):      # sign that stands out from the wall, seen from along the canal
    c=cell(i); x=[W.at(a,.25,z0),W.at(a,.25+out,z0),W.at(a,.25+out,z1),W.at(a,.25,z1)]; t=.18; T=W.t; mv=lambda p,k:(p[0]+T[0]*k,p[1]+T[1]*k,p[2]); A=[mv(p,-t) for p in x]; B=[mv(p,t) for p in x]
    for F,sg in ((A,-1),(B,1)):      # readable from both sides: u runs to the right of whoever looks at that face
        N=(T[0]*sg,T[1]*sg); rt=(-N[1],N[0]); k=(F[1][0]-F[0][0])*rt[0]+(F[1][1]-F[0][1])*rt[1]; quad('signs',F,c if k>0 else (c[1],c[0],c[3],c[2]))
    for i0,i1 in ((0,1),(1,2),(2,3)): quad('steel',[A[i0],B[i0],B[i1],A[i1]])
    for z in (z0+.4,z1-.4): rod('steel',W.at(a,0,z),W.at(a,.3,z),.06)
WALLS=['w0','w1','w2','w3','w4','w5','w6','w7']
def front(W,h,r,st,m,side,shop=True):
    """one wall with floors, bays and windows. st: 0 single windows, 1 bands, 2 glass, 3 fins, 4 balconies, 5 mostly closed"""
    L=W.L; W.flat(m,0,L,0,h,0); g0=4.3 if shop else .4; fh=r.uniform(3.3,3.9); nf=int((h-g0-.6)/fh)
    if nf>0: fh=(h-g0-.6)/nf
    nb=max(1,round(L/(r.uniform(2.3,3.4) if st in (0,4) else r.uniform(1.5,2.1) if st in(1,2) else 3))); bw=L/nb; mood=r.choice([0,0,1,2]); lit=r.uniform(.38,.72)
    if shop and L>2.5:      # the street floor: glass, a cloth roof, a name board, lanterns
        ns=max(1,round(L/r.uniform(3.6,5.5))); sw=L/ns
        for i in range(ns):
            a=i*sw; W.box('dark',a,a+.22,0,4.1,0,.35); k=r.choice([32,33,34,35,36,37,38,39,*range(16)]); W.flat('rooms_hi',a+.25,a+sw-.03,.15,3.0,.05,cell(k,8,.01))
            for q in range(1,3): W.box('dark',a+sw*q/3-.04,a+sw*q/3+.04,.1,3.0,.05,.14)
            W.box('dark',a+.2,a+sw,0,.18,.0,.2); W.box('steel',a+.1,a+sw-.1,3.15,4.15,.0,.38,'signs',cell(pick(r,3)))
            if r.random()<.55:
                c=r.choice(['awr','awb','awg','awy']); d=1.35; quad(c,[W.at(a+.2,d,2.45),W.at(a+sw-.1,d,2.45),W.at(a+sw-.1,.3,3.1),W.at(a+.2,.3,3.1)]); quad(c,[W.at(a+.2,d,2.2),W.at(a+sw-.1,d,2.2),W.at(a+sw-.1,d,2.45),W.at(a+.2,d,2.45)])
            elif r.random()<.7:
                for q in range(int(sw/.62)): orb('lred' if q%3 else 'lwht',*W.at(a+.5+q*.6,.85,2.55),.19,.25)
        W.box('strip',0,L,4.17,4.24,.0,.30)
    for f in range(nf):
        z=g0+f*fh
        if st!=2: W.box(m,-.05,L+.05,z-.16,z+.10,0,.20 if st!=4 else .1)
        for b in range(nb):
            a=b*bw; on=r.random()<lit; k=(r.randrange(16) if mood==0 else 16+r.randrange(16) if mood==1 else r.choice([*range(16),*range(40,48)])) if on else 48+r.randrange(16); u=cell(k,8,.01)
            if st==5 and r.random()<.72: continue
            if st in (0,4):
                x0,x1=a+bw*.17,a+bw*.83; z0,z1=(z+.95,z+fh-.6) if st==0 else (z+.15,z+fh-.75); W.flat('rooms',x0,x1,z0,z1,.03,u)
                for q in ((x0-.09,x0,z0,z1),(x1,x1+.09,z0,z1),(x0-.09,x1+.09,z1,z1+.10),((x0+x1)/2-.035,(x0+x1)/2+.035,z0,z1)): W.box('frame',*q,0,.13)
                W.box(m,x0-.15,x1+.15,z0-.14,z0,0,.28)
                if st==4: W.box(m,a+.1,a+bw-.1,z-.05,z+.1,0,1.25); [W.box('frame',a+.12,a+bw-.12,zz,zz+.05,1.18,1.23) for zz in (z+.45,z+.8,z+1.15)]; [W.box('frame',a+.12+(bw-.24)*q/5,a+.15+(bw-.24)*q/5,z+.1,z+1.15,1.18,1.22) for q in range(6)]
                if r.random()<.22: W.box('ac',x0,x0+.85,z+.18,z+.80,.05,.42)
            elif st==1: W.flat('rooms',a,a+bw,z+1.0,z+fh-.55,.03,u); W.box('frame',a-.035,a+.035,z+1.0,z+fh-.55,0,.14)
            elif st==2: W.flat('rooms',a+.03,a+bw-.03,z+.12,z+fh-.05,.05,u); W.box('frame',a-.045,a+.045,z,z+fh,0,.22); W.box('frame',a,a+bw,z-.10,z+.12,0,.12)
            else: W.flat('rooms',a+.3,a+bw-.3,z+.6,z+fh-.5,.03,u); W.box('frame',a+.3,a+bw-.3,z+fh*.5-.04,z+fh*.5+.04,0,.1)
        if st==3:
            for q in range(int(L/.75)): W.box(m,q*.75,q*.75+.14,g0,h,0,.45) if f==0 else None
    if st in (0,5) and L>5: a=r.uniform(.3,L-.3); W.box('steel',a,a+.16,.5,h,0,.2)
def roof(P,h,r,cx,cy,area):
    n=len(P)
    for i in range(n):
        W=Wall(P[i],P[(i+1)%n]) if math.dist(P[i],P[(i+1)%n])>.4 else None
        if W: W.box('w1',0,W.L,h-.05,h+.95,-.25,.12)
    s=math.sqrt(area); ang=math.atan2(P[1][1]-P[0][1],P[1][0]-P[0][0])
    for _ in range(min(9,2+int(area/40))):
        i=r.randrange(n); t=r.uniform(.15,.62); x=cx+(P[i][0]-cx)*t; y=cy+(P[i][1]-cy)*t; k=r.random()
        if k<.5: sx,sy,sz=r.uniform(.8,2),r.uniform(.7,1.3),r.uniform(.8,1.5); solid('ac',x,y,h+.15,sx,sy,sz,ang); solid('dark',x,y,h+.15+sz,sx*.6,sy*.6,.08,ang)
        elif k<.7 and s>7: solid('w1',x,y,h,3,2.6,2.7,ang); solid('warm',x,y,h+2.0,.5,2.66,.25,ang)
        elif k<.85:
            for q in range(12): a,b=q/12*math.tau,(q+1)/12*math.tau; R_=.95; quad('tank',[(x+R_*math.cos(a),y+R_*math.sin(a),h+1),(x+R_*math.cos(b),y+R_*math.sin(b),h+1),(x+R_*math.cos(b),y+R_*math.sin(b),h+3),(x+R_*math.cos(a),y+R_*math.sin(a),h+3)]); quad('tank',[(x+R_*math.cos(a),y+R_*math.sin(a),h+3),(x+R_*math.cos(b),y+R_*math.sin(b),h+3),(x,y,h+3.4)])
            for a in (.8,2.4,3.9,5.5): rod('steel',(x+.8*math.cos(a),y+.8*math.sin(a),h),(x+.8*math.cos(a),y+.8*math.sin(a),h+1),.06)
        else: rod('steel',(x,y,h),(x,y,h+r.uniform(3,6)),.05)
RE=[(-320,-15.9),(-200,-14.3),(-120,-11.9),(-60,-10.2),(0,-8.8),(42,-7.9),(80,-7.0),(170,-6.6)]; LE=[(-320,.1),(-200,-1.9),(-120,.2),(-60,2.1),(0,4.7),(42,5.6),(80,6.2),(170,6.1)]
def ip(T,x):
    for a,b in zip(T,T[1:]):
        if x<=b[0]: t=(x-a[0])/(b[0]-a[0]); return a[1]+(b[1]-a[1])*t
    return T[-1][1]
def quay(r):
    gap=lambda x:-45<x<-9      # the wide bridge
    for T,s in ((RE,-1),(LE,1)):
        for a,b in zip(T,T[1:]):
            p=[(a[0],a[1],.14),(b[0],b[1],.14),(b[0],b[1]+s*15.5,.14),(a[0],a[1]+s*15.5,.14)]; quad('pave',p if s>0 else p[::-1],[(q[0],q[1]) for q in (p if s>0 else p[::-1])])
        x=-300
        while x<165:
            x1=x+2; y,y1=ip(T,x),ip(T,x1)
            if not gap(x):
                W=Wall((x,y),(x1,y1)); a=1 if s<0 else -1; W.box('w1',0,W.L,-.3,.62,-.18,.18); x<-9 and W.box('strip',0,W.L,.50,.56,-.21,.21); solid('steel',x,y,.6,.08,.08,.62); W.box('steel',0,W.L,1.18,1.26,-.05,.05); W.box('steel',0,W.L,.88,.92,-.03,.03)
                if r.random()<.20 and x<-9: orb('lwht',x,y+s*.05,1.05,.16,n=6,k=4)
            x=x1
        for x in range(-296,160,13):      # lamps, and lanterns on a line between them
            if gap(x) or gap(x+13) or x>-9: continue
            y=ip(T,x)+s*2.6; y1=ip(T,x+13)+s*2.6; rod('steel',(x,y,.1),(x,y,4.7),.07); orb('warm',x,y,4.85,.30,n=10,k=6)
            for k in range(1,12): t=k/12; orb('lred' if k%2 else 'lwht',x+13*t,y+(y1-y)*t,4.45-1.0*4*t*(1-t),.23,.29)
def crowd(r):
    def one(x,y,z):
        h=r.uniform(1.5,1.82); m=r.choice(['c0','c1','c2','c3','c4','c0','c1']); a=r.random()*math.tau
        for k,(z0,z1,r0,r1) in enumerate(((0,.48,.13,.17),(.48,.84,.17,.21),(.84,.88,.21,.08))):
            for i in range(6): u,v=a+i/6*math.tau,a+(i+1)/6*math.tau; e=.72; quad('c0' if k==0 else m,[(x+r0*math.cos(u),y+r0*math.sin(u)*e,z+h*z0),(x+r0*math.cos(v),y+r0*math.sin(v)*e,z+h*z0),(x+r1*math.cos(v),y+r1*math.sin(v)*e,z+h*z1),(x+r1*math.cos(u),y+r1*math.sin(u)*e,z+h*z1)])
        orb('skin' if r.random()<.35 else 'hair',x,y,z+h*.94,.105,.13,n=6,k=4)
    for T,s,n in ((RE,-1,330),(LE,1,400)):
        for _ in range(n):
            x=r.uniform(-190,60)
            if -45<x<-9: continue
            one(x,ip(T,x)+s*r.uniform(.6,7.4),.14)
    for _ in range(80):
        X_,Y_=r.choice([-41.0,-13.0])+r.uniform(-1.2,1.2),r.uniform(-15,15)
        if X_<-30 or abs(Y_)>5: one(X_,Y_,3.4)
    for _ in range(90): one(r.uniform(60.6,70.4),r.uniform(-12,11),3.62)
def boat(x,y,rz):
    c,s=math.cos(rz),math.sin(rz); P=lambda a,b,z:(x+a*c-b*s,y+a*s+b*c,z); L,B=8.5,2.1
    hull=[(-L,-B*.9),(L*.7,-B),(L,-B*.45),(L,B*.45),(L*.7,B),(-L,B*.9)]
    for i in range(6): a,b=hull[i],hull[(i+1)%6]; quad('boat',[P(a[0]*.96,a[1]*.9,.1),P(b[0]*.96,b[1]*.9,.1),P(*b,1.15),P(*a,1.15)]); quad('strip',[P(a[0]*1.004,a[1]*1.01,.92),P(b[0]*1.004,b[1]*1.01,.92),P(b[0]*1.004,b[1]*1.01,1.0),P(a[0]*1.004,a[1]*1.01,1.0)])
    quad('boatd',[P(*q,1.05) for q in hull])
    for a in (-7,-3.5,0,3.5): 
        for b in (-1,1): rod('steel',P(a,b*1.7,1.1),P(a,b*1.7,2.9),.05)
    for b in (-1,1): rod('steel',P(-7,b*1.7,2.9),P(3.5,b*1.7,2.9),.05)
    for k in range(15):
        for b in (-1.7,1.7): orb('lwht',*P(-7+k*.75,b,2.78),.09,n=6,k=4)
    solid('boat',*P(5.0,0,1.05)[:2],1.05,2.2,2.6,1.5,rz); solid('rooms_c',*P(5.0,0,1.6)[:2],1.7,2.24,2.64,.55,rz)
    for k in range(9):
        for b in (-1.1,-.4,.4,1.1): X=P(-6+k*1.05,b,0); solid(random.Random(k*9+int(b*10)).choice(['c0','c1','c2','c3','c4']),X[0],X[1],1.1,.36,.42,.75,rz); orb('hair',X[0],X[1],2.0,.12,n=6,k=4)
def cars(r):
    for lane,d in ((-37,-1),(-33.6,-1),(-30.2,-1),(-23.8,1),(-20.4,1),(-17,1)):
        y=-150+r.uniform(0,9)
        while y<170:
            if lane>-31 and abs(y)<7: y+=7; continue
            z=3.42 if abs(y)<15 else .16; m=r.choice(['c0','boat','c4','ac','awy','c1']); solid('dark',lane,y,z+.12,1.75,4.4,.35); solid(m,lane,y,z+.35,1.8,4.5,.55); solid('glass',lane,y-d*.2,z+.88,1.55,2.4,.5); solid(m,lane,y-d*.2,z+1.36,1.5,2.1,.06)
            for q in (-.6,.6): solid('head',lane+q,y+d*2.24,z+.55,.36,.08,.18); solid('tail',lane+q,y-d*2.24,z+.60,.38,.08,.16)
            y+=r.uniform(7,22)
    for lane in (-35.3,-31.9,-22.1,-18.7):
        for k in range(-7,8): solid('mark',lane,k*2,3.405,.14,1.1,.012)
def wheel(cx,cy):      # the yellow oval wheel on the left bank
    pts=[]; w,h,z0=9.5,62.5,17
    for i in range(72):
        t=i/72*math.tau; s=26; c,q=math.cos(t),math.sin(t); pts.append((w*c,z0+h/2+s*(1 if q>0 else -1)*(1 if abs(q)>0 else 0)*min(1,abs(q)*1.0)*1+ (h/2-s)*q))
    for y in (-3.4,3.4):
        for i in range(72): a,b=pts[i],pts[(i+1)%72]; rod('gold',(cx+a[0],cy+y,a[1]),(cx+b[0],cy+y,b[1]),.34); rod('gold',(cx+a[0]*.80,cy+y,a[1]),(cx+b[0]*.80,cy+y,b[1]),.16); rod('gold',(cx+a[0]*.80,cy+y,a[1]),(cx+b[0],cy+y,b[1]),.12)
    for i in range(0,72,2): a=pts[i]; rod('gold',(cx+a[0],cy-3.4,a[1]),(cx+a[0],cy+3.4,a[1]),.16)
    for i in range(0,72,4): a=pts[i]; solid('goldb',cx+a[0]*1.12,cy,a[1]-1.2,1.9,3.0,2.3)
    for x in (-4,4): rod('gold',(cx+x,cy+1,0),(cx+x,cy+1,z0+8),.5)

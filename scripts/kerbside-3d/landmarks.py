# blender -b -P landmarks.py -- src/lm.json out/lm [preview]
# Singapore landmarks, modelled from their map outlines and public dimensions.
# Out: one .npz per landmark: vertices (metres east, north, up), normals, colour, material, triangles.
import bpy,sys,json,math,os,random
import numpy as np
from mathutils import Vector
from mathutils.geometry import tessellate_polygon
A=sys.argv[sys.argv.index('--')+1:]; P=json.load(open(A[0])); OUT=A[1]; os.makedirs(OUT,exist_ok=True); PREV=len(A)>2
GLASS,MATTE,OFFICE,BANDS,PLANT,LAMP,ETFE,WATER,GRASS=range(40,49)
R=random.Random(7); pi=math.pi
class M:
    def __init__(s): s.v=[];s.f=[];s.m=[];s.c=[];s.sm=[]
    def add(s,V,F,mat,col,smooth=True):
        b=len(s.v); s.v+= [tuple(map(float,p)) for p in V]
        for f in F: s.f.append([b+i for i in f]); s.m.append(mat); s.c.append(col if not callable(col) else col(f)); s.sm.append(smooth)
    def poly(s,ring,mat,col,flip=False):   # flat polygon with any outline
        t=tessellate_polygon([[Vector(p) for p in ring]]); s.add(ring,[tuple(reversed(f)) if flip else tuple(f) for f in t],mat,col,False)
    def tube(s,pts,r,mat,col,n=5,cap=False):
        pts=[Vector(p) for p in pts]; V=[];F=[]; rr=r if isinstance(r,(list,tuple)) else [r]*len(pts); up=Vector((0,0,1))
        for i,p in enumerate(pts):
            d=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized(); a=d.cross(up); a=a.normalized() if a.length>.05 else Vector((1,0,0)); b=a.cross(d)
            V+=[p+(a*math.cos(2*pi*k/n)+b*math.sin(2*pi*k/n))*rr[i] for k in range(n)]
        for i in range(len(pts)-1): F+=[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k) for k in range(n)]
        if cap: F+=[tuple(range(n))[::-1],tuple(range((len(pts)-1)*n,len(pts)*n))]
        s.add(V,F,mat,col,n>4)
    def loft(s,rings,mat,col,smooth=True,close=True,cap=False):
        n=len(rings[0]); V=[p for r in rings for p in r]; F=[]
        for i in range(len(rings)-1): F+=[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k) for k in range(n if close else n-1)]
        s.add(V,F,mat,col,smooth)
    def box(s,c,ax,hx,hy,z0,z1,mat,col):
        ay=(-ax[1],ax[0]); q=[(c[0]+ax[0]*a*hx+ay[0]*b*hy,c[1]+ax[1]*a*hx+ay[1]*b*hy) for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]
        s.add([(x,y,z0) for x,y in q]+[(x,y,z1) for x,y in q],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)],mat,col,False)
    def crown(s,c,r,h,col):
        n=6; rings=[[(c[0]+math.cos(2*pi*k/n+i)*r*q,c[1]+math.sin(2*pi*k/n+i)*r*q,c[2]+h*z) for k in range(n)] for i,(q,z) in enumerate(((.35,0),(1,.35),(.75,.8)))]; s.loft(rings,PLANT,col); s.add(rings[-1]+[(c[0],c[1],c[2]+h)],[(k,(k+1)%n,n) for k in range(n)],PLANT,col)
def ccw(r):
    a=sum(r[i][0]*r[(i+1)%len(r)][1]-r[(i+1)%len(r)][0]*r[i][1] for i in range(len(r))); return r if a>0 else r[::-1]
def resample(r,n):
    r=np.array(ccw(r)); q=np.r_[r,r[:1]]; d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]; t=np.linspace(0,d[-1],n,endpoint=False); o=np.c_[np.interp(t,d,q[:,0]),np.interp(t,d,q[:,1])]
    for _ in range(2): o=(np.roll(o,1,0)+2*o+np.roll(o,-1,0))/4
    return o
def hull(r):
    p=sorted(map(tuple,r)); o=[]
    for q in(p,p[::-1]):
        h=[]
        for a in q:
            while len(h)>1 and (h[-1][0]-h[-2][0])*(a[1]-h[-2][1])-(h[-1][1]-h[-2][1])*(a[0]-h[-2][0])<=0: h.pop()
            h.append(a)
        o+=h[:-1]
    return o
def inset(r,d):
    r=np.array(r); e=np.roll(r,-1,0)-np.roll(r,1,0); e/=np.maximum(np.hypot(*e.T),1e-6)[:,None]; return r+np.c_[-e[:,1],e[:,0]]*d
L={}
def mbs():
    m=M(); sky=np.array(P['sky']['ring']); S=resample(sky,120)
    for t in('t1','t2','t3'):
        q=np.array(P[t]['ring']); a=q[0]; w=q[1]-q[0]; D=np.hypot(*w); w/=D; u=np.array((-w[1],w[0])); T=(q-a)@u; Lg=T.max(); u*=1
        mid=a+u*Lg/2; # where the sky deck passes over this tower
        d=(S-mid)@w; h=np.abs((S-mid)@u); near=d[h<9]; c=(near.min()+near.max())/2; W=11.5; zs=[0,8,18,30,44,60,78,98,120,145,170,193]
        west=lambda z:(c-W)*(1-(1-z/193)**1.25); east=lambda z:D-(D-c-W)*(1-(1-min(1,z/193))**2.6); th=11.0
        def pt(s_,d_,z,bow=0): p=a+u*s_+w*d_; return (p[0],p[1],z)
        N=7; bow=lambda s_:2.2*(1-(2*s_/Lg-1)**2)     # the long faces are slightly curved in plan
        for side in(0,1):
            G=[[pt(s_,(west(z)+bow(s_)) if side==0 else (east(z)-bow(s_)),z) for s_ in np.linspace(0,Lg,N)] for z in zs]
            V=[p for g in G for p in g]; F=[(i*N+k,i*N+k+1,(i+1)*N+k+1,(i+1)*N+k) for i in range(len(zs)-1) for k in range(N-1)]
            if side==0: F=[f[::-1] for f in F]
            m.add(V,F,OFFICE if side==0 else BANDS,(196,206,212) if side==0 else (222,222,212))
        for e,s_ in((0,0),(1,Lg)):
            for i in range(len(zs)-1):
                z0,z1=zs[i],zs[i+1]; w0,w1,e0,e1=west(z0),west(z1),east(z0),east(z1); g0,g1=e0-w0-2*th,e1-w1-2*th
                def qd(a0,b0,a1,b1,dp,mat,col): f=[pt(s_+(dp if e==0 else -dp),a0,z0),pt(s_+(dp if e==0 else -dp),b0,z0),pt(s_+(dp if e==0 else -dp),b1,z1),pt(s_+(dp if e==0 else -dp),a1,z1)]; m.add(f,[(0,1,2,3) if e==0 else (3,2,1,0)],mat,col,False)
                if g0>.4 or g1>.4:
                    k0=min(th,(e0-w0)/2); k1=min(th,(e1-w1)/2); qd(w0,w0+k0,w1,w1+k1,0,MATTE,(214,212,206)); qd(e0-k0,e0,e1-k1,e1,0,MATTE,(214,212,206)); qd(w0+k0,e0-k0,w1+k1,e1-k1,3.2,OFFICE,(120,138,150))
                else: qd(w0,(w0+e0)/2-.8,w1,(w1+e1)/2-.8,0,MATTE,(214,212,206)); qd((w0+e0)/2+.8,e0,(w1+e1)/2+.8,e1,0,MATTE,(214,212,206)); qd((w0+e0)/2-.8,(w0+e0)/2+.8,(w1+e1)/2-.8,(w1+e1)/2+.8,.7,MATTE,(96,104,110))
    r=lambda k,z:[(x,y,z) for x,y in inset(S,k)]
    m.loft([r(11,193.0),r(7,194.6),r(3,197.6),r(.6,201),r(0,203.6)],MATTE,(206,208,206)); m.poly(r(11,193.0),MATTE,(150,152,152),True); m.loft([r(0,203.6),r(0,204.9),r(.7,204.9),r(.7,203.9)],MATTE,(232,232,228),False)
    m.poly(r(.7,203.9),MATTE,(178,164,142))
    # middle line of the deck, for pool, gardens and roof pavilions
    o=S.mean(0); C=np.cov((S-o).T); ax=np.linalg.eigh(C)[1][:,1]; ax=ax if ax[1]>0 else -ax; nx=np.array((ax[1],-ax[0])); s=(S-o)@ax; dd=(S-o)@nx
    def line(k,f):   # point at length k, across 0 (bay) to 1 (gardens)
        h=np.abs(s-k)<7; lo,hi=dd[h].min(),dd[h].max(); p=o+ax*k+nx*(lo+(hi-lo)*f); return p
    ks=np.linspace(-105,42,16); g=[line(k,.075) for k in ks]+[line(k,.27) for k in ks[::-1]]; m.poly([(x,y,204.35) for x,y in g],WATER,(72,150,178))
    for k in np.linspace(-148,150,74):
        for f in((.42,.62,.85) if -110<k<45 else (.2,.5,.8)):
            if R.random()<.72 and k<104: p=line(k+R.uniform(-1.5,1.5),f+R.uniform(-.06,.06)); m.crown((p[0],p[1],204),R.uniform(1.5,2.7),R.uniform(3,6.5),R.choice([(74,98,52),(88,112,60),(66,92,54)]))
    for k,f,hx,hy,h in((-120,.5,9,7,6.5),(-60,.55,10,5,6),(0,.55,10,5,6),(62,.5,12,8,7),(92,.5,6,6,9.5),(-140,.5,5,6,8)):
        p=line(k,f); m.box(p,ax,hx,hy,204,204+h,MATTE,(226,226,222)); m.box(p,ax,hx*.97,hy*1.02,204.8,204+h-1.4,GLASS,(120,132,138))
    L['mbs']=(m,P['sky']['org'],207)
def art():
    m=M(); n=10
    tall=[40,47,51,44,35,28,23,21,25,32]   # east first, going round to the north
    for i in range(n):
        a=2*pi*i/n+.22; H=tall[i]; r0,r1=6,31+H*.24; ax=np.array((math.cos(a),math.sin(a))); nx=np.array((-ax[1],ax[0])); K=13; rings=[]; top=[]
        for k in range(K):
            t=k/(K-1); r=r0+(r1-r0)*(t**.86); zc=7+(H-7)*(t**1.75); w=2.4+9.2*math.sin(min(1,t*1.18)*pi*.56)**1.1*(1-.30*max(0,t-.72)/.28); th=3.2+6.0*math.sin(pi*min(1,.18+t*.72)); lean=t**1.4*1.0
            out=ax*math.sin(lean); ring=[]
            for j in range(9): q=pi*j/8; x=-math.cos(q)*w; dn=math.sin(q)*th; p=ax*(r+dn*math.sin(lean))+nx*x; ring.append((p[0],p[1],zc-dn*math.cos(lean)))
            rings.append(ring)
        m.loft(rings,MATTE,(236,236,234),True,False)
        for k in range(K-1):   # slightly hollow top side, drains the rain to the middle
            A0,B0,A1,B1=rings[k][0],rings[k][-1],rings[k+1][0],rings[k+1][-1]; c0=tuple((np.array(A0)+B0)/2-np.array((0,0,1.1))); c1=tuple((np.array(A1)+B1)/2-np.array((0,0,1.1))); m.add([A0,c0,B0,A1,c1,B1],[(0,1,4,3),(1,2,5,4)],MATTE,(228,229,228))
        e=rings[-1]; m.poly(e,GLASS,(96,112,122)); m.poly(e,GLASS,(96,112,122),True)
    bowl=[[(math.cos(2*pi*k/24)*r,math.sin(2*pi*k/24)*r,z) for k in range(24)] for r,z in((11,5),(15,6.5),(13,9.5),(5,8))]; m.loft(bowl,MATTE,(226,227,226)); m.poly(bowl[0],MATTE,(170,172,172),True)
    for k in range(10): a=2*pi*k/10; m.tube([(math.cos(a)*12,math.sin(a)*12,0),(math.cos(a+.5)*9,math.sin(a+.5)*9,6)],.5,MATTE,(120,124,126),5)
    m.loft([[(math.cos(2*pi*k/20)*r,math.sin(2*pi*k/20)*r,z) for k in range(20)] for r,z in((9,0),(9,5.2))],GLASS,(110,124,130)); pd=[(math.cos(2*pi*k/28)*33,math.sin(2*pi*k/28)*33,.35) for k in range(28)]; m.poly(pd,WATER,(86,120,112)); L['art']=(m,P['art']['org'],51)
def shell(ring,H,n,k,prof,mid=(0,0),base=0,dip=0,stretch=0):   # rings of points from the outline up to the top
    S=resample(ring,n); c=S.mean(0)+np.array(mid); G=[]
    e=np.linalg.eigh(np.cov((S-S.mean(0)).T))[1]; al,ac=e[:,1],e[:,0]   # the top shrinks to a ridge along the long side
    for i in range(k+1):
        t=i/k; q,z=prof(t); ql=stretch+(1-stretch)*q; G.append([(*(c+al*((p-c)@al)*ql+ac*((p-c)@ac)*q),base+z*H) for p in S])
    return G,c
def esplanade():
    for n,h in(('esp1',36),('esp2',36)):
        m=M(); N,K=64,20; G,c=shell(P[n]['ring'],h,N,K,lambda t:((1-t**1.75)**.62,math.sin(min(1,t)*pi/2)**.95),stretch=.30)
        for i in range(K):
            for j in range(N):
                a,b,d,e=(np.array(G[i][j]),np.array(G[i][(j+1)%N]),np.array(G[i+1][(j+1)%N]),np.array(G[i+1][j])); 
                if np.linalg.norm(b-a)<.5 and np.linalg.norm(d-e)<.3: continue
                nr=np.cross(b-a,e-a); l=np.linalg.norm(nr); nr=nr/l if l>0 else np.array((0,0,1.)); nr=nr if nr[2]>=-.2 else -nr
                m.add([a,b,d,e],[(0,1,2,3)],GLASS,(104,114,112),False)
                # a folded aluminium shade over each pane, open towards the ground
                if i<K-1: tip=(a+b)/2*.72+(d+e)/2*.28+nr*(1.35+.5*math.sin(j*.39+i)); sh=(190,184,168) if (i+j)%2 else (176,171,157); m.add([a,b,d,e,tip],[(4,1,2),(4,2,3),(4,3,0)],MATTE,sh,False)
        m.loft([[(x,y,0) for x,y,_ in G[0]],G[0]],GLASS,(100,112,114)); L[n]=(m,P[n]['org'],h)
def flyer():
    m=M(); a,b=np.array(P['flyer']['ring']); u=(a-b)/np.hypot(*(a-b)); w=np.array((-u[1],u[0])); Z=90; wh=(228,230,232)
    pt=lambda r,t,s:(u[0]*math.cos(t)*r+w[0]*s,u[1]*math.cos(t)*r+w[1]*s,Z+math.sin(t)*r); N=84
    for r,s,q in((72.5,2.6,.62),(72.5,-2.6,.62),(68.8,0,.5)): m.tube([pt(r,2*pi*k/N,s) for k in range(N+1)],q,MATTE,wh,5)
    for k in range(N): t=2*pi*k/N; t1=2*pi*(k+1)/N; m.tube([pt(72.5,t,2.6),pt(72.5,t,-2.6)],.24,MATTE,wh,3); m.tube([pt(72.5,t,2.6 if k%2 else -2.6),pt(68.8,(t+t1)/2,0)],.22,MATTE,wh,3); m.tube([pt(72.5,t1,2.6 if k%2 else -2.6),pt(68.8,(t+t1)/2,0)],.22,MATTE,wh,3)
    for k in range(56): t=2*pi*k/56; m.tube([pt(69,t,0),pt(2.2,t+.35*(1 if k%2 else -1),4.2 if k%2 else -4.2)],.13,MATTE,(196,200,204),3)
    for k in range(28):   # capsules
        t=2*pi*(k+.5)/28; r=76.6; rings=[]
        for i in range(7): f=i/6; q=math.sin(pi*(.08+.84*f))*2.05; s=(f-.5)*7.4; rings.append([tuple(np.array(pt(r,t,s))+np.array((u[0]*math.cos(z)*q,u[1]*math.cos(z)*q,math.sin(z)*q))) for z in [2*pi*j/8 for j in range(8)]])
        m.loft(rings,GLASS,(150,166,176)); m.poly(rings[0],MATTE,wh); m.poly(rings[-1],MATTE,wh,True)
        for i in(1,5): m.tube(rings[i]+rings[i][:1],.16,MATTE,wh,3)
    m.tube([pt(0,0,-9.5),pt(0,0,9.5)],2.1,MATTE,wh,12,True)
    for s in(-1,1):
        m.tube([pt(0,0,9*s),(w[0]*17*s,w[1]*17*s,0)],[1.5,1.8],MATTE,wh,10)
        for e in(-1,1): m.tube([pt(0,0,9*s),(u[0]*62*e+w[0]*26*s,u[1]*62*e+w[1]*26*s,0)],.22,MATTE,(190,194,198),4)
    L['flyer']=(m,P['flyer']['org'],167)
def supertrees():
    og=np.array((103.86393,1.28194)); K=111319.49; T=[]
    for t in P['super']: p=(np.array(t['org'])-og)*K*np.array((math.cos(math.radians(1.28)),1)); T.append((p,max(25,t['h']),max(6,t['r'])))
    m=M()
    for p,H,r in T:
        rc=r*1.32+2; N=22; tr=lambda z:(.115*rc+1.15)*(1+1.0*max(0,(.16-z/H))/.16+ .9*max(0,z/H-.72)/.28)
        zs=[0,.05,.12,.25,.4,.55,.68,.78,.86]; rings=[[(p[0]+math.cos(2*pi*k/14)*tr(z*H)*(1+.09*math.sin(k*2.1+z*17)),p[1]+math.sin(2*pi*k/14)*tr(z*H)*(1+.09*math.cos(k*1.7+z*13)),z*H) for k in range(14)] for z in zs]
        b=len(m.f); m.loft(rings,PLANT,(86,104,62))
        for q in range(b,len(m.f)): m.c[q]=R.choice([(82,104,60),(92,112,66),(100,88,78),(76,98,62),(108,98,74),(88,108,60)])
        col=(186,142,176)
        for k in range(N):   # steel branches opening like a crown
            a=2*pi*k/N; pts=[]
            for j in range(7): f=j/6; q=tr(.62*H)*(1-f)*.96+f*0+rc*(f**2.3); q=max(q,tr(.66*H)*.9 if f<.4 else q); pts.append((p[0]+math.cos(a)*q,p[1]+math.sin(a)*q,H*(.60+.40*(1-(1-f)**1.7))))
            m.tube(pts,[.30,.28,.26,.24,.21,.18,.15],MATTE,col,3)
            e=pts[4]; 
            for s in(-1,1): a2=a+s*pi/N; m.tube([e,(p[0]+math.cos(a2)*rc*1.0,p[1]+math.sin(a2)*rc*1.0,H*1.0)],.14,MATTE,col,3)
        for f,z in((1,H),(.72,H*.985),(.45,H*.95)): m.tube([(p[0]+math.cos(2*pi*k/N)*rc*f,p[1]+math.sin(2*pi*k/N)*rc*f,z) for k in range(N+1)],.16,MATTE,col,3)
        if H>48: # the bistro on top of the tallest one
            m.loft([[(p[0]+math.cos(2*pi*k/18)*q,p[1]+math.sin(2*pi*k/18)*q,z) for k in range(18)] for q,z in((3,H-5),(7,H-3),(7,H),(6,H+.6))],GLASS,(130,140,140)); m.poly([(p[0]+math.cos(2*pi*k/18)*6,p[1]+math.sin(2*pi*k/18)*6,H+.6) for k in range(18)],MATTE,(214,214,208))
    # the walkway between the trees
    W=[(103.86361,1.28174),(103.86357,1.28187),(103.86358,1.28201),(103.86361,1.2821),(103.86366,1.28219),(103.86371,1.28226),(103.86377,1.28232),(103.86386,1.28237),(103.86396,1.28238),(103.86411,1.28236)]; W=[(np.array(q)-og)*K for q in W]
    for i in range(len(W)-1):
        a,b=W[i],W[i+1]; d=(b-a)/np.hypot(*(b-a)); n=np.array((-d[1],d[0])); 
        c=[a-n*1.2,b-n*1.2,b+n*1.2,a+n*1.2]; m.add([(x,y,22) for x,y in c]+[(x,y,21.4) for x,y in c],[(0,1,2,3),(7,6,5,4),(0,4,5,1),(2,6,7,3)],MATTE,(214,190,96),False)
        for s in(-1.2,1.2): m.tube([(*(a+n*s),23.2),(*(b+n*s),23.2)],.07,MATTE,(190,176,110),3)
    L['supertrees']=(m,tuple(og),50)
def ribs(m,G,c,step,r,col,off=.35,n=4,hoops=()):
    N=len(G[0])
    for j in range(0,N,step):
        pts=[]
        for i in range(len(G)): p=np.array(G[i][j]); d=p-np.array((c[0],c[1],p[2]*.2)); pts.append(tuple(p+d/max(np.linalg.norm(d),1e-6)*off))
        m.tube(pts,r,MATTE,col,n)
    for i in hoops: m.tube(G[i]+G[i][:1],r*.7,MATTE,col,3)
def domes():
    for n,H,mid in(('flower',38,(-14,10)),('cloud',57,(-8,6))):
        m=M(); N,K=72,14; pr=(lambda t:((1-t**2.1)**.55,math.sin(t*pi/2)**.95)) if n=='flower' else (lambda t:((1-t**2.6)**.60,math.sin(t*pi/2)**1.02))
        G,c=shell(hull(P[n]['ring']),H,N,K,pr,mid,stretch=.55); m.loft(G,GLASS,(158,176,176)); ribs(m,G,c,3,.55,(232,233,230),1.0,4); 
        for i in range(2,K,2): m.tube(G[i]+G[i][:1],.14,MATTE,(206,210,208),3)
        L[n]=(m,P[n]['org'],H)
def jewel():
    m=M(); N,K=80,16; S=hull(P['jewel']['ring'])
    def pr(t): return (1-.92*t, (math.sin(min(1,t/.55)*pi/2)**.8 if t<.55 else 1-.42*(1-math.cos((t-.55)/.45*pi/2))**1.2))
    G,c=shell(S,37,N,K,pr); m.loft(G,GLASS,(150,170,180)); w=(222,226,228)
    for i in range(K):
        for j in range(N):
            if i>11 and j%2: continue
            a=G[i][j]; b=G[i+1][(j+(1 if i%2 else 0))%N]; b2=G[i+1][(j-(0 if i%2 else 1))%N]; q=.16 if i<12 else .12
            up=lambda p:(p[0],p[1],p[2]+.12); m.tube([up(a),up(b)],q,MATTE,w,3); m.tube([up(a),up(b2)],q,MATTE,w,3)
    for i in range(0,K,2): m.tube([(x,y,z+.12) for x,y,z in G[i]+G[i][:1]],.14,MATTE,w,3)
    e=G[-1]; m.poly(e,WATER,(180,205,215)); L['jewel']=(m,P['jewel']['org'],37)
def stadium():
    m=M(); N,K=96,14; S=hull(P['stad']['ring']); w=(226,228,228); H=80; base=15
    G,c=shell(S,H-base,N,K,lambda t:(float(np.interp(t,[0,.08,.27,.40,.56,.72,.83,.92,.96,1],[1,.985,.93,.87,.75,.65,.57,.48,.43,0])),float(np.interp(t,[0,.08,.27,.40,.56,.72,.83,.92,.96,1],[0,.07,.27,.385,.56,.72,.83,.92,.95,1]))),(0,0),base)
    b=len(m.f); m.loft(G,MATTE,w)
    for q in range(b,len(m.f)): i=(q-b)//N; m.c[q]=(228,229,228) if i%2 else (206,210,211)
    ribs(m,G,c,4,.55,(240,240,238),.5,4)
    # sliding roof: two pale, translucent halves over the middle, with a gap along the axis
    a,b_=np.array(P['roofa']['org'][:2]),np.array(P['roofb']['org'][:2]); ax=(b_-a)*np.array((1,1)); ax=ax/np.hypot(*ax); nx=np.array((-ax[1],ax[0]))
    def z(p): r=np.hypot(*(np.array(p)-c))/143; return base+(H-base)*float(np.interp(r,[0,.43,.48,.57,.65,.75,.87,.93,.985,1],[1,.95,.92,.83,.72,.56,.385,.27,.07,0]))+1.8
    for s in(-1,1):
        n,k=12,10; V=[]
        for i in range(n+1):
            for j in range(k+1): q=c+ax*(s*(1.2+i/n*62))+nx*((j/k-.5)*2*52*math.sqrt(max(.05,1-(i/n*.86)**2))); V.append((q[0],q[1],z(q)))
        F=[(i*(k+1)+j,i*(k+1)+j+1,(i+1)*(k+1)+j+1,(i+1)*(k+1)+j) for i in range(n) for j in range(k)]; m.add(V,F,ETFE,(206,218,222))
        for i in range(0,n+1,2): m.tube([(x,y,h+.5) for x,y,h in V[i*(k+1):(i+1)*(k+1)]],.6,MATTE,(238,239,238),4)
    # open base: columns, terraces behind
    B=G[0]; m.loft([[(c[0]+(x-c[0])*.94,c[1]+(y-c[1])*.94,0) for x,y,_ in B],[(c[0]+(x-c[0])*.94,c[1]+(y-c[1])*.94,base+3) for x,y,_ in B]],OFFICE,(170,172,170))
    for j in range(0,N,2): x,y,_=B[j]; m.tube([(c[0]+(x-c[0])*1.03,c[1]+(y-c[1])*1.03,0),(x,y,base+1)],.7,MATTE,(222,222,218),5)
    m.loft([[(c[0]+(x-c[0])*1.06,c[1]+(y-c[1])*1.06,q) for x,y,_ in B] for q in(0,1.4)]+[[(x,y,1.4) for x,y,_ in B]],MATTE,(186,184,178),False); L['stadium']=(m,P['stad']['org'],80)
for f in(mbs,art,esplanade,flyer,supertrees,domes,jewel,stadium): f()
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=24; sc.render.threads_mode='FIXED'; sc.render.threads=5; sc.world=bpy.data.worlds.new('w'); sc.world.light_settings.distance=26
bpy.ops.mesh.primitive_plane_add(size=900); gnd=bpy.context.object
tot=0
for k,(m,org,H) in L.items():
    me=bpy.data.meshes.new(k); me.from_pydata(m.v,[],m.f); me.validate(); assert len(me.polygons)==len(m.f),(k,len(me.polygons),len(m.f))
    me.polygons.foreach_set('use_smooth',m.sm); ob=bpy.data.objects.new(k,me); sc.collection.objects.link(ob); me.set_sharp_from_angle(angle=math.radians(42))
    ca=me.color_attributes.new('ao','BYTE_COLOR','CORNER'); me.color_attributes.active_color=ca
    mt=bpy.data.materials.new(k); mt.use_nodes=True; me.materials.append(mt)
    for o in sc.objects: o.select_set(o==ob); o.hide_render=o not in(ob,gnd)
    bpy.context.view_layer.objects.active=ob; bpy.ops.object.bake(type='AO',target='VERTEX_COLORS')
    n=len(me.loops); ao=np.zeros(n*4,'f4'); ca.data.foreach_get('color',ao); ao=ao.reshape(-1,4)[:,0]; vi=np.zeros(n,'i4'); me.loops.foreach_get('vertex_index',vi); nr=np.zeros(n*3,'f4'); me.corner_normals.foreach_get('vector',nr); nr=nr.reshape(-1,3)
    me.calc_loop_triangles(); T=np.zeros(len(me.loop_triangles)*3,'i4'); me.loop_triangles.foreach_get('loops',T); pi_=np.zeros(n,'i4')
    for p in me.polygons: pi_[p.loop_start:p.loop_start+p.loop_total]=p.index
    V=np.array(m.v,'f4')[vi]; C=np.array(m.c,'f4')[pi_]; Mt=np.array(m.m)[pi_]; ao=np.where(Mt==PLANT,.70,.50)+np.where(Mt==PLANT,.30,.50)*np.clip(ao,0,1)**.7; ao[Mt==GLASS]=.8+.2*ao[Mt==GLASS]; C=np.clip(C*ao[:,None],0,255)
    key=np.c_[np.round(V*50),np.round(nr*40),np.round(C/6),Mt].astype('i4'); _,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.reshape(-1); t=inv[T].reshape(-1,3); t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])]
    np.savez(f'{OUT}/{k}.npz',org=org,H=H,v=V[ix],n=nr[ix],c=C[ix].astype('u1'),m=Mt[ix].astype('u1'),t=t); tot+=len(t); print('LM',k,len(ix),'v',len(t),'t','H %.1f'%V[:,2].max(),flush=True)
print('LM total',tot)
if PREV:
    sc.cycles.samples=24; sc.render.resolution_x=640; sc.render.resolution_y=480; sun=bpy.data.objects.new('s',bpy.data.lights.new('s','SUN')); sun.data.energy=3; sun.rotation_euler=(.8,.2,-.9); sc.collection.objects.link(sun); sc.world.use_nodes=True; sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.6,.7,.85,1); cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera=cam; cam.data.clip_end=5000; sc.view_settings.view_transform='Standard'
    for k,(m,org,H) in L.items():
        ob=sc.objects[k]; me=ob.data; vc=me.color_attributes.new('col','FLOAT_COLOR','CORNER'); q=np.ones((len(me.loops),4),'f4')
        for p in me.polygons: q[p.loop_start:p.loop_start+p.loop_total,:3]=(np.array(m.c[p.index])/255)**2.2
        vc.data.foreach_set('color',q.ravel()); nt=me.materials[0].node_tree; a=nt.nodes.new('ShaderNodeAttribute'); a.attribute_name='col'; nt.links.new(a.outputs[0],nt.nodes['Principled BSDF'].inputs[0])
        for o in sc.objects:
            if o.type=='MESH': o.hide_render=o not in(ob,gnd)
        v=np.array(m.v); c=(v.min(0)+v.max(0))/2; r=np.linalg.norm(v.max(0)-v.min(0)); d=Vector((-.75,-.75,.5)).normalized() if k!='mbs' else Vector((-1,.35,.35)).normalized(); cam.location=Vector(c)+d*r*1.35; cam.rotation_euler=d.to_track_quat('Z','Y').to_euler(); sc.render.filepath=f'{OUT}/{k}.png'; bpy.ops.render.render(write_still=True)

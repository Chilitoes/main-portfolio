# blender -b -P landmarks.py -- src/lm.json out/lm [preview]
# Singapore landmarks, modelled from their map outlines and public dimensions.
# Out: one .npz per landmark: vertices (metres east, north, up), normals, colour, material, triangles.
import bpy,sys,json,math,os,random,re
import numpy as np
from mathutils import Vector
from mathutils.geometry import tessellate_polygon
A=sys.argv[sys.argv.index('--')+1:]; P=json.load(open(A[0])); OUT=A[1]; os.makedirs(OUT,exist_ok=True); PREV='preview' in A; ONLY=[a[5:].split(',') for a in A if a.startswith('only=')]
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
# ---- everyday places people look for: the station under its tiled roof, the mall behind its white grid, both with their names on
def letters(m,text,size,at,dx,out,mat,col,depth=.35,font=None):   # raised letters: middle of the foot line, reading direction (east, north), facing `out`
    cu=bpy.data.curves.new('t','FONT'); cu.body=text; cu.size=size; cu.extrude=depth/2; cu.resolution_u=1 if size<5 else 2; cu.align_x='CENTER'; cu.font=bpy.data.fonts.load(font or '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',check_existing=True)
    ob=bpy.data.objects.new('t',cu); bpy.context.scene.collection.objects.link(ob); me=bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    V=[(at[0]+dx[0]*v.co.x+out[0]*(v.co.z+depth/2),at[1]+dx[1]*v.co.x+out[1]*(v.co.z+depth/2),at[2]+v.co.y) for v in me.vertices]; F=[tuple(f.vertices) for f in me.polygons if f.normal.z>(.5 if depth<=.2 else -.5)]; m.add(V,F,mat,col,False); w=(min(v.co.x for v in me.vertices),max(v.co.x for v in me.vertices)); bpy.data.objects.remove(ob); return w
def upright(m,z):   # roof panels drawn from either side: outer faces look up, linings look down
    for i,f in enumerate(m.f):
        p=[np.array(m.v[k]) for k in f[:3]]; n=np.cross(p[1]-p[0],p[2]-p[1]); a=np.linalg.norm(n)
        if a and len(f)==4 and .3<abs(n[2]/a)<.995 and min(m.v[k][2] for k in f)>z and (n[2]>0)!=(m.c[i]!=(214,204,188)): m.f[i]=f[::-1]
def khatib():
    m=M(); c0=np.array((40.05,22.15)); u=np.array((.4474,.8943)); n=np.array((.8943,-.4474)); H=20.4; J=random.Random(14)
    P3=lambda s,d,z:(*(c0+u*s+n*d),z); west=lambda s:-7.4-.9*s/70; east=9.45      # the two tracks beside the platform (map)
    def bx(s0,s1,d0,d1,z0,z1,mat,col):
        q=[(s0,d0),(s0,d1),(s1,d1),(s1,d0)]; m.add([P3(a,b,z) for z in(z0,z1) for a,b in q],[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7),(3,2,1,0)],mat,col,False)
    white,blue,green,brick,clay,rust=(232,230,222),(38,62,140),(44,74,62),(150,116,96),(172,108,82),(112,64,54)
    # platform between the tracks, hall below it
    for s in np.arange(-66,66,6): bx(s,s+6,west(s+3)+2.55,east-2.55,9.4,11.0,MATTE,(168,142,122))
    for s in range(-66,66,6):
        for a,b in((west(s+3)+2.6,.25),(east-2.6,-.25)): bx(s+.1,s+5.9,min(a,a+b),max(a,a+b),11.0,12.5,GLASS,(120,140,146)); bx(s,s+6,min(a,a+b),max(a,a+b),12.5,12.62,MATTE,(206,60,56))
        bx(s,s+6,min(west(s+3)+3.0,west(s+3)+3.5),west(s+3)+3.5,11.0,11.03,MATTE,(226,190,60)); bx(s,s+6,east-3.5,east-3.0,11.0,11.03,MATTE,(226,190,60))
    bx(-58,46,-4.6,6.6,0,8.6,MATTE,brick)
    for s in range(-56,44,8): bx(s,s+5.6,-4.9,6.9,.6,4.6,GLASS,(150,170,172)); bx(s,s+5.6,-4.8,6.8,5.6,7.6,MATTE,(96,82,74))
    for s in range(-62,64,9):
        for d in(-2.4,4.4): bx(s-.35,s+.35,d-.35,d+.35,11,16.4,MATTE,white); bx(s-.36,s+.36,d-.18,d+.18,11.6,15.6,MATTE,blue)
        bx(s-.18,s+.18,-10.8,12.8,15.3,15.75,MATTE,green); 
    for d in(-2.4,4.4): bx(-64,60,d-.25,d+.25,16.2,17.0,MATTE,blue)
    for s in range(-60,58,6):
        for d in(-5.2,7.2): bx(s,s+4,d-.12,d+.12,15.0,15.12,LAMP,(255,226,170))
        for d in(-4.95,6.95): bx(s,s+4,d-.05,d+.05,4.7,4.95,LAMP,(255,214,150))
    # tiled roof: rows of tiles, each a little different, darker with age towards the ridge
    rid,ew,ee,ze,zr=1.0,-11.9,13.9,15.6,20.4; s0,s1=-67,61; rows,cols=9,32
    for side,e in((0,ew),(1,ee)):
        for i in range(rows):
            a,b=i/rows,(i+1)/rows; da,db=e+(rid-e)*a,e+(rid-e)*b; za,zb=ze+(zr-ze)*a+.10,ze+(zr-ze)*b
            for j in range(cols):
                x0,x1=s0+(s1-s0)*j/cols,s0+(s1-s0)*(j+1)/cols; k=(.90+.18*J.random())*(1-.13*(a>.55)*J.random()); q=[P3(x0,da,za),P3(x1,da,za),P3(x1,db,zb),P3(x0,db,zb)]
                m.add(q,[(0,1,2,3) if side==0 else (3,2,1,0)],MATTE,tuple(min(255,v*k) for v in clay),False)
        q=[P3(s0,e,ze-.15),P3(s1,e,ze-.15),P3(s1,rid,zr-.2),P3(s0,rid,zr-.2)]; m.add(q,[(3,2,1,0) if side==0 else (0,1,2,3)],MATTE,(214,204,188),False)
        o=e+(-.05 if side==0 else .05); q=[P3(s0,o,ze-.75),P3(s1,o,ze-.75),P3(s1,o,ze+.12),P3(s0,o,ze+.12)]; m.add(q,[(0,1,2,3)],MATTE,(166,118,108),False)
        for s in(s0,s1): q=[P3(s,e,ze-.75),P3(s,rid,zr-.85),P3(s,rid,zr+.15),P3(s,e,ze+.15)]; m.add([*q,*[P3(s+(.5 if s==s0 else -.5),d,z) for d,z in((e,ze-.75),(rid,zr-.85),(rid,zr+.15),(e,ze+.15))]],[(0,1,2,3),(3,2,6,7),(0,1,5,4)],MATTE,rust,False)
    bx(s0,s1,rid-.3,rid+.3,zr-.1,zr+.22,MATTE,rust)
    for s in(-36,16):   # raised ridge with air slits
        for side in(-1,1):
            bx(s,s+24,*sorted((rid+side*2.9,rid+side*3.1)),zr-1.0,zr+.35,MATTE,(64,52,48))
            for i in range(3):
                a,b=3.7-1.23*i,3.7-1.23*(i+1); z=lambda d:zr+1.75-d*.36
                for j in range(6): k=.88+.2*J.random(); q=[P3(s-.6+4.2*j,rid+side*a,z(a)+.05),P3(s-.6+4.2*(j+1),rid+side*a,z(a)+.05),P3(s-.6+4.2*(j+1),rid+side*b,z(b)),P3(s-.6+4.2*j,rid+side*b,z(b))]; m.add(q,[(0,1,2,3)],MATTE,tuple(v*k for v in clay),False)
        for e in(s,s+24): m.add([P3(e,rid-3,zr-.9),P3(e,rid+3,zr-.9),P3(e,rid+3,zr+.6),P3(e,rid,zr+1.6),P3(e,rid-3,zr+.6)],[(0,1,2,3,4)],MATTE,rust,False)
    for s in(s0+1,s1-1):   # roof frame seen in the open ends
        for a,b in(((ew+1,ze+.2),(rid,zr-.6)),((ee-1,ze+.2),(rid,zr-.6)),((-6,15.6),(-3.2,18.2)),((8,15.6),(5.2,18.2)),((rid,15.6),(rid,zr-.6))): m.tube([P3(s,*a),P3(s,*b)],.2,MATTE,green,4)
    # screens beside the tracks, on both viaducts
    for s in np.arange(-84,84,3):
        for d in(west(s)-2.55,east+2.55): bx(s+.05,s+2.95,d-.06,d+.06,10.4,12.3,MATTE,(150,156,160)); bx(s-.06,s+.06,d-.1,d+.1,10.2,12.4,MATTE,(196,198,198))
    # machine room at the north end
    bx(63,80,-3.6,6.4,8.4,10.6,MATTE,white)
    for i in range(6): bx(63,80,-3.6-.08*(i%2),6.4+.08*(i%2),10.6+.62*i,11.22+.62*i,MATTE,(164,142,124) if i%2 else (146,124,108))
    bx(62.6,80.4,-4.0,6.8,14.3,14.8,MATTE,(224,222,214)); bx(74,77,0,3,14.8,16.4,MATTE,(198,200,200)); bx(66,71,1,5,14.8,15.7,MATTE,(178,182,184))
    for s in(66,72,78):
        for d in(-1.6,4.4): bx(s-.5,s+.5,d-.5,d+.5,0,8.4,MATTE,(206,203,196))
    # entrance pavilion on the west side, linked to the hall
    a0,a1,d0,d1,e,r=-15,24,-31,-18.5,4.6,8.6; mid=(d0+d1)/2; bx(a0+2,a1-2,d0+1.4,d1-1.4,0,e,MATTE,(176,150,128))
    for s in range(-11,19,6): bx(s,s+4,d0+1.2,d1-1.2,.5,3.7,GLASS,(160,176,176))
    for side,ed in((0,d0-1),(1,d1+1)):
        for i in range(5):
            a,b=i/5,(i+1)/5
            for j in range(12): k=.9+.18*J.random(); x0,x1=a0+(a1-a0)*j/12,a0+(a1-a0)*(j+1)/12; q=[P3(x0,ed+(mid-ed)*a,e+(r-e)*a+.08),P3(x1,ed+(mid-ed)*a,e+(r-e)*a+.08),P3(x1,ed+(mid-ed)*b,e+(r-e)*b),P3(x0,ed+(mid-ed)*b,e+(r-e)*b)]; m.add(q,[(0,1,2,3)],MATTE,tuple(min(255,v*k) for v in clay),False)
        bx(a0,a1,*sorted((ed,ed+(.15 if side else -.15))),e-.5,e+.12,MATTE,rust)
    for s in(a0,a1): m.add([P3(s,d0-1,e),P3(s,d1+1,e),P3(s,mid,r)],[(0,1,2)],MATTE,rust,False)
    bx(-2,12,-18.5,-4.6,3.6,4.1,MATTE,(92,84,82))
    for s in(-1,11):
        for d in(-17,-11): bx(s-.25,s+.25,d-.25,d+.25,0,3.6,MATTE,white)
    # name boards on both sides: slate, white letters, red line code
    for sg,d in((1,east+2.7),(-1,west(0)-2.7)):
        lo=9.0; q=sorted((d,d+sg*.35)); bx(-19,19,*q,lo,lo+4.7,MATTE,(40,58,64)); bx(-19,19,*sorted((d,d+sg*.42)),lo-.25,lo,MATTE,(206,52,50))
        rd=u*sg; out=n*sg; at=lambda k:c0+rd*k+n*(d+sg*.35); W=lambda k:(*at(k),lo+1.0)
        k0,k1=-17.4,-5.2; ax=c0+n*0; t=[(math.cos(a)*1.55,math.sin(a)*1.55) for a in np.linspace(pi/2,3*pi/2,9)]; ring=[(k0+1.55+x,2.35+y) for x,y in t]+[(k1-1.55-x,2.35-y) for x,y in t]
        f=[(*(at(k)+out*.12),lo+z) for k,z in ring]; m.add(f+[(*at(k),lo+z) for k,z in ring],[tuple(range(18))]+[(i,(i+1)%18,(i+1)%18+18,i+18) for i in range(18)],LAMP,(214,40,44),False)
        letters(m,'NS14',2.75,(*(at((k0+k1)/2)+out*.12),lo+1.38),rd,out,LAMP,(250,250,248),.2); letters(m,'Khatib',4.4,(*at(6.6),lo+.95),rd,out,LAMP,(250,250,248),.3)
    upright(m,4.5); L['khatib']=(m,P['khatib']['org'],22.2)
def wisteria():
    m=M(); N=168; S=resample(P['wisteria']['ring'],N); J=random.Random(598); r=lambda d,z:[(x,y,z) for x,y in inset(S,d)]; top,bot=15.6,4.7; white=(236,236,232)
    m.loft([r(3.6,0),r(3.6,bot)],GLASS,(168,178,176),False); m.loft([r(3.55,3.7),r(3.55,bot)],MATTE,(212,206,196),False); m.poly(r(.4,bot),MATTE,(206,204,198),True)
    for i in range(0,N,4): x,y=inset(S,1.2)[i]; m.tube([(x,y,0),(x,y,bot)],.42,MATTE,(238,238,234),6)
    m.loft([r(3.4,bot-1.0),r(3.4,bot-.65)],LAMP,(255,222,164),False)
    m.loft([r(1.5,bot),r(1.5,top-.3)],GLASS,(74,84,90),False)
    # the white grid: bands all the way round, posts leaning a little, wave in its depth
    wav=lambda z:[(x,y,z) for x,y in np.array(S)+(np.array(inset(S,1))-np.array(S))*(-.55*np.sin(np.linspace(0,8*pi,N,endpoint=False)+z*.42)[:,None])]
    zs=np.linspace(bot,top,10)
    for k,z in enumerate(zs):
        h=.30 if 0<k<9 else .55; a=[(x,y,z-h) for x,y,_ in wav(z)]; b=wav(z+h) if k<9 else [(x,y,z+h) for x,y,_ in wav(z)]; c=[(p[0],p[1],z+h) for p in r(.8,0)]; e=[(p[0],p[1],z-h) for p in r(.8,0)]; m.loft([e,a,b,c],MATTE,white,False)
    for i in range(N):
        for k in range(9):
            a,b=wav(zs[k])[i],wav(zs[k+1])[(i+(k%3==1))%N]; j=(i+1)%N; d=np.array(S[j])-np.array(S[i]); d=d/np.hypot(*d)*.13; m.add([(a[0]-d[0],a[1]-d[1],a[2]),(a[0]+d[0],a[1]+d[1],a[2]),(b[0]+d[0],b[1]+d[1],b[2]),(b[0]-d[0],b[1]-d[1],b[2])],[(0,1,2,3)],MATTE,white,False)
    # garden on the roof, trees along the edge
    m.loft([r(.8,top+.5),r(1.3,top+.5),r(1.3,top-.4)],MATTE,white,False); m.poly(r(1.3,top-.4),MATTE,(196,190,178)); g0,g1=r(1.6,top-.3),r(9.5,top-.3); m.add(g0+g1,[(i,(i+1)%N,(i+1)%N+N,i+N) for i in range(N)],PLANT,(98,122,64),False)
    for d,st,lo,hi in((3.2,3,2.0,3.1),(6.6,4,2.3,3.5)):
        E=inset(S,d)
        for i in range(0,N,st):
            if J.random()<.9: x,y=E[i]; m.crown((x+J.uniform(-.8,.8),y+J.uniform(-.8,.8),top),J.uniform(lo,hi),J.uniform(3.4,6.6),J.choice([(54,76,40),(64,88,44),(48,70,38),(76,98,50)]))
    # the name, letter by letter round the corner over the junction
    Q=np.array(S); seg=np.hypot(*(np.roll(Q,-1,0)-Q).T); t=np.r_[0,np.cumsum(seg)]; per=t[-1]
    def on(k): k%=per; i=int(np.searchsorted(t,k,'right')-1)%N; f=(k-t[i])/seg[i]; a,b=Q[i],Q[(i+1)%N]; d=(b-a)/np.hypot(*(b-a)); return a+(b-a)*f,d,np.array((d[1],-d[0]))
    def word(txt,size,mid,z,col,gap):
        w=[]; 
        for ch in txt: w.append(size*({'I':.30,'W':.96,'M':.86,'L':.62,'T':.64,' ':.35}.get(ch,.72))+gap)
        k=mid-sum(w)/2
        for ch,q in zip(txt,w):
            p,d,o=on(k+q/2); k+=q
            if ch!=' ': letters(m,ch,size,(*(p+o*1.0),z),d,o,LAMP,col,.45)
    i=int(np.argmin(np.hypot(*(Q-np.array((20,-20.5))).T))); word('WISTERIA',6.6,t[i]+4,8.4,(116,58,142),.75); word('MALL',3.4,t[i]+22,5.0,(116,58,142),.6)
    L['wisteria']=(m,P['wisteria']['org'],top+.5)
# ---- every other station above ground: platforms, tracks and length from the map, roof style and colours from photos (STYLE)
LINE={'NS':(214,40,44),'EW':(0,140,66),'CG':(0,140,66),'NE':(146,34,150),'CC':(244,150,22),'DT':(0,92,184),'TE':(146,88,42),'BP':(104,122,108),'SE':(104,122,108),'SW':(104,122,108),'PE':(104,122,108),'PW':(104,122,108),'ST':(104,122,108),'PT':(104,122,108)}
CLAY,MAROON,TEAL,WHITE,GREY=(178,92,66),(132,62,64),(92,138,122),(222,224,222),(150,156,158)
def station(o):
    st=o['style']; lrt=o['kind']=='lrt'; m=M(); J=random.Random(o['name']); u=np.array(o['u']); n=np.array((u[1],-u[0])); L_=o['L']; hs=L_/2; ss=np.array(o['s']); D=np.array(o['d'])
    D=np.array([np.convolve(np.r_[q[0],q[0],q,q[-1],q[-1]],[.2]*5,'valid') for q in D.T]); tr=[(lambda s,q=q:float(np.interp(s,ss,q))) for q in D]; west,east=tr[0],tr[-1]; mid=lambda s:(west(s)+east(s))/2
    ev=lambda d,s:d(s) if callable(d) else mid(s)+d; P3=lambda s,d,z:(*(u*s+n*ev(d,s)),z); off=lambda f,k:(lambda s:f(s)+k); col=st.get('col',CLAY); trim=st.get('trim',tuple(int(v*.66) for v in col)); wall=st.get('wall',(206,202,192)); hall=st.get('hall',(150,124,108))
    def bx(s0,s1,d0,d1,z0,z1,mat,c,under=False):
        q=[(s0,d0),(s0,d1),(s1,d1),(s1,d0)]; F=[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)]; m.add([P3(a,b,z) for z in(z0,z1) for a,b in q],F+([(3,2,1,0)] if under else []),mat,c,False)
    def sheet(q,mat,c,up=True,smooth=False):   # one roof panel, always facing the right way
        a,b,e=(np.array(p) for p in q[:3]); z=np.cross(b-a,e-b)[2]; m.add(q if (z>0)==up else q[::-1],[tuple(range(len(q)))],mat,c,smooth)
    tint=lambda c,k:tuple(max(0,min(255,v*k)) for v in c)
    # platforms: between tracks that are far apart, else outside them
    e=2.5; isl=[]; 
    for a,b in zip(tr,tr[1:]):
        g=b(0)-a(0)
        if g>24: isl+=[(off(a,e),lambda s,a=a,b=b:(a(s)+b(s))/2-e),(lambda s,a=a,b=b:(a(s)+b(s))/2+e,off(b,-e))]
        elif g>7.6: isl.append((off(a,e),off(b,-e)))
    side=not isl; w=3.4 if lrt else 5.0
    if side: isl=[(off(west,-e-w),off(west,-e)),(off(east,e),off(east,e+w))]
    N=max(8,round(L_/(5.6 if lrt else 6.7))); cut=np.linspace(-hs,hs,N+1); tile=st.get('floor',(170,150,132))
    for a,b in isl:
        for s0,s1 in zip(cut[::2],[*cut[2::2],*([cut[-1]] if N%2 else [])]):
            bx(s0,s1,a,b,9.2,11.0,MATTE,tile,True); 
            for q,k in((a,.3),(b,-.3)):
                if side and ((q is b)==(a is isl[0][0])) or not side:
                    if not lrt: bx(s0+.1,s1-.1,*((q,off(q,k)) if k>0 else (off(q,k),q)),11.0,12.5,GLASS,(124,144,150)); bx(s0,s1,*((q,off(q,k)) if k>0 else (off(q,k),q)),12.5,12.64,MATTE,(206,60,56))
                    else: bx(s0,s1,*((q,off(q,k*1.4)) if k>0 else (off(q,k*1.4),q)),11.0,11.04,MATTE,(226,190,60),False)
                else: bx(s0,s1,*((q,off(q,k*.5)) if k>0 else (off(q,k*.5),q)),11.0,12.3,GLASS,(150,166,170))
    # hall under the platforms; where a road passes below, only its upper floor
    A,B_=(off(west,-e-w),off(east,e+w)) if side else (off(isl[0][0],-1.2),off(isl[-1][1],1.2)); road=o.get('road',[]); free=lambda s0,s1:not any(s0<r1 and s1>r0 for r0,r1 in road)
    for s0,s1 in zip(cut,cut[1:]):
        if abs(s0+s1)/2>L_*(.36 if lrt else .42) or o.get('big'): continue
        fr=free(s0,s1); z=(0 if not lrt else 4.7) if fr else 5.5
        bx(s0,s1,A,B_,z,8.7,MATTE,hall,z>0); r=J.random()
        if z==0:
            for q,k in((A,-.15),(B_,.15)): bx(s0+.7,s1-.7,*sorted((off(q,k),off(q,-k)),key=lambda f:f(s0)),.5,4.4,GLASS,(150,170,172),False); bx(s0+.4,s1-.4,*sorted((off(q,k*8),off(q,0)),key=lambda f:f(s0)),4.7,4.95,MATTE,wall); bx(s0+1.5,s1-1.5,*sorted((off(q,k*4),off(q,k*2)),key=lambda f:f(s0)),4.62,4.72,LAMP,(255,218,156),False)
        for q,k in((A,-.12),(B_,.12)): bx(s0+.5,s1-.5,*sorted((off(q,k),off(q,-k)),key=lambda f:f(s0)),6.0,7.8,MATTE if not lrt else GLASS,tint(hall,.68) if not lrt else (120,140,146),False)
    if lrt:   # stairs and lift down to the street
        for sg in(-1,1):
            q=off(west,-e-(w if side else 0)-3.4) if sg<0 else off(east,e+(w if side else 0)+.6); h=lambda s,q=q:q(s)+2.8
            if free(-L_*.36-2,-L_*.36+2): 
                c4=-L_*.36; bx(c4-2,c4+2,q,h,0,11.8,GLASS,(158,176,180)); bx(c4-2.2,c4+2.2,off(q,-.2),off(h,.2),11.8,12.3,MATTE,wall)
    # columns and lights on the platform
    typ=st['roof']; ze=st.get('ze',14.4 if lrt else 15.6); x=st.get('over',2.2 if lrt else 2.9); a_,b_=(off(west,-e-(w if side else 0)-x+2.5),off(east,e+(w if side else 0)+x-2.5)) if typ!='flat' or side else (off(isl[0][0],-x),off(isl[-1][1],x))
    if typ=='flat' and st.get('wide'): a_,b_=off(west,-x),off(east,x)
    for a,b in isl:
        c=lambda s,a=a,b=b:(a(s)+b(s))/2; wd=(b(0)-a(0)); cl=[c] if wd<6.5 else [lambda s,c=c,wd=wd:c(s)-wd*.27,lambda s,c=c,wd=wd:c(s)+wd*.27]
        for s in cut[1:-1:1 if lrt else 2]:
            for q in cl: bx(s-.3,s+.3,off(q,-.3),off(q,.3),11,ze+(1.2 if typ!='flat' else 0),MATTE,wall,False)
        for s0,s1 in zip(cut,cut[1:]): bx(s0+1,s1-1,off(c,-.1),off(c,.1),ze-.75,ze-.6,LAMP,(255,228,176))
    # ---- roofs (one over everything, or one per platform)
    for a_,b_ in ([(off(a,-1.6),off(b,1.6)) for a,b in isl] if st.get('each') else [(a_,b_)]):
        S0,S1=-hs-1.5,hs+1.5; ns=max(8,round((S1-S0)/6.6)); C=np.linspace(S0,S1,ns+1); wid=lambda s:b_(s)-a_(s); under=tint(WHITE,.94)
        if typ=='gable':
            h=st.get('h',wid(0)*.19); fl=st.get('flare',0); rows=6
            def pr(s,t):   # across 0..1, height; the ends may sweep up
                return (lambda q:a_(q)+(b_(q)-a_(q))*t), ze+h*(1-abs(2*t-1))+fl*abs(2*s/L_)**6
            for i in range(ns):
                s0,s1=C[i],C[i+1]
                for j in range(rows*2):
                    t0,t1=j/rows/2,(j+1)/rows/2; k=(.90+.18*J.random())*(1-.12*(abs(t0+t1-1)<.35)*J.random()); lift=lambda t,o_:.12 if (abs(2*t-1)>abs(2*o_-1)) else 0
                    q=[(*P3(s,pr(s,t)[0],0)[:2],pr(s,t)[1]+lift(t,z)) for s,t,z in((s0,t0,t1),(s1,t0,t1),(s1,t1,t0),(s0,t1,t0))]; sheet(q,MATTE,tint(col,k))
                for t0,t1 in((0,.5),(.5,1)): sheet([(*P3(s,pr(s,t)[0],0)[:2],pr(s,t)[1]-.22) for s,t in((s0,t0),(s1,t0),(s1,t1),(s0,t1))],MATTE,(212,204,190),False)
                for t,k in((0,-.06),(1,.06)): z0,z1=pr(s0,t)[1],pr(s1,t)[1]; f=off(pr(0,t)[0],k); m.add([P3(s0,f,z0-.75),P3(s1,f,z1-.75),P3(s1,f,z1+.14),P3(s0,f,z0+.14)],[(0,1,2,3) if t==1 else (3,2,1,0)],MATTE,trim,False)
                zr=ze+h; f=lambda q:(a_(q)+b_(q))/2; bx(s0,s1,off(f,-.32),off(f,.32),pr(s0,.5)[1]-.1,pr(s1,.5)[1]+.24,MATTE,trim,False)
            for s,sg in((S0,-1),(S1,1)):
                for t0,t1 in((0,.5),(1,.5)):
                    p=lambda t,dz,k=0:(*P3(s+sg*k,pr(s,t)[0],0)[:2],pr(s,t)[1]+dz); m.add([p(t0,-.8,.2),p(t1,-.9,.2),p(t1,.2,.2),p(t0,.16,.2),p(t0,-.8,-.3),p(t1,-.9,-.3)],[(0,1,2,3) if (t0==0)==(sg<0) else (3,2,1,0),(0,1,5,4)],MATTE,trim,False)
                    m.tube([p(t0+(t1-t0)*.12,-.5,-.8),p(t1,-1.0,-.8)],.2,MATTE,trim,4); m.tube([p(t0+(t1-t0)*.5,-.4,-.8),p(t0+(t1-t0)*.5,-h*.62,-.8),p(t1,-h*.62,-.8)],.17,MATTE,trim,4)
            if st.get('vent',1):
                for s in(-hs*.45,hs*.32):
                    f=lambda q:(a_(q)+b_(q))/2; Lr=hs*.34; zr=ze+h
                    bx(s-Lr/2,s+Lr/2,off(f,-2.4),off(f,2.4),zr-.9,zr+.45,MATTE,tint(trim,.6),False)
                    for k0,k1 in((-3.2,0),(3.2,0)):
                        for j in range(4): x0,x1=s-Lr/2-.5+(Lr+1)*j/4,s-Lr/2-.5+(Lr+1)*(j+1)/4; sheet([P3(x0,off(f,k0),zr+.45),P3(x1,off(f,k0),zr+.45),P3(x1,off(f,0),zr+1.55),P3(x0,off(f,0),zr+1.55)],MATTE,tint(col,.9+.18*J.random()))
                    for x0 in(s-Lr/2,s+Lr/2): m.add([P3(x0,off(f,-2.4),zr+.4),P3(x0,off(f,2.4),zr+.4),P3(x0,off(f,0),zr+1.4)],[(0,1,2)],MATTE,trim,False)
        elif typ=='vault':
            h=st.get('h',wid(0)*.27); K=9 if not lrt else 8; an=np.linspace(0,pi,K+1); lo=st.get('foot',ze-2.2 if not lrt else ze-1.2)
            pt=lambda s,a,g=0:(*P3(s,(lambda q:(a_(q)+b_(q))/2-math.cos(a)*(wid(q)/2+g)),0)[:2],lo+(ze-lo+h)*(math.sin(a)**.72)+g)
            for i in range(ns):
                for j in range(K):
                    k=.95+.08*J.random(); gl=st.get('sky') and j in((3,4) if lrt else (4,)); q=[pt(C[i],an[j]),pt(C[i+1],an[j]),pt(C[i+1],an[j+1]),pt(C[i],an[j+1])]; b=len(m.v); z=np.cross(np.array(q[1])-q[0],np.array(q[3])-q[0]); o_=np.array(q[0])-np.array(P3(C[i],(lambda q:(a_(q)+b_(q))/2),lo-1)); q=q if z@o_>0 else q[::-1]
                    m.add(q,[(0,1,2,3)],GLASS if gl else MATTE,(150,172,178) if gl else tint(col,k),False); m.add([(p[0],p[1],p[2]-.2) for p in q],[(3,2,1,0)],MATTE,under,False)
            for i in range(0,ns+1): 
                big=i in(0,ns); x0=C[i]+(-.5 if i==0 else .5 if i==ns else .6); m.tube([pt(x0,a,.12) for a in np.linspace(0,pi,K+1)],.42 if big else .17,MATTE,trim,4 if big else 3)   # beside the panel joints, or the joints bake black
            for i in range(0,ns+1,2):
                for a in(0,pi): p=pt(C[i],a); m.tube([p,(p[0],p[1],8.8)],.22,MATTE,wall,4)
        elif typ=='flat':
            th=st.get('th',1.0)
            for i in range(ns):
                bx(C[i],C[i+1],off(a_,.12),off(b_,-.12),ze-.1,ze+th-.25,MATTE,tint(st.get('top',(142,140,134)),.94+.1*J.random()),True)
                for q,k in((a_,1),(b_,-1)): bx(C[i],C[i+1],*((q,off(q,.5)) if k>0 else (off(q,-.5),q)),ze-.55,ze+th,MATTE,col)
                if not i%3 and wid(0)>8: f=lambda q:(a_(q)+b_(q))/2; bx(C[i]+.8,C[i+1]-.8,off(f,-wid(0)*.2),off(f,wid(0)*.2),ze+th-.3,ze+th+(1.5 if i%2 else .7),MATTE if i%2 else GLASS,tint(col,1.05) if i%2 else (150,170,176),False)
            for s in(S0,S1): bx(s-.3,s+.3,a_,b_,ze-.55,ze+th,MATTE,col)
        else:   # one long curved modern roof
            h=st.get('h',3.4); K=8; up=st.get('up',2.2); t_=np.linspace(0,1,K+1); zf=lambda s,t:ze+h*math.sin(pi*min(1,max(0,t*.86+.07)))**.8+up*abs(2*s/L_)**2.6
            for i in range(ns):
                for j in range(K):
                    p=lambda s,t,dz=0:(*P3(s,(lambda q:a_(q)+wid(q)*t),0)[:2],zf(s,t)+dz); sheet([p(C[i],t_[j]),p(C[i+1],t_[j]),p(C[i+1],t_[j+1]),p(C[i],t_[j+1])],MATTE,tint(col,.96+.07*J.random()),True); sheet([p(C[i],t_[j],-.5),p(C[i+1],t_[j],-.5),p(C[i+1],t_[j+1],-.5),p(C[i],t_[j+1],-.5)],MATTE,under,False)
                for t,q in((0,a_),(1,b_)):
                    z0,z1=zf(C[i],t),zf(C[i+1],t); f=[P3(C[i],q,z0-.6),P3(C[i+1],q,z1-.6),P3(C[i+1],q,z1+.1),P3(C[i],q,z0+.1)]; m.add(f if t else f[::-1],[(0,1,2,3)],MATTE,trim,False)
                    if not i%2: k=1 if t else -1; m.tube([P3(C[i]+1,off(q,-2.6*k),10.6),P3(C[i]+1,off(q,-.9*k),z0-.4)],.3,MATTE,WHITE,4)
                for q,k in((a_,1),(b_,-1)):
                    if side: bx(C[i]+.1,C[i+1]-.1,*sorted((off(q,2.3*k),off(q,2.45*k)),key=lambda f:f(0)),12.3,ze-.1,GLASS,(126,146,152))
            for s in(S0,S1): m.tube([(*P3(s,(lambda q,t=t:a_(q)+wid(q)*t),0)[:2],zf(s,t)-.25) for t in t_],.32,MATTE,trim,4)
    top=max(v[2] for v in m.v)
    if st.get('disc'):   # Expo: the big metal disc on its cone, over the concourse
        s_,dd,R0,zc=st['disc']; c=np.array(P3(s_,dd,0)[:2]); ring=lambda r,z:[(c[0]+math.cos(a)*r,c[1]+math.sin(a)*r,z) for a in np.linspace(0,2*pi,40,endpoint=False)]
        m.loft([ring(1.6,11),ring(2.2,zc-7.5),ring(5,zc-5.6),ring(R0*.55,zc-3.0),ring(R0*.97,zc-.5),ring(R0,zc)],MATTE,(138,142,146)); m.loft([ring(R0,zc),ring(R0*.97,zc+.5),ring(R0*.6,zc+1.9),ring(R0*.2,zc+2.7),ring(.3,zc+2.8)],MATTE,(176,180,184)); top=max(top,zc+2.8)
    # screens beside the outer tracks
    for s in np.arange(-hs-14,hs+14,14.):
        for q,k in((west,-2.55),(east,2.55)):
            if not side and not lrt: bx(s+.05,s+13.95,off(q,k-.06),off(q,k+.06),10.4,12.0,MATTE,(150,156,160)); bx(s-.07,s+.07,off(q,k-.1),off(q,k+.1),10.2,12.1,MATTE,(196,198,198),False)
    if not lrt and typ!='curve':   # machine room beyond the platform end
        a,b=isl[0]; f=lambda q:(a(q)+b(q))/2; hw=min(5,(b(0)-a(0))/2+.4); sg=1 if J.random()<.5 else -1; q=sorted((sg*(hs+3),sg*(hs+15)))
        bx(*q,off(f,-hw),off(f,hw),8.4,13.6,MATTE,st.get('room',wall)); bx(q[0]-.3,q[1]+.3,off(f,-hw-.3),off(f,hw+.3),13.6,14.1,MATTE,tint(wall,1.06)); bx(q[0]+3,q[1]-4,off(f,-1.5),off(f,1.5),14.1,15.2,MATTE,(186,190,190),False)
        if free(*q):
            for s in(q[0]+2,q[1]-2): bx(s-.5,s+.5,off(f,-.6),off(f,.6),0,8.4,MATTE,(206,203,196),False)
    # name boards on both sides, line code in its colour
    k=.52 if lrt else 1; name=o['name']; ch=.60*4.0*k; wn=len(name)*ch*.93; codes=o['refs'][:2]; wc=[len(c)*1.62*k+2.6*k for c in codes]; tot_=wn+sum(wc)+(len(wc)+2)*1.1*k; hb=4.5*k; lo=8.8 if not lrt else 8.5; s_=st.get('at',0)
    for sg,q in((1,off(east,2.75+(w if side else 0))),(-1,off(west,-2.75-(w if side else 0)))):
        t=np.array(P3(tot_/2+s_,q,0)[:2])-np.array(P3(-tot_/2+s_,q,0)[:2]); t/=np.hypot(*t); nn=np.array((t[1],-t[0])); c0=np.array(P3(s_,q,0)[:2]); mx_=max(sg*((np.array(P3(s_+z,q,0)[:2])-c0)@nn) for z in np.linspace(-tot_/2,tot_/2,7)); rd,out=t*sg,nn*sg; c0=c0+out*mx_
        m.box(c0+out*.17,rd,tot_/2,.17,lo,lo+hb,MATTE,(38,54,60)); m.box(c0+out*.2,rd,tot_/2,.2,lo-.25*k,lo,MATTE,LINE[codes[0][:2]]); at=lambda x_,z,e_=.36:(*(c0+rd*x_+out*e_),lo+z); x_=-tot_/2+1.1*k
        for c,wd in zip(codes,wc):
            r=1.45*k; y=hb/2; cc=LINE[c[:2]]; an=np.linspace(pi/2,3*pi/2,5); ring=[(x_+r+math.cos(a)*r,y+math.sin(a)*r) for a in an]+[(x_+wd-r-math.cos(a)*r,y-math.sin(a)*r) for a in an]
            m.add([at(a,z,.42) for a,z in ring],[tuple(range(10))],LAMP,cc,False); letters(m,c,2.45*k,at(x_+wd/2,y-.88*k,.42),rd,out,LAMP,(250,250,248),.12); x_+=wd+1.1*k*.6
        letters(m,name,4.0*k,at(x_+(tot_/2-1.0*k-x_)/2,1.0*k),rd,out,LAMP,(250,250,248),.2)
    L['st_'+re.sub(r'\W','_',o['name']).lower()+('_l' if lrt else '')]=(m,o['org'],top)
# ---- malls: the name on the wall that faces the main road, an entrance with a canopy under it (data/malls.py picks the wall)
def sign(o,k):
    m=M(); d=np.array(o['d']); out=np.array((d[1],-d[0])); c0=np.array(o['at'])+out*o['out']; z_=o['size']; ls=o['text'].split('\n'); n=max(map(len,ls)); t=M(); top=o['top']; W=0; h=z_*(1.45*len(ls)+.25); lo=top-h-.7
    at=lambda x,z,e:(*(c0+d*x+out*e),z)
    for i,q in enumerate(ls): w=letters(m,q,z_,at(0,lo+z_*.42+(len(ls)-1-i)*z_*1.4,.34),d,out,LAMP,(252,252,250),.16); W=max(W,w[1]-w[0])
    m.box(c0+out*.17,d,W/2+z_*.6,.17,lo,lo+h,MATTE,tuple(o['col'])); hi=tuple(min(255,int(v*.5+118)) for v in o['col']); m.box(c0+out*.2,d,W/2+z_*.6,.2,lo-.22,lo,LAMP,hi)
    if o['door'] and lo>7:
        w=min(8,o['L']*.2); m.box(c0+out*.9,d,w,.9,0,5.2,GLASS,(150,172,178)); m.box(c0+out*1.6,d,w+1.2,1.6,5.2,5.75,MATTE,(232,232,228)); m.box(c0+out*1.6,d,w+.9,1.3,5.05,5.2,LAMP,(255,226,172))
        for x in np.linspace(-w,w,5): p=c0+d*x+out*1.86; m.box(p,d,.09,.09,0,5.2,MATTE,(92,98,102))
    L['sg_%03d'%k]=(m,o['org'],o['H'])
def _skin(n): return json.load(open(os.path.dirname(A[0])+'/mallskin.json'))[n]
def _bands(m,S,rows,mat,col):   # white slabs running round a wall: (height, thickness, how far out)
    for z,h,o in rows: r=lambda d,q:[(x,y,q) for x,y in inset(S,-d)]; m.loft([r(-.6,z),r(o*.72,z+h*.12),r(o,z+h*.5),r(o*.72,z+h*.92),r(-.6,z+h)],mat,col,True)
def vivocity():   # the white waves: rounded slabs at every floor, slim columns along the front, pool and lawns on the roof
    o=_skin('VivoCity'); m=M(); W=(240,240,236)
    for q in o['parts']:
        S=resample(q['ring'],max(40,int(q['per']/5.5))); H=q['H']; _bands(m,S,[(4.5,1.3,1.5)]+[(z,1.0,1.1) for z in np.arange(9.4,H-2,4.9)]+[(H-.9,1.5,1.7)],MATTE,W); m.loft([[(x,y,4.32) for x,y in inset(S,-.9)],[(x,y,4.32) for x,y in inset(S,.2)]],LAMP,(255,226,176),False)
        for x,y in inset(S,-2.0)[::3]: m.tube([(x,y,0),(x,y,4.6)],.34,MATTE,W,5)
        if q.get('roof'):
            c=S.mean(0); ax=np.linalg.eigh(np.cov((S-c).T))[1][:,1]; n=np.array((-ax[1],ax[0])); z=H+.12; el=lambda p,a,b:[(*(p+ax*math.cos(t)*a+n*math.sin(t)*b),0) for t in np.linspace(0,2*pi,28,endpoint=False)]
            R1,R2=el(c,27,15),el(c,23,11.5); up=lambda r,h:[(x,y,z+h) for x,y,_ in r]; m.loft([up(R1,0),up(R1,.45)],MATTE,(214,206,190),False); m.poly(up(R1,.45),MATTE,(206,198,182)); m.poly(up(R2,.5),WATER,(92,176,196))
            for k in(-1,1):
                g=el(c+ax*52*k,15,11); m.poly(up(g,.2),GRASS,(112,146,70))
                for t in range(5): p=c+ax*(52*k+R.uniform(-9,9))+n*R.uniform(-7,7); m.crown((p[0],p[1],H),R.uniform(1.5,2.4),R.uniform(3,5),(78,104,54))
    L['vivocity']=(m,o['org'],o['H'])
def ion():   # the glass shell: bulging panes in a net of pale ribs over the street, glass canopy at the corner of Orchard Road
    o=_skin('ION Orchard'); m=M(); q=o['parts'][0]; S=resample(q['ring'],84); H=q['H']; zs=np.linspace(q['lo']-1.2,H+1.4,8); f=lambda k:.5+2.1*math.sin(pi*(k/7)**.8*.93); G=[[(x,y,z) for x,y in inset(S,-f(i))] for i,z in enumerate(zs)]
    m.loft(G,GLASS,(116,134,146)); m.loft([[(x,y,zs[0]) for x,y in inset(S,-f(0))],[(x,y,zs[0]) for x,y in inset(S,1.5)]],LAMP,(255,222,164),False); m.loft([G[-1],[(x,y,zs[-1]) for x,y in inset(S,1.4)]],MATTE,(206,202,192),False)
    N=len(S)
    for j in range(0,N,2):
        for s in(1,-1): m.tube([(G[i][(j+s*i//2)%N][0],G[i][(j+s*i//2)%N][1],zs[i]) for i in range(0,8)],.15,MATTE,(214,206,186),3)
    for i in(0,3,7): m.tube(G[i]+G[i][:1],.24,MATTE,(222,218,206),4)
    k=int(np.argmax(S[:,1]+S[:,0]*.15)); c=S.mean(0); d=(S[k]-c)/np.hypot(*(S[k]-c)); n=np.array((-d[1],d[0])); P=S[k]
    for w,l,z0 in((13,17,9.5),(8.5,24,11.5)):
        r=[[(*(P+n*w*t*(1-u*.55)+d*(l*u-3)),z0+2.6*math.sin(pi*u*.8)-abs(t)**2*1.6) for t in np.linspace(-1,1,9)] for u in np.linspace(0,1,7)]; m.loft(r,GLASS,(170,190,196),True,False)
        for row in r[::2]: m.tube([(a,b,z+.08) for a,b,z in row],.16,MATTE,(226,224,216),3)
    for t in(-.6,0,.6): p=P+n*10*t+d*9; m.tube([(*p,0),(*p,8),(*(p+n*2*t+d*3),12)],[.45,.34,.18],MATTE,(222,220,212),5)
    L['ion']=(m,o['org'],o['H'])
def bugisplus():   # the honeycomb of white discs over dark walls
    o=_skin('Bugis+'); m=M(); q=o['parts'][0]; r=np.array(ccw(q['ring'])); H=q['H']; J=random.Random(5)
    for a,b in zip(r,np.roll(r,-1,0)):
        w=np.hypot(*(b-a)); d=(b-a)/max(w,1e-6); out=np.array((d[1],-d[0]))
        if w<5: continue
        for j,z in enumerate(np.arange(7.2,H-1,2.5)):
            for x in np.arange(1.7+(j%2)*1.45,w-1.4,2.9):
                if J.random()<.12: continue
                p=a+d*x+out*.45; e=1.32; m.add([(*(p+d*math.cos(t)*e),z+math.sin(t)*e) for t in np.linspace(0,2*pi,6,endpoint=False)]+[(*(p+out*.5),z)],[(k,(k+1)%6,6) for k in range(6)],MATTE if J.random()<.75 else LAMP,(236,238,238),False)
    L['bugisplus']=(m,o['org'],o['H'])
ALL=(mbs,art,esplanade,flyer,supertrees,domes,jewel,stadium,khatib,wisteria,vivocity,ion,bugisplus)
for f in ALL:
    if not ONLY or f.__name__ in ONLY[0]: f()
SD=os.path.dirname(A[0])+'/stations.json'
for o in json.load(open(SD)) if os.path.exists(SD) else []:
    if not ONLY or 'stations' in ONLY[0] or o['name'] in ONLY[0]: station(o)
SG=os.path.dirname(A[0])+'/mallsigns.json'
if ONLY and 'signs' in ONLY[0]:
    for k,o in enumerate(json.load(open(SG))): sign(o,k)
PART=[tuple(map(int,a[5:].split('/'))) for a in A if a.startswith('part=')]
if PART: L={k:v for i,(k,v) in enumerate(L.items()) if i%PART[0][1]==PART[0][0]}
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=24; sc.render.threads_mode='FIXED'; sc.render.threads=3 if PART else 5; sc.world=bpy.data.worlds.new('w'); sc.world.light_settings.distance=26
bpy.ops.mesh.primitive_plane_add(size=900); gnd=bpy.context.object
tot=0
for k,(m,org,H) in L.items():
    me=bpy.data.meshes.new(k); me.from_pydata(m.v,[],m.f); me.validate(); assert len(me.polygons)==len(m.f),(k,len(me.polygons),len(m.f))
    me.polygons.foreach_set('use_smooth',m.sm); ob=bpy.data.objects.new(k,me); sc.collection.objects.link(ob); me.set_sharp_from_angle(angle=math.radians(42))
    ca=me.color_attributes.new('ao','BYTE_COLOR','CORNER'); me.color_attributes.active_color=ca
    mt=bpy.data.materials.new(k); mt.use_nodes=True; me.materials.append(mt)
    for o in sc.objects: o.select_set(o==ob); o.hide_render=o not in(ob,gnd)
    bpy.context.view_layer.objects.active=ob; flat=k.startswith('sg_')
    if not flat: bpy.ops.object.bake(type='AO',target='VERTEX_COLORS')
    n=len(me.loops); ao=np.zeros(n*4,'f4'); ca.data.foreach_get('color',ao); ao=ao.reshape(-1,4)[:,0]; ao=np.ones(n) if flat else ao; vi=np.zeros(n,'i4'); me.loops.foreach_get('vertex_index',vi); nr=np.zeros(n*3,'f4'); me.corner_normals.foreach_get('vector',nr); nr=nr.reshape(-1,3)
    me.calc_loop_triangles(); T=np.zeros(len(me.loop_triangles)*3,'i4'); me.loop_triangles.foreach_get('loops',T); pi_=np.zeros(n,'i4')
    for p in me.polygons: pi_[p.loop_start:p.loop_start+p.loop_total]=p.index
    V=np.array(m.v,'f4')[vi]; C=np.array(m.c,'f4')[pi_]; Mt=np.array(m.m)[pi_]; ao=np.where(Mt==PLANT,.70,.50)+np.where(Mt==PLANT,.30,.50)*np.clip(ao,0,1)**.7; ao[Mt==GLASS]=.8+.2*ao[Mt==GLASS]; C=np.clip(C*ao[:,None],0,255)
    key=np.c_[np.round(V*50),np.round(nr*40),np.round(C/6),Mt].astype('i4'); _,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.reshape(-1); t=inv[T].reshape(-1,3); t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])]
    np.savez(f'{OUT}/{k}.npz',org=org,H=H,v=V[ix],n=nr[ix],c=C[ix].astype('u1'),m=Mt[ix].astype('u1'),t=t); tot+=len(t); print('LM',k,len(ix),'v',len(t),'t','H %.1f'%V[:,2].max(),flush=True)
print('LM total',tot)
if PREV and not any(k.startswith('sg_') for k in L):
    sc.cycles.samples=24; sc.render.resolution_x=640; sc.render.resolution_y=480; sun=bpy.data.objects.new('s',bpy.data.lights.new('s','SUN')); sun.data.energy=3; sun.rotation_euler=(.8,.2,-.9); sc.collection.objects.link(sun); sc.world.use_nodes=True; sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.6,.7,.85,1); cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera=cam; cam.data.clip_end=5000; sc.view_settings.view_transform='Standard'
    for k,(m,org,H) in L.items():
        ob=sc.objects[k]; me=ob.data; vc=me.color_attributes.new('col','FLOAT_COLOR','CORNER'); q=np.ones((len(me.loops),4),'f4')
        for p in me.polygons: q[p.loop_start:p.loop_start+p.loop_total,:3]=(np.array(m.c[p.index])/255)**2.2
        vc.data.foreach_set('color',q.ravel()); nt=me.materials[0].node_tree; a=nt.nodes.new('ShaderNodeAttribute'); a.attribute_name='col'; nt.links.new(a.outputs[0],nt.nodes['Principled BSDF'].inputs[0])
        for o in sc.objects:
            if o.type=='MESH': o.hide_render=o not in(ob,gnd)
        v=np.array(m.v); c=(v.min(0)+v.max(0))/2; r=np.linalg.norm(v.max(0)-v.min(0)); d=Vector((-.75,-.75,.5)).normalized() if k!='mbs' else Vector((-1,.35,.35)).normalized(); cam.location=Vector(c)+d*r*1.35; cam.rotation_euler=d.to_track_quat('Z','Y').to_euler(); sc.render.filepath=f'{OUT}/{k}.png'; bpy.ops.render.render(write_still=True)

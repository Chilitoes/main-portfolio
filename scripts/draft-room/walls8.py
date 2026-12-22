# the real buildings along the canal, as boxes measured in the photograph (U, V = pixels of the 1920 px picture) -- run inside city8.py
W_=N7.Wall
def X(y,U,V=640): return on(1,y,U,V)[0]
def Z(y,U,V): return on(1,y,U,V)[2]
def YY(x,U,V=640): return on(0,x,U,V)[1]
def ZZ(x,U,V): return on(0,x,U,V)[2]
def canal(y,x0,x1): return W_((x1,y),(x0,y)) if y>0 else W_((x0,y),(x1,y))      # facing the canal
def west(x,ya,yb): a,b=max(ya,yb),min(ya,yb); return W_((x,a),(x,b))      # facing the way in
def body(m,x0,x1,y,h,z0=3.4,deep=19,pj=True):
    s=1 if y>0 else -1; P=[(x0,y),(x1,y),(x1,y+s*deep),(x0,y+s*deep)]; P=P if s>0 else P[::-1]; W=canal(y,x0,x1)
    if pj: W.flat('pj',0,W.L,z0,h,0); W.flat('dark',0,W.L,0,z0,0); k=max(1,int(W.L/4)); [W.flat('rooms_hi',W.L*i/k+.2,W.L*(i+1)/k-.2,.3,3.0,.04,N7.cell(32+(i*3)%8,8,.01)) for i in range(k)]; W.box('strip',0,W.L,3.2,3.3,0,.2)
    for i in range(4):
        w=W_(P[i],P[(i+1)%4])
        if w.n[1]*s>-.5 and w.n[0]>-.6: w.flat(m,0,w.L,0,h,0)
    N7.quad(m,[(a,b,h) for a,b in P]); N7.roof(P,h,random.Random(int(x0*7)),(x0+x1)/2,y+s*deep/2,abs(x1-x0)*deep); H_.append(((x0+x1)/2,y+s*deep/2,h,P))
def side(m,x,y,U,h,z0,deep=19):      # the wall towards the way in: photograph as far as it was visible, then its own
    s=1 if y>0 else -1; y1=YY(x,U); y2=y+s*deep; w=west(x,y,y1); w.flat('pj',0,w.L,z0,h,0); w.flat(m,0,w.L,0,z0,0)
    if abs(y2)>abs(y1): N7.front(west(x,y1,y2),h,random.Random(int(x)),1,m,False,shop=False)
def panel(y,x0,x1,z0,z1,d=.7):      # a sign standing out from its wall
    w=canal(y,x0,x1); w.box('steel',0,w.L,z0,z1,-d,0,'pj'); 
    for a in range(1,max(2,int(w.L/2))): p=w.at(a*w.L/max(2,int(w.L/2)),0,0); N7.rod('steel',(p[0],p[1],z1),(p[0]+w.n[0]*.9,p[1]+w.n[1]*.9,z1+.5),.03)
def card(x,U0,U1,V0,V1,d=.6,legs=None):      # a board facing the way in
    y0,y1=YY(x,U0),YY(x,U1); z0,z1=ZZ(x,(U0+U1)/2,V1),ZZ(x,(U0+U1)/2,V0); w=west(x,y0,y1); w.box('steel',0,w.L,z0,z1,-d,0,'pj')
    if legs is not None: [N7.rod('steel',w.at(w.L*i/3,-d,legs),w.at(w.L*i/3,-d,z0),.1) for i in range(4)]
# left bank: the pharmacy, the dark blue house with the green sign, the beer house
xa=X(14.4,5); body('w6',xa,X(15.5,285,0),15.1,13.6); panel(14.4,xa,X(14.4,267),5.3,10.25); panel(14.4,xa,X(14.4,233,280),10.35,13.2)
x2=X(15.5,285,0); body('w3',x2,X(15.5,558),15.5,25.5); side('w3',x2,15.5,5,25.5,13.6); panel(14.6,X(14.6,320),X(14.6,540),15.95,24.5)
body('w4',X(16.4,672),X(16.4,742),16.4,39,5.2); side('w4',X(16.4,672),16.4,553,39,5.2)
body('w1',101,130,17.2,15); card(103,745,797,340,455,legs=15); card(102,745,797,458,690); body('w4',131,151,16,20,pj=False); card(130.8,798,858,400,690)
# right bank: the dragon and the two boards, the runner, the cheese, the crab and the beer
xb=X(-15.3,1915); body('w1',xb,X(-15.9,1712),-15.9,18.6); panel(-15.3,X(-15.3,1880),X(-15.3,1722),12.85,17.9); panel(-15.3,X(-15.3,1880),X(-15.3,1722),7.55,12.0); panel(-14.8,X(-14.8,1916),X(-14.8,1884),4.2,18.4)
body('w6',X(-15.9,1712),X(-15.9,1575),-15.9,24.4); panel(-15.4,X(-15.4,1707),X(-15.4,1586),5.6,23.9)
body('w6',X(-15.9,1575),X(-15.9,1483),-15.9,26); panel(-15.4,X(-15.4,1560),X(-15.4,1485),7.75,25.3)
xk=X(-16,1385,300); body('w5',xk,X(-16,1307),-16,35.5,5.4); side('w5',xk,-16,1484,35.5,5.4)
body('w1',X(-16,1307)+1,117.6,-16.3,18.5); card(X(-16,1307)+.8,1253,1307,455,635); card(114,1200,1256,335,475,legs=18)
# the bridge in the middle of the picture
yb0,yb1=YY(60,748),YY(60,1345); w=west(60,yb0,yb1); w.flat('pj',0,w.L,2.55,4.75,0)
w=west(60,15.5,yb0); w.flat('w4',0,w.L,2.55,4.6,0); w=west(60,yb1,-15.9); w.flat('w4',0,w.L,2.55,4.6,0)
e=W_((71,-15.9),(71,15.5)); e.box('w4',0,e.L,2.55,4.6,-.3,0); e.box('strip',0,e.L,4.6,4.68,-.3,.02); N7.quad('pave',[(60,-15.9,3.6),(71,-15.9,3.6),(71,15.5,3.6),(60,15.5,3.6)],((0,0),(11,0),(11,31),(0,31))); N7.quad('dark',[(60,-15.9,2.55),(60,15.5,2.55),(71,15.5,2.55),(71,-15.9,2.55)])
w=west(60.3,15.5,-15.9); w.flat('w4',0,w.L,3.6,4.7,-.02)
print('WALLS',{k:len(g[1]) for k,g in N7.G.items() if k=='pj'},'glico x',X(-15.4,1707),X(-15.4,1586),'crab',xk,flush=True)

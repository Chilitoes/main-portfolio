# the flight: 84 places, evenly spaced in log distance to the screen (x, y, height, pitch)
import math
N6=84; PX,PZ,YAW,DS=25.0,10.6,math.radians(3.4),17.0; SX,SY,SZ=PX+DS*math.cos(YAW),DS*math.sin(YAW),PZ
KEY=[(0,-1010,1120,-49),(.20,-800,830,-46.5),(.40,-545,500,-41.5),(.58,-345,262,-33.5),(.73,-205,134,-25),(.86,-98,66,-15.5),(.94,-28,27,-6),(1,PX,PZ,0)]
def track(k,u):
    xs=[q[0] for q in KEY]; ys=[(math.log(q[k]) if k==2 else q[k]) for q in KEY]; n=len(xs); s=[(ys[i+1]-ys[i])/(xs[i+1]-xs[i]) for i in range(n-1)]; m=[s[0]]+[0 if s[i-1]*s[i]<=0 else 2*s[i-1]*s[i]/(s[i-1]+s[i]) for i in range(1,n-1)]+[s[-1]*.8]
    i=min(n-2,max(0,sum(1 for x in xs if x<=u)-1)); h=xs[i+1]-xs[i]; t=(u-xs[i])/h; v=(2*t**3-3*t*t+1)*ys[i]+(t**3-2*t*t+t)*h*m[i]+(-2*t**3+3*t*t)*ys[i+1]+(t**3-t*t)*h*m[i+1]; return math.exp(v) if k==2 else v
at=lambda u:(track(1,u),0.0,track(2,u),track(3,u))
ld=lambda p:math.log(math.dist(p[:3],(SX,SY,SZ)))
L0,L1=ld(at(0)),ld(at(1)); P6=[]
for n in range(N6):
    L=L0+(L1-L0)*n/(N6-1); a,b=0.,1.
    for _ in range(50):
        m=(a+b)/2
        if ld(at(m))>L: a=m
        else: b=m
    P6.append(at((a+b)/2))
if __name__=='__main__':
    for i,p in enumerate(P6):
        if i%6==0 or i>74: print(i,[round(v,1) for v in p],round(math.exp(ld(p)),1))

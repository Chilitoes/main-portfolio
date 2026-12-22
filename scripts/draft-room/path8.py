# the flight: ends exactly where the photograph was taken from (east rail of the Dotonboribashi bridge). places evenly spaced in log distance
import math
from cast import P0,YW,PT
N6=84; YAW,DS=YW,17.0; PX,PY,PZ=P0; SX,SY,SZ=PX+DS*math.cos(YAW),PY+DS*math.sin(YAW),PZ
KEY=[(0,-1010,1120,-49),(.20,-800,830,-46.5),(.40,-545,500,-41.5),(.58,-345,262,-33),(.73,-212,134,-23.5),(.86,-118,64,-13),(.94,-56,26,-3.6),(1,PX,PZ,math.degrees(PT))]
def track(k,u):
    xs=[q[0] for q in KEY]; ys=[(math.log(q[k]) if k==2 else q[k]) for q in KEY]; n=len(xs); s=[(ys[i+1]-ys[i])/(xs[i+1]-xs[i]) for i in range(n-1)]; m=[s[0]]+[0 if s[i-1]*s[i]<=0 else 2*s[i-1]*s[i]/(s[i-1]+s[i]) for i in range(1,n-1)]+[s[-1]*.8]
    i=min(n-2,max(0,sum(1 for x in xs if x<=u)-1)); h=xs[i+1]-xs[i]; t=(u-xs[i])/h; v=(2*t**3-3*t*t+1)*ys[i]+(t**3-2*t*t+t)*h*m[i]+(-2*t**3+3*t*t)*ys[i+1]+(t**3-t*t)*h*m[i+1]; return math.exp(v) if k==2 else v
at=lambda u:(track(1,u),PY,track(2,u),track(3,u))
ld=lambda p:math.log(math.dist(p[:3],(SX,SY,SZ)))
L0,L1=ld(at(0)),ld(at(1))
def place(n):
    L=L0+(L1-L0)*n/(N6-1); a,b=0.,1.
    for _ in range(50):
        m=(a+b)/2
        if ld(at(m))>L: a=m
        else: b=m
    return at((a+b)/2)
P6=[place(n) for n in range(N6)]; P6[-1]=(PX,PY,PZ,math.degrees(PT))
P7=[place(k if k<=40 else 40+(k-40)/2) for k in range(127)]; P7[-1]=P6[-1]
if __name__=='__main__':
    for i,p in enumerate(P6):
        if i%6==0 or i>68: print(i,[round(v,1) for v in p],round(math.exp(ld(p)),1))

import math,json
from path7 import P7 as P6;from path6 import YAW,SX,SY,SZ,DS
f=lambda x,y:(x*math.cos(YAW)+y*math.sin(YAW),x*math.sin(YAW)-y*math.cos(YAW))
json.dump(dict(p=[[round(v,3) for v in (*f(x,y),z,pt)] for x,y,z,pt in P6],s=[round(v,4) for v in (*f(SX,SY),SZ)],d=DS),open('path.json','w'),separators=(',',':')); print(open('path.json').read()[:200],f(SX,SY))

import math,json
from path8 import P7,YAW
f=lambda x,y:(x*math.cos(YAW)+y*math.sin(YAW),x*math.sin(YAW)-y*math.cos(YAW))
json.dump(dict(p=[[round(v,3) for v in (*f(x,y),z,pt)] for x,y,z,pt in P7]),open('path.json','w'),separators=(',',':')); print(open('path.json').read()[-160:])

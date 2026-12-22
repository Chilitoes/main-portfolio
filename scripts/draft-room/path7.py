# 127 pictures: the 84 places of path6, with one more between each pair from number 40 on (close buildings move fastest there)
import math
from path6 import *
P7=[]
def place(n):
    L=L0+(L1-L0)*n/(N6-1); a,b=0.,1.
    for _ in range(50):
        m=(a+b)/2
        if ld(at(m))>L: a=m
        else: b=m
    return at((a+b)/2)
for k in range(127): P7.append(place(k if k<=40 else 40+(k-40)/2))

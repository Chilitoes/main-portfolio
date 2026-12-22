import numpy as np
def dil(a,k):
    r=k//2; o=a.copy()
    for ax in (0,1):
        b=o.copy()
        for i in range(1,r+1):
            for sg in (1,-1):
                c=np.roll(o,sg*i,ax); 
                if ax==0: c[:i]=o[:i] if sg>0 else c[:i]; c[-i:]=o[-i:] if sg<0 else c[-i:]
                else: c[:,:i]=o[:,:i] if sg>0 else c[:,:i]; c[:,-i:]=o[:,-i:] if sg<0 else c[:,-i:]
                b=np.maximum(b,c)
        o=b
    return o

assert (round(w,2),round(b,2))==(2.0,1.0)
def path(rate,n,x=0):
    o=[]
    for _ in range(n): x-=rate*2*(x-3); o.append(round(x,2))
    return o
print(path(.01,3),path(.25,4),path(1.1,3)); assert path(.01,3)==[.06,.12,.18] and path(.25,3)[:2]==[1.5,2.25] and path(1.1,3)==[6.6,-1.32,8.18]

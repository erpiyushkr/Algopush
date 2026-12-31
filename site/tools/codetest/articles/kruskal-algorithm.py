E=[(4,0,1),(2,0,2),(1,1,2),(5,1,3),(8,2,3),(2,3,4),(3,4,5)]
t=kruskal(6,E); print(t[0]); assert t==(13,[(1,2),(0,2),(3,4),(4,5),(1,3)]); print(-1); assert kruskal(3,[(1,0,1)]) is None
import random,itertools; r=random.Random(4)
def conn(n,es):
    s={0}
    for _ in range(n):
        for _,a,b in es:
            if a in s or b in s: s|={a,b}
    return len(s)==n
for _ in range(400):
    n=r.randint(2,5); es=[(r.randint(-3,9),a,b) for a in range(n) for b in range(a) if r.random()<.7]; c=[sum(w for w,_,_ in x) for x in itertools.combinations(es,n-1) if conn(n,x)]; k=kruskal(n,es); assert (k[0] if k else None)==(min(c) if c else None)

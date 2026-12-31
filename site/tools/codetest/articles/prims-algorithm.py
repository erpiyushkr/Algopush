def G(n,E):
    g={i:[] for i in range(n)}
    for w,a,b in E: g[a].append((w,b)); g[b].append((w,a))
    return g
E=[(4,0,1),(2,0,2),(1,1,2),(5,1,3),(8,2,3),(2,3,4),(3,4,5)]
t=prim(G(6,E),0); print(t[0]); assert t==(13,[(0,2),(2,1),(1,3),(3,4),(4,5)])
import random,itertools; r=random.Random(5)
def conn(n,es):
    s={0}
    for _ in range(n):
        for _,a,b in es:
            if a in s or b in s: s|={a,b}
    return len(s)==n
for _ in range(400):
    n=r.randint(2,5); es=[(r.randint(0,9),a,b) for a in range(n) for b in range(a) if r.random()<.7]; c=[sum(w for w,_,_ in x) for x in itertools.combinations(es,n-1) if conn(n,x)]
    for s in range(n): k=prim(G(n,es),s); assert (k[0] if k else None)==(min(c) if c else None)
assert 1000*999//2==499500

E=[("A","B",2),("A","C",3),("B","C",4),("B","D",6),("B","E",9),("C","D",2),("D","E",1)]
def G(E):
    g={}
    for a,b,w in E: g.setdefault(a,{})[b]=w; g.setdefault(b,{})[a]=w
    return g
t=forwarding_table(G(E),"A"); assert t=={"B":(2,"B"),"C":(3,"C"),"D":(5,"C"),"E":(6,"C")}
print(*[f"{t[k][0]}:{'ABCDE'.index(t[k][1])}" for k in "BCDE"])
import random; r=random.Random(8); I=float("inf")
for _ in range(500):
    n=r.randint(2,6); es=[(a,b,r.randint(1,9)) for a in range(n) for b in range(a) if r.random()<.6]; g=G(es)
    if 0 not in g: continue
    D=[[0 if i==j else I for j in range(n)] for i in range(n)]
    for a,b,w in es: D[a][b]=D[b][a]=w
    for k in range(n):
        for i in range(n):
            for j in range(n): D[i][j]=min(D[i][j],D[i][k]+D[k][j])
    t=forwarding_table(g,0); assert {k:v[0] for k,v in t.items()}=={j:D[0][j] for j in range(1,n) if D[0][j]<I}
    for k,(c,f) in t.items(): assert g[0][f]+D[f][k]==c

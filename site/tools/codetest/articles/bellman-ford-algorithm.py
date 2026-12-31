E=[("C","D",3),("A","C",2),("B","A",-3),("S","A",4),("S","B",5),("B","D",8)]
d=bellman_ford("SABCD",E,"S"); print(*[d[c] for c in "SABCD"]); assert d==dict(S=0,A=2,B=5,C=4,D=7)
assert bellman_ford("SAB",[("S","A",1),("A","B",-2),("B","A",1)],"S") is None; print("cycle")
import random; r=random.Random(6)
for _ in range(1500):
    n=r.randint(1,5); es=[(a,b,r.randint(-2,7)) for a in range(n) for b in range(n) if a!=b and r.random()<.5]
    # Floyd-Warshall as an independent check
    I=float("inf"); D=[[0 if i==j else I for j in range(n)] for i in range(n)]
    for a,b,w in es: D[a][b]=min(D[a][b],w)
    for k in range(n):
        for i in range(n):
            for j in range(n): D[i][j]=min(D[i][j],D[i][k]+D[k][j])
    neg=any(D[0][k]<I and D[k][k]<0 for k in range(n)); d=bellman_ford(range(n),es,0); assert (d is None)==neg
    if d: assert [d[i] for i in range(n)]==D[0]

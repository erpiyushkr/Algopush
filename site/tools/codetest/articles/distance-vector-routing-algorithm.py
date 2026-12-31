E=[("A","B",2),("A","C",3),("B","C",4),("B","D",6),("B","E",9),("C","D",2),("D","E",1)]
def G(E):
    g={}
    for a,b,w in E: g.setdefault(a,{})[b]=w; g.setdefault(b,{})[a]=w
    return g
R=distance_vectors(G(E)); I=float("inf"); L=lambda k,r:[R[k][r][t] for t in "ABCDE"]
assert L(0,"A")==[0,2,3,I,I] and L(1,"A")==[0,2,3,5,11] and L(2,"A")==[0,2,3,5,6] and L(1,"C")[4]==3 and len(R)==3; print(*L(-1,"A"),*L(-1,"E"))
import random; r=random.Random(9)
for _ in range(400):
    n=r.randint(2,6); es=[(a,b,r.randint(1,9)) for a in range(n) for b in range(a) if b==a-1 or r.random()<.4]; D=[[0 if i==j else I for j in range(n)] for i in range(n)]
    for a,b,w in es: D[a][b]=D[b][a]=w
    for k in range(n):
        for i in range(n):
            for j in range(n): D[i][j]=min(D[i][j],D[i][k]+D[k][j])
    X=distance_vectors(G(es)); assert [[X[-1][i][j] for j in range(n)] for i in range(n)]==D and len(X)<=max(1,n-1)

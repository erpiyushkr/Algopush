L=[[0,8,5,0],[0,0,3,4],[0,0,0,7],[0,0,0,0]]; O=[[0,1,1,0],[0,0,1,1],[0,0,0,1],[0]*4]; print(max_flow(L,0,3),max_flow(O,0,3)); assert max_flow(L,0,3)==11 and max_flow(O,0,3)==2
import random; r=random.Random(7)
for _ in range(600):
    n=r.randint(2,6); m=[[0 if i==j else r.choice([0,0,r.randint(1,9)]) for j in range(n)] for i in range(n)]
    cut=min(sum(m[a][b] for a in range(n) for b in range(n) if (s>>a&1) and not(s>>b&1)) for s in range(1<<n) if s&1 and not s>>(n-1)&1); assert max_flow(m,0,n-1)==cut

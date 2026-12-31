import itertools
assert [round(c[0],2) for c in centres]==[3.67,12.33] and groups==[0,0,0,1,1,1]
V=[2,4,5,10,12,15]
def sse(g): m=sum(g)/len(g); return sum((x-m)**2 for x in g)
def best(k): return min(sum(sse([v for v,q in zip(V,g) if q==c]) for c in range(k)) for g in itertools.product(range(k),repeat=6) if len(set(g))==k)
b=[best(k) for k in (1,2,3,4)]; print([round(x,2) for x in b]); assert [round(x,2) for x in b]==[130,17.33,6.67,2.5]
assert round(sse([2,4,5])+sse([10,12,15]),1)==17.3 and sum([4,5,10,12,15])/5==9.2
r=random.Random(1)
def cost(P,C,g): return sum(sum((a-b)**2 for a,b in zip(p,C[q])) for p,q in zip(P,g))
for _ in range(200):
    P=[(r.random(),r.random()) for _ in range(12)]; last=9e9
    s=r.sample(P,3)
    for n in range(1,8): C,g=k_means(P,3,centres=s,rounds=n); c=cost(P,C,g); assert c<=last+1e-9; last=c

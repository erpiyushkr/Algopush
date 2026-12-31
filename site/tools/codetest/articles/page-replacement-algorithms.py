P=[1,2,3,1,4,1,2,3]; B=[1,2,3,4,1,2,5,1,2,3,4,5]
print(lru(P,3),lru(B,3),lru(B,4))
assert (fifo(P,3),lru(P,3),optimal(P,3))==(7,6,5) and (fifo(B,3),fifo(B,4))==(9,10)
import random; from functools import lru_cache
r=random.Random(2)
for _ in range(600):
    q=[r.randint(1,5) for _ in range(r.randint(1,9))]; k=r.randint(1,4)
    @lru_cache(None)
    def best(i,m):
        if i==len(q): return 0
        if q[i] in m: return best(i+1,m)
        if len(m)<k: return 1+best(i+1,m|{q[i]})
        return 1+min(best(i+1,(m-{x})|{q[i]}) for x in m)
    b=best(0,frozenset()); assert optimal(q,k)==b<=min(lru(q,k),fifo(q,k)); assert lru(q,k+1)<=lru(q,k)
    # LRU by its definition
    f=0
    for i,x in enumerate(q):
        last=[]
        for y in reversed(q[:i]):
            if y not in last: last.append(y)
        f+=x not in last[:k]
    assert f==lru(q,k)

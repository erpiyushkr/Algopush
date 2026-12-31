import random, itertools
A=[2,2]; H=[[1,0],[2,1],[3,1],[1,1]]; N=[[6,4],[2,1],[5,1],[2,3]]
print(*safe_order(A,H,N)); print(int(can_grant(0,[1,0],A,H,N)), int(can_grant(1,[1,1],A,H,N)))
assert safe_order(A,H,N)==[1,3,2,0] and not can_grant(0,[1,0],A,H,N)
def brute(a,h,n):
    for o in itertools.permutations(range(len(h))):
        f=a[:]
        for p in o:
            if any(x>y for x,y in zip(n[p],f)): break
            f=[x+y for x,y in zip(f,h[p])]
        else: return True
    return False
r=random.Random(1)
for _ in range(3000):
    k=r.randint(1,5); h=[[r.randint(0,3),r.randint(0,3)] for _ in range(k)]; n=[[r.randint(0,6),r.randint(0,6)] for _ in range(k)]; a=[r.randint(0,3),r.randint(0,3)]
    assert bool(safe_order(a,h,n))==brute(a,h,n)

import random; r=random.Random(9)
assert pair_with_sum([1,3,4,6,8,11],10)==(4,6)
for _ in range(2000):
    a=sorted(r.randint(-9,9) for _ in range(r.randint(0,7))); t=r.randint(-12,12); g=pair_with_sum(a,t); e=any(a[i]+a[j]==t for i in range(len(a)) for j in range(i)); assert (g is not None)==e and (not e or sum(g)==t)

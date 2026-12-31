import random; r=random.Random(6)
assert (from_asha,from_ben,power(27,9,47),power(40,14,47))==(40,27,34,34) and [pow(5,k,47) for k in range(1,7)]==[5,25,31,14,23,21] and min(k for k in range(1,47) if pow(5,k,47)==40)==9
for _ in range(500): x,y,z=r.randrange(10**6),r.randrange(10**6),r.randrange(2,10**9); assert power(x,y,z)==pow(x,y,z)

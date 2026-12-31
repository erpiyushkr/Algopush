from math import isqrt
import sys
P=primes_up_to(100); assert P==[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97] and len(P)==25 and sum(P)==1060 and sum(p+2 in P for p in P)==8
for l in range(0,300): assert primes_up_to(l)==[n for n in range(2,l+1) if all(n%d for d in range(2,n))]
a=b=c=0
for n in range(2,101):
    for d in range(2,n):
        a+=1
        if n%d==0: break
for n in range(2,101):
    for d in range(2,isqrt(n)+1):
        b+=1
        if n%d==0: break
for p in (2,3,5,7): c+=len(range(p*p,101,p))
print(a,b,c,file=sys.stderr); assert (a,b,c)==(1133,236,104),(a,b,c)

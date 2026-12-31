assert period(2,21)==6 and [pow(2,k,21) for k in range(1,7)]==[2,4,8,16,11,1] and [pow(5,k,21) for k in range(1,7)]==[5,4,20,16,17,1]
def pf(n): 
    s=set();d=2
    while n>1:
        while n%d==0: s.add(d); n//=d
        d+=1
    return s
R=random.Random(7)
for n in range(6,900):
    s=pf(n)
    if len(s)<2: continue
    for _ in range(3): f=shor(n,R); assert 1<f<n and n%f==0
    if n%2:
        c=[a for a in range(2,n) if math.gcd(a,n)==1]+[1]; g=sum(1 for a in c if a>1 and period(a,n)%2==0 and pow(a,period(a,n)//2,n)!=n-1); assert g*2>=len(c)

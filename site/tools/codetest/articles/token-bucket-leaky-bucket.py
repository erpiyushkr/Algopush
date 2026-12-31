X=[3,2,0,3,1,4]; a,b=token_bucket(X,4,1),leaky_bucket(X,4,1); print(*a); print(*b)
assert a==[3,2,0,2,1,1] and b==[1]*6 and sum(X)-sum(a)==4 and sum(X)-sum(b)-3==4
import random; r=random.Random(3)
for _ in range(2000):
    x=[r.randint(0,6) for _ in range(12)]; c,k=r.randint(1,6),r.randint(1,3); s=token_bucket(x,c,k); l=leaky_bucket(x,c,k); assert max(l)<=k
    for i in range(12):
        for j in range(i,12): assert sum(s[i:j+1])<=c+k*(j-i)
import time
class Limiter:
    def __init__(self, rate, capacity, now=time.monotonic):
        self.rate, self.capacity, self.now = rate, capacity, now
        self.tokens, self.last = capacity, now()
    def allow(self):
        t = self.now()
        self.tokens = min(self.capacity, self.tokens + (t - self.last) * self.rate)
        self.last = t
        if self.tokens < 1:
            return False
        self.tokens -= 1
        return True
T=[0]; L=Limiter(2,3,lambda:T[0]); assert [L.allow() for _ in range(4)]==[True]*3+[False]; T[0]=.5; assert L.allow() and not L.allow(); T[0]=99; assert [L.allow() for _ in range(4)]==[True]*3+[False]

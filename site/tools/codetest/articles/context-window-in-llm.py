I=lambda n:n
assert fit(chat,120,count=I)==[20,25,40] and fit(chat,120,40,I)==[20,40] and fit(chat,165,count=I)==chat and tokens("a"*40)==10
import random; r=random.Random(8)
for _ in range(500):
    c=[r.randint(1,30) for _ in range(6)]; l=r.randint(30,150); f=fit(c,l,count=I); k=len(f)-1; assert sum(f)<=l and f==[c[0]]+(c[-k:] if k else []) and (k==5 or c[0]+sum(c[-k-1:])>l)

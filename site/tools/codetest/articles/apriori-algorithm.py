import random; r=random.Random(5)
assert {tuple(sorted(k)):v for k,v in groups.items()}=={("bread",):4,("milk",):4,("butter",):3,("bread","milk"):3,("bread","butter"):3} and confidence==1 and abs(lift-1.25)<1e-9 and round(.75/.8,2)==.94
import math; assert math.comb(100,2)==4950 and math.comb(100,3)==161700
for _ in range(200):
    B=[{x for x in "abcdef" if r.random()<.5} for _ in range(8)]; m=r.randint(1,4); t={frozenset(c):sum(set(c)<=b for b in B) for k in range(1,7) for c in combinations("abcdef",k)}
    assert apriori(B,m)=={k:v for k,v in t.items() if v>=m}

assert dbscan(line,1,3)==[0,0,0,-1,1,1,1,1] and set(dbscan(line,6,3))=={0}
import random; r=random.Random(3)
for _ in range(400):
    P=[(r.randint(0,8),r.randint(0,8)) for _ in range(14)]; e,m=r.choice([1,1.5,2]),r.randint(2,4); L=dbscan(P,e,m)
    near=lambda i:[j for j in range(14) if (P[i][0]-P[j][0])**2+(P[i][1]-P[j][1])**2<=e*e]
    core=[i for i in range(14) if len(near(i))>=m]
    # connected parts of the core points, by repeated joining
    comp={i:i for i in core}
    for _ in range(14):
        for i in core:
            for j in near(i):
                if j in comp: comp[i]=comp[j]=min(comp[i],comp[j])
    for i in core:
        for j in core: assert (L[i]==L[j])==(comp[i]==comp[j])
    for i in range(14):
        if i not in core:
            c={L[j] for j in near(i) if j in comp}; assert (L[i] in c) if c else L[i]==-1

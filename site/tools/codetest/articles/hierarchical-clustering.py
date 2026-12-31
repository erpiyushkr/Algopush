D=[1,2,6,9,20]; h=lambda l:[x[0] for x in cluster(D,1,l)[1]]
assert h("single")==[1,3,4,11] and h("complete")==[1,3,8,19] and [sorted(g) for g in cluster(D,2)[0]]==[[1,2,6,9],[20]] and len(cluster(D,4)[0])==4; print(h("average"))
# single linkage heights are the weights of a minimum spanning tree
import random; r=random.Random(2)
for _ in range(200):
    P=r.sample(range(100),7); inn={0}; w=[]
    while len(inn)<7:
        d,j=min((abs(P[i]-P[j]),j) for i in inn for j in range(7) if j not in inn); w.append(d); inn.add(j)
    assert [x[0] for x in cluster(P)[1]]==sorted(w)

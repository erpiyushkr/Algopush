d=[(a-7)**2+(b-6)**2 for (a,b),_ in fruit]; print(d); assert d==[4,2,10,20,26,9] and knn(fruit,(7,6),3)=="apple" and knn(fruit,(8,3),3)=="banana" and knn(fruit,(7,6),1)=="apple"
import random; r=random.Random(4)
for _ in range(300):
    K=[((r.random(),r.random()),r.choice("ab")) for _ in range(9)]; q=(r.random(),r.random())
    ds=[(p[0]-q[0])**2+(p[1]-q[1])**2 for p,_ in K]; near=[K[i][1] for i in range(9) if sum(x<ds[i] for x in ds)<5]; assert knn(K,q,5)==max("ab",key=near.count)

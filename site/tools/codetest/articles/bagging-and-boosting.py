m=[sum(predict(adaboost(xs,ys,k),x)!=y for x,y in zip(xs,ys)) for k in(1,2,3)]; assert m==[3,3,0]
assert min(sum((s if x<l+.5 else -s)!=y for x,y in zip(xs,ys)) for l in range(-1,10) for s in(1,-1))==3
T=[1,1,1,0,0,0]; A=[0,0,1,0,0,0]; print('ok')

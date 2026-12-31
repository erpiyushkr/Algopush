print(round(w,3),round(b,3)); assert round(-b/w,1)==3.7
P=[round(sigmoid(1.5*h-6),2) for h in range(1,7)]; print(P); assert P==[.01,.05,.18,.5,.82,.95]
assert round(math.exp(1.5),1)==4.5 and round(-math.log(.01),1)==4.6 and round(-math.log(.4),2)==.92 and round(4.4817/5.4817,2)==.82
loss=lambda w,b:-sum(math.log(sigmoid(w*h+b)) if y else math.log(1-sigmoid(w*h+b)) for (h,),y in zip(hours,passed))/8
w,b=train(hours,passed,.3,60000)[0][0],train(hours,passed,.3,60000)[1]
for dw in(-.05,0,.05):
    for db in(-.05,0,.05): assert loss(w,b)<=loss(w+dw,b+db)+1e-9
assert round(-b/w,1)==3.7

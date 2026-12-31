s=scores(truth,said); assert [round(100*v,1) for v in s.values()]==[62.5,66.7,50.0,57.1]
l=scores([1]*10+[0]*990,[0]*1000); assert l["accuracy"]==.99 and l["recall"]==0
assert round(2*1*.01/1.01,2)==.02

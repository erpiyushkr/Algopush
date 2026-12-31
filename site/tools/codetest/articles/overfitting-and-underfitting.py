assert [(round(error(measured,measured,k),2),round(error(measured,new,k),2)) for k in(1,2,3,6,12)]==[(0,.61),(.5,.45),(.64,.25),(2.62,1.21),(3.56,2.76)]
assert all(abs(y-min(x,11-x))<=1 for x,y in measured)

import itertools
assert path==["sun","rain","rain","sun"] and round(p,4)==.0224 and len(str(40**20))==33
def prob(h,o):
    q=start[h[0]]*signal[h[0]][o[0]]
    for i in range(1,len(h)): q*=change[h[i-1]][h[i]]*signal[h[i]][o[i]]
    return q
for n in range(1,8):
    for o in itertools.product(["yes","no"],repeat=n):
        b=max(prob(h,o) for h in itertools.product(states,repeat=n)); q,h=viterbi(list(o),states,start,change,signal); assert abs(b-q)<1e-12 and abs(prob(h,o)-b)<1e-12

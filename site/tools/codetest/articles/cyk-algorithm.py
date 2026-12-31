W,P=word_rules,pair_rules
assert cyk("the dog sees a cat".split(),W,P) and not cyk("the dog a cat sees".split(),W,P) and not cyk(["dog"],W,P)
# every sentence of up to 5 words against the list of all sentences the rules can build
import itertools
NP=[(d,n) for d in("the","a") for n in("dog","cat")]; good={a+("sees",)+b for a in NP for b in NP}
for k in range(1,6):
    for w in itertools.product(W,repeat=k): assert cyk(w,W,P)==(w in good)

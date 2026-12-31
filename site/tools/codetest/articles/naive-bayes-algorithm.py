s={c:math.exp(v) for c,v in model.scores("win now").items()}; print({c:round(v,4) for c,v in s.items()}, round(s["spam"]/sum(s.values()),2))
assert abs(s["spam"]-.5*3/12*2/12)<1e-12 and abs(s["normal"]-.5*1/11*2/11)<1e-12 and round(s["spam"],4)==.0208 and round(s["normal"],4)==.0083 and round(s["spam"]/sum(s.values()),2)==.72
assert model.predict("win now")=="spam" and model.predict("lunch meeting")=="normal" and len(model.known)==7

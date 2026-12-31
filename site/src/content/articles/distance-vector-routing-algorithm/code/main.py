def distance_vectors(links):
    """links: {router: {neighbour: cost}}. Returns the lists after every round."""
    routers = sorted(links)
    inf = float("inf")
    now = {r: {t: 0 if t == r else links[r].get(t, inf) for t in routers} for r in routers}
    rounds = [now]
    while True:
        old = rounds[-1]                      # what the neighbours sent
        new = {
            r: {
                t: 0 if t == r else min(cost + old[v][t] for v, cost in links[r].items())
                for t in routers
            }
            for r in routers
        }
        if new == old:
            return rounds
        rounds.append(new)

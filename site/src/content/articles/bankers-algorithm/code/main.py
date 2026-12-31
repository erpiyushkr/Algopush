def safe_order(available, holds, need):
    free = available[:]
    order = []
    done = [False] * len(holds)
    found = True
    while found:
        found = False
        for p in range(len(holds)):
            if not done[p] and all(n <= f for n, f in zip(need[p], free)):
                free = [f + h for f, h in zip(free, holds[p])]
                done[p] = found = True
                order.append(p)
    return order if len(order) == len(holds) else []


def can_grant(p, request, available, holds, need):
    if any(r > n for r, n in zip(request, need[p])):
        raise ValueError("more than the declared maximum")
    if any(r > a for r, a in zip(request, available)):
        return False                       # not free right now
    left = [a - r for a, r in zip(available, request)]
    holds2 = [row[:] for row in holds]
    need2 = [row[:] for row in need]
    holds2[p] = [h + r for h, r in zip(holds[p], request)]
    need2[p] = [n - r for n, r in zip(need[p], request)]
    return bool(safe_order(left, holds2, need2))

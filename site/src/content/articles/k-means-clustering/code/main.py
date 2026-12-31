import random


def k_means(points, k, centres=None, rounds=100):
    """points: list of tuples. Returns the centres and the group of each point."""
    centres = list(centres or random.sample(points, k))

    def distance(p, q):
        return sum((a - b) ** 2 for a, b in zip(p, q))

    groups = None
    for _ in range(rounds):
        new = [min(range(k), key=lambda c: distance(p, centres[c])) for p in points]
        if new == groups:
            break                                  # nobody changed the group
        groups = new
        for c in range(k):
            mine = [p for p, g in zip(points, groups) if g == c]
            if mine:                               # an empty group keeps its centre
                centres[c] = tuple(sum(v) / len(mine) for v in zip(*mine))
    return centres, groups


ages = [(2,), (4,), (5,), (10,), (12,), (15,)]
centres, groups = k_means(ages, 2, centres=[(2,), (4,)])
print([round(c[0], 2) for c in centres])           # [3.67, 12.33]
print(groups)                                      # [0, 0, 0, 1, 1, 1]

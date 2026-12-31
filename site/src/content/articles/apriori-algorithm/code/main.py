from itertools import combinations


def apriori(baskets, minimum):
    """Returns every frequent group with its count."""
    baskets = [frozenset(b) for b in baskets]
    candidates = {frozenset([item]) for basket in baskets for item in basket}
    frequent = {}
    size = 1
    while candidates:
        counts = {c: sum(c <= b for b in baskets) for c in candidates}
        level = {c: n for c, n in counts.items() if n >= minimum}
        frequent.update(level)
        size += 1
        joined = {a | b for a in level for b in level if len(a | b) == size}
        # keep a candidate only if all its smaller parts are frequent
        candidates = {c for c in joined
                      if all(frozenset(p) in level for p in combinations(c, size - 1))}
    return frequent


baskets = [
    {"bread", "milk", "butter"}, {"bread", "milk"}, {"bread", "butter", "eggs"},
    {"milk", "butter", "bread"}, {"milk", "eggs"},
]
groups = apriori(baskets, minimum=3)
for group, count in sorted(groups.items(), key=lambda g: (len(g[0]), sorted(g[0]))):
    print(sorted(group), count)

bread, butter = frozenset(["bread"]), frozenset(["butter"])
confidence = groups[bread | butter] / groups[butter]
lift = confidence / (groups[bread] / len(baskets))
print(f"butter -> bread: confidence {confidence:.0%}, lift {lift:.2f}")

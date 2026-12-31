def cluster(points, groups_wanted=1, linkage="single"):
    """points: list of numbers. Returns the groups and the list of joins."""
    groups = [[p] for p in points]
    joins = []

    def gap(a, b):
        all_pairs = [abs(p - q) for p in a for q in b]
        if linkage == "single":
            return min(all_pairs)
        if linkage == "complete":
            return max(all_pairs)
        return sum(all_pairs) / len(all_pairs)        # average

    while len(groups) > groups_wanted:
        pairs = [(i, j) for i in range(len(groups)) for j in range(i + 1, len(groups))]
        i, j = min(pairs, key=lambda x: gap(groups[x[0]], groups[x[1]]))
        joins.append((gap(groups[i], groups[j]), groups[i], groups[j]))
        groups[i] = groups[i] + groups[j]
        del groups[j]
    return groups, joins


for height, a, b in cluster([1, 2, 6, 9, 20])[1]:
    print(height, a, b)
# 1 [1] [2]
# 3 [6] [9]
# 4 [1, 2] [6, 9]
# 11 [1, 2, 6, 9] [20]

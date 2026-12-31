def kruskal(n, edges):
    """edges: (weight, a, b) with points 0 to n - 1"""
    leader = list(range(n))

    def find(x):
        while leader[x] != x:
            leader[x] = leader[leader[x]]    # shorten the path
            x = leader[x]
        return x

    total, tree = 0, []
    for weight, a, b in sorted(edges):
        ra, rb = find(a), find(b)
        if ra == rb:
            continue                         # would close a circle
        leader[ra] = rb
        total += weight
        tree.append((a, b))
        if len(tree) == n - 1:
            break
    return (total, tree) if len(tree) == n - 1 else None

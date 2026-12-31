def bellman_ford(points, edges, start):
    """edges: (from, to, weight). None means: negative cycle."""
    dist = {p: float("inf") for p in points}
    dist[start] = 0
    for _ in range(len(points)):
        changed = False
        for a, b, w in edges:
            if dist[a] + w < dist[b]:
                dist[b] = dist[a] + w
                changed = True
        if not changed:
            return dist
    return None            # round V still found something better

import heapq


def prim(graph, start):
    """graph: {point: [(weight, neighbour), ...]}, both directions"""
    inside = set()
    heap = [(0, start, None)]
    total, tree = 0, []
    while heap and len(inside) < len(graph):
        weight, point, source = heapq.heappop(heap)
        if point in inside:
            continue                          # an old, dearer entry
        inside.add(point)
        total += weight
        if source is not None:
            tree.append((source, point))
        for w, nxt in graph[point]:
            if nxt not in inside:
                heapq.heappush(heap, (w, nxt, point))
    return (total, tree) if len(inside) == len(graph) else None

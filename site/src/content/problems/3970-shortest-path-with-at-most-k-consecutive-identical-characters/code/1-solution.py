from heapq import heappop, heappush
from math import inf

class Solution:
    def shortestPath(self, n: int, edges: list[list[int]], labels: str, k: int) -> int:
        after = [[] for _ in range(n)]
        for u, v, w in edges:
            after[u].append((v, w))

        shortest = [inf] * n                    # shortest streak seen per node
        heap = [(0, 0, 1)]                      # distance, node, streak
        while heap:
            dist, u, streak = heappop(heap)
            if u == n - 1:
                return dist
            if streak >= shortest[u]:
                continue
            shortest[u] = streak
            for v, w in after[u]:
                s = streak + 1 if labels[v] == labels[u] else 1
                if s <= k and s < shortest[v]:
                    heappush(heap, (dist + w, v, s))
        return -1

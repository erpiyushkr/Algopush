class Solution:
    def minCost(self, n: int, colors: str, edges: list[list[int]]) -> int:
        near = [[] for _ in range(n)]
        for u, v in edges:
            near[u].append(v)
            near[v].append(u)
        parent = [-1] * n
        order = [0]
        for u in order:
            for v in near[u]:
                if v != parent[u]:
                    parent[v] = u
                    order.append(v)
        size, gain = [1] * n, [0] * n
        red = best = 0
        for u in reversed(order):               # children before parents
            if colors[u] == "R":
                red += size[u]
                gain[u] += size[u]
            else:
                gain[u] -= size[u]
            best = max(best, gain[u])
            if u:
                size[parent[u]] += size[u]
                gain[parent[u]] += max(0, gain[u])
        return red - best

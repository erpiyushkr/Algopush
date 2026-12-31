class Solution:
    def minCost(self, n: int, colors: str, edges: list[list[int]]) -> int:
        near = [[] for _ in range(n)]
        for u, v in edges:
            near[u].append(v)
            near[v].append(u)
        parent, size = [-1] * n, [1] * n

        def measure(u: int) -> None:
            for v in near[u]:
                if v != parent[u]:
                    parent[v] = u
                    measure(v)
                    size[u] += size[v]

        measure(0)
        best = float("inf")
        for mask in range(1 << n):
            tops = sum(1 for u in range(n) if mask >> u & 1 and (u == 0 or not mask >> parent[u] & 1))
            if tops <= 1:
                best = min(best, sum(size[u] for u in range(n) if (mask >> u & 1) != (colors[u] == "R")))
        return best

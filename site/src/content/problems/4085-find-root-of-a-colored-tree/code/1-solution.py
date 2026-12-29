class Solution:
    def findColoredRoot(self, edges: list[list[int]], colors: str) -> int:
        n = len(colors)
        color = ["RBW".index(c) for c in colors]
        parents = [0] * n
        degree = [0] * n
        for u, v in edges:
            if color[u] == color[v]:
                return -1
            child = v if (color[u] + 1) % 3 == color[v] else u
            parents[child] += 1
            if parents[child] > 1:
                return -1
            degree[u] += 1
            degree[v] += 1
        root = parents.index(0)
        return root if degree[root] <= 2 else -1

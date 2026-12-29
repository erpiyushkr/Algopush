class Solution:
    def shortestPath(self, n: int, edges: list[list[int]], labels: str, k: int) -> int:
        best = {(0, 1): 0}                      # (node, streak) -> distance
        changed = True
        while changed:
            changed = False
            for (u, streak), dist in list(best.items()):
                for a, v, w in edges:
                    if a != u:
                        continue
                    s = streak + 1 if labels[v] == labels[u] else 1
                    if s <= k and dist + w < best.get((v, s), 10**9):
                        best[v, s] = dist + w
                        changed = True
        return min((d for (v, _), d in best.items() if v == n - 1), default=-1)

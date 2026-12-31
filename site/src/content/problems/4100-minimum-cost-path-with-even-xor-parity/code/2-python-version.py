class Solution:
    def minActivationCost(self, edges: list[list[int]], values: list[int]) -> int:
        links = [[] for _ in values]
        for u, v, c in edges:
            links[u].append((v, c))
            links[v].append((u, c))
        best = -1
        for start in range(len(values)):
            stack = [(start, -1, values[start], 0)]
            while stack:
                v, before, mixed, cost = stack.pop()
                if v != start and bin(mixed).count("1") % 2 == 0 and (best < 0 or cost < best):
                    best = cost
                for w, c in links[v]:
                    if w != before:
                        stack.append((w, v, mixed ^ values[w], cost + c))
        return best

class Solution:
    def minActivationCost(self, edges: list[list[int]], values: list[int]) -> int:
        odd = [bin(x).count("1") % 2 for x in values]
        NONE = float("inf")
        cheap = {}                           # even node: two cheapest edges to odd ones
        best = NONE
        for u, v, c in edges:
            if odd[u] == odd[v]:
                best = min(best, c)
                continue
            even = v if odd[u] else u
            a, b = cheap.get(even, (NONE, NONE))
            cheap[even] = tuple(sorted((a, b, c))[:2])
        for a, b in cheap.values():
            best = min(best, a + b)
        return -1 if best == NONE else best

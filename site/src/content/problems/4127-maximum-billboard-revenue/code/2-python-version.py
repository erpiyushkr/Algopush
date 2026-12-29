from itertools import combinations

class Solution:
    def maxRevenue(self, positions: list[int], revenue: list[int], gap: int, boost: int) -> int:
        n, best = len(positions), 0
        for size in range(1, n + 1):
            for chosen in combinations(range(n), size):
                for digital in (None, *chosen):
                    ok = all(
                        positions[b] - positions[a] >= gap * (2 if digital in (a, b) else 1)
                        for a, b in combinations(chosen, 2)
                    )
                    if ok:
                        total = sum(revenue[i] * (boost if i == digital else 1) for i in chosen)
                        best = max(best, total)
        return best

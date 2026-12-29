class Solution:
    def minCost(self, s: str, cost: list[int]) -> int:
        best = float('inf')

        for keep in set(s):
            # Delete every other letter
            total = sum(c for ch, c in zip(s, cost) if ch != keep)
            best = min(best, total)

        return best

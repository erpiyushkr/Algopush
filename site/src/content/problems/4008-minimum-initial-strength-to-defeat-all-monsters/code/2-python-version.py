class Solution:
    def minInitialStrength(self, monsters: list[int], boosts: list[list[int]]) -> int:
        bonus = [sum(v for l, r, v in boosts if l <= i <= r) for i in range(len(monsters))]

        def wins(strength: int) -> bool:
            for m, b in zip(monsters, bonus):
                if strength + b < m:
                    return False
                strength = max(0, strength - m)
            return True

        lo, hi = 0, sum(monsters)
        while lo < hi:
            mid = (lo + hi) // 2
            if wins(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo

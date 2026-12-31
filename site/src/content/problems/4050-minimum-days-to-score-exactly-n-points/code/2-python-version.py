class Solution:
    def minDays(self, n: int) -> int:
        best = n + n - 1                    # one point every second day
        k = 1
        while k * (k + 1) // 2 <= n:
            rest = n - k * (k + 1) // 2
            best = min(best, k if rest == 0 else k + 1 + self.minDays(rest))
            k += 1
        return best

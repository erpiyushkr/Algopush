class Solution:
    def minDays(self, n: int) -> int:
        days = [0] * (n + 1)                    # with a rest day after each streak
        longest = 0
        for s in range(1, n + 1):
            while (longest + 1) * (longest + 2) // 2 <= s:
                longest += 1
            best = 2 * s                        # only streaks of one day
            for k in range(longest, 0, -1):
                if 2 * s >= best * k:           # shorter streaks cannot win
                    break
                best = min(best, days[s - k * (k + 1) // 2] + k + 1)
            days[s] = best
        return days[n] - 1

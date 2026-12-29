class Solution:
    def rob(self, nums: list[int], colors: list[int]) -> int:
        n, best = len(nums), 0
        for mask in range(1 << n):
            robbed = [mask >> i & 1 for i in range(n)]
            clash = any(
                robbed[i] and robbed[i + 1] and colors[i] == colors[i + 1]
                for i in range(n - 1)
            )
            if not clash:
                best = max(best, sum(x for x, r in zip(nums, robbed) if r))
        return best

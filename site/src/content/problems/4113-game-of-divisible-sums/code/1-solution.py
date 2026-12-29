class Solution:
    def maxDifference(self, nums: list[int]) -> int:
        def lead(total: int, rest: int) -> int:
            return total - rest if total % 3 == 0 else total + rest

        n = len(nums)
        next1 = next2 = 0                   # best[i + 1], best[i + 2]
        for i in range(n - 1, -1, -1):
            best = lead(nums[i], next1)
            if i + 1 < n:
                best = max(best, lead(nums[i] + nums[i + 1], next2))
            next1, next2 = best, next1
        return next1

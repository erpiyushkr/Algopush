class Solution:
    def extremumRatioSum(self, nums: list[int]) -> float:
        n = len(nums)
        parts = [nums[l:r] for l in range(n) for r in range(l + 1, n + 1)]
        return sum(max(p) / min(p) for p in parts)

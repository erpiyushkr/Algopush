class Solution:
    def minOperations(self, nums: list[int]) -> int:
        n, p = len(nums), nums.index(0)
        after = nums[1:] + nums[:1]                      # next element on the circle
        plans = []
        if all(b == (a + 1) % n for a, b in zip(nums, after)):
            plans += [p, n - p + 2]                      # 0 or 2 reversals
        if all(a == (b + 1) % n for a, b in zip(nums, after)):
            plans += [n - p, (p + 1) % n + 1]            # 1 reversal
        return min(plans, default=-1)

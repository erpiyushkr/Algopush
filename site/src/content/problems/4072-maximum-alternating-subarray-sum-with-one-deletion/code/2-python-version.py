class Solution:
    def maxAlternatingSum(self, nums: list[int]) -> int:
        versions = [nums] + [nums[:i] + nums[i + 1:] for i in range(len(nums))]
        best = float("-inf")
        for a in versions:
            for i in range(len(a)):
                total, sign = 0, 1
                for x in a[i:]:
                    total += sign * x
                    sign = -sign
                    best = max(best, total)
        return best

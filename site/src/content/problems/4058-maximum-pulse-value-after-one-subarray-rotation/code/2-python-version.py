class Solution:
    def maxValue(self, nums: list[int]) -> int:
        def pulse(a: list[int]) -> int:
            return sum(a[::2]) - sum(a[1::2])

        best = pulse(nums)
        for l in range(len(nums)):
            for r in range(l + 1, len(nums)):
                best = max(best, pulse(nums[:l] + nums[l + 1:r + 1] + [nums[l]] + nums[r + 1:]))
        return best

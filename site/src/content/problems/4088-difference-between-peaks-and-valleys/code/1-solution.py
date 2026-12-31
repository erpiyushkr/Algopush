class Solution:
    def peakValleyDifference(self, nums: list[int]) -> int:
        result = 0
        for left, x, right in zip(nums, nums[1:], nums[2:]):
            if left < x > right:
                result += x
            elif left > x < right:
                result -= x
        return result

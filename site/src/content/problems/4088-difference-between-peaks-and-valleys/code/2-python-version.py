class Solution:
    def peakValleyDifference(self, nums: list[int]) -> int:
        inner = range(1, len(nums) - 1)
        peaks = [nums[i] for i in inner if nums[i] > max(nums[i - 1], nums[i + 1])]
        valleys = [nums[i] for i in inner if nums[i] < min(nums[i - 1], nums[i + 1])]
        return sum(peaks) - sum(valleys)

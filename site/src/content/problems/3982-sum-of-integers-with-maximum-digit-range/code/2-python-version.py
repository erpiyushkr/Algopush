class Solution:
    def maxDigitRange(self, nums: list[int]) -> int:
        ranges = []
        for x in nums:
            digits = [int(c) for c in str(x)]
            ranges.append(max(digits) - min(digits))
        best = max(ranges)
        return sum(x for x, size in zip(nums, ranges) if size == best)

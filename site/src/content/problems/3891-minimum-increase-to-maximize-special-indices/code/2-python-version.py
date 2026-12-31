from itertools import combinations

class Solution:
    def minIncrease(self, nums: list[int]) -> int:
        inner = range(1, len(nums) - 1)
        for size in range(len(inner), 0, -1):
            costs = [sum(max(0, max(nums[i - 1], nums[i + 1]) + 1 - nums[i])
                         for i in peaks)
                     for peaks in combinations(inner, size)
                     if all(b - a > 1 for a, b in zip(peaks, peaks[1:]))]
            if costs:
                return min(costs)

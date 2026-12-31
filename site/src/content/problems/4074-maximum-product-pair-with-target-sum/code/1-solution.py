class Solution:
    def maxProductPair(self, nums: list[int], target: int) -> list[int]:
        first = {}
        for i, x in enumerate(nums):
            first.setdefault(x, i)
        best, result = float("inf"), [-1, -1]
        for i, x in enumerate(nums):
            if 2 * x > target and x < best and target - x in first:
                best = x                     # closer to the middle
                result = [i, first[target - x]]
        return result

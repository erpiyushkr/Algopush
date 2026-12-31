class Solution:
    def maxProductPair(self, nums: list[int], target: int) -> list[int]:
        best, result = float("-inf"), [-1, -1]
        for i, x in enumerate(nums):
            for j, y in enumerate(nums):
                if x + y == target and x > y and x * y > best:
                    best, result = x * y, [i, j]
        return result

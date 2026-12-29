class Solution:
    def minOperations(self, nums: list[int]) -> int:
        return sum(max(0, a - b) for a, b in zip(nums, nums[1:]))   # sizes of the drops

class Solution:
    def minArraySum(self, nums: list[int]) -> int:
        return sum(min(d for d in nums if x % d == 0) for x in nums)

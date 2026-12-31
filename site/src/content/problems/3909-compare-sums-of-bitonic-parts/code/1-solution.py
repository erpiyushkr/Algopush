class Solution:
    def compareBitonicSums(self, nums: list[int]) -> int:
        balance = 0
        for a, b in zip(nums, nums[1:]):
            balance += a if b > a else -b
        if balance == 0:
            return -1
        return 0 if balance > 0 else 1

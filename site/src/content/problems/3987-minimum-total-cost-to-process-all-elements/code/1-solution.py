class Solution:
    def minimumCost(self, nums: list[int], k: int) -> int:
        c = (sum(nums) + k - 1) // k - 1           # number of refills
        return c * (c + 1) // 2 % (10**9 + 7)

class Solution:
    def maxValidPairSum(self, nums: list[int], k: int) -> int:
        n = len(nums)
        return max(nums[i] + nums[j] for i in range(n) for j in range(i + k, n))

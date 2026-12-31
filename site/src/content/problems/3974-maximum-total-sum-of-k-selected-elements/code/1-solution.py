class Solution:
    def maxSum(self, nums: list[int], k: int, mul: int) -> int:
        nums.sort(reverse=True)
        total = 0
        for i in range(k):
            total += nums[i] * max(mul - i, 1)   # never below 1
        return total

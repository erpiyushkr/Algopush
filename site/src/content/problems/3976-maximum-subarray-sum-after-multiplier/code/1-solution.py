class Solution:
    def maxSubarraySum(self, nums: list[int], k: int) -> int:
        largest = max(nums)
        if largest <= 0:
            return -(-largest // k)                  # rounds towards zero

        cur = best = 0                               # Kadane
        for x in nums:
            cur = max(cur, 0) + x
            best = max(best, cur)
        return best * k

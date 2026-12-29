from itertools import accumulate

class Solution:
    def maxValidPairSum(self, nums: list[int], k: int) -> int:
        # accumulate(..., max) gives the best partner for each right end
        return max(a + b for a, b in zip(accumulate(nums, max), nums[k:]))

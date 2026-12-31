class Solution:
    def firstStableIndex(self, nums: list[int], k: int) -> int:
        low = nums[:]                            # smallest from i to the end
        for i in range(len(nums) - 2, -1, -1):
            low[i] = min(low[i], low[i + 1])
        high = 0                                 # largest from the start to i
        for i, x in enumerate(nums):
            high = max(high, x)
            if high - low[i] <= k:
                return i
        return -1

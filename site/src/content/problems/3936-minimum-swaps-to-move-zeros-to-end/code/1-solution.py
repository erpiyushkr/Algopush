class Solution:
    def minimumSwaps(self, nums: list[int]) -> int:
        m = len(nums) - nums.count(0)
        return nums[:m].count(0)             # zeros in the front part

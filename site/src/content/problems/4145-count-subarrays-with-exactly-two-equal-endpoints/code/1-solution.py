class Solution:
    def countSubarrays(self, nums: list[int]) -> int:
        return len(nums) - len(set(nums))   # every copy after the first one

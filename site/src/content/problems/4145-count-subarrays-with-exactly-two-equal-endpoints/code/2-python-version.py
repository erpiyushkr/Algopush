class Solution:
    def countSubarrays(self, nums: list[int]) -> int:
        total = 0
        for i in range(len(nums)):
            for j in range(i + 1, len(nums)):
                if nums[j] == nums[i]:
                    total += 1
                    break
        return total

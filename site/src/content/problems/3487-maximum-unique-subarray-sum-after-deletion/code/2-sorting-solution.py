class Solution:
    def maxSum(self, nums: List[int]) -> int:
        nums.sort(reverse=True)
        total = nums[0]  # keep at least the largest element

        for i in range(1, len(nums)):
            if nums[i] <= 0:
                break
            if nums[i] != nums[i - 1]:
                total += nums[i]

        return total

class Solution:
    def extremumRatioSum(self, nums: list[int]) -> int:
        total = 0
        for i in range(len(nums)):
            low = high = nums[i]
            for x in nums[i:]:
                low, high = min(low, x), max(high, x)
                total += low // high
        return total

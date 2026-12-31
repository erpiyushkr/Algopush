class Solution:
    def extremumRatioSum(self, nums: list[int]) -> int:
        total = run = previous = 0
        for x in nums:
            run = run + 1 if x == previous else 1
            total += run                # equal subarrays that end here
            previous = x
        return total

from math import gcd

class Solution:
    def countSubarrays(self, nums: list[int]) -> int:
        total = 0
        for i in range(len(nums)):
            a = g = nums[i]
            for x in nums[i:]:
                a, g = a & x, gcd(g, x)
                total += a == g
        return total

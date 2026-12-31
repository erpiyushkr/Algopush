from math import gcd

class Solution:
    def maxPairStrength(self, nums: list[int]) -> int:
        nums = sorted(nums, reverse=True)
        best = 0
        for i, a in enumerate(nums):
            for b in nums[i + 1:]:
                if a * b <= best:            # later partners are even smaller
                    break
                g = gcd(a, b)
                best = max(best, (a // g) * (b // g))
        return best

from itertools import combinations
from math import gcd

class Solution:
    def maxPairStrength(self, nums: list[int]) -> int:
        best = 0
        for a, b in combinations(nums, 2):
            g = gcd(a, b)
            best = max(best, (a // g) * (b // g))
        return best

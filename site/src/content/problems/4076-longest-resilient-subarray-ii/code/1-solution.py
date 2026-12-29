from itertools import groupby
from math import gcd

class Solution:
    def resilientSubarray(self, nums: list[int], k: int) -> int:
        best = 1
        for r, group in groupby(x % k for x in nums):
            m = sum(1 for _ in group)
            p = k // gcd(r, k)                  # gcd(0, k) is k
            best = max(best, 1 + (m - 1) // p * p)
        return best

from math import gcd

class Solution:
    def countSubarrays(self, nums: list[int]) -> int:
        groups = []
        total = 0
        for x in nums:
            groups.append((x, x, 1))            # the subarray [x]
            merged = []
            for a, g, c in groups:
                a, g = a & x, gcd(g, x)
                if merged and merged[-1][0] == a and merged[-1][1] == g:
                    merged[-1] = (a, g, merged[-1][2] + c)
                else:
                    merged.append((a, g, c))
            groups = merged
            total += sum(c for a, g, c in groups if a == g)
        return total

from math import gcd

class Solution:
    def maxValidSplits(self, nums: list[int]) -> int:
        def score(a: list[int]) -> int:
            g = gcd(*a)
            p, cur = 0, a[0]
            while cur != g:                    # first prefix with gcd g
                p += 1
                cur = gcd(cur, a[p])
            q, cur = len(a) - 1, a[-1]
            while cur != g:                    # last suffix with gcd g
                q -= 1
                cur = gcd(cur, a[q])
            return max(0, q - p)

        best = score(nums)
        for i in range(len(nums)):
            best = max(best, score(nums[:i] + nums[i + 1:]))
        return best

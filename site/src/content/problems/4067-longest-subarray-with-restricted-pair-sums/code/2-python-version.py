from itertools import combinations

class Solution:
    def maxSubarray(self, nums: list[int]) -> int:
        n, best = len(nums), 0
        for l in range(n):
            for r in range(l + 1, n + 1):
                # in sorted order, only the two smaller ones can form the third
                triples = combinations(sorted(nums[l:r]), 3)
                if all(a + b != c for a, b, c in triples):
                    best = max(best, r - l)
        return best

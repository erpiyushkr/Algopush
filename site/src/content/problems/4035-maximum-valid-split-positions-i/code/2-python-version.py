from math import gcd

class Solution:
    def maxValidSplits(self, nums: list[int]) -> int:
        def score(a: list[int]) -> int:
            return sum(gcd(*a[:i]) == gcd(*a[i:]) for i in range(1, len(a)))

        smaller = [nums[:i] + nums[i + 1:] for i in range(len(nums))]
        return max(map(score, [nums] + smaller))

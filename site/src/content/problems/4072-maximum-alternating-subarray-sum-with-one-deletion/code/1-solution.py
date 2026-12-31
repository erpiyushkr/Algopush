class Solution:
    def maxAlternatingSum(self, nums: list[int]) -> int:
        NONE = float("-inf")
        plus0 = minus0 = plus1 = minus1 = NONE
        old_plus = old_minus = best = NONE      # from two positions back
        for x in nums:
            p0, m0 = x + max(0, minus0), plus0 - x
            p1, m1 = x + max(minus1, old_minus), max(plus1, old_plus) - x
            old_plus, old_minus = plus0, minus0
            plus0, minus0, plus1, minus1 = p0, m0, p1, m1
            best = max(best, p0, m0, p1, m1)
        return best

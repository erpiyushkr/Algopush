class Solution:
    def maxEqualAdjacentPairs(self, nums: list[int]) -> int:
        def equal_pairs(a: list[int]) -> int:
            return sum(x == y for x, y in zip(a, a[1:]))

        best = equal_pairs(nums)
        for x in set(nums):
            for y in set(nums):
                best = max(best, equal_pairs([y if v == x else v for v in nums]))
        return best

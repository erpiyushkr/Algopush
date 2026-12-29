from collections import defaultdict

class Solution:
    def countSpecialIntegers(self, nums: list[int]) -> int:
        where = defaultdict(list)
        for i, x in enumerate(nums):
            where[x].append(i)

        def spaced(p: list[int]) -> bool:
            return len(p) >= 3 and p == list(range(p[0], p[-1] + 1, p[1] - p[0]))

        return sum(map(spaced, where.values()))

from collections import defaultdict

class Solution:
    def countSpecialIntegers(self, nums: list[int]) -> int:
        at = defaultdict(list)
        for i, x in enumerate(nums):
            at[x].append(i)
        return sum(len(p) == 3 and p[0] + p[2] == 2 * p[1] for p in at.values())

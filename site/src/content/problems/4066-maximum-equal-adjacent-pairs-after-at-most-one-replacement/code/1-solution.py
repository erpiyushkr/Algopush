from collections import Counter
from itertools import pairwise

class Solution:
    def maxEqualAdjacentPairs(self, nums: list[int]) -> int:
        equal = 0
        count = Counter()
        for a, b in pairwise(nums):
            if a == b:
                equal += 1
            else:
                count[min(a, b), max(a, b)] += 1
        return equal + max(count.values(), default=0)

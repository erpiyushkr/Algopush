from collections import Counter
from itertools import combinations

class Solution:
    def maximumWidth(self, planks: list[int]) -> int:
        count = Counter(planks)
        width = Counter(count)                        # target height -> planks
        for a, c in count.items():
            width[2 * a] += c // 2
        for (a, ca), (b, cb) in combinations(count.items(), 2):
            width[a + b] += min(ca, cb)
        return max(width.values())

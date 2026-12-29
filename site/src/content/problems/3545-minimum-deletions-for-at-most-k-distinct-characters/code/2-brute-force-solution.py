from itertools import combinations
from collections import Counter

class Solution:
    def minDeletion(self, s: str, k: int) -> int:
        freq = Counter(s)
        distinct = list(freq.keys())
        min_del = float('inf')

        for r in range(0, k+1):
            for subset in combinations(distinct, r):
                current = sum(freq[c] for c in subset)
                min_del = min(min_del, len(s) - current)

        return min_del

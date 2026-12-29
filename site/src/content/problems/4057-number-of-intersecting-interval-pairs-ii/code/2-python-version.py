from itertools import combinations

class Solution:
    def countIntersectingIntervals(self, intervals: list[list[int]]) -> int:
        return sum(
            max(a[0], b[0]) <= min(a[1], b[1])
            for a, b in combinations(intervals, 2)
        )

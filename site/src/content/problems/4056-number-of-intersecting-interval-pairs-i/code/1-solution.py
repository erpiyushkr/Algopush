from itertools import combinations

class Solution:
    def countIntersectingIntervals(self, intervals: list[list[int]]) -> int:
        return sum(max(a, c) <= min(b, d)
                   for (a, b), (c, d) in combinations(intervals, 2))

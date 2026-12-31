from bisect import bisect_left

class Solution:
    def countIntersectingIntervals(self, intervals: list[list[int]]) -> int:
        n = len(intervals)
        ends = sorted(end for _, end in intervals)
        apart = sum(bisect_left(ends, start) for start, _ in intervals)
        return n * (n - 1) // 2 - apart

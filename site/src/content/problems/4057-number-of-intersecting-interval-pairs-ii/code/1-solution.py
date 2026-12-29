class Solution:
    def countIntersectingIntervals(self, intervals: list[list[int]]) -> int:
        n = len(intervals)
        starts = sorted(a for a, _ in intervals)
        ends = sorted(b for _, b in intervals)
        apart = j = 0                     # j intervals end before this start
        for start in starts:
            while ends[j] < start:
                j += 1
            apart += j
        return n * (n - 1) // 2 - apart

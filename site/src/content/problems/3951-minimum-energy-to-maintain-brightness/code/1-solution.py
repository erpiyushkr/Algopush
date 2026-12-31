class Solution:
    def minEnergy(self, n: int, brightness: int, intervals: list[list[int]]) -> int:
        bulbs = (brightness + 2) // 3
        time, last = 0, -1                           # last covered moment
        for start, end in sorted(intervals):
            start = max(start, last + 1)
            if start <= end:
                time += end - start + 1
                last = end
        return bulbs * time

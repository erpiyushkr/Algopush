class Solution:
    def filterOccupiedIntervals(self, occupiedIntervals: list[list[int]], freeStart: int, freeEnd: int) -> list[list[int]]:
        merged = []
        for a, b in sorted(occupiedIntervals):
            if merged and a <= merged[-1][1] + 1:
                merged[-1][1] = max(merged[-1][1], b)
            else:
                merged.append([a, b])

        answer = []
        for a, b in merged:
            for lo, hi in (a, min(b, freeStart - 1)), (max(a, freeEnd + 1), b):
                if lo <= hi:
                    answer.append([lo, hi])
        return answer

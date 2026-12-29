class Solution:
    def maximumGap(self, skill: str, station: str) -> int:
        first, j = [], -1
        for c in skill:
            j = station.index(c, j + 1)              # earliest station
            first.append(j)

        best, j = 0, len(station)
        for i in range(len(skill) - 1, 0, -1):
            j = station.rindex(skill[i], 0, j)       # latest station
            best = max(best, j - first[i - 1])
        return best

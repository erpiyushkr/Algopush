from itertools import combinations

class Solution:
    def maximumGap(self, skill: str, station: str) -> int:
        best = 0
        for chosen in combinations(range(len(station)), len(skill)):
            if all(station[j] == c for j, c in zip(chosen, skill)):
                gaps = [b - a for a, b in zip(chosen, chosen[1:])]
                best = max(best, max(gaps, default=0))
        return best

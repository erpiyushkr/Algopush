from itertools import combinations

class Solution:
    def minLights(self, lights: list[int]) -> int:
        n = len(lights)
        lit = {p for i, v in enumerate(lights) if v for p in range(i - v, i + v + 1)}
        for size in range(n + 1):
            for new in combinations(range(n), size):
                extra = {p for j in new for p in (j - 1, j, j + 1)}
                if all(p in lit or p in extra for p in range(n)):
                    return size

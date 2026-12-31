from itertools import combinations

class Solution:
    def minGenerations(self, points: list[list[int]], target: list[int]) -> int:
        known = {tuple(p) for p in points}
        generation = 0
        while tuple(target) not in known:
            made = {tuple((a + b) // 2 for a, b in zip(p, q))
                    for p, q in combinations(known, 2)}
            if made <= known:
                return -1
            known |= made
            generation += 1
        return generation

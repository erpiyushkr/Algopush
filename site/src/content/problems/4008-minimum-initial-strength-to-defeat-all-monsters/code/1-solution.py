from itertools import accumulate

class Solution:
    def minInitialStrength(self, monsters: list[int], boosts: list[list[int]]) -> int:
        change = [0] * (len(monsters) + 1)       # difference array
        for l, r, v in boosts:
            change[l] += v
            change[r + 1] -= v
        bonus = list(accumulate(change))

        need = 0                                 # strength needed before monster i
        for i in range(len(monsters) - 1, -1, -1):
            if need > 0:
                need += monsters[i]
            else:
                need = max(0, monsters[i] - bonus[i])
        return need

from itertools import product

class Solution:
    def maxScore(self, parent: list[int], op: list[int], score: list[int]) -> int:
        n = len(parent)
        kids = [[j for j in range(n) if parent[j] == i] for i in range(n)]
        options = [
            (k if op[i] else k + [-1]) if k else [-1]
            for i, k in enumerate(kids)
        ]
        best = None
        for cleared in product(*options):
            total = 0
            for i in range(n):
                node, alive = i, True
                while node != -1:
                    if node in cleared:
                        alive = False
                    node = parent[node]
                total += score[i] if alive else 0
            best = total if best is None else max(best, total)
        return best

from collections import defaultdict
from itertools import accumulate

class Solution:
    def countLocalMaximums(self, matrix: list[list[int]]) -> int:
        m, n = len(matrix), len(matrix[0])
        cells = defaultdict(list)
        for r, row in enumerate(matrix):
            for c, x in enumerate(row):
                if x:
                    cells[x].append((r, c))

        count = 0
        for x, places in cells.items():
            P = [[0] * (n + 1)]                  # number of cells above x
            for row in matrix:
                line = accumulate((v > x for v in row), initial=0)
                P.append([a + b for a, b in zip(P[-1], line)])
            for r, c in places:
                top, bottom = max(0, r - x), min(m, r + x + 1)
                left, right = max(0, c - x), min(n, c + x + 1)
                greater = (P[bottom][right] - P[top][right]
                           - P[bottom][left] + P[top][left])
                for i in (r - x, r + x):
                    for j in (c - x, c + x):
                        if 0 <= i < m and 0 <= j < n:
                            greater -= matrix[i][j] > x
                count += greater == 0
        return count

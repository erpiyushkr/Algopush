class Solution:
    def maxArea(self, mat: list[list[int]]) -> int:
        m, n = len(mat), len(mat[0])
        for k in range(min(m, n), 0, -1):
            squares = []
            for r in range(m - k + 1):
                for c in range(n - k + 1):
                    cells = {(i, j) for i in range(r, r + k) for j in range(c, c + k)}
                    if all(mat[i][j] for i, j in cells):
                        squares.append(cells)
            for i, first in enumerate(squares):
                if any(not first & second for second in squares[:i]):
                    return k * k
        return 0

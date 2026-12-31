class Solution:
    def cyclicShift(self, n: int, grid: list[list[int]], rowShift: list[int], colShift: list[int]) -> list[list[int]]:
        result = [[0] * n for _ in range(n)]
        for i in range(n):
            for j in range(n):
                r = (i + colShift[j]) % n       # row before the column shift
                c = (j + rowShift[r]) % n       # column before the row shift
                result[i][j] = grid[r][c]
        return result

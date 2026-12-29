class Solution:
    def minCost(self, grid: list[list[int]]) -> int:
        m, n = len(grid), len(grid[0])

        def walk(i: int, j: int, value: int) -> int:
            value ^= grid[i][j]
            if i == m - 1 and j == n - 1:
                return value
            results = []
            if i + 1 < m:
                results.append(walk(i + 1, j, value))
            if j + 1 < n:
                results.append(walk(i, j + 1, value))
            return min(results)

        return walk(0, 0, 0)

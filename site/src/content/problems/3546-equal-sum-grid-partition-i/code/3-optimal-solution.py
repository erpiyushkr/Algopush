class Solution:
    def canPartitionGrid(self, grid: List[List[int]]) -> bool:
        if not grid or not grid[0]:
            return False

        m, n = len(grid), len(grid[0])
        total = 0
        row_sums = [0] * m
        col_sums = [0] * n

        for i in range(m):
            for j in range(n):
                row_sums[i] += grid[i][j]
                col_sums[j] += grid[i][j]
                total += grid[i][j]

        if total % 2 != 0:
            return False
        target = total // 2

        # Check horizontal cuts
        current = 0
        for i in range(m):
            current += row_sums[i]
            if current == target and i != m - 1:
                return True

        # Check vertical cuts
        current = 0
        for j in range(n):
            current += col_sums[j]
            if current == target and j != n - 1:
                return True

        return False

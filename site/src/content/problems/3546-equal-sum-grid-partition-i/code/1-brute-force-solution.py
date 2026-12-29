class Solution:
    def canPartitionGrid(self, grid: List[List[int]]) -> bool:
        total = sum(num for row in grid for num in row)
        if total % 2 != 0: return False
        target, m, n = total//2, len(grid), len(grid[0])

        # Horizontal checks
        if m > 1:
            current = 0
            for i in range(m-1):
                current += sum(grid[i])
                if current == target: return True

        # Vertical checks
        if n > 1:
            current = 0
            for j in range(n-1):
                current += sum(row[j] for row in grid)
                if current == target: return True

        return False

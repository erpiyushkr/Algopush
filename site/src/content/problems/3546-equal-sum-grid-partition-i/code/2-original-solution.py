class Solution:
    def canPartitionGrid(self, grid: List[List[int]]) -> bool:
        total = sum(num for row in grid for num in row)

        if total % 2 != 0:
            return False

        target = total // 2
        current = 0

        # Check horizontal cuts
        for i in range(len(grid)):
            current += sum(grid[i])
            if current == target and i != len(grid)-1:
                return True

        # Check vertical cuts
        if len(grid[0]) == 1:
            return False

        col_sums = [sum(row[j] for row in grid) for j in range(len(grid[0]))]
        current_col = 0

        for j in range(len(col_sums)):
            current_col += col_sums[j]
            if current_col == target and j != len(col_sums)-1:
                return True

        return False

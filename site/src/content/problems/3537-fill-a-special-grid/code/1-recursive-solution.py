class Solution:
    def specialGrid(self, N: int) -> List[List[int]]:
        size = 2 ** N
        grid = [[0] * size for _ in range(size)]
        self.fill(grid, 0, 0, size, 0)
        return grid

    def fill(self, grid, x, y, size, start):
        if size == 1:
            grid[x][y] = start
            return

        half = size // 2
        quarter = (size * size) // 4

        self.fill(grid, x, y + half, half, start)          # Top-right
        self.fill(grid, x + half, y + half, half, start + quarter) # Bottom-right
        self.fill(grid, x + half, y, half, start + 2*quarter)  # Bottom-left
        self.fill(grid, x, y, half, start + 3*quarter)      # Top-left

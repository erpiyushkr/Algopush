class Solution:
    def colorGrid(self, n: int, m: int, sources: list[list[int]]) -> list[list[int]]:
        grid = [[0] * m for _ in range(n)]
        queue = []
        for r, c, color in sorted(sources, key=lambda s: -s[2]):
            grid[r][c] = color
            queue.append((r, c))
        for r, c in queue:                       # the list grows while we read it
            for x, y in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                if 0 <= x < n and 0 <= y < m and grid[x][y] == 0:
                    grid[x][y] = grid[r][c]
                    queue.append((x, y))
        return grid

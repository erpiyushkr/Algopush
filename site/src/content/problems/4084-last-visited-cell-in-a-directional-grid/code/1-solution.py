class Solution:
    def lastVisitedCell(self, grid: list[list[str]]) -> list[int]:
        step = {'U': (-1, 0), 'D': (1, 0), 'L': (0, -1), 'R': (0, 1)}
        m, n = len(grid), len(grid[0])
        visited = [[False] * n for _ in range(m)]
        r = c = 0
        while True:
            visited[r][c] = True
            dr, dc = step[grid[r][c]]
            nr, nc = r + dr, c + dc
            if not (0 <= nr < m and 0 <= nc < n) or visited[nr][nc]:
                return [r, c]
            r, c = nr, nc

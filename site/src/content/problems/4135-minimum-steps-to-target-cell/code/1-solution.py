from collections import deque

class Solution:
    def minStepsToTarget(self, grid: list[list[int]], target: list[int]) -> int:
        m, n = len(grid), len(grid[0])
        moves = [(-1, 0), (0, 1), (1, 0), (0, -1)]     # up, right, down, left
        dist = [[0] * n for _ in range(m)]
        q = deque()

        for r in range(m):
            for c in range(n):
                for d, (dr, dc) in enumerate(moves):
                    inside = 0 <= r + dr < m and 0 <= c + dc < n
                    if not inside and grid[r][c] >> d & 1 and dist[r][c] == 0:
                        dist[r][c] = 1
                        q.append((r, c))

        while q:
            r, c = q.popleft()
            for d, (dr, dc) in enumerate(moves):
                x, y = r + dr, c + dc
                if not grid[r][c] >> d & 1:
                    continue
                if 0 <= x < m and 0 <= y < n and dist[x][y] == 0:
                    dist[x][y] = dist[r][c] + 1
                    q.append((x, y))

        return dist[target[0]][target[1]] or -1

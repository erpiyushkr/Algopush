class Solution:
    def minStepsToTarget(self, grid: list[list[int]], target: list[int]) -> int:
        m, n, far = len(grid), len(grid[0]), float('inf')
        moves = {1: (-1, 0), 2: (0, 1), 4: (1, 0), 8: (0, -1)}
        dist = {(r, c): far for r in range(m) for c in range(n)}
        changed = True
        while changed:
            changed = False
            for (r, c), old in list(dist.items()):
                best = old
                for bit, (dr, dc) in moves.items():
                    if grid[r][c] & bit:
                        best = min(best, dist.get((r + dr, c + dc), 0) + 1)
                if best < old:
                    dist[r, c] = best
                    changed = True
        answer = dist[tuple(target)]
        return -1 if answer == far else answer

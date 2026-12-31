from heapq import heappop, heappush

class Solution:
    def minCost(self, grid: list[list[int]], k: int) -> int:
        m, n = len(grid), len(grid[0])
        heap, seen = [(grid[0][0], 0, 0, -1, 0)], set()
        while heap:
            cost, r, c, last, turns = heappop(heap)
            if (r, c) == (m - 1, n - 1):
                return cost
            if (r, c, last, turns) in seen:
                continue
            seen.add((r, c, last, turns))
            for d, (dr, dc) in enumerate(((0, 1), (1, 0), (0, -1), (-1, 0))):
                used = turns + (last not in (-1, d))
                if used <= k and 0 <= r + dr < m and 0 <= c + dc < n:
                    heappush(heap, (cost + grid[r + dr][c + dc], r + dr, c + dc, d, used))
        return -1

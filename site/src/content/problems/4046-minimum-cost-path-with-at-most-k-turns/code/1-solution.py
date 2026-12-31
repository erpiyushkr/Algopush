class Solution:
    def minCost(self, grid: list[list[int]], k: int) -> int:
        m, n = len(grid), len(grid[0])
        if m == n == 1:
            return grid[0][0]
        FAR = float("inf")

        def sweep(costs, start):
            # one straight piece along a line, in both directions
            result = [FAR] * len(costs)
            for order in (range(len(costs)), range(len(costs) - 1, -1, -1)):
                run = FAR
                for i in order:
                    arrive = run + costs[i]
                    result[i] = min(result[i], arrive)
                    run = min(arrive, start[i])
            return result

        columns = list(zip(*grid))
        # H is stored by rows, V by columns
        H = [[FAR] * n for _ in range(m)]
        V = [[FAR] * m for _ in range(n)]
        H[0][0] = V[0][0] = grid[0][0]
        best = FAR
        for _ in range(k + 1):
            H, V = ([sweep(row, start) for row, start in zip(grid, zip(*V))],
                    [sweep(col, start) for col, start in zip(columns, zip(*H))])
            best = min(best, H[-1][-1], V[-1][-1])
        return -1 if best == FAR else best

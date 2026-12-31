class Solution:
    def maxScore(self, grid: list[list[int]]) -> int:
        m, n = len(grid), len(grid[0])

        def line(cells) -> int:              # best piece with two or more cells
            run, best = 0, float("-inf")
            for i, x in enumerate(cells):
                if i > 0:
                    best = max(best, run + x)
                run = max(run, 0) + x
            return best

        best = max(map(line, grid))
        best = max(best, max(map(line, zip(*grid))))
        inner = (x for row in grid[1:-1] for x in row[1:-1])
        return max(best, max(inner, default=best))

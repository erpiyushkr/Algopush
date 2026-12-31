class Solution:
    def maxScore(self, grid: list[list[int]]) -> int:
        m, n = len(grid), len(grid[0])

        def paths(r: int, c: int, step: int, goal: int):
            if (r, c) == (goal, n - 1):
                yield {(r, c)}
            if r != goal:
                yield from (p | {(r, c)} for p in paths(r + step, c, step, goal))
            if c < n - 1:
                yield from (p | {(r, c)} for p in paths(r, c + 1, step, goal))

        second = list(paths(m - 1, 0, -1, 0))
        return max(sum(grid[r][c] for r, c in p & q)
                   for p in paths(0, 0, 1, m - 1) for q in second)

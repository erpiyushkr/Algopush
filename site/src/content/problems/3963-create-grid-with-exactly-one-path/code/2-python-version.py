class Solution:
    def createGrid(self, m: int, n: int) -> list[str]:
        grid = [["#"] * n for _ in range(m)]
        r = c = 0
        grid[0][0] = "."
        while (r, c) != (m - 1, n - 1):
            if c < n - 1 and (c <= r or r == m - 1):
                c += 1
            else:
                r += 1
            grid[r][c] = "."
        return ["".join(row) for row in grid]

class Solution:
    def maxArea(self, mat: list[list[int]]) -> int:
        m, n = len(mat), len(mat[0])
        # rows and columns of the corners, grouped by the largest side
        corners = [[] for _ in range(min(m, n) + 1)]
        above = [0] * (n + 1)
        for r in range(m):
            row = [0] * (n + 1)
            for c in range(n):
                if mat[r][c]:
                    row[c + 1] = 1 + min(above[c], above[c + 1], row[c])
                    corners[row[c + 1]].append((r, c))
            above = row
        top = left = float("inf")
        bottom = right = float("-inf")
        for k in range(min(m, n), 0, -1):
            for r, c in corners[k]:
                top, bottom = min(top, r), max(bottom, r)
                left, right = min(left, c), max(right, c)
            if bottom - top >= k or right - left >= k:
                return k * k
        return 0

class Solution:
    def countLocalMaximums(self, matrix: list[list[int]]) -> int:
        m, n = len(matrix), len(matrix[0])

        def is_max(r: int, c: int) -> bool:
            x = matrix[r][c]
            for i in range(max(0, r - x), min(m, r + x + 1)):
                for j in range(max(0, c - x), min(n, c + x + 1)):
                    corner = abs(i - r) == x and abs(j - c) == x
                    if not corner and matrix[i][j] > x:
                        return False
            return x > 0

        return sum(is_max(r, c) for r in range(m) for c in range(n))

class Solution:
    def minBishopMoves(self, source: list[int], target: list[int]) -> int:
        rows = abs(source[0] - target[0])
        cols = abs(source[1] - target[1])
        if (rows + cols) % 2:           # different colours
            return -1
        return 1 if rows == cols else 2

class Solution:
    def minQueenMoves(self, source: list[int], target: list[int]) -> int:
        rows = abs(source[0] - target[0])
        cols = abs(source[1] - target[1])
        if rows == cols == 0:
            return 0
        if rows == 0 or cols == 0 or rows == cols:   # one straight line
            return 1
        return 2

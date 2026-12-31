class Solution:
    def maxDistance(self, moves: str) -> int:
        corners = ("UR", "UL", "DR", "DL")
        return max(sum(1 if c in good + "_" else -1 for c in moves) for good in corners)

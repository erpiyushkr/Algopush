class Solution:
    def minRange(self, a: int, b: int, c: int) -> int:
        low, mid, high = sorted((a, b, c))
        return min(high - low, mid)

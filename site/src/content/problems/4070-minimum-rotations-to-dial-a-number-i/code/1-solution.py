class Solution:
    def minRotations(self, s: str) -> int:
        total = at = 0
        for digit in map(int, s):
            d = abs(digit - at)
            total += min(d, 10 - d)
            at = digit
        return total

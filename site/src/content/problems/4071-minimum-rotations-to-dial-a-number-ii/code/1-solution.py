class Solution:
    def minRotations(self, n: int, s: str) -> int:
        def dist(a: int, b: int) -> int:
            d = abs(a - b)
            return min(d, 10 - d)

        last = int(s[-1])
        prev = total = saving = 0
        for digit in map(int, s):
            total += dist(prev, digit)
            # reverse the suffix starting here: enter it at the last digit
            saving = max(saving, dist(prev, digit) - dist(prev, last))
            prev = digit
        return total - saving

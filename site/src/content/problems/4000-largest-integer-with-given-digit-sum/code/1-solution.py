class Solution:
    def largestInteger(self, n: int, s: int) -> int:
        if s > 9 * n:
            return -1
        number = 0
        for _ in range(n):
            d = min(9, s)                    # the largest digit that fits
            number = number * 10 + d
            s -= d
        return number

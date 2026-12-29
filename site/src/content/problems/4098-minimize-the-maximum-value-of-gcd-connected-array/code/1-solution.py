class Solution:
    def minimumMaxValue(self, n: int, index: int, value: int) -> int:
        if value == 1:
            return -1

        p = value  # smallest prime factor
        d = 2
        while d * d <= value:
            if value % d == 0:
                p = d
                break
            d += 1

        if index > (value - p) // 2:
            return -1

        right = n - 1 - index
        if right == 0:
            return value
        return value + p + 2 * (right - 1)

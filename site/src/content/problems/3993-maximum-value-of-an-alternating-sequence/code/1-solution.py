class Solution:
    def maximumValue(self, n: int, s: int, m: int) -> int:
        if n == 1:
            return s
        climbs = n // 2
        return s + climbs * m - (climbs - 1)      # one step down between climbs

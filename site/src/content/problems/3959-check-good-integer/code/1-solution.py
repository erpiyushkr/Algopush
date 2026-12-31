class Solution:
    def checkGoodInteger(self, n: int) -> bool:
        total = 0
        while n > 0:
            n, d = divmod(n, 10)
            total += d * (d - 1)       # square minus digit
        return total >= 50

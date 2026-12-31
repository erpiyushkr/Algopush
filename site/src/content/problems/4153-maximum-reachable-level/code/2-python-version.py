class Solution:
    def maxLevel(self, x: int, fastRate: int, slowRate: int, t: int) -> int:
        while x < 100:
            price = fastRate if x < 70 else slowRate
            if t < price:
                break
            t -= price
            x += 1
        return x

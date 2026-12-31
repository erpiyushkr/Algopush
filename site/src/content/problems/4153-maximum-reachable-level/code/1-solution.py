class Solution:
    def maxLevel(self, x: int, fastRate: int, slowRate: int, t: int) -> int:
        fast = min(max(0, 70 - x), t // fastRate)
        x += fast
        t -= fast * fastRate
        if x >= 70:                      # only after level 70
            x = min(100, x + t // slowRate)
        return x

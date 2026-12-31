class Solution:
    def rearrangeString(self, s: str, x: str, y: str) -> str:
        middle = "".join(c for c in s if c != x and c != y)
        return y * s.count(y) + middle + x * s.count(x)

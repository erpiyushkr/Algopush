class Solution:
    def rearrangeString(self, s: str, x: str, y: str) -> str:
        return "".join(sorted(s, key=lambda c: (c == x) - (c == y)))

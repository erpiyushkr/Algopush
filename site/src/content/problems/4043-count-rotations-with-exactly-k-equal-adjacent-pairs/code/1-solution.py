class Solution:
    def countRotations(self, s: str, k: int) -> int:
        n = len(s)
        c = sum(s[i - 1] == s[i] for i in range(n))   # s[-1] is the last letter
        if k == c:
            return n - c
        if k == c - 1:
            return c
        return 0

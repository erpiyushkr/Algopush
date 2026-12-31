class Solution:
    def countValidSubstrings(self, s: str) -> int:
        n = len(s)
        return sum("abc" not in s[l:r] for l in range(n) for r in range(l + 1, n + 1))

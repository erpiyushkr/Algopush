class Solution:
    def longestBalanced(self, s: str) -> int:
        def longest(t: list[str]) -> int:
            n = len(t)
            return max(j - i for i in range(n + 1) for j in range(i, n + 1)
                       if 2 * t[i:j].count("1") == j - i)

        best = longest(list(s))
        for i in range(len(s)):
            for j in range(i):
                if s[i] != s[j]:
                    t = list(s)
                    t[i], t[j] = t[j], t[i]
                    best = max(best, longest(t))
        return best

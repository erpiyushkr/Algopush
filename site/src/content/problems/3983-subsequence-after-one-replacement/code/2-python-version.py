class Solution:
    def canMakeSubsequence(self, s: str, t: str) -> bool:
        def fits(word: str) -> bool:
            rest = iter(t)
            return all(c in rest for c in word)     # moves through t once

        options = [s] + [s[:i] + c + s[i + 1:] for i in range(len(s)) for c in set(t)]
        return any(map(fits, options))

from itertools import product

class Solution:
    def minFlips(self, s: str) -> int:
        def contains(text, pattern: str) -> bool:
            rest = iter(text)
            return all(c in rest for c in pattern)

        return min(sum(a != b for a, b in zip(s, t))
                   for t in product("01", repeat=len(s))
                   if not contains(t, "011") and not contains(t, "110"))

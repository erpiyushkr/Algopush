from collections import Counter

class Solution:
    def sortVowels(self, s: str) -> str:
        count = Counter(c for c in s if c in "aeiou")
        rank = sorted(count, key=lambda c: (-count[c], s.index(c)))
        order = iter("".join(c * count[c] for c in rank))
        return "".join(next(order) if c in "aeiou" else c for c in s)

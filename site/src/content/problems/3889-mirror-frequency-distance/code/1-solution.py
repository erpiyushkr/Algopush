from collections import Counter

class Solution:
    def mirrorFrequency(self, s: str) -> int:
        count = Counter(s)
        pairs = list(zip("abcdefghijklm", "zyxwvutsrqpon")) + list(zip("01234", "98765"))
        return sum(abs(count[a] - count[b]) for a, b in pairs)

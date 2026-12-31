from collections import Counter

class Solution:
    def calculateScore(self, word: str, chars: str, limits: list[int]) -> int:
        count = Counter(word)
        return sum(min(count[c], limit) for c, limit in zip(chars, limits))

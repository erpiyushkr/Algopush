class Solution:
    def calculateScore(self, word: str, chars: str, limits: list[int]) -> int:
        left = dict(zip(chars, limits))
        score = 0
        for c in word:
            if left.get(c, 0) > 0:
                left[c] -= 1
                score += 1
        return score

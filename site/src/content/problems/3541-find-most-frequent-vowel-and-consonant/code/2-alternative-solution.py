class Solution:
    def maxFreqSum(self, s: str) -> int:
        freq = {}
        for c in s:
            freq[c] = freq.get(c, 0) + 1

        max_vowel = max_cons = 0
        for c, count in freq.items():
            if c in {'a', 'e', 'i', 'o', 'u'}:
                max_vowel = max(max_vowel, count)
            else:
                max_cons = max(max_cons, count)
        return max_vowel + max_cons

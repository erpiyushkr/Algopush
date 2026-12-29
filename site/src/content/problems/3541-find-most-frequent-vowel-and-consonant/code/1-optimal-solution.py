class Solution:
    def maxFreqSum(self, s: str) -> int:
        freq = [0] * 26
        for c in s:
            freq[ord(c) - ord('a')] += 1

        max_vowel = max_cons = 0
        for i in range(26):
            c = chr(ord('a') + i)
            if c in {'a', 'e', 'i', 'o', 'u'}:
                max_vowel = max(max_vowel, freq[i])
            else:
                max_cons = max(max_cons, freq[i])
        return max_vowel + max_cons

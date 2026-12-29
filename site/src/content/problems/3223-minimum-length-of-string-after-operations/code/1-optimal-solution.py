class Solution:
    def minimumLength(self, s: str) -> int:
        freq = [0] * 26
        for c in s:
            freq[ord(c) - ord('a')] += 1

        return sum(2 if c % 2 == 0 else 1 for c in freq if c > 0)

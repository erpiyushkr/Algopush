class Solution:
    def maxDifference(self, s: str) -> int:
        freq = {}
        for c in s:
            freq[c] = freq.get(c, 0) + 1

        odd_freq = []
        even_freq = []
        for count in freq.values():
            if count % 2 == 1:
                odd_freq.append(count)
            else:
                even_freq.append(count)

        return max(odd_freq) - min(even_freq)

class Solution:
    def maxDifference(self, s: str) -> int:
        freq = [0] * 26
        for c in s:
            freq[ord(c) - ord('a')] += 1

        max_odd = -10**9
        min_even = 10**9

        for count in freq:
            if count == 0:
                continue
            if count % 2 == 1:
                if count > max_odd:
                    max_odd = count
            else:
                if count < min_even:
                    min_even = count

        return max_odd - min_even

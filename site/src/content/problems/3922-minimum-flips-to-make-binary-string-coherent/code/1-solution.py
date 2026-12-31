class Solution:
    def minFlips(self, s: str) -> int:
        ones = s.count("1")
        zeros = len(s) - ones
        keep = 1                                      # ones that may stay
        if len(s) > 1 and s[0] == s[-1] == "1":
            keep = 2
        return min(zeros, max(0, ones - keep))

class Solution:
    def countValidSubstrings(self, s: str) -> int:
        total = 0
        last = -1                            # start of the last "abc"
        for i in range(len(s)):
            if i >= 2 and s[i - 2:i + 1] == "abc":
                last = i - 2
            total += i - last
        return total

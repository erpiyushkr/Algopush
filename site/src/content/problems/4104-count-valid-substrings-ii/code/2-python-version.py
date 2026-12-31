class Solution:
    def countValidSubstrings(self, s: str) -> int:
        total = 0
        for i in range(len(s)):
            found = 0
            for c in s[i:]:
                if c == "abc"[found]:
                    found += 1
                    if found == 3:
                        break
                total += 1
        return total

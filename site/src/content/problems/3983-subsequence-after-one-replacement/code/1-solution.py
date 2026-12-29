class Solution:
    def canMakeSubsequence(self, s: str, t: str) -> bool:
        exact = changed = 0                     # matched letters of s
        for c in t:
            if s[changed] == c:
                changed += 1
            changed = max(changed, exact + 1)   # replace s[exact] by c
            if s[exact] == c:
                exact += 1
            if changed == len(s):               # changed is never behind exact
                return True
        return False

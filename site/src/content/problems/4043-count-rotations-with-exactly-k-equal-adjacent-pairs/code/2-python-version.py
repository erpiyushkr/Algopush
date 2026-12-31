class Solution:
    def countRotations(self, s: str, k: int) -> int:
        count = 0
        for i in range(len(s)):
            t = s[i:] + s[:i]
            if sum(a == b for a, b in zip(t, t[1:])) == k:
                count += 1
        return count

class Solution:
    def isPalindromic(self, s: str) -> bool:
        def mirror(x: int) -> int:      # the 8 bits in reverse order
            return int(f"{x:08b}"[::-1], 2)

        n = len(s)
        return all(mirror(ord(s[i])) == ord(s[n - 1 - i]) for i in range((n + 1) // 2))

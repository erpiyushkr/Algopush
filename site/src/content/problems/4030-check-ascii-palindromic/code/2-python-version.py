class Solution:
    def isPalindromic(self, s: str) -> bool:
        bits = "".join(f"{ord(c):08b}" for c in s)
        return bits == bits[::-1]

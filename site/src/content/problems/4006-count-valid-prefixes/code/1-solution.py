class Solution:
    def countValidPrefixes(self, s: str) -> int:
        balance = count = 0                  # ones minus zeros
        for c in s:
            balance += 1 if c == "1" else -1
            if abs(balance) <= 1:
                count += 1
        return count

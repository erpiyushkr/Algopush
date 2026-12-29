class Solution:
    def minRotations(self, n: int, s: str) -> int:
        def cost(text: str) -> int:
            total, prev = 0, 0
            for digit in map(int, text):
                total += min((digit - prev) % 10, (prev - digit) % 10)
                prev = digit
            return total

        return min(cost(s[:k] + s[k:][::-1]) for k in range(n))

class Solution:
    def maxProduct(self, n: int) -> int:
        digits = list(map(int, str(n)))
        if len(digits) < 2:
            return 0
        digits.sort(reverse=True)
        return digits[0] * digits[1]

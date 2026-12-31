class Solution:
    def checkGoodInteger(self, n: int) -> bool:
        digits = [int(c) for c in str(n)]
        digit_sum = sum(digits)
        square_sum = sum(d * d for d in digits)
        return square_sum - digit_sum >= 50

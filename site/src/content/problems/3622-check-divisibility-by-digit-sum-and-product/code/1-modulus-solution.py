class Solution:
    def checkDivisibility(self, n: int) -> bool:
        num = n
        digit_sum = 0
        product = 1

        while num > 0:
            digit = num % 10
            digit_sum += digit
            product *= digit
            num //= 10

        total = digit_sum + product
        return n % total == 0

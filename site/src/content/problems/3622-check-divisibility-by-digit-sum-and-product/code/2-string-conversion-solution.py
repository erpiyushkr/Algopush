class Solution:
    def checkDivisibility(self, n: int) -> bool:
        num_str = str(n)
        digit_sum = 0
        product = 1

        for char in num_str:
            digit = int(char)
            digit_sum += digit
            product *= digit

        total = digit_sum + product
        return n % total == 0

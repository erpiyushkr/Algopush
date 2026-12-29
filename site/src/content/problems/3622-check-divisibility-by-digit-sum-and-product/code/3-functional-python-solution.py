from functools import reduce
import operator

class Solution:
    def checkDivisibility(self, n: int) -> bool:
        digits = [int(d) for d in str(n)]
        digit_sum = sum(digits)
        # Handle case with zero digits
        product = reduce(operator.mul, digits, 1)
        total = digit_sum + product
        return n % total == 0

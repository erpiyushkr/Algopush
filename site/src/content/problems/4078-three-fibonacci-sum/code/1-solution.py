class Solution:
    def threeFibonacciSum(self, n: int) -> bool:
        if n % 2:
            return False
        half, a, b = n // 2, 1, 1
        while b < half:
            a, b = b, a + b
        return b == half                # half is the largest of the three terms

class Solution:
    def sumOfPrimesInRange(self, n: int) -> int:
        def is_prime(x: int) -> bool:
            return x > 1 and all(x % d for d in range(2, int(x ** 0.5) + 1))

        r = int(str(n)[::-1])
        low, high = min(n, r), max(n, r)
        return sum(x for x in range(low, high + 1) if is_prime(x))

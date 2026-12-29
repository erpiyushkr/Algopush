from itertools import combinations

class Solution:
    def maxPrimes(self, n: int, s: int) -> list[int]:
        primes = [p for p in range(2, n + 1) if all(p % d for d in range(2, p))]
        for size in range(len(primes), 0, -1):
            for group in combinations(primes, size):
                if sum(group) <= s:
                    return list(group)
        return []

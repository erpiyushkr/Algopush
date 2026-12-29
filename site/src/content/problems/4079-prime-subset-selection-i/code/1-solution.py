class Solution:
    def maxPrimes(self, n: int, s: int) -> list[int]:
        composite = bytearray(n + 1)
        answer, total = [], 0
        for p in range(2, n + 1):
            if composite[p]:
                continue
            if total + p > s:                # all later primes are larger
                break
            total += p
            answer.append(p)
            if p * p <= n:
                composite[p * p::p] = b"\x01" * len(range(p * p, n + 1, p))
        return answer

class Solution:
    def sumOfPrimesInRange(self, n: int) -> int:
        r = int(str(n)[::-1])
        low, high = sorted((n, r))
        prime = [False, False] + [True] * (high - 1)
        for p in range(2, high + 1):
            if prime[p]:
                for multiple in range(p * p, high + 1, p):
                    prime[multiple] = False
        return sum(x for x in range(low, high + 1) if prime[x])

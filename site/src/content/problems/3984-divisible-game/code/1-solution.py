class Solution:
    def divisibleGame(self, nums: list[int]) -> int:
        primes = {2}
        for x in nums:
            p = 2
            while p * p <= x:
                while x % p == 0:
                    primes.add(p)
                    x //= p
                p += 1
            if x > 1:
                primes.add(x)

        best, k = float("-inf"), 2
        for p in sorted(primes):
            run, top = 0, float("-inf")
            for x in nums:
                run = max(run, 0) + (x if x % p == 0 else -x)
                top = max(top, run)
            if top > best:
                best, k = top, p
        return best * k % (10 ** 9 + 7)

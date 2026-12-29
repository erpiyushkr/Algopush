class Solution:
    def longestSubarray(self, nums: list[int], k: int) -> int:
        def primes(x: int) -> set[int]:
            return {p for p in range(2, x + 1)
                    if x % p == 0 and all(p % d for d in range(2, p))}

        factors = [primes(x) for x in nums]
        best = 0
        for l in range(len(nums)):
            seen = set()
            for r in range(l, len(nums)):
                seen |= factors[r]
                if len(seen) > k:
                    break
                best = max(best, r - l + 1)
        return best

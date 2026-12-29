M = 100_000
PRIMES = [[] for _ in range(M + 1)]                 # different primes of each number
for p in range(2, M + 1):
    if not PRIMES[p]:
        for q in range(p, M + 1, p):
            PRIMES[q].append(p)

class Solution:
    def longestSubarray(self, nums: list[int], k: int) -> int:
        count = {}
        left = best = 0
        for right, x in enumerate(nums):
            for p in PRIMES[x]:
                count[p] = count.get(p, 0) + 1
            while len(count) > k:
                for p in PRIMES[nums[left]]:
                    count[p] -= 1
                    if count[p] == 0:
                        del count[p]
                left += 1
            best = max(best, right - left + 1)
        return best

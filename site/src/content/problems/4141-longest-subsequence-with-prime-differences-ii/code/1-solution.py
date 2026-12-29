class Solution:
    def longestGoodSubsequence(self, nums: list[int]) -> int:
        limit = max(2, max(nums) - min(nums))
        prime = bytearray([1]) * (limit + 1)
        prime[0] = prime[1] = 0
        p = 2
        while p * p <= limit:
            if prime[p]:
                prime[p * p::p] = bytes(len(range(p * p, limit + 1, p)))
            p += 1

        best = []
        for i, x in enumerate(nums):
            longest = 0
            for j in range(i):
                if best[j] > longest and prime[abs(x - nums[j])]:
                    longest = best[j]
            best.append(longest + 1)
        return max(best)

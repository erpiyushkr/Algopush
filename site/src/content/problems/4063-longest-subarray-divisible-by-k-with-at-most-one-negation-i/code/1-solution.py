class Solution:
    def longestSubarray(self, nums: list[int], k: int) -> int:
        n, best = len(nums), 0
        for l in range(n):
            total, seen = 0, {0}          # remainder 0 needs no flip
            for r in range(l, n):
                total = (total + nums[r]) % k
                seen.add(2 * nums[r] % k)
                if total in seen and r - l >= best:
                    best = r - l + 1
        return best

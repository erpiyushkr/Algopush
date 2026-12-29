class Solution:
    def longestSubarray(self, nums: list[int], k: int) -> int:
        n, best = len(nums), 0
        for l in range(n):
            for r in range(l + 1, n + 1):
                part = nums[l:r]
                total = sum(part)
                if total % k == 0 or any((total - 2 * x) % k == 0 for x in part):
                    best = max(best, r - l)
        return best

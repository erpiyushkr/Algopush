class Solution:
    def resilientSubarray(self, nums: list[int], k: int) -> int:
        n, best = len(nums), 1
        for l in range(n):
            for r in range(l + 1, n + 1):
                total = sum(nums[l:r])
                if all((total - x) % k == 0 for x in nums[l:r]):
                    best = max(best, r - l)
        return best

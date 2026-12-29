class Solution:
    def minCost(self, nums: list[int]) -> int:
        n = len(nums)
        best = float('inf')
        l = 0
        while l < n:
            r = l
            while r + 1 < n and nums[r + 1] == nums[l]:
                r += 1

            only_first, only_last = r == 0, l == n - 1
            if not only_first and not only_last:
                best = min(best, nums[l] * (l + n - 1 - r))
            l = r + 1
        return best

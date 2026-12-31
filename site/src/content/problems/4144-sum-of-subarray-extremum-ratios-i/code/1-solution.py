class Solution:
    def extremumRatioSum(self, nums: list[int]) -> float:
        total = 0.0
        for l in range(len(nums)):
            mx = mn = nums[l]
            for x in nums[l:]:
                mx = max(mx, x)
                mn = min(mn, x)
                total += mx / mn
        return total

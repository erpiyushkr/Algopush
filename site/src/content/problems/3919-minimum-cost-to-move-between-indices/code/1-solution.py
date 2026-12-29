class Solution:
    def minCost(self, nums: list[int], queries: list[list[int]]) -> list[int]:
        n = len(nums)
        right, left = [0] * n, [0] * n
        for i in range(n - 1):
            gap = nums[i + 1] - nums[i]
            # i + 1 is closest to i if the gap on the other side is larger
            go_right = i == 0 or gap < nums[i] - nums[i - 1]
            go_left = i + 2 == n or gap <= nums[i + 2] - nums[i + 1]
            right[i + 1] = right[i] + (1 if go_right else gap)
            left[i + 1] = left[i] + (1 if go_left else gap)
        return [right[r] - right[l] if l <= r else left[l] - left[r] for l, r in queries]

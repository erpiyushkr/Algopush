class Solution:
    def rob(self, nums: list[int], colors: list[int]) -> int:
        take = skip = 0                            # last house robbed or not
        previous = None
        for money, color in zip(nums, colors):
            best = max(take, skip)
            take = (skip if color == previous else best) + money
            skip = best
            previous = color
        return max(take, skip)

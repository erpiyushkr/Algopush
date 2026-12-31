class Solution:
    def countDominantElements(self, nums: list[int]) -> int:
        count = 0
        for i, x in enumerate(nums):
            near = nums[max(0, i - 1):i] + nums[i + 1:i + 2]
            if x * len(near) >= sum(near):
                count += 1
        return count

class Solution:
    def countOppositeParity(self, nums: list[int]) -> list[int]:
        return [sum((x + y) % 2 for y in nums[i + 1:])
                for i, x in enumerate(nums)]

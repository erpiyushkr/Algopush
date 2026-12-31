class Solution:
    def findValidElements(self, nums: list[int]) -> list[int]:
        return [x for i, x in enumerate(nums)
                if all(x > y for y in nums[:i])
                or all(x > y for y in nums[i + 1:])]

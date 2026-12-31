class Solution:
    def countSpecialIntegers(self, nums: list[int]) -> int:
        special = 0
        for value in set(nums):
            first = nums.index(value)
            last = len(nums) - 1 - nums[::-1].index(value)
            special += last - first + 1 == nums.count(value)
        return special

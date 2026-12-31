class Solution:
    def findValidElements(self, nums: list[int]) -> list[int]:
        n = len(nums)
        valid = [False] * n
        for order in (range(n), reversed(range(n))):
            top = 0
            for i in order:
                if nums[i] > top:
                    top = nums[i]
                    valid[i] = True
        return [x for x, ok in zip(nums, valid) if ok]

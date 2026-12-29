class Solution:
    def checkEqualPartitions(self, nums: List[int], target: int) -> bool:
        total = 1
        for num in nums:
            total *= num
            if total > target * target:
                return False
        if total != target * target:
            return False

        return self.backtrack(nums, 0, 1, target)

    def backtrack(self, nums: List[int], start: int, product: int, target: int) -> bool:
        if product == target:
            return True
        if product > target or start >= len(nums):
            return False

        for i in range(start, len(nums)):
            if self.backtrack(nums, i + 1, product * nums[i], target):
                return True
        return False

class Solution:
    def countSpecialIntegers(self, nums: list[int]) -> int:
        special = set()
        for mid, x in enumerate(nums):
            for d in range(1, min(mid, len(nums) - 1 - mid) + 1):
                if nums[mid - d] == x == nums[mid + d] and nums.count(x) == 3:
                    special.add(x)
        return len(special)

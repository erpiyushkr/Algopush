class Solution:
    def minimumSwaps(self, nums: list[int]) -> int:
        left, right, swaps = 0, len(nums) - 1, 0
        while True:
            while left < right and nums[left] != 0:
                left += 1
            while left < right and nums[right] == 0:
                right -= 1
            if left >= right:
                return swaps
            nums[left], nums[right] = nums[right], nums[left]
            swaps += 1

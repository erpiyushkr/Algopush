class Solution:
    def zeroFilledSubarray(self, nums: List[int]) -> int:
        result = 0
        left = 0

        for right in range(len(nums)):
            if nums[right] != 0:
                left = right + 1
            else:
                result += (right - left + 1)

        return result

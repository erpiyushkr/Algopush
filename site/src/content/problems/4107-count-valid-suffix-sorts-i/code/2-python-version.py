class Solution:
    def countSuffix(self, nums: list[int], target: list[int]) -> int:
        return sum(
            nums[:i] + sorted(nums[i:], reverse=True) == target
            for i in range(len(nums))
        )

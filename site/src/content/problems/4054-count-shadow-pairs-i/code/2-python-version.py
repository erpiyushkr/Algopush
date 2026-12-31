class Solution:
    def shadowPairs(self, nums: list[int]) -> int:
        pairs = 0
        for i, x in enumerate(nums):
            for y in nums[i + 1:]:
                if y < x:
                    break
                pairs += y > x
        return pairs

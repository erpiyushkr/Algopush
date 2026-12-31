class Solution:
    def minDeletions(self, nums: list[int]) -> int:
        kept = []
        for x in nums:
            if not kept or kept[-1] != x:
                kept.append(x)
        return len(nums) - len(kept)

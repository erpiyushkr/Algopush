class Solution:
    def limitOccurrences(self, nums: list[int], k: int) -> list[int]:
        w = 0                                # next position to write
        for x in nums:
            if w < k or nums[w - k] != x:
                nums[w] = x
                w += 1
        del nums[w:]
        return nums

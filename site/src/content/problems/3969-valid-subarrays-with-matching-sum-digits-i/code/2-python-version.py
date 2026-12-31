from itertools import accumulate

class Solution:
    def countValidSubarrays(self, nums: list[int], x: int) -> int:
        digit = str(x)
        return sum(text[0] == text[-1] == digit
                   for l in range(len(nums))
                   for text in map(str, accumulate(nums[l:])))

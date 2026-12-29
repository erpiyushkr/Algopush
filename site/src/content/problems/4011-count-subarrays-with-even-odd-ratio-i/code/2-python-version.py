from fractions import Fraction

class Solution:
    def countRatioSubarrays(self, nums: list[int], a: int, b: int) -> int:
        answer = 0
        for l in range(len(nums)):
            for r in range(l + 1, len(nums) + 1):
                odd = sum(v % 2 for v in nums[l:r])
                even = r - l - odd
                if odd and Fraction(even, odd) <= Fraction(a, b):
                    answer += 1
        return answer

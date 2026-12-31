class Solution:
    def maxDigitRange(self, nums: list[int]) -> int:
        best, total = -1, 0
        for x in nums:
            digits = str(x)
            size = int(max(digits)) - int(min(digits))
            if size > best:
                best, total = size, 0        # the old sum is worthless
            if size == best:
                total += x
        return total

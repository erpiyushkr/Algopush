from itertools import count

class Solution:
    def minOperations(self, nums: list[int]) -> int:
        def good(x: int) -> bool:
            return x > 0 and str(x) == str(x)[::-1]

        return sum(
            next(d for d in count() if good(x - 2 * d) or good(x + 2 * d))
            for x in nums
        )

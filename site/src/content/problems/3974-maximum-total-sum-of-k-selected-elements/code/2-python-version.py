from itertools import permutations

class Solution:
    def maxSum(self, nums: list[int], k: int, mul: int) -> int:
        best = 0
        for order in permutations(nums, k):
            best = max(best, sum(max(x, x * (mul - i)) for i, x in enumerate(order)))
        return best

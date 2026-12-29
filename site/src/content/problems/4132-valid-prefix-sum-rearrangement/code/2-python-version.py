from itertools import accumulate, permutations

class Solution:
    def rearrangeArray(self, nums: list[int], k: int) -> list[int]:
        for order in permutations(nums):
            if k not in accumulate(order):
                return list(order)
        return []

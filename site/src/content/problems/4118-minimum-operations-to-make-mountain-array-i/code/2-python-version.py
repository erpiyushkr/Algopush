from itertools import product

class Solution:
    def minOperations(self, nums: list[int]) -> int:
        def mountain(a: tuple) -> bool:
            p = a.index(max(a))
            return (0 < p < len(a) - 1 and all(x < y for x, y in zip(a[:p], a[1:p + 1]))
                    and all(x > y for x, y in zip(a[p:], a[p + 1:])))

        V = max(nums) + len(nums)
        costs = [sum(abs(x - y) for x, y in zip(nums, a))
                 for a in product(range(1, V + 1), repeat=len(nums)) if mountain(a)]
        return min(costs, default=-1)

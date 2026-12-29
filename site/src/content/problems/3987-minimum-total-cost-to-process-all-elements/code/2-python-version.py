class Solution:
    def minimumCost(self, nums: list[int], k: int) -> int:
        units, refills, cost = k, 0, 0
        for x in nums:
            while units < x:
                units += k
                refills += 1
                cost += refills
            units -= x
        return cost % (10**9 + 7)

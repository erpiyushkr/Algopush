class Solution:
    def minOperations(self, nums: list[int], sum: int) -> int:
        FAR = float("inf")
        cost = [0] + [FAR] * sum
        for x in nums:
            menu, v, p = [], x, 0
            while v > 0:                     # halve
                menu.append((v, p))
                v, p = v // 2, p + 1
            v, p = 2 * x, 1
            while v <= sum:                  # double
                menu.append((v, p))
                v, p = 2 * v, p + 1
            new = cost[:]
            for v, p in menu:
                for s in range(v, sum + 1):
                    if cost[s - v] + p < new[s]:
                        new[s] = cost[s - v] + p
            cost = new
        return -1 if cost[sum] == FAR else cost[sum]

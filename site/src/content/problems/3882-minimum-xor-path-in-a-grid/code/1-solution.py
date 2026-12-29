class Solution:
    def minCost(self, grid: list[list[int]]) -> int:
        reach = [set() for _ in grid[0]]         # XOR values per column
        for i, row in enumerate(grid):
            for j, x in enumerate(row):
                before = reach[j]                # from above
                if j > 0:
                    before = before | reach[j - 1]   # from the left
                if i == j == 0:
                    before = {0}                 # start
                reach[j] = {v ^ x for v in before}
        return min(reach[-1])

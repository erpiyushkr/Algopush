class Solution:
    def minCost(self, nums: list[int], queries: list[list[int]]) -> list[int]:
        n = len(nums)
        dist = [[abs(a - b) for b in nums] for a in nums]
        for i in range(n):
            near = [j for j in (i - 1, i + 1) if 0 <= j < n]
            closest = min(near, key=lambda j: abs(nums[i] - nums[j]))
            dist[i][closest] = 1
        for m in range(n):
            for i in range(n):
                for j in range(n):
                    dist[i][j] = min(dist[i][j], dist[i][m] + dist[m][j])
        return [dist[l][r] for l, r in queries]

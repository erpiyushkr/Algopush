class Solution:
    def weightedSum(self, parent: list[int], nums: list[int]) -> int:
        depth = []
        for node in range(len(parent)):
            d = 0
            while node != -1:
                node = parent[node]
                d += 1
            depth.append(d)
        h = max(depth)
        return sum(x * (h - d + 1) for x, d in zip(nums, depth))

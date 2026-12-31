class Solution:
    def countGoodArrays(self, nums: list[int]) -> int:
        MOD = 1_000_000_007
        top = max(nums)
        ways = [0] + [1] * nums[0] + [0] * (top + 1 - nums[0])
        for limit in nums[1:]:
            new = [0] * (top + 2)
            for v in range(1, limit + 1):
                new[v] = (ways[v - 1] + ways[v] + ways[v + 1]) % MOD
            ways = new
        return sum(ways) % MOD

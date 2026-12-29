class Solution:
    def getMaximumXor(self, nums: List[int], maximumBit: int) -> List[int]:
        n = len(nums)
        max_val = (1 << maximumBit) - 1
        ans = [0] * n

        # The first query uses the whole array
        cumulative_xor = 0
        for num in nums:
            cumulative_xor ^= num

        for i in range(n):
            ans[i] = max_val ^ cumulative_xor
            # Remove the last element for the next query
            cumulative_xor ^= nums[n - 1 - i]

        return ans

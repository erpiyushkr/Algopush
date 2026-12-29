class Solution:
    def getMaximumXor(self, nums: List[int], maximumBit: int) -> List[int]:
        n = len(nums)
        max_val = (1 << maximumBit) - 1
        prefix = [0] * (n + 1)
        ans = [0] * n

        # Compute prefix XOR
        for i in range(n):
            prefix[i + 1] = prefix[i] ^ nums[i]

        # Compute answers in reverse
        for i in range(n):
            ans[i] = max_val ^ prefix[n - i]

        return ans

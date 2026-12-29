class Solution:
    def getMaximumXor(self, nums: List[int], maximumBit: int) -> List[int]:
        n = len(nums)
        ans = [0] * n
        max_k = (1 << maximumBit) - 1

        for i in range(n-1, -1, -1):
            current_xor = 0
            for j in range(i+1):
                current_xor ^= nums[j]

            best_k = 0
            for k in range(max_k + 1):
                if (current_xor ^ k) > (current_xor ^ best_k):
                    best_k = k
            ans[n - 1 - i] = best_k

        return ans

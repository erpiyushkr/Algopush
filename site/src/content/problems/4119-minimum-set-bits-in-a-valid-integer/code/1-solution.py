class Solution:
    def minSetBits(self, nums: list[int], k: int) -> int:
        B = max(nums).bit_length()
        full = (1 << B) - 1
        bad = [False] * (full + 1)
        missing = [-1] * B                       # last index without this bit
        for i, value in enumerate(nums):
            x = 0
            for b in range(B):
                if not value >> b & 1:
                    missing[b] = i
                if missing[b] <= i - k:          # set in the whole window
                    x |= 1 << b
            if i >= k - 1:
                bad[x] = True
        for b in range(B):
            bit = 1 << b
            for m in range(full + 1):
                if m & bit and bad[m ^ bit]:
                    bad[m] = True
        return min((bin(y).count("1") for y in range(1, full + 1) if not bad[full ^ y]), default=-1)

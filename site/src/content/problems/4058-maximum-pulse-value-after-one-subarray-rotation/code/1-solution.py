class Solution:
    def maxValue(self, nums: list[int]) -> int:
        top = [0, float("-inf")]        # largest prefix sum at even and odd positions
        p = gain = 0
        for i, x in enumerate(nums, 1):
            p += x if i % 2 else -x
            gain = max(gain, top[i % 2] - p)
            top[i % 2] = max(top[i % 2], p)
        return p + 2 * gain

class Solution:
    def minMergedInteger(self, nums: list[int]) -> int:
        best = float("inf")
        for a, b in zip(nums[::2], nums[1::2]):
            shift = 1
            while shift <= b:                # one zero per digit of b
                shift *= 10
            best = min(best, a * shift + b)
        return best

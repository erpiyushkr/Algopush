class Solution:
    def minIncrease(self, nums: list[int]) -> int:
        def cost(i: int) -> int:
            return max(0, max(nums[i - 1], nums[i + 1]) + 1 - nums[i])

        n = len(nums)
        last = n - 2 if n % 2 else n - 3           # last odd peak
        best = total = sum(cost(i) for i in range(1, last + 1, 2))
        if n % 2 == 0:
            for i in range(last, 0, -2):           # move a peak to the right
                total += cost(i + 1) - cost(i)
                best = min(best, total)
        return best

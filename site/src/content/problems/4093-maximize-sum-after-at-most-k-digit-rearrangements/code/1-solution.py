class Solution:
    def maximizeSum(self, nums: list[int], k: int) -> int:
        gains = []
        for x in nums:
            best = int("".join(sorted(str(x), reverse=True)))
            gains.append(best - x)
        gains.sort(reverse=True)
        return sum(nums) + sum(gains[:k])

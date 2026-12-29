from collections import Counter

class Solution:
    def getLength(self, nums: list[int]) -> int:
        best = 0
        for l in range(len(nums)):
            for r in range(l + 1, len(nums) + 1):
                count = Counter(nums[l:r])
                kinds = sorted(set(count.values()))
                if len(count) == 1 or (len(kinds) == 2 and kinds[1] == 2 * kinds[0]):
                    best = max(best, r - l)
        return best

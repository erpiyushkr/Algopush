from collections import Counter

class Solution:
    def maxSubarray(self, nums: list[int]) -> int:
        count = Counter()

        def conflict(x: int) -> bool:
            for a in count:
                if a + x in count:                      # a + x = c
                    return True
                b = x - a
                if b in count and (a != b or count[a] >= 2):   # a + b = x
                    return True
            return False

        best = left = 0
        for right, x in enumerate(nums):
            while conflict(x):
                y = nums[left]
                left += 1
                count[y] -= 1
                if count[y] == 0:
                    del count[y]
            count[x] += 1
            best = max(best, right - left + 1)
        return best

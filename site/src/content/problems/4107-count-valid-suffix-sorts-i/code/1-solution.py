from collections import Counter

class Solution:
    def countSuffix(self, nums: list[int], target: list[int]) -> int:
        if Counter(nums) != Counter(target):
            return 0                        # different values

        n = len(nums)
        p = 0                               # matching prefix length
        while p < n and nums[p] == target[p]:
            p += 1

        s = n - 1                           # start of the sorted tail
        while s > 0 and target[s - 1] >= target[s]:
            s -= 1

        return max(0, min(p, n - 1) - s + 1)

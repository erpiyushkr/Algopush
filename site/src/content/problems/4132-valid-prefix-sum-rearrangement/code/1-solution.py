class Solution:
    def rearrangeArray(self, nums: list[int], k: int) -> list[int]:
        n, total, i = len(nums), 0, 0
        while i < n:
            total += nums[i]
            if total == k:
                break
            i += 1
        if i == n:
            return nums                     # k is never reached
        if i == n - 1:
            return []                       # the total is k

        for j in range(i + 1, n):
            if nums[j] != nums[i]:
                nums[i], nums[j] = nums[j], nums[i]
                return nums
        for j in range(i):
            if nums[j] != nums[i]:
                nums[j], nums[i + 1] = nums[i + 1], nums[j]
                return nums
        return []                           # all values are equal

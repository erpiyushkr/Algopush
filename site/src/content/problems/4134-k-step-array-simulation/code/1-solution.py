class Solution:
    def simulateArray(self, nums: list[int], k: int) -> list[int]:
        n = len(nums)
        for _ in range(k):
            new = nums[:]
            for i, x in enumerate(nums):
                if i > 0 and x > nums[i - 1]:
                    new[i] += 1
                if i < n - 1 and x <= nums[i + 1]:
                    new[i] -= 1
            nums = new                  # the new values become visible now
        return nums

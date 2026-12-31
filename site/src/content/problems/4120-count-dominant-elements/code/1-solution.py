class Solution:
    def countDominantElements(self, nums: list[int]) -> int:
        n = len(nums)
        if n == 1:
            return 1
        count = (nums[0] >= nums[1]) + (nums[-1] >= nums[-2])
        for i in range(1, n - 1):
            if 2 * nums[i] >= nums[i - 1] + nums[i + 1]:
                count += 1
        return count

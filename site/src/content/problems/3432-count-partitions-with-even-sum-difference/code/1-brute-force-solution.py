class Solution:
    def countPartitions(self, nums: List[int]) -> int:
        n = len(nums)
        count = 0

        for i in range(n - 1):
            leftSum = sum(nums[:i+1])
            rightSum = sum(nums[i+1:])
            if (leftSum - rightSum) % 2 == 0:
                count += 1

        return count

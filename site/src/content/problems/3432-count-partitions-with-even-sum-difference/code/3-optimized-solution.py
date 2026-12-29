class Solution:
    def countPartitions(self, nums: List[int]) -> int:
        totalSum = sum(nums)
        leftSum = 0
        count = 0

        for i in range(len(nums) - 1):
            leftSum += nums[i]
            rightSum = totalSum - leftSum
            if (leftSum - rightSum) % 2 == 0:
                count += 1

        return count

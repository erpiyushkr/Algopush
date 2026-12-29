class Solution:
    def countPartitions(self, nums: List[int]) -> int:
        n = len(nums)
        prefix = [0] * n
        prefix[0] = nums[0]

        for i in range(1, n):
            prefix[i] = prefix[i-1] + nums[i]

        totalSum = prefix[-1]
        count = 0

        for i in range(n - 1):
            leftSum = prefix[i]
            rightSum = totalSum - leftSum
            if (leftSum - rightSum) % 2 == 0:
                count += 1

        return count

class Solution:
    def maximumUniqueSubarray(self, nums: List[int]) -> int:
        n = len(nums)
        prefix = [0] * (n+1)
        for i in range(n):
            prefix[i+1] = prefix[i] + nums[i]

        last_seen = {}
        max_sum = start = 0

        for i, num in enumerate(nums):
            if num in last_seen and last_seen[num] >= start:
                start = last_seen[num] + 1
            last_seen[num] = i
            current_sum = prefix[i+1] - prefix[start]
            max_sum = max(max_sum, current_sum)

        return max_sum

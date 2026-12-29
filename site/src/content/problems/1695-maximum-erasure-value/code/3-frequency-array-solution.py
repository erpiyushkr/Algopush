class Solution:
    def maximumUniqueSubarray(self, nums: List[int]) -> int:
        freq = [False] * 10001
        max_sum = current_sum = left = 0

        for right in range(len(nums)):
            while freq[nums[right]]:
                freq[nums[left]] = False
                current_sum -= nums[left]
                left += 1
            freq[nums[right]] = True
            current_sum += nums[right]
            max_sum = max(max_sum, current_sum)

        return max_sum

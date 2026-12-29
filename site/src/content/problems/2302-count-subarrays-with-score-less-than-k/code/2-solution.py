class Solution:
    def countSubarrays(self, nums: List[int], k: int) -> int:
        count = 0
        current_sum = 0
        left = 0

        for right in range(len(nums)):
            current_sum += nums[right]

            # Shrink the window from left while condition is invalid
            while current_sum * (right - left + 1) >= k:
                current_sum -= nums[left]
                left += 1

            # All subarrays ending at 'right' with start >= left are valid
            count += (right - left + 1)

        return count

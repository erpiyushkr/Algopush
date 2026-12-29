class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        max_val = float('-inf')
        curr_len = 0
        max_len = 0

        for num in nums:
            if num > max_val:
                # New maximum found
                max_val = num
                max_len = 1
                curr_len = 1
            elif num == max_val:
                # Continue current segment
                curr_len += 1
                max_len = max(max_len, curr_len)
            else:
                # Reset current segment
                curr_len = 0

        return max_len

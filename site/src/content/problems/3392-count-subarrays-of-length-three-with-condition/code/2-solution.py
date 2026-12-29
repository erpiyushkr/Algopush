class Solution:
    def countSubarrays(self, nums: List[int]) -> int:
        count = 0
        n = len(nums)

        # Slide a window of size 3 through the array
        for end in range(2, n):
            start = end - 2
            # Using multiplication to avoid integer division issues
            if 2 * (nums[start] + nums[end]) == nums[start+1]:
                count += 1

        return count

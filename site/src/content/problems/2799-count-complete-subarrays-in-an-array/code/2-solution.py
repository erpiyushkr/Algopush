class Solution:
    def countCompleteSubarrays(self, nums: List[int]) -> int:
        n = len(nums)
        total_distinct = len(set(nums))
        window = {}
        left = count = 0

        for right in range(n):
            window[nums[right]] = window.get(nums[right], 0) + 1

            while len(window) == total_distinct:
                count += n - right
                window[nums[left]] -= 1
                if window[nums[left]] == 0:
                    del window[nums[left]]
                left += 1

        return count

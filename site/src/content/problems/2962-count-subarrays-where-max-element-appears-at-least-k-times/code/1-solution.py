class Solution:
    def countSubarrays(self, nums: List[int], k: int) -> int:
        max_num = max(nums)
        count = 0
        n = len(nums)

        for i in range(n):
            current_max_count = 0
            for j in range(i, n):
                if nums[j] == max_num:
                    current_max_count += 1
                if current_max_count >= k:
                    count += (n - j)
                    break

        return count

class Solution:
    def countSubarrays(self, nums: List[int], k: int) -> int:
        from collections import defaultdict

        mp = defaultdict(int)
        count = 0
        max_num = max(nums)
        left = 0
        n = len(nums)

        for right in range(n):
            mp[nums[right]] += 1

            while mp.get(max_num, 0) >= k:
                count += (n - right)
                mp[nums[left]] -= 1
                left += 1

        return count

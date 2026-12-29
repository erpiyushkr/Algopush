class Solution:
    def countSubarrays(self, nums: List[int], k: int) -> int:
        count = 0
        maxE = max(nums)
        indices = []

        for i in range(len(nums)):
            if nums[i] == maxE:
                indices.append(i)

            size = len(indices)
            if size >= k:
                last_index = indices[size - k]
                count += last_index + 1

        return count
# TC: O(n)
# SC: O(m) where m is number of max elements

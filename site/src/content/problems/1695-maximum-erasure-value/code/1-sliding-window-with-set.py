class Solution:
    def maximumUniqueSubarray(self, nums: List[int]) -> int:
        unique = set()
        max_sum = current_sum = i = 0
        n = len(nums)

        for j in range(n):
            while nums[j] in unique:
                unique.remove(nums[i])
                current_sum -= nums[i]
                i += 1
            unique.add(nums[j])
            current_sum += nums[j]
            max_sum = max(max_sum, current_sum)

        return max_sum

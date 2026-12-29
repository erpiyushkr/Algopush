class Solution:
    def countSubarrays(self, nums: List[int], k: int) -> int:
        n = len(nums)
        count = 0

        for i in range(n):
            current_sum = 0
            for j in range(i, n):
                current_sum += nums[j]
                score = current_sum * (j - i + 1)

                if score < k:
                    count += 1
                else:
                    break  # Longer subarrays will have higher scores

        return count

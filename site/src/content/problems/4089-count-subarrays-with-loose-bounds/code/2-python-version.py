class Solution:
    def countSubarrays(self, nums: list[int], minK: int, maxK: int) -> int:
        answer = 0
        for l in range(len(nums)):
            low = high = nums[l]
            for x in nums[l:]:
                low, high = min(low, x), max(high, x)
                if low >= minK and high <= maxK:
                    answer += 1
        return answer

class Solution:
    def countConsistent(self, nums: list[int]) -> int:
        n, answer = len(nums), 0
        for l in range(n):
            both = low = nums[l]
            for r in range(l, n):
                both &= nums[r]
                low = min(low, nums[r])
                if both == low:
                    answer += 1
        return answer

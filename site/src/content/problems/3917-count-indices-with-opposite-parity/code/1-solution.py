class Solution:
    def countOppositeParity(self, nums: list[int]) -> list[int]:
        answer = [0] * len(nums)
        seen = [0, 0]                            # even, odd
        for i in reversed(range(len(nums))):
            p = nums[i] % 2
            answer[i] = seen[1 - p]
            seen[p] += 1
        return answer

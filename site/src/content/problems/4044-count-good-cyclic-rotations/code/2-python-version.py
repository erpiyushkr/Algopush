class Solution:
    def countGoodRotations(self, nums: list[int]) -> int:
        n, half = len(nums), len(nums) // 2
        answer = 0
        for i in range(n):
            a = nums[i:] + nums[:i]
            if sum(a[:half]) > sum(a[half:]):
                answer += 1
        return answer

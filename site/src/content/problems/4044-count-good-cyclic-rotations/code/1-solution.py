class Solution:
    def countGoodRotations(self, nums: list[int]) -> int:
        n, half = len(nums), len(nums) // 2
        total, window = sum(nums), sum(nums[:half])
        answer = 0
        for i in range(n):
            if 2 * window > total:
                answer += 1
            window += nums[(i + half) % n] - nums[i]
        return answer

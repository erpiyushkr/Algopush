class Solution:
    def countConsistent(self, nums: list[int]) -> int:
        n, answer = len(nums), 0
        for l in range(n):
            for r in range(l + 1, n + 1):
                part = nums[l:r]
                low = min(part)
                if all(x & low == low for x in part):
                    answer += 1
        return answer

from collections import Counter

class Solution:
    def countStaircase(self, nums: list[int]) -> int:
        n, answer = len(nums), 0
        for l in range(n):
            for r in range(l + 1, n + 1):
                freq = list(Counter(nums[l:r]).values())
                if freq == list(range(1, len(freq) + 1)):
                    answer += 1
        return answer

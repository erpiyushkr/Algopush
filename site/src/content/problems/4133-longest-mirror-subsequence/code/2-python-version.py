from itertools import combinations

class Solution:
    def longestMirrorSubsequence(self, nums: list[int]) -> int:
        for size in range(len(nums), 1, -1):
            half = size // 2
            for part in combinations(nums, size):
                if sum(part[:half]) == sum(part[-half:]):
                    return size
        return 1

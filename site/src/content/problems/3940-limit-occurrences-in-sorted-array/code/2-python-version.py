from collections import Counter

class Solution:
    def limitOccurrences(self, nums: list[int], k: int) -> list[int]:
        result = []
        for value, count in Counter(nums).items():
            result += [value] * min(count, k)
        return result

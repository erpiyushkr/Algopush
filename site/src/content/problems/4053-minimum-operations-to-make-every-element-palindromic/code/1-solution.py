from bisect import bisect_left

LISTS = [[], []]                                  # even, odd
for length in range(1, 10):
    low = 10 ** ((length + 1) // 2 - 1)
    for half in range(low, low * 10):
        text = str(half)
        p = int(text + text[::-1][length % 2:])
        LISTS[p % 2].append(p)

class Solution:
    def minOperations(self, nums: list[int]) -> int:
        total = 0
        for x in nums:
            options = LISTS[x % 2]
            i = bisect_left(options, x)
            total += min(abs(p - x) for p in options[max(0, i - 1):i + 1]) // 2
        return total

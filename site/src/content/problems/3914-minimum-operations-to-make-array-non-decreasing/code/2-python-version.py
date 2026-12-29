from heapq import heappop, heappush

class Solution:
    def minOperations(self, nums: list[int]) -> int:
        top, start = max(nums), tuple(nums)
        heap, seen = [(0, start)], set()
        while heap:
            cost, a = heappop(heap)
            if a in seen:
                continue
            seen.add(a)
            if list(a) == sorted(a):
                return cost
            for l in range(len(a)):
                for r in range(l + 1, len(a) + 1):
                    # x = 1 is enough: larger steps are several steps of 1
                    b = a[:l] + tuple(v + 1 for v in a[l:r]) + a[r:]
                    if max(b) <= 2 * top:
                        heappush(heap, (cost + 1, b))

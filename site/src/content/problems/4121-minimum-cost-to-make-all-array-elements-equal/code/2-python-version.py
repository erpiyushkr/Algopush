import heapq

class Solution:
    def minCost(self, nums: list[int]) -> int:
        n, start = len(nums), tuple(nums)
        heap, dist = [(0, start)], {start: 0}
        while heap:
            cost, a = heapq.heappop(heap)
            if len(set(a)) == 1:
                return cost
            if cost > dist[a]:
                continue
            for i in range(1, n - 1):
                left = ((a[i],) * i + a[i:], i * a[i])
                right = (a[:i + 1] + (a[i],) * (n - i - 1), (n - i - 1) * a[i])
                for b, extra in (left, right):
                    if cost + extra < dist.get(b, float('inf')):
                        dist[b] = cost + extra
                        heapq.heappush(heap, (cost + extra, b))
        return -1

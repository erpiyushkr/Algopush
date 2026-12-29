from bisect import bisect_left, bisect_right

class Solution:
    def maxRevenue(self, positions: list[int], revenue: list[int], gap: int, boost: int) -> int:
        n = len(positions)
        left = [0] * (n + 1)
        right = [0] * (n + 1)
        for i in range(n):
            j = bisect_right(positions, positions[i] - gap)
            left[i + 1] = max(left[i], revenue[i] + left[j])
        for i in range(n - 1, -1, -1):
            j = bisect_left(positions, positions[i] + gap)
            right[i] = max(right[i + 1], revenue[i] + right[j])

        best = left[n]
        for i in range(n):
            a = bisect_right(positions, positions[i] - 2 * gap)
            b = bisect_left(positions, positions[i] + 2 * gap)
            best = max(best, boost * revenue[i] + left[a] + right[b])
        return best

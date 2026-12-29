class Solution:
    def minOperations(self, s: str) -> int:
        n = len(s)
        t = [ord(c) for c in s + s]                # rotation r is t[r : r + n]
        price = [min(d, 26 - d) for d in range(26)]
        best = 13 * n
        for r in range(n):
            if r >= best:                          # rotating alone is too expensive
                break
            cost, i, j = r, r, r + n - 1
            while i < j and cost < best:
                cost += price[abs(t[i] - t[j])]
                i += 1
                j -= 1
            best = min(best, cost)
        return best

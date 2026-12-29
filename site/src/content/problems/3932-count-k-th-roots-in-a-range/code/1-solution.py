class Solution:
    def countKthRoots(self, l: int, r: int, k: int) -> int:
        def upto(n: int) -> int:
            """Number of k-th powers from 0 to n."""
            lo, hi = 0, n + 1                    # lo ** k <= n < hi ** k
            while hi - lo > 1:
                mid = (lo + hi) // 2
                if mid ** k <= n:
                    lo = mid
                else:
                    hi = mid
            return lo + 1

        return upto(r) - (upto(l - 1) if l > 0 else 0)

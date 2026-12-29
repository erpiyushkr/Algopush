class Solution:
    def balancedSplits(self, s: str, queries: list[str]) -> list[int]:
        first, last = {}, {}
        for i, c in enumerate(s):
            first.setdefault(c, i)
            last[c] = i

        def solve(q: str) -> int:
            events = sorted(
                position[c]
                for c in first if q[0] <= c <= q[1]
                for position in (first, last)
            )
            m = len(events) // 2
            if m == 0:
                return 0
            return events[m - 1] if events[m - 1] < events[m] else -1

        known = {q: solve(q) for q in set(queries)}   # at most 351 different
        return [known[q] for q in queries]

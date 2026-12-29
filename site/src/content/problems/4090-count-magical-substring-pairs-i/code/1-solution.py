class Solution:
    def countMagicalPairs(self, s: str) -> int:
        n = len(s)
        bits = [1 << (ord(c) - 97) for c in s]
        # substrings that start / end at an index, grouped by distinct letters
        starts = [[0] * 27 for _ in range(n)]
        ends = [[0] * 27 for _ in range(n)]
        for l in range(n):
            seen = d = 0
            row = starts[l]
            for r in range(l, n):
                if not seen & bits[r]:
                    seen |= bits[r]
                    d += 1
                row[d] += 1
                ends[r][d] += 1

        return sum(
            a * b
            for j in range(n - 1)
            for a, b in zip(ends[j], starts[j + 1])
        )

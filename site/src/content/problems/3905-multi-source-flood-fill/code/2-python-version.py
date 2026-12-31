class Solution:
    def colorGrid(self, n: int, m: int, sources: list[list[int]]) -> list[list[int]]:
        def color(r: int, c: int) -> int:
            nearest = min((abs(r - x) + abs(c - y), -v) for x, y, v in sources)
            return -nearest[1]

        return [[color(r, c) for c in range(m)] for r in range(n)]

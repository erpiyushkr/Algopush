class Solution:
    def maximumValue(self, n: int, s: int, m: int) -> int:
        def best(value: int, left: int, up: bool) -> int:
            if left == 0:
                return value
            sign = 1 if up else -1
            return max([value] + [
                best(value + sign * d, left - 1, not up) for d in range(1, m + 1)
            ])

        return max(best(s, n - 1, True), best(s, n - 1, False))

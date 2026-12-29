from math import gcd

class Solution:
    def minimumMaxValue(self, n: int, index: int, value: int) -> int:
        limit = 2 * value + 2 * n
        possible = set(range(1, limit + 1))
        for i in range(n):
            if i > 0:
                possible = {
                    y for y in range(1, limit + 1)
                    if any(x < y and gcd(x, y) > 1 for x in possible)
                }
            if i == index:
                possible &= {value}
        return min(possible) if possible else -1

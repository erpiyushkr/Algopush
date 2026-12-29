class Solution:
    def mirrorDistance(self, n: int) -> int:
        str_n = str(n)
        reversed_str = str_n[::-1]
        reversed_n = int(reversed_str)
        return abs(n - reversed_n)

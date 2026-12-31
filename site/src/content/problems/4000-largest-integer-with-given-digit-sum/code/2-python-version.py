class Solution:
    def largestInteger(self, n: int, s: int) -> int:
        for x in range(10 ** n - 1, -1, -1):
            if sum(map(int, str(x))) == s:
                return x
        return -1

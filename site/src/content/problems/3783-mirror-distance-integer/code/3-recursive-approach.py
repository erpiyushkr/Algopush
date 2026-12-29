class Solution:
    def reverseRecursive(self, num: int, rev: int) -> int:
        if num == 0:
            return rev
        digit = num % 10
        return self.reverseRecursive(num // 10, rev * 10 + digit)

    def mirrorDistance(self, n: int) -> int:
        reversed_num = self.reverseRecursive(n, 0)
        return abs(n - reversed_num)

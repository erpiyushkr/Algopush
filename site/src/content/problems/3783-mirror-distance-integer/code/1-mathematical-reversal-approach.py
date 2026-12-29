class Solution:
    def mirrorDistance(self, n: int) -> int:
        reversed_num = 0
        temp = n

        while temp > 0:
            digit = temp % 10
            reversed_num = reversed_num * 10 + digit
            temp //= 10

        return abs(n - reversed_num)

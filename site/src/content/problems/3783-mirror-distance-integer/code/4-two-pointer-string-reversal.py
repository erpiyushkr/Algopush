class Solution:
    def mirrorDistance(self, n: int) -> int:
        chars = list(str(n))
        left, right = 0, len(chars) - 1

        while left < right:
            chars[left], chars[right] = chars[right], chars[left]
            left += 1
            right -= 1

        reversed_n = int(''.join(chars))
        return abs(n - reversed_n)

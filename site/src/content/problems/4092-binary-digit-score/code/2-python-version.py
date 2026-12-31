class Solution:
    def calculateScore(self, a: int, b: int) -> int:
        def ones(x: int) -> int:
            count = 0
            while x:
                count += x % 2
                x //= 2
            return count

        s1, s2 = ones(a), ones(b)
        if s1 < s2:
            return s2 // s1
        return s1 * s2

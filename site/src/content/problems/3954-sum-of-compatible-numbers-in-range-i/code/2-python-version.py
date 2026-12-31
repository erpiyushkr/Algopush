class Solution:
    def sumOfGoodIntegers(self, n: int, k: int) -> int:
        numbers = [0]
        place = 1
        while place <= n + k:
            if n // place % 2 == 0:              # n has a 0 here
                numbers += [x + place for x in numbers]
            place *= 2
        return sum(x for x in numbers if x > 0 and abs(n - x) <= k)

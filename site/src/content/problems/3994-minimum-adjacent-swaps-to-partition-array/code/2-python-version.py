class Solution:
    def minAdjacentSwaps(self, nums: list[int], a: int, b: int) -> int:
        group = [(x >= a) + (x > b) for x in nums]
        n = len(group)
        wrong = sum(group[i] > group[j] for i in range(n) for j in range(i + 1, n))
        return wrong % (10 ** 9 + 7)

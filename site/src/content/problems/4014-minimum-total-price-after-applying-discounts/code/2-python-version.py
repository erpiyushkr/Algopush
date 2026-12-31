from itertools import permutations

class Solution:
    def minPrice(self, prices: list[int], discounts: list[int]) -> float:
        padded = discounts + [0] * len(prices)
        return min(sum(p * (100 - d) for p, d in zip(prices, order))
                   for order in permutations(padded, len(prices))) / 100

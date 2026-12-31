class Solution:
    def minPrice(self, prices: list[int], discounts: list[int]) -> float:
        prices.sort(reverse=True)
        discounts.sort(reverse=True)
        total = 100 * sum(prices)                     # in hundredths
        for p, d in zip(prices, discounts):
            total -= p * d
        return total / 100

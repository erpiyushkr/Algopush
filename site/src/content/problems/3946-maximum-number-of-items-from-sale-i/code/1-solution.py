class Solution:
    def maximumSaleItems(self, items: list[list[int]], budget: int) -> int:
        best = [0] * (budget + 1)
        for factor, price in items:
            value = sum(f % factor == 0 for f, _ in items)   # counts the item itself too
            for b in range(budget, price - 1, -1):
                best[b] = max(best[b], best[b - price] + value)
        cheapest = min(price for _, price in items)
        return max(best[b] + (budget - b) // cheapest for b in range(budget + 1))

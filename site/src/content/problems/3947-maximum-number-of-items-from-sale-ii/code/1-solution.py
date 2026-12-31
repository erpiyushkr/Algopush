class Solution:
    def maximumSaleItems(self, items: list[list[int]], budget: int) -> int:
        n = len(items)
        count = [0] * (n + 1)
        for factor, _ in items:
            count[factor] += 1
        gifts = [0] + [sum(count[f::f]) - 1 for f in range(1, n + 1)]

        items = sorted(items, key=lambda it: it[1])
        low, total = items[0][1], 0
        for factor, price in items:
            if price > 2 * low or price > budget:
                break
            buy = min(gifts[factor], budget // price)
            total += 2 * buy                   # each copy brings a gift
            budget -= buy * price
        return total + budget // low

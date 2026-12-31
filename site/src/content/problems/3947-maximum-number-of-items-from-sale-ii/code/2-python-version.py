class Solution:
    def maximumSaleItems(self, items: list[list[int]], budget: int) -> int:
        best = [0] * (budget + 1)
        for i, (factor, price) in enumerate(items):
            gifts = sum(other % factor == 0
                        for j, (other, _) in enumerate(items) if j != i)
            best = [max(best[b - c * price] + c + min(c, gifts)
                        for c in range(b // price + 1))
                    for b in range(budget + 1)]
        return best[budget]

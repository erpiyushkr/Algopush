class Solution:
    def maximumSaleItems(self, items: list[list[int]], budget: int) -> int:
        def buy(i: int, money: int) -> int:
            if i == len(items):
                return 0
            factor, price = items[i]
            best = buy(i + 1, money)
            gifts = sum(j != i and f % factor == 0 for j, (f, _) in enumerate(items))
            for copies in range(1, money // price + 1):
                best = max(best, copies + gifts + buy(i + 1, money - copies * price))
            return best

        return buy(0, budget)

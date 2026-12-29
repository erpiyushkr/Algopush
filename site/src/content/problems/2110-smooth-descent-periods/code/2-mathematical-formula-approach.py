class Solution:
    def getDescentPeriods(self, prices: list[int]) -> int:
        n = len(prices)
        ans = 0
        i = 0
        while i < n:
            l = 1
            i += 1
            while i < n and prices[i - 1] - prices[i] == 1:
                i += 1
                l += 1
            ans += (l + 1) * l // 2
        return ans

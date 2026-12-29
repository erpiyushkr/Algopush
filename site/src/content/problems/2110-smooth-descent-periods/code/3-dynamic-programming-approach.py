class Solution:
    def getDescentPeriods(self, prices: list[int]) -> int:
        n = len(prices)
        ans = 0
        dp = [1] * n
        for i in range(n):
            if i > 0 and prices[i - 1] - prices[i] == 1:
                dp[i] += dp[i - 1]
            ans += dp[i]
        return ans

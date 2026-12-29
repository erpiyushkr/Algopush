class Solution:
    def minCost(self, s: str, cost: list[int]) -> int:
        n = len(s)

        # dp[ch] = minimum cost to make all characters equal to character ch
        dp = [0] * 26

        for i in range(n):
            current_char = ord(s[i]) - ord('a')
            new_dp = [float('inf')] * 26

            for ch in range(26):
                if dp[ch] == float('inf'):
                    continue

                if ch == current_char:
                    # Current character matches target, keep it (no cost)
                    new_dp[ch] = min(new_dp[ch], dp[ch])
                else:
                    # Current character doesn't match, delete it
                    new_dp[ch] = min(new_dp[ch], dp[ch] + cost[i])

            dp = new_dp

        # Find minimum cost among all possible target characters
        min_cost = min(dp)
        return min_cost

class Solution:
    def maxBalancedShipments(self, weights: List[int]) -> int:
        n = len(weights)
        dp = [-1] * n

        def dfs(start):
            if start >= n:
                return 0
            if dp[start] != -1:
                return dp[start]

            max_count = 0
            current_max = float('-inf')

            for end in range(start, n):
                current_max = max(current_max, weights[end])

                # Check if shipment is valid (size > 1 and last < current_max)
                if end > start and weights[end] < current_max:
                    max_count = max(max_count, 1 + dfs(end + 1))

                # Skip current start
                max_count = max(max_count, dfs(start + 1))

            dp[start] = max_count
            return max_count

        return dfs(0)

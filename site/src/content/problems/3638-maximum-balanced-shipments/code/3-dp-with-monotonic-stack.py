class Solution:
    def maxBalancedShipments(self, weights: List[int]) -> int:
        n = len(weights)
        dp = [0] * (n + 1)
        stack = []
        prev_greater = [-1] * n

        # Compute previous greater elements
        for i in range(n):
            while stack and weights[stack[-1]] <= weights[i]:
                stack.pop()
            if stack:
                prev_greater[i] = stack[-1]
            stack.append(i)

        for i in range(1, n + 1):
            j = i - 1  # Current parcel index
            dp[i] = dp[i - 1]  # Skip current

            # Check shipment ending at j
            if prev_greater[j] != -1:
                dp[i] = max(dp[i], 1 + dp[prev_greater[j]])

            # Check size-2 shipment
            if j >= 1 and weights[j] < weights[j - 1]:
                dp[i] = max(dp[i], 1 + dp[j - 1])

        return dp[n]

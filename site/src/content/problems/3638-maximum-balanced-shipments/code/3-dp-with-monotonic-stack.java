class Solution {
    public int maxBalancedShipments(int[] weights) {
        int n = weights.length;
        int[] dp = new int[n + 1];
        Deque<Integer> stack = new ArrayDeque<>();
        int[] prevGreater = new int[n];
        Arrays.fill(prevGreater, -1);

        // Compute previous greater elements
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && weights[stack.peek()] <= weights[i]) {
                stack.pop();
            }
            if (!stack.isEmpty()) {
                prevGreater[i] = stack.peek();
            }
            stack.push(i);
        }

        for (int i = 1; i <= n; i++) {
            int j = i - 1;  // Current parcel index
            dp[i] = dp[i - 1];  // Skip current

            // Check for valid shipment ending at j
            if (prevGreater[j] != -1) {
                dp[i] = Math.max(dp[i], 1 + dp[prevGreater[j]]);
            }

            // Check for size-2 shipment
            if (j >= 1 && weights[j] < weights[j - 1]) {
                dp[i] = Math.max(dp[i], 1 + dp[j - 1]);
            }
        }

        return dp[n];
    }
}

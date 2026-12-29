class Solution {
public:
    int maxBalancedShipments(vector<int>& weights) {
        int n = weights.size();
        vector<int> dp(n, -1);

        function<int(int)> dfs = [&](int start) {
            if (start >= n) return 0;
            if (dp[start] != -1) return dp[start];

            int maxCount = 0;
            int currentMax = INT_MIN;

            // Try all possible shipment endings
            for (int end = start; end < n; end++) {
                currentMax = max(currentMax, weights[end]);

                // Check if shipment is balanced (last < max)
                if (end > start && weights[end] < currentMax) {
                    maxCount = max(maxCount, 1 + dfs(end + 1));
                }

                // Also consider skipping current element
                maxCount = max(maxCount, dfs(start + 1));
            }

            return dp[start] = maxCount;
        };

        return dfs(0);
    }
};

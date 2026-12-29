class Solution {
public:
    int maxBalancedShipments(vector<int>& weights) {
        int n = weights.size();
        vector<int> dp(n + 1, 0);
        stack<int> st;
        vector<int> prevGreater(n, -1);

        // Compute previous greater elements
        for (int i = 0; i < n; i++) {
            while (!st.empty() && weights[st.top()] <= weights[i]) {
                st.pop();
            }
            if (!st.empty()) {
                prevGreater[i] = st.top();
            }
            st.push(i);
        }

        for (int i = 1; i <= n; i++) {
            // Option 1: Skip current parcel
            dp[i] = dp[i - 1];

            // Option 2: Form shipment ending at i-1
            int j = i - 1;  // Current parcel index
            if (prevGreater[j] != -1) {
                // Can form shipment from prevGreater[j] to j
                int start = prevGreater[j];
                dp[i] = max(dp[i], 1 + dp[start]);
            }

            // Also check if we can form a size-2 shipment
            if (j >= 1 && weights[j] < weights[j - 1]) {
                dp[i] = max(dp[i], 1 + dp[j - 1]);
            }
        }

        return dp[n];
    }
};

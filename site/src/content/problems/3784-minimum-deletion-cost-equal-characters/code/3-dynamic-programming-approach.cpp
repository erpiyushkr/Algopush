class Solution {
public:
    long long minCost(string s, vector<int>& cost) {
        int n = s.length();

        // dp[ch] = minimum cost to make all characters equal to character 'a' + ch
        vector<long long> dp(26, 0);

        for (int i = 0; i < n; i++) {
            int current_char = s[i] - 'a';

            // Temporary array for new DP values
            vector<long long> new_dp(26, LLONG_MAX);

            for (int ch = 0; ch < 26; ch++) {
                if (dp[ch] == LLONG_MAX) continue;

                if (ch == current_char) {
                    // Current character matches target, keep it (no cost)
                    new_dp[ch] = min(new_dp[ch], dp[ch]);
                } else {
                    // Current character doesn't match, delete it
                    new_dp[ch] = min(new_dp[ch], dp[ch] + cost[i]);
                }
            }

            dp = new_dp;
        }

        // Find minimum cost among all possible target characters
        long long min_cost = LLONG_MAX;
        for (int ch = 0; ch < 26; ch++) {
            min_cost = min(min_cost, dp[ch]);
        }

        return min_cost;
    }
};

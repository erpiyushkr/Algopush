class Solution {
public:
    long long minCost(string s, vector<int>& cost) {
        long long best = LLONG_MAX;

        for (char keep = 'a'; keep <= 'z'; keep++) {
            long long total = 0;
            for (int i = 0; i < s.length(); i++) {
                if (s[i] != keep) {
                    total += cost[i];  // delete every other letter
                }
            }
            best = min(best, total);
        }

        return best;
    }
};

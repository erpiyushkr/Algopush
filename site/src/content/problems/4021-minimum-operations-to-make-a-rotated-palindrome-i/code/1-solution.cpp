class Solution {
public:
    int minOperations(string s) {
        int n = s.size(), best = INT_MAX;
        string t = s + s;                          // rotation r is t[r .. r + n - 1]
        for (int r = 0; r < n; r++) {
            int cost = r;
            for (int i = r, j = r + n - 1; i < j && cost < best; i++, j--) {
                int d = abs(t[i] - t[j]);
                cost += min(d, 26 - d);
            }
            best = min(best, cost);
        }
        return best;
    }
};

class Solution {
public:
    long long maxRevenue(vector<int>& positions, vector<int>& revenue, int gap, int boost) {
        int n = positions.size();
        // number of cities at or before x, and first city at or after x
        auto upTo = [&](int x) {
            return upper_bound(positions.begin(), positions.end(), x) - positions.begin();
        };
        auto from = [&](int x) {
            return lower_bound(positions.begin(), positions.end(), x) - positions.begin();
        };

        vector<long long> left(n + 1, 0), right(n + 1, 0);
        for (int i = 0; i < n; i++) {
            left[i + 1] = max(left[i], revenue[i] + left[upTo(positions[i] - gap)]);
        }
        for (int i = n - 1; i >= 0; i--) {
            right[i] = max(right[i + 1], revenue[i] + right[from(positions[i] + gap)]);
        }

        long long best = left[n];
        for (int i = 0; i < n; i++) {
            long long total = (long long)boost * revenue[i]
                            + left[upTo(positions[i] - 2 * gap)]
                            + right[from(positions[i] + 2 * gap)];
            best = max(best, total);
        }
        return best;
    }
};

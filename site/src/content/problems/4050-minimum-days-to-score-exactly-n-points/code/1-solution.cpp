class Solution {
public:
    int minDays(int n) {
        vector<int> days(n + 1, 0);              // with a rest day after each streak
        int longest = 0;
        for (int s = 1; s <= n; s++) {
            while ((longest + 1) * (longest + 2) / 2 <= s) longest++;
            int best = INT_MAX;
            for (int k = longest; k >= 1; k--) {
                if (best != INT_MAX && 2LL * s >= 1LL * best * k) break;   // shorter streaks cannot win
                best = min(best, days[s - k * (k + 1) / 2] + k + 1);
            }
            days[s] = best;
        }
        return days[n] - 1;
    }
};

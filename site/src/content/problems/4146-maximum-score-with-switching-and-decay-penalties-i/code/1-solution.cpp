class Solution {
public:
    long long maxScore(vector<vector<int>>& events, vector<vector<int>>& transitionCost, vector<int>& decay) {
        int n = events.size();
        vector<vector<long long>> run(3, vector<long long>(n + 2, 0));   // run[state][length]
        vector<long long> best(3);
        for (int s = 0; s < 3; s++) best[s] = run[s][1] = events[0][s];
        for (int i = 1; i < n; i++) {
            vector<long long> now(3);
            for (int s = 0; s < 3; s++) {
                int p = (s + 1) % 3, q = (s + 2) % 3;
                long long enter = max(best[p] - transitionCost[p][s], best[q] - transitionCost[q][s]);
                now[s] = enter + events[i][s];
                for (int r = i; r >= 1; r--) {
                    run[s][r + 1] = run[s][r] - 1LL * decay[s] * r + events[i][s];
                    now[s] = max(now[s], run[s][r + 1]);
                }
                run[s][1] = enter + events[i][s];
            }
            best = now;
        }
        return max({best[0], best[1], best[2]});
    }
};

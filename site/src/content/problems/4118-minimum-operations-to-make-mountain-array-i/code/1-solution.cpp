class Solution {
public:
    int minOperations(vector<int>& nums) {
        const int INF = 1e9;
        int n = nums.size();
        if (n < 3) return -1;
        int V = *max_element(nums.begin(), nums.end()) + n, best = INF;
        vector<vector<int>> up(n, vector<int>(V + 1, INF));
        for (int i = 0; i < n; i++) {
            int below = i == 0 ? 0 : INF;                    // cheapest part that ends below v
            for (int v = 1; v <= V; v++) {
                if (below < INF) up[i][v] = below + abs(nums[i] - v);
                if (i > 0) below = min(below, up[i - 1][v]);
            }
        }
        vector<int> down(V + 1, 0);                          // falling part right of i
        for (int i = n - 1; i >= 1; i--) {
            vector<int> next(V + 1, INF);
            int below = i == n - 1 ? 0 : INF;
            for (int v = 1; v <= V; v++) {
                if (below < INF) {
                    if (i < n - 1 && up[i][v] < INF) best = min(best, up[i][v] + below);
                    next[v] = below + abs(nums[i] - v);
                }
                if (i < n - 1) below = min(below, down[v]);
            }
            down = move(next);
        }
        return best;
    }
};

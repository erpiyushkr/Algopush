class Solution {
public:
    int maxScore(vector<vector<int>>& grid) {
        const int LOW = -1000;                       // smaller than any useful sum
        int m = grid.size(), n = grid[0].size(), best = INT_MIN;
        vector<int> down(n, LOW);
        for (int r = 0; r < m; r++) {
            int run = LOW;
            for (int c = 0; c < n; c++) {
                int x = grid[r][c];
                if (c > 0) best = max(best, run + x);       // two or more in the row
                if (r > 0) best = max(best, down[c] + x);   // two or more in the column
                if (r > 0 && c > 0 && r < m - 1 && c < n - 1) best = max(best, x);
                run = max(run, 0) + x;
                down[c] = max(down[c], 0) + x;
            }
        }
        return best;
    }
};

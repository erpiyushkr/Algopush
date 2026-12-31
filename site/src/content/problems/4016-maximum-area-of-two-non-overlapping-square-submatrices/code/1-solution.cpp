class Solution {
public:
    int maxArea(vector<vector<int>>& mat) {
        int m = mat.size(), n = mat[0].size(), K = min(m, n);
        vector<vector<int>> side(m + 1, vector<int>(n + 1));
        // first row, last row, first column, last column for each side length
        vector<array<int, 4>> edge(K + 1, {INT_MAX, INT_MIN, INT_MAX, INT_MIN});
        auto join = [](array<int, 4>& e, int r1, int r2, int c1, int c2) {
            e = {min(e[0], r1), max(e[1], r2), min(e[2], c1), max(e[3], c2)};
        };
        for (int r = 1; r <= m; r++)
            for (int c = 1; c <= n; c++) {
                if (!mat[r - 1][c - 1]) continue;
                side[r][c] = 1 + min({side[r - 1][c], side[r][c - 1], side[r - 1][c - 1]});
                join(edge[side[r][c]], r, r, c, c);
            }
        array<int, 4> all = {INT_MAX, INT_MIN, INT_MAX, INT_MIN};
        for (int k = K; k > 0; k--) {
            join(all, edge[k][0], edge[k][1], edge[k][2], edge[k][3]);
            if (all[1] == INT_MIN) continue;          // no square of this size
            if (all[1] - all[0] >= k || all[3] - all[2] >= k) return k * k;
        }
        return 0;
    }
};
